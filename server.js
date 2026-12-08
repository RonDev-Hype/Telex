import http from 'node:http';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(process.env.DB || 'telex.db');
db.exec(`
create table if not exists users(id integer primary key, email text unique, username text unique, name text, pass text, salt text, birthday text);
create table if not exists sessions(token text primary key, user integer);
create table if not exists friends(a integer, b integer, status text, primary key(a,b));
create table if not exists chats(id integer primary key, type text, title text, owner integer, settings text default '{}');
create table if not exists members(chat integer, user integer, role text default 'member', muted integer default 0, primary key(chat,user));
create table if not exists messages(id integer primary key, chat integer, user integer, body text, kind text default 'text', data text, ts integer);
create table if not exists files(msg integer primary key, mime text, bytes blob);
create table if not exists votes(msg integer, user integer, opt integer, primary key(msg,user));
create table if not exists reads(chat integer, user integer, last integer, primary key(chat,user));
create table if not exists captchas(id text primary key, answer text, exp integer);
`);
const all = (s, ...a) => db.prepare(s).all(...a);
const one = (s, ...a) => db.prepare(s).get(...a);
const run = (s, ...a) => db.prepare(s).run(...a);
const hash = (p, s) => crypto.scryptSync(p, s, 32).toString('hex');
const rid = () => crypto.randomBytes(24).toString('hex');
const err = (c, m) => { throw { c, m }; };
const pub = u => ({ id: u.id, username: u.username, name: u.name, email: u.email, birthday: u.birthday });
const DEF = { chat: 1, files: 1, media: 1, calls: 1, links: 1, mentions: 0 };
const cfg = c => ({ ...DEF, ...JSON.parse(c.settings || '{}') });
const mem = (c, u) => one('select * from members where chat=? and user=?', c, u);
const isMgr = m => m && (m.role === 'owner' || m.role === 'admin');

function session(u) { const t = rid(); run('insert into sessions values(?,?)', t, u); return t; }
function captcha() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = ''; for (let i = 0; i < 5; i++) code += A[crypto.randomInt(A.length)];
  const id = rid(); run('delete from captchas where exp<?', Date.now());
  run('insert into captchas values(?,?,?)', id, code.toLowerCase(), Date.now() + 600000);
  let s = '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="56"><rect width="180" height="56" rx="12" fill="#06155c"/>';
  for (let i = 0; i < 5; i++) s += `<path d="M0 ${crypto.randomInt(56)}Q90 ${crypto.randomInt(56)} 180 ${crypto.randomInt(56)}" stroke="#4d8dff" stroke-opacity=".6" fill="none"/>`;
  [...code].forEach((ch, i) => { s += `<text x="${18 + i * 30}" y="${38 + crypto.randomInt(8) - 4}" font-size="30" font-family="monospace" font-weight="700" fill="#fff" transform="rotate(${crypto.randomInt(30) - 15} ${28 + i * 30} 28)">${ch}</text>`; });
  return { id, svg: s + '</svg>' };
}
function chkCaptcha(id, ans) {
  const c = one('select * from captchas where id=?', id || '');
  run('delete from captchas where id=?', id || '');
  if (!c || c.exp < Date.now() || c.answer !== String(ans || '').trim().toLowerCase()) err(400, 'Captcha is wrong. Try the new one.');
}
function mentionsOK(body, chatId, m, c) {
  if (isMgr(m) || cfg(c).mentions) return true;
  const roles = new Set(all('select distinct role from members where chat=?', chatId).map(r => r.role.toLowerCase()));
  for (const t of body.matchAll(/@(\w+)/g)) { const w = t[1].toLowerCase(); if (w === 'everyone' || (roles.has(w) && !all('select 1 from users where username=?', w).length)) return false; }
  return true;
}
function dm(a, b) {
  const r = one(`select c.id from chats c join members x on x.chat=c.id and x.user=? join members y on y.chat=c.id and y.user=? where c.type='dm'`, a, b);
  if (r) return r.id;
  const id = Number(run(`insert into chats(type,title,owner) values('dm',null,?)`, a).lastInsertRowid);
  run(`insert into members(chat,user,role) values(?,?,'member')`, id, a); run(`insert into members(chat,user,role) values(?,?,'member')`, id, b);
  return id;
}

const R = [];
const on = (m, p, pub_, f) => R.push([m, new RegExp('^' + p.replace(/:(\w+)/g, '(?<$1>[^/]+)') + '$'), pub_, f]);

on('GET', '/api/captcha', 1, () => captcha());
on('POST', '/api/signup', 1, ({ b }) => {
  const email = String(b.email || '').trim().toLowerCase(), un = String(b.username || '').trim(), name = String(b.name || '').trim();
  if (!/^[^@\s]+@gmail\.com$/.test(email)) err(400, 'Use a Gmail address.');
  if (!/^[a-zA-Z0-9_]{4,20}$/.test(un)) err(400, 'Username: 4-20 letters, numbers or _.');
  if (!name || name.length > 20 || name.split(/\s+/).length > 2) err(400, 'Name: short, not your full name.');
  if (String(b.password || '').length < 8) err(400, 'Password needs 8+ characters.');
  chkCaptcha(b.cid, b.ans);
  if (one('select 1 from users where email=? or username=? collate nocase', email, un)) err(409, 'Email or username already taken.');
  const salt = rid();
  const id = Number(run('insert into users(email,username,name,pass,salt) values(?,?,?,?,?)', email, un, name, hash(b.password, salt), salt).lastInsertRowid);
  return { token: session(id), user: pub(one('select * from users where id=?', id)) };
});
on('POST', '/api/login', 1, ({ b }) => {
  const k = String(b.id || '').trim().toLowerCase();
  const u = one('select * from users where lower(email)=? or lower(username)=?', k, k);
  if (!u || hash(String(b.password || ''), u.salt) !== u.pass) err(401, 'Wrong login or password.');
  return { token: session(u.id), user: pub(u) };
});
on('POST', '/api/google', 1, async ({ b }) => {
  const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(b.credential || ''));
  const g = await r.json();
  if (!r.ok || g.email_verified !== 'true') err(401, 'Google sign-in failed.');
  if (process.env.GOOGLE_CLIENT_ID && g.aud !== process.env.GOOGLE_CLIENT_ID) err(401, 'Google client mismatch.');
  let u = one('select * from users where email=?', g.email.toLowerCase());
  if (!u) {
    let un = g.email.split('@')[0].replace(/\W/g, '').slice(0, 14) || 'user'; while (un.length < 4) un += '0';
    un += crypto.randomInt(1000, 9999); const salt = rid();
    const id = Number(run('insert into users(email,username,name,pass,salt) values(?,?,?,?,?)', g.email.toLowerCase(), un, (g.given_name || 'Friend').slice(0, 20), hash(rid(), salt), salt).lastInsertRowid);
    u = one('select * from users where id=?', id);
  }
  return { token: session(u.id), user: pub(u) };
});
on('GET', '/api/me', 0, ({ u }) => ({ user: pub(u) }));
on('POST', '/api/birthday', 0, ({ u, b }) => {
  const d = new Date(b.birthday);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.birthday) || isNaN(d) || d > new Date() || d.getFullYear() < 1900) err(400, 'Invalid date.');
  run('update users set birthday=? where id=?', b.birthday, u.id); return { ok: 1 };
});
on('GET', '/api/sync', 0, ({ u }) => {
  const chats = all('select c.*,m.role,m.muted from chats c join members m on m.chat=c.id where m.user=?', u.id).map(c => {
    const last = one('select m.body,m.kind,m.ts,m.user,x.name from messages m join users x on x.id=m.user where m.chat=? order by m.id desc limit 1', c.id);
    const rd = one('select last from reads where chat=? and user=?', c.id, u.id);
    const unread = one('select count(*) n from messages where chat=? and id>? and user!=?', c.id, rd ? rd.last : 0, u.id).n;
    let peer = null;
    if (c.type === 'dm') peer = one('select u.id,u.name,u.username from users u join members m on m.user=u.id where m.chat=? and u.id!=?', c.id, u.id);
    return { id: c.id, type: c.type, title: peer ? peer.name : c.title, role: c.role, last, unread, peer };
  }).sort((a, b) => (b.last?.ts || 0) - (a.last?.ts || 0) || b.id - a.id);
  const friends = all(`select u.id,u.name,u.username from friends f join users u on u.id=(case when f.a=? then f.b else f.a end) where (f.a=? or f.b=?) and f.status='ok'`, u.id, u.id, u.id);
  const reqs = all(`select u.id,u.name,u.username from friends f join users u on u.id=f.a where f.b=? and f.status='pending'`, u.id);
  const cursor = one('select coalesce(max(m.id),0) n from messages m join members x on x.chat=m.chat and x.user=?', u.id).n;
  return { chats, friends, reqs, cursor };
});
on('POST', '/api/friend/add', 0, ({ u, b }) => {
  const t = one('select * from users where username=? collate nocase', String(b.username || '').replace('@', '').trim());
  if (!t) err(404, 'No user with that username.'); if (t.id === u.id) err(400, "That's you.");
  const rev = one('select * from friends where a=? and b=?', t.id, u.id);
  if (rev) { run(`update friends set status='ok' where a=? and b=?`, t.id, u.id); dm(u.id, t.id); return { msg: 'You are now friends.' }; }
  if (one('select 1 from friends where a=? and b=?', u.id, t.id)) err(409, 'Request already sent.');
  run(`insert into friends values(?,?,'pending')`, u.id, t.id); return { msg: 'Friend request sent.' };
});
on('POST', '/api/friend/accept', 0, ({ u, b }) => {
  run(`update friends set status='ok' where a=? and b=?`, b.id, u.id); dm(u.id, b.id); return { ok: 1 };
});
on('POST', '/api/friend/decline', 0, ({ u, b }) => { run('delete from friends where a=? and b=?', b.id, u.id); return { ok: 1 }; });
on('POST', '/api/chat/create', 0, ({ u, b }) => {
  const type = ['group', 'community', 'channel'].includes(b.type) ? b.type : 'group', title = String(b.title || '').trim().slice(0, 40);
  if (!title) err(400, 'Give it a name.');
  const st = type === 'channel' ? { ...DEF, chat: 0, files: 0, media: 0 } : { ...DEF };
  const id = Number(run('insert into chats(type,title,owner,settings) values(?,?,?,?)', type, title, u.id, JSON.stringify(st)).lastInsertRowid);
  run(`insert into members values(?,?,'owner',0)`, id, u.id);
  for (const f of b.members || []) if (one(`select 1 from friends where status='ok' and ((a=? and b=?) or (a=? and b=?))`, u.id, f, f, u.id)) run(`insert or ignore into members values(?,?,'member',0)`, id, f);
  return { id };
});
on('POST', '/api/chat/:id/add', 0, ({ u, p, b }) => {
  const m = mem(+p.id, u.id), c = one('select * from chats where id=?', +p.id);
  if (!isMgr(m) || c.type === 'dm') err(403, 'Only admins can add people.');
  const t = one('select id from users where username=? collate nocase', String(b.username || '').replace('@', '').trim());
  if (!t) err(404, 'No user with that username.');
  run(`insert or ignore into members values(?,?,'member',0)`, +p.id, t.id); return { ok: 1 };
});
on('POST', '/api/chat/:id/settings', 0, ({ u, p, b }) => {
  const m = mem(+p.id, u.id); if (!isMgr(m)) err(403, 'Admins only.');
  const c = one('select * from chats where id=?', +p.id), s = cfg(c);
  for (const k of Object.keys(DEF)) if (k in b) s[k] = b[k] ? 1 : 0;
  run('update chats set settings=? where id=?', JSON.stringify(s), +p.id);
  if (typeof b.title === 'string' && b.title.trim() && c.type !== 'dm') run('update chats set title=? where id=?', b.title.trim().slice(0, 40), +p.id);
  return { ok: 1 };
});
on('POST', '/api/chat/:id/member', 0, ({ u, p, b }) => {
  const m = mem(+p.id, u.id); if (!isMgr(m)) err(403, 'Admins only.');
  const t = mem(+p.id, b.user); if (!t || t.role === 'owner') err(400, 'Cannot change this member.');
  if (typeof b.muted !== 'undefined') run('update members set muted=? where chat=? and user=?', b.muted ? 1 : 0, +p.id, b.user);
  if (typeof b.role === 'string') {
    const r = b.role.trim().slice(0, 20) || 'member';
    if (['owner'].includes(r.toLowerCase())) err(400, 'Reserved role.');
    if (r.toLowerCase() === 'admin' && m.role !== 'owner') err(403, 'Only the owner can make admins.');
    run('update members set role=? where chat=? and user=?', r.toLowerCase() === 'admin' ? 'admin' : r, +p.id, b.user);
  }
  if (b.remove) run('delete from members where chat=? and user=?', +p.id, b.user);
  return { ok: 1 };
});
on('POST', '/api/chat/:id/leave', 0, ({ u, p }) => { run('delete from members where chat=? and user=? and role!=?', +p.id, u.id, 'owner'); return { ok: 1 }; });
on('GET', '/api/chat/:id', 0, ({ u, p, url }) => {
  const id = +p.id, m = mem(id, u.id); if (!m) err(403, 'You are not a member.');
  const c = one('select * from chats where id=?', id), after = +url.searchParams.get('after') || 0;
  const cols = 'm.id,m.user,m.body,m.kind,m.data,m.ts,u.name,u.username';
  const msgs = after ? all(`select ${cols} from messages m join users u on u.id=m.user where m.chat=? and m.id>? order by m.id limit 100`, id, after)
    : all(`select * from (select ${cols} from messages m join users u on u.id=m.user where m.chat=? order by m.id desc limit 100) order by id`, id);
  const polls = {};
  for (const r of all(`select id from messages where chat=? and kind='poll'`, id)) {
    polls[r.id] = { counts: all('select opt,count(*) n from votes where msg=? group by opt', r.id), mine: one('select opt from votes where msg=? and user=?', r.id, u.id)?.opt ?? -1 };
  }
  if (msgs.length) run('insert or replace into reads values(?,?,?)', id, u.id, msgs[msgs.length - 1].id);
  const members = url.searchParams.get('members') ? all('select u.id,u.name,u.username,m.role,m.muted from members m join users u on u.id=m.user where m.chat=?', id) : undefined;
  let title = c.title; if (c.type === 'dm') title = one('select u.name from users u join members x on x.user=u.id where x.chat=? and u.id!=?', id, u.id)?.name;
  return { chat: { id, type: c.type, title, settings: cfg(c), role: m.role, muted: m.muted }, msgs, polls, members };
});
on('POST', '/api/chat/:id/send', 0, ({ u, p, b }) => {
  const id = +p.id, m = mem(id, u.id); if (!m) err(403, 'You are not a member.');
  const c = one('select * from chats where id=?', id), s = cfg(c), priv = m.role !== 'member';
  if (m.muted) err(403, 'You are muted here.');
  if (!s.chat && !priv) err(403, 'Chat is disabled for members.');
  let body = String(b.body || '').slice(0, 4000), kind = b.kind || 'text', data = null, bytes = null, mime = null;
  if (kind === 'poll') {
    if (!isMgr(m)) err(403, 'Only admins can create polls.');
    const o = (b.options || []).map(x => String(x).trim().slice(0, 60)).filter(Boolean).slice(0, 5);
    if (!body.trim() || o.length < 2) err(400, 'Poll needs a question and 2-5 options.'); data = JSON.stringify(o);
  } else if (kind === 'file' || kind === 'media') {
    if (!priv && !s[kind === 'file' ? 'files' : 'media']) err(403, 'Not allowed for members.');
    const mm = /^data:([^;]*);base64,(.*)$/s.exec(b.file || ''); if (!mm) err(400, 'Bad file.');
    bytes = Buffer.from(mm[2], 'base64'); mime = mm[1] || 'application/octet-stream';
    if (bytes.length > 10 * 1024 * 1024) err(413, 'Max file size is 10 MB.');
    data = JSON.stringify({ name: String(b.name || 'file').slice(0, 120), mime, size: bytes.length });
  } else {
    kind = 'text'; if (!body.trim()) err(400, 'Empty message.');
    if (!priv && !s.links && /https?:\/\/|www\./i.test(body)) err(403, 'Links are disabled for members.');
  }
  if (!mentionsOK(body, id, m, c)) err(403, 'Members cannot use @everyone or @role here.');
  const mid = Number(run('insert into messages(chat,user,body,kind,data,ts) values(?,?,?,?,?,?)', id, u.id, body, kind, data, Date.now()).lastInsertRowid);
  if (bytes) run('insert into files values(?,?,?)', mid, mime, bytes);
  run('insert or replace into reads values(?,?,?)', id, u.id, mid);
  return { id: mid };
});
on('POST', '/api/vote', 0, ({ u, b }) => {
  const msg = one(`select * from messages where id=? and kind='poll'`, +b.msg); if (!msg || !mem(msg.chat, u.id)) err(403, 'Not allowed.');
  if (!(b.opt >= 0 && b.opt < JSON.parse(msg.data).length)) err(400, 'Bad option.');
  run('insert or replace into votes values(?,?,?)', msg.id, u.id, b.opt); return { ok: 1 };
});
on('GET', '/api/notify', 0, ({ u, url }) => {
  const since = +url.searchParams.get('since') || 0;
  const rows = all(`select m.id,m.chat,m.body,m.kind,m.data,x.name,x.username,c.title,c.type,mb.role from messages m join members mb on mb.chat=m.chat and mb.user=? join users x on x.id=m.user join chats c on c.id=m.chat where m.id>? and m.user!=? order by m.id limit 50`, u.id, since, u.id);
  const items = rows.map(r => {
    const low = r.body.toLowerCase();
    const mention = low.includes('@' + u.username.toLowerCase()) || low.includes('@everyone') || (r.role !== 'member' && low.includes('@' + r.role.toLowerCase()));
    return { id: r.id, chat: r.chat, title: r.type === 'dm' ? r.name : r.title, name: r.name, kind: r.kind, body: r.kind === 'file' || r.kind === 'media' ? JSON.parse(r.data).name : r.body, mention };
  });
  return { items, last: rows.length ? rows[rows.length - 1].id : since };
});

const site = () => fs.readFileSync(new URL('./site.html', import.meta.url), 'utf8').replaceAll('__APK__', process.env.APK_URL || '#').replaceAll('__SUPPORT__', process.env.SUPPORT_EMAIL || 'support@example.com');
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type,Authorization', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' };
const userOf = t => one('select u.* from sessions s join users u on u.id=s.user where s.token=?', t || '');

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x'), send = (c, o, h = {}) => { res.writeHead(c, { 'Content-Type': 'application/json', ...CORS, ...h }); res.end(JSON.stringify(o)); };
  try {
    if (req.method === 'OPTIONS') { res.writeHead(204, CORS); return res.end(); }
    if (url.pathname === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(site()); }
    if (url.pathname === '/icon.png') { res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'max-age=86400' }); return res.end(fs.readFileSync(new URL('./icon.png', import.meta.url))); }
    const fm = /^\/api\/file\/(\d+)$/.exec(url.pathname);
    if (fm) {
      const u = userOf(url.searchParams.get('t')), msg = u && one('select * from messages where id=?', +fm[1]);
      if (!msg || !mem(msg.chat, u.id)) return send(403, { error: 'Forbidden' });
      const f = one('select * from files where msg=?', msg.id), d = JSON.parse(msg.data);
      res.writeHead(200, { 'Content-Type': f.mime, 'Content-Disposition': `inline; filename="${encodeURIComponent(d.name)}"`, ...CORS }); return res.end(Buffer.from(f.bytes));
    }
    let raw = ''; for await (const ch of req) { raw += ch; if (raw.length > 15e6) return send(413, { error: 'Too large' }); }
    const b = raw ? JSON.parse(raw) : {};
    for (const [m, re, open, f] of R) {
      if (m !== req.method) continue; const x = re.exec(url.pathname); if (!x) continue;
      const u = userOf((req.headers.authorization || '').slice(7));
      if (!open && !u) return send(401, { error: 'Sign in again.' });
      return send(200, await f({ u, b, p: x.groups || {}, url }));
    }
    send(404, { error: 'Not found' });
  } catch (e) { e.c ? send(e.c, { error: e.m }) : (console.error(e), send(500, { error: 'Server error' })); }
}).listen(process.env.PORT || 3000, () => console.log('Telex server on :' + (process.env.PORT || 3000)));
