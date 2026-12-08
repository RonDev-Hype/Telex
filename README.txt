<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#010a3d">
<title>Telex</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--ink:#010a3d;--deep:#031270;--blue:#1a5cff;--sky:#6c9bff;--mist:#a9c1ff;--r:22px;--ease:cubic-bezier(.34,1.4,.64,1)}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;overflow:hidden;background:var(--ink);color:#fff;font-family:"Plus Jakarta Sans",ui-rounded,"SF Pro Rounded","Google Sans",Roboto,system-ui,sans-serif;font-size:15px}
#bg{position:fixed;inset:0;background:radial-gradient(120% 70% at 85% 0,#0f5bff 0,transparent 60%),radial-gradient(90% 60% at 0 100%,#0a2fd0 0,transparent 60%),var(--ink)}
.blob{position:fixed;border-radius:50%;filter:blur(40px);opacity:.55;display:none}
.b1{width:280px;height:280px;background:#2a7bff;top:-60px;right:-80px}.b2{width:240px;height:240px;background:#0b3bd6;bottom:80px;left:-90px}
[data-g=mid] .blob,[data-g=high] .blob{display:block}
[data-g=high] .b1{animation:fl 14s ease-in-out infinite}[data-g=high] .b2{animation:fl 18s ease-in-out infinite reverse}
@keyframes fl{50%{transform:translate(-40px,60px) scale(1.15)}}
#app{position:fixed;inset:0;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top)}
.glass{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.15)}
[data-g=low] .glass{background:rgba(10,30,120,.85)}
[data-g=mid] .glass{backdrop-filter:blur(14px) saturate(150%);-webkit-backdrop-filter:blur(14px) saturate(150%)}
[data-g=high] .glass{backdrop-filter:blur(28px) saturate(190%);-webkit-backdrop-filter:blur(28px) saturate(190%);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -8px 20px rgba(120,170,255,.08),0 12px 32px rgba(0,10,60,.4);position:relative;overflow:hidden}
[data-g=high] .glass::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.2) 50%,transparent 65%);transform:translateX(-130%);animation:sheen 7s ease-in-out infinite;pointer-events:none}
@keyframes sheen{60%,100%{transform:translateX(130%)}}
.ic{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
button,input{font:inherit;color:inherit}
button{border:0;background:none;cursor:pointer;transition:transform .25s var(--ease),background .2s}
button:active{transform:scale(.94)}
.btn{display:flex;align-items:center;justify-content:center;gap:10px;height:54px;border-radius:18px;font-weight:700;width:100%;background:linear-gradient(135deg,#3b82ff,#1448e6);box-shadow:0 8px 24px rgba(26,92,255,.45)}
.btn.ghost{background:rgba(255,255,255,.1);box-shadow:none;border:1px solid rgba(255,255,255,.18)}
.btn.white{background:#fff;color:#0b1b6b;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.btn[disabled]{opacity:.5}
.fld{display:block;margin-bottom:12px}
.fld input{width:100%;height:54px;border-radius:18px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);padding:0 18px;outline:0;transition:border .2s,background .2s}
.fld input:focus{border-color:var(--sky);background:rgba(255,255,255,.12)}
input::placeholder{color:rgba(190,205,255,.6)}
.screen{flex:1;display:flex;flex-direction:column;min-height:0;animation:in .45s var(--ease)}
@keyframes in{from{opacity:0;transform:translateY(18px) scale(.98)}}
.pad{padding:22px;overflow:auto;flex:1}
h1{font-size:34px;line-height:1.05;margin:0 0 8px;letter-spacing:-.8px}h2{font-size:22px;margin:0}
.mu{color:var(--mist)}.sm{font-size:13px}
.av{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:17px;flex:none;background:linear-gradient(135deg,var(--c1),var(--c2))}
.top{display:flex;align-items:center;gap:12px;padding:12px 18px}
.top h2{flex:1}
.iconb{width:44px;height:44px;border-radius:16px;display:grid;place-items:center}
.row{display:flex;align-items:center;gap:14px;padding:12px 18px;width:100%;text-align:left}
.row:active{background:rgba(255,255,255,.07)}
.row .mid{flex:1;min-width:0}.row b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .pv{color:var(--mist);font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.badge{min-width:22px;height:22px;border-radius:11px;background:#fff;color:#0b2bb8;font-weight:800;font-size:12px;display:grid;place-items:center;padding:0 6px}
.tag{font-size:11px;padding:2px 8px;border-radius:9px;background:rgba(255,255,255,.16);margin-left:6px;font-weight:600}
#body{flex:1;overflow:auto;min-height:0;padding-bottom:110px}
#tabs{position:fixed;left:16px;right:16px;bottom:calc(14px + env(safe-area-inset-bottom));height:68px;border-radius:30px;display:flex;padding:6px;z-index:5}
#tabs button{flex:1;border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;font-weight:600;color:var(--mist);position:relative;z-index:1}
#tabs button.on{color:#fff}#tabs::before{content:"";position:absolute;top:6px;bottom:6px;left:6px;width:calc((100% - 12px)/4);border-radius:24px;background:rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.45);transform:translateX(calc(var(--i,0)*100%));transition:transform .5s var(--ease)}
.fab{position:fixed;right:22px;bottom:calc(98px + env(safe-area-inset-bottom));width:58px;height:58px;border-radius:22px;background:linear-gradient(135deg,#4d8dff,#1448e6);display:grid;place-items:center;box-shadow:0 10px 28px rgba(26,92,255,.6);z-index:4}
.sheetbg{position:fixed;inset:0;background:rgba(0,5,40,.6);z-index:10;display:flex;align-items:flex-end;animation:fade .25s}
@keyframes fade{from{opacity:0}}
.sheet{width:100%;max-height:88%;overflow:auto;border-radius:32px 32px 0 0;padding:22px 22px calc(22px + env(safe-area-inset-bottom));animation:up .45s var(--ease);background:rgba(8,24,110,.92)}
[data-g=mid] .sheet,[data-g=high] .sheet{background:rgba(10,30,130,.6)}
@keyframes up{from{transform:translateY(100%)}}
.seg{display:flex;gap:6px;padding:5px;border-radius:18px;background:rgba(255,255,255,.08);margin:10px 0 16px}
.seg button{flex:1;height:40px;border-radius:14px;font-weight:600;color:var(--mist)}.seg .on{background:#fff;color:#0b2bb8}
.sw{width:52px;height:30px;border-radius:15px;background:rgba(255,255,255,.18);position:relative;flex:none;transition:background .25s}
.sw::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:transform .35s var(--ease)}
.sw.on{background:#3b82ff}.sw.on::after{transform:translateX(22px)}
.chips{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.chip{height:46px;border-radius:16px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font-weight:600}
.chip.on{background:#fff;color:#0b2bb8}
.scr{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px;scroll-snap-type:x proximity;scrollbar-width:none}
.scr .chip{min-width:58px;scroll-snap-align:center}
.big{font-size:46px;font-weight:800;letter-spacing:-1.5px;margin:6px 0 14px;background:linear-gradient(90deg,#fff,#9cc0ff);-webkit-background-clip:text;color:transparent}
#msgs{flex:1;overflow:auto;padding:10px 14px;display:flex;flex-direction:column;gap:4px;min-height:0}
.m{max-width:82%;padding:10px 14px;border-radius:22px;box-shadow:0 4px 14px rgba(0,10,70,.25);background:rgba(255,255,255,.12);align-self:flex-start;word-wrap:break-word;overflow-wrap:anywhere;animation:pop .35s var(--ease)}
@keyframes pop{from{transform:scale(.85);opacity:0}}
.m.me{align-self:flex-end;background:linear-gradient(135deg,#3b82ff,#1448e6);border-bottom-right-radius:6px}
.m:not(.me){border-bottom-left-radius:6px}
.m .nm{font-size:12.5px;font-weight:700;color:var(--sky);margin-bottom:2px}
.m .t{font-size:10.5px;opacity:.6;text-align:right;margin-top:3px}
.m a{color:#fff;text-decoration:underline}.mt{color:#bfe0ff;font-weight:700}
.m img,.m video{max-width:100%;border-radius:14px;display:block}
.fl{display:flex;gap:10px;align-items:center;min-width:180px}
.card{margin-top:6px;padding:8px 10px;border-radius:12px;background:rgba(0,0,0,.2);font-size:12.5px;display:flex;gap:8px;align-items:center}
.opt{position:relative;overflow:hidden;border-radius:12px;background:rgba(0,0,0,.22);padding:10px 12px;margin-top:6px;display:flex;justify-content:space-between;width:100%;text-align:left}
.opt i{position:absolute;left:0;top:0;bottom:0;background:rgba(108,155,255,.45);transition:width .6s var(--ease)}
.opt span{position:relative}.opt.mine{outline:2px solid #fff}
#comp{display:flex;gap:8px;align-items:center;margin:4px 10px calc(10px + env(safe-area-inset-bottom));padding:7px;border-radius:32px}
#comp input{flex:1;height:46px;border:0;background:none;padding:0 8px;outline:0;min-width:0}
.sugg{display:flex;gap:6px;padding:0 12px 6px;overflow-x:auto}
.sugg button{padding:6px 12px;border-radius:14px;background:rgba(255,255,255,.14);white-space:nowrap;font-weight:600}
.menu{position:absolute;bottom:72px;left:12px;border-radius:22px;padding:6px;z-index:6;min-width:200px}
.menu button{display:flex;gap:12px;align-items:center;width:100%;padding:12px 14px;border-radius:16px;font-weight:600}
#toast{position:fixed;top:calc(16px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:30;padding:12px 18px;border-radius:18px;max-width:88%;text-align:center;animation:in .3s var(--ease)}
.lbl{font-weight:700;margin:18px 0 6px}
.cap{display:flex;gap:10px;align-items:center;margin-bottom:12px}.cap img{border-radius:12px;height:54px}
.err{color:#ffb4b4;font-size:13px;min-height:18px;margin:2px 0 10px}
.hero{display:flex;flex-direction:column;align-items:center;text-align:center;justify-content:center;flex:1;padding:30px}
.logo{width:120px;height:120px;border-radius:38px;display:grid;place-items:center;margin-bottom:24px;box-shadow:0 0 70px rgba(60,130,255,.55)}.logo svg{width:62%;height:auto}
.fi{display:flex;align-items:center;gap:12px;height:58px;padding:0 18px;border-radius:20px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);margin-bottom:12px;color:var(--mist);transition:border .2s,background .2s}.fi:focus-within{border-color:var(--sky);background:rgba(255,255,255,.13);color:#fff}.fi input{flex:1;min-width:0;height:100%;border:0;background:none;outline:0;color:#fff;padding:0}
.pillc{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:99px;font-weight:600;font-size:13px}.pillc .ic{width:16px;height:16px}
.ttl{font-size:26px;font-weight:800;letter-spacing:-.8px;background:linear-gradient(90deg,#fff,#9cc0ff);-webkit-background-clip:text;color:transparent}.iconb{position:relative}
.rw{width:calc(100% - 28px);margin:0 14px 8px;border-radius:22px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09)}
.small{font-size:11.5px;color:var(--mist);text-align:center;padding:10px 22px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style></head>
<body data-g="mid">
<div id="bg"></div><div class="blob b1"></div><div class="blob b2"></div>
<svg width="0" height="0" style="position:absolute"><defs>
<symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/></symbol>
<symbol id="i-more" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></symbol>
<symbol id="i-clip" viewBox="0 0 24 24"><path d="M20 11.5 12 19.5a5 5 0 0 1-7-7l8.5-8.5a3.5 3.5 0 0 1 5 5L10 17.5a2 2 0 0 1-3-3L15 6.5"/></symbol>
<symbol id="i-image" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-9 9"/></symbol>
<symbol id="i-poll" viewBox="0 0 24 24"><path d="M5 20V10M12 20V4M19 20v-7"/></symbol>
<symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/></symbol>
<symbol id="i-back" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></symbol>
<symbol id="i-gear" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></symbol>
<symbol id="i-video" viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3z"/></symbol>
<symbol id="i-uplus" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-at" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7"/></symbol>
<symbol id="i-file" viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></symbol>
<symbol id="i-out" viewBox="0 0 24 24"><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 8l4 4-4 4M19 12H9"/></symbol>
<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></symbol>
<symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></symbol><symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol><symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></symbol><symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol>
<symbol id="i-mega" viewBox="0 0 24 24"><path d="M4 10v4h3l7 4V6L7 10zM18 9a4 4 0 0 1 0 6"/></symbol>
</defs></svg>
<div id="app"></div>
<script>
const SERVER='__SERVER__',GCID='__GCID__';
const S={tok:localStorage.tok||'',me:null,tab:'home',chats:[],friends:[],reqs:[],cur:null,chat:null,last:0,cursor:+localStorage.cursor||0,notes:JSON.parse(localStorage.notes||'[]')};
const $=s=>document.querySelector(s),A=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="ic"><use href="#i-${n}"/></svg>`;
const mark='<svg viewBox="230 230 800 560"><path fill="#fff" d="M283 465 960 255Q1000 248 1003 285L862 742Q845 768 810 755L655 652 585 607 845 355 458 558 275 515Q245 500 258 478Q265 470 283 465Z"/><path fill="#6c9bff" d="M458 558 845 355 585 607 525 748Q515 752 512 742Z"/><path fill="#8fb3ff" d="M585 607 655 652 528 748Z"/></svg>';
function glass(g){S.glass=g;localStorage.glass=g;document.body.dataset.g=g}
glass(localStorage.glass||((navigator.deviceMemory||4)<=2||(navigator.hardwareConcurrency||4)<=4?'low':(navigator.deviceMemory||4)>=6&&(navigator.hardwareConcurrency||4)>=8?'high':'mid'));
function toast(m){$('#toast')?.remove();const t=document.createElement('div');t.id='toast';t.className='glass';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),3200)}
async function api(p,b){let r;try{r=await fetch(SERVER+p,{method:b?'POST':'GET',headers:{'Content-Type':'application/json',Authorization:'Bearer '+S.tok},body:b?JSON.stringify(b):undefined})}catch{throw new Error("Can't reach the Telex server. Check that it is running.")}const j=await r.json().catch(()=>({}));if(!r.ok){if(r.status===401&&S.tok&&p!=='/api/login')logout();throw new Error(j.error||'Cannot reach the Telex server.')}return j}
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return h};
const av=(n,sz=48)=>{const h=hue(n);return `<div class="av" style="--c1:hsl(${h} 85% 58%);--c2:hsl(${(h+50)%360} 85% 42%);width:${sz}px;height:${sz}px">${esc((n||'?')[0].toUpperCase())}</div>`};
const ago=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString([],{month:'short',day:'numeric'})};
const prev=l=>!l?'No messages yet':({file:'File: ',media:'Media: ',poll:'Poll: '}[l.kind]||'')+(l.kind==='file'||l.kind==='media'?JSON.parse(l.data||'{}').name||'':l.body);
function sheet(html){const b=document.createElement('div');b.className='sheetbg';b.innerHTML=`<div class="sheet glass">${html}</div>`;b.onclick=e=>{if(e.target===b)b.remove()};document.body.append(b);return b}
const logout=()=>{localStorage.removeItem('tok');S.tok='';clearInterval(S.t1);clearInterval(S.t2);intro()};

/* ---------- onboarding ---------- */
function intro(){
 if(localStorage.seen)return auth('login');
 A.innerHTML=`<div class="screen"><div class="hero"><div class="logo glass">${mark}</div><h1 style="font-size:44px">Say it with Telex.</h1><p class="mu" style="max-width:290px;line-height:1.5;margin:0 0 20px">Fast messaging with no phone number and no SIM.</p><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><span class="glass pillc">${ic('users')}Groups</span><span class="glass pillc">${ic('poll')}Polls</span><span class="glass pillc">${ic('layers')}Liquid Glass</span></div></div>
 <div style="padding:22px"><button class="btn white" id="go">Get started</button><div class="small">Telex is in beta and is not affiliated with Telegram.</div></div></div>`;
 $('#go').onclick=()=>{localStorage.seen=1;auth('signup')};
}
async function auth(mode){
 const signup=mode==='signup';
 A.innerHTML=`<div class="screen"><div class="pad" style="padding-top:34px">
 <div style="display:flex;align-items:center;gap:12px;margin-bottom:26px"><div class="logo glass" style="width:54px;height:54px;border-radius:19px;margin:0">${mark}</div><h2 style="font-size:24px">Telex</h2></div>
 <h1>${signup?'Create your account':'Welcome back'}</h1><p class="mu" style="margin:0 0 18px">${signup?'No phone number needed.':'Sign in to continue.'}</p>
 <div class="seg glass" id="md"><button class="${signup?'':'on'}" data-m="login">Sign in</button><button class="${signup?'on':''}" data-m="signup">Create account</button></div>
 ${signup?`<label class="fi">${ic('mail')}<input id="email" type="email" placeholder="Gmail address" autocomplete="email"></label>
 <label class="fi">${ic('at')}<input id="un" placeholder="Username" autocapitalize="none"></label>
 <label class="fi">${ic('user')}<input id="nm" placeholder="Name (not your full name)" maxlength="20"></label>`:`<label class="fi">${ic('user')}<input id="id" placeholder="Email or username" autocapitalize="none"></label>`}
 <label class="fi">${ic('lock')}<input id="pw" type="password" placeholder="Password"><button type="button" id="ey" style="color:var(--mist);display:grid">${ic('eye')}</button></label>
 <div class="err" id="er"></div>
 <button class="btn" id="ok">${signup?'Create account':'Sign in'}</button>
 <div class="small">Telex is in beta and is not affiliated with Telegram.</div></div></div>`;
 const er=m=>$('#er').textContent=m;
 $('#md').onclick=e=>{const b=e.target.closest('button');if(b&&!b.classList.contains('on'))auth(b.dataset.m)};
 $('#ey').onclick=()=>{const p=$('#pw');p.type=p.type==='password'?'text':'password'};
 A.onkeydown=e=>{if(e.key==='Enter')$('#ok').click()};
 $('#ok').onclick=async()=>{er('');const b=$('#ok'),t=b.textContent;b.disabled=true;b.textContent='Please wait...';
  try{done(await api(signup?'/api/signup':'/api/login',signup?{email:$('#email').value,username:$('#un').value,name:$('#nm').value,password:$('#pw').value}:{id:$('#id').value,password:$('#pw').value}))}
  catch(e){er(e.message)}b.disabled=false;b.textContent=t};
}
function done(r){S.tok=localStorage.tok=r.token;S.me=r.user;r.user.birthday?main():birthday()}
function birthday(){
 const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],y0=new Date().getFullYear()-13,B={m:5,d:15,y:y0-12};
 A.innerHTML=`<div class="screen"><div class="pad"><h1 style="margin-top:30px">When is your birthday?</h1><p class="mu" style="margin:0 0 14px">Only used to confirm your age.</p>
 <div class="big" id="show"></div><div class="lbl">Month</div><div class="chips" id="mo"></div>
 <div class="lbl">Day</div><div class="scr" id="dy"></div><div class="lbl">Year</div><div class="scr" id="yr"></div><div class="err" id="er"></div></div>
 <div style="padding:0 22px 22px"><button class="btn" id="ok">Done</button></div></div>`;
 const paint=()=>{$('#show').textContent=`${B.d} ${M[B.m]} ${B.y}`;
  $('#mo').innerHTML=M.map((m,i)=>`<button class="chip ${i===B.m?'on':''}" data-m="${i}">${m}</button>`).join('');
  $('#dy').innerHTML=Array.from({length:31},(_,i)=>`<button class="chip ${i+1===B.d?'on':''}" data-d="${i+1}">${i+1}</button>`).join('');
  $('#yr').innerHTML=Array.from({length:90},(_,i)=>`<button class="chip ${y0-i===B.y?'on':''}" data-y="${y0-i}">${y0-i}</button>`).join('')};
 paint();A.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const sx=$('#yr').scrollLeft,sd=$('#dy').scrollLeft;if(b.dataset.m)B.m=+b.dataset.m;if(b.dataset.d)B.d=+b.dataset.d;if(b.dataset.y)B.y=+b.dataset.y;paint();$('#yr').scrollLeft=sx;$('#dy').scrollLeft=sd};
 $('#yr').children[12].scrollIntoView({inline:'center'});
 $('#ok').onclick=async()=>{const dt=new Date(B.y,B.m,B.d);if(dt.getMonth()!==B.m)return $('#er').textContent='That date does not exist.';
  try{await api('/api/birthday',{birthday:`${B.y}-${String(B.m+1).padStart(2,'0')}-${String(B.d).padStart(2,'0')}`});S.me.birthday=1;A.onclick=null;main()}catch(e){$('#er').textContent=e.message}};
}

/* ---------- main shell ---------- */
async function main(){
 S.cur=null;clearInterval(S.t3);
 A.innerHTML=`<div class="screen"><div id="body"></div></div><div id="tabs" class="glass"></div>`;
 try{await sync(true)}catch{}
 tabs();paintTab();clearInterval(S.t1);clearInterval(S.t2);
 S.t1=setInterval(()=>{if(!S.cur)sync().then(paintTab,()=>{})},5000);S.t2=setInterval(notify,4000);notify();
 const LN=window.Capacitor?.Plugins?.LocalNotifications;LN?.requestPermissions?.().catch(()=>{});
}
async function sync(first){const r=await api('/api/sync');Object.assign(S,{chats:r.chats,friends:r.friends,reqs:r.reqs});if(!localStorage.cursor||first&&!S.cursor){S.cursor=r.cursor;localStorage.cursor=r.cursor}}
function tabs(){const T=[['home','chat','Chats'],['calls','phone','Calls'],['friends','users','Friends'],['more','more','More']];
 $('#tabs').style.setProperty('--i',T.findIndex(t=>t[0]===S.tab));$('#tabs').innerHTML=T.map(t=>`<button data-t="${t[0]}" class="${S.tab===t[0]?'on':''}">${ic(t[1])}${t[2]}${t[0]==='friends'&&S.reqs.length?`<span class="badge" style="position:absolute;top:4px;right:18px;min-width:18px;height:18px;background:#ff5d7a;color:#fff">${S.reqs.length}</span>`:''}</button>`).join('');
 $('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){S.tab=b.dataset.t;tabs();paintTab(true)}}}
function paintTab(force){
 const B=$('#body');if(!B||S.cur)return;
 if(S.tab==='home'){
  const q=($('#q')?.value||'').toLowerCase();
  if(force||!$('#cl')){B.innerHTML=`<div class="top">${av(S.me.name,42)}<h2 class="ttl">Telex</h2><button class="iconb glass" id="bell">${ic('bell')}${S.notes.some(n=>!n.r)?'<i style="position:absolute;top:9px;right:10px;width:9px;height:9px;border-radius:50%;background:#ff5d7a"></i>':''}</button></div>
  <div style="padding:0 18px 8px"><label class="fld glass" style="display:flex;align-items:center;gap:10px;padding-left:16px;border-radius:18px;margin:0">${ic('search')}<input id="q" placeholder="Search" style="background:none;border:0;height:48px;outline:0;flex:1;min-width:0"></label></div><div id="cl"></div><button class="fab" id="plus">${ic('plus')}</button>`;
  $('#q').oninput=()=>paintTab();$('#bell').onclick=notesSheet;$('#plus').onclick=createSheet}
  const L=S.chats.filter(c=>(c.title||'').toLowerCase().includes($('#q').value.toLowerCase()));
  $('#cl').innerHTML=L.length?L.map(c=>`<button class="row rw" data-c="${c.id}">${c.type==='dm'?av(c.title):`<div class="av" style="--c1:#3b82ff;--c2:#0b2bb8">${ic(c.type==='channel'?'mega':'users')}</div>`}<div class="mid"><b>${esc(c.title)}${c.type!=='dm'&&c.role!=='member'?`<span class="tag">${esc(c.role)}</span>`:''}</b><div class="pv">${c.last&&c.type!=='dm'?esc(c.last.name)+': ':''}${esc(prev(c.last))}</div></div><div style="text-align:right"><div class="mu sm">${c.last?ago(c.last.ts):''}</div>${c.unread?`<span class="badge" style="margin:4px 0 0 auto">${c.unread}</span>`:''}</div></button>`).join(''):`<div class="hero" style="padding-top:80px"><p class="mu">No chats yet. Add a friend or tap + to start a group.</p></div>`;
  $('#cl').onclick=e=>{const b=e.target.closest('.row');if(b)openChat(+b.dataset.c)};
 }
 if(S.tab==='calls'){B.innerHTML=`<div class="top"><h2>Calls</h2></div><div style="padding:0 18px"><div class="glass" style="border-radius:22px;padding:16px;margin-bottom:10px"><b>Calls are in beta</b><div class="mu sm" style="margin-top:4px">Voice and video calls arrive in an upcoming beta. Groups can already allow or block them in Manage.</div></div></div>
  ${S.friends.map(f=>`<div class="row">${av(f.name)}<div class="mid"><b>${esc(f.name)}</b><div class="pv">@${esc(f.username)}</div></div><button class="iconb glass" data-x>${ic('phone')}</button><button class="iconb glass" data-x>${ic('video')}</button></div>`).join('')}`;
  B.onclick=e=>{if(e.target.closest('[data-x]'))toast('Calls ship in an upcoming beta.')}}
 if(S.tab==='friends'){
  if(force||!$('#fl')){B.innerHTML=`<div class="top"><h2>Friends</h2></div><div style="padding:0 18px;display:flex;gap:10px"><label class="fld" style="flex:1;margin:0"><input id="fu" placeholder="Add by username" autocapitalize="none"></label><button class="iconb glass" id="fa" style="width:54px;height:54px;border-radius:18px">${ic('uplus')}</button></div><div id="fl"></div>`;
   $('#fa').onclick=async()=>{try{const r=await api('/api/friend/add',{username:$('#fu').value});$('#fu').value='';toast(r.msg);await sync();paintTab()}catch(e){toast(e.message)}}}
  $('#fl').innerHTML=(S.reqs.length?`<div class="lbl" style="padding:0 18px">Requests</div>`+S.reqs.map(f=>`<div class="row">${av(f.name)}<div class="mid"><b>${esc(f.name)}</b><div class="pv">@${esc(f.username)}</div></div><button class="iconb glass" data-a="${f.id}">${ic('check')}</button><button class="iconb glass" data-d="${f.id}">${ic('x')}</button></div>`).join(''):'')+
  `<div class="lbl" style="padding:0 18px">Your friends</div>`+(S.friends.length?S.friends.map(f=>`<button class="row" data-f="${f.id}">${av(f.name)}<div class="mid"><b>${esc(f.name)}</b><div class="pv">@${esc(f.username)}</div></div>${ic('chat')}</button>`).join(''):'<div class="mu" style="padding:6px 18px">Add someone by their username.</div>');
  $('#fl').onclick=async e=>{const a=e.target.closest('[data-a]'),d=e.target.closest('[data-d]'),f=e.target.closest('[data-f]');
   try{if(a){await api('/api/friend/accept',{id:+a.dataset.a});await sync();tabs();paintTab()}else if(d){await api('/api/friend/decline',{id:+d.dataset.d});await sync();tabs();paintTab()}else if(f){await sync();const c=S.chats.find(c=>c.peer?.id==f.dataset.f);c&&openChat(c.id)}}catch(e){toast(e.message)}}}
 if(S.tab==='more'){const g=S.glass;B.innerHTML=`<div class="top"><h2>More</h2></div><div style="padding:0 18px"><div class="glass" style="border-radius:26px;padding:18px;display:flex;gap:14px;align-items:center">${av(S.me.name,60)}<div><b style="font-size:18px">${esc(S.me.name)}</b><div class="mu">@${esc(S.me.username)}</div><div class="mu sm">${esc(S.me.email)}</div></div></div>
  <div class="lbl">Liquid Glass</div><div class="mu sm">Pick what your phone handles smoothly.</div><div class="seg glass" id="gs">${['low','mid','high'].map(x=>`<button data-g="${x}" class="${g===x?'on':''}">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}</div>
  <button class="row glass" style="border-radius:20px;margin-bottom:10px" id="nb">${ic('bell')}<div class="mid"><b>Notifications</b></div></button>
  <button class="row glass" style="border-radius:20px;margin-bottom:10px" id="lo">${ic('out')}<div class="mid"><b>Sign out</b></div></button>
  <div class="glass" style="border-radius:20px;padding:16px"><b>Telex Beta</b><div class="mu sm" style="margin-top:4px;line-height:1.5">Public release on December 15, 2026. Telex is not affiliated with Telegram.</div></div></div>`;
  $('#gs').onclick=e=>{const b=e.target.closest('button');if(b){glass(b.dataset.g);paintTab()}};$('#nb').onclick=notesSheet;$('#lo').onclick=logout;B.onclick=null}
}
function notesSheet(){S.notes.forEach(n=>n.r=1);localStorage.notes=JSON.stringify(S.notes);const s=sheet(`<h2 style="margin-bottom:12px">Notifications</h2>${S.notes.length?S.notes.map(n=>`<div class="row" style="padding:10px 0">${ic('at')}<div class="mid"><b>${esc(n.name)} mentioned you in ${esc(n.title)}</b><div class="pv">${esc(n.body)}</div></div></div>`).join(''):'<p class="mu">Mentions show up here, even if you were away.</p>'}`);paintTab(true)}
function createSheet(){
 let type='group';const sel=new Set();
 const s=sheet(`<h2>Create</h2><div class="seg" id="ty">${[['group','Group'],['community','Community'],['channel','Channel']].map(t=>`<button data-t="${t[0]}" class="${t[0]===type?'on':''}">${t[1]}</button>`).join('')}</div>
 <label class="fld"><input id="tt" placeholder="Name" maxlength="40"></label><div class="mu sm" style="margin-bottom:6px">Add friends</div>
 <div style="max-height:200px;overflow:auto">${S.friends.map(f=>`<button class="row" style="padding:8px 0" data-f="${f.id}">${av(f.name,38)}<div class="mid"><b>${esc(f.name)}</b></div><span class="sw" style="width:44px;height:26px"></span></button>`).join('')||'<div class="mu sm">You can add people later.</div>'}</div>
 <button class="btn" id="mk" style="margin-top:14px">Create</button>`);
 s.onclick=async e=>{const t=e.target.closest('#ty button'),f=e.target.closest('[data-f]');
  if(t){type=t.dataset.t;s.querySelectorAll('#ty button').forEach(b=>b.classList.toggle('on',b===t))}
  if(f){const id=+f.dataset.f;sel.has(id)?sel.delete(id):sel.add(id);f.querySelector('.sw').classList.toggle('on')}
  if(e.target.closest('#mk')){try{const r=await api('/api/chat/create',{type,title:$('#tt').value,members:[...sel]});s.remove();await sync();openChat(r.id)}catch(x){toast(x.message)}}
  if(e.target===s)s.remove()}
}

/* ---------- chat ---------- */
async function openChat(id){
 S.cur=id;S.last=0;S.chat=null;clearInterval(S.t3);
 A.innerHTML=`<div class="screen"><div class="top glass" style="border-radius:0 0 26px 26px;border-top:0"><button class="iconb" id="bk">${ic('back')}</button><div id="hd" style="flex:1;min-width:0"></div><button class="iconb" id="cl1">${ic('phone')}</button><button class="iconb" id="cl2">${ic('video')}</button><button class="iconb" id="mg" hidden>${ic('gear')}</button></div>
 <div id="msgs"></div><div class="sugg" id="sg"></div><div id="comp" class="glass"></div></div>`;
 $('#bk').onclick=()=>{clearInterval(S.t3);S.cur=null;main()};
 $('#cl1').onclick=$('#cl2').onclick=()=>S.chat.settings.calls||S.chat.role!=='member'?toast('Calls ship in an upcoming beta.'):toast('Calls are disabled in this chat.');
 $('#mg').onclick=manage;
 await poll(true);S.t3=setInterval(()=>poll(),3000);
}
const isMgr=()=>['owner','admin'].includes(S.chat?.role);
async function poll(first){
 try{const r=await api(`/api/chat/${S.cur}?after=${S.last}${first?'&members=1':''}`);if(!S.cur)return;
  S.chat=r.chat;if(r.members)S.members=r.members;
  $('#hd').innerHTML=`<b style="font-size:17px">${esc(r.chat.title)}</b><div class="mu sm">${r.chat.type==='dm'?'Direct chat':r.chat.type}${r.members?' · '+r.members.length+' members':''}</div>`;
  $('#mg').hidden=!isMgr();
  const M=$('#msgs'),near=M.scrollHeight-M.scrollTop-M.clientHeight<140||first;
  for(const m of r.msgs){S.last=Math.max(S.last,m.id);M.insertAdjacentHTML('beforeend',bubble(m,r.chat))}
  for(const id in r.polls)drawPoll(id,r.polls[id]);
  if(near&&(r.msgs.length||first))M.scrollTop=M.scrollHeight;
  comp()}catch(e){if(first)toast(e.message)}
}
function lk(t){return esc(t).replace(/(https?:\/\/[^\s<]+|www\.[^\s<]+)/g,u=>`<a href="${u.startsWith('www')?'https://'+u:u}" target="_blank" rel="noopener">${u}</a>`).replace(/@(\w+)/g,'<span class="mt">@$1</span>')}
function bubble(m,c){
 const me=m.user===S.me.id,d=m.data?JSON.parse(m.data):null,url=`${SERVER}/api/file/${m.id}?t=${S.tok}`;let h='';
 if(m.kind==='text'){h=lk(m.body);const u=/https?:\/\/([^\s/]+)[^\s]*/i.exec(m.body);
  if(u){h+=/\.(png|jpe?g|gif|webp)(\?|$)/i.test(u[0])?`<img src="${esc(u[0])}" loading="lazy">`:`<div class="card">${ic('link')}<span>${esc(u[1])}</span></div>`}}
 else if(m.kind==='media')h=(d.mime.startsWith('video')?`<video src="${url}" controls playsinline></video>`:`<img src="${url}" loading="lazy">`);
 else if(m.kind==='file')h=`<a class="fl" href="${url}" download="${esc(d.name)}" target="_blank">${ic('file')}<span><b>${esc(d.name)}</b><br><small>${(d.size/1024).toFixed(0)} KB</small></span></a>`;
 else if(m.kind==='poll')h=`<b>${esc(m.body)}</b><div id="poll-${m.id}">${d.map((o,i)=>`<div class="opt"><span>${esc(o)}</span><span>0%</span></div>`).join('')}</div>`;
 return `<div class="m ${me?'me':''}" id="m${m.id}">${!me&&c.type!=='dm'?`<div class="nm">${esc(m.name)}</div>`:''}${h}<div class="t">${ago(m.ts)}</div></div>`}
function drawPoll(id,p){const el=$('#poll-'+id);if(!el)return;const msgEl=el.closest('.m');const opts=el.dataset.o?JSON.parse(el.dataset.o):null;
 if(!el._o){el._o=[...el.querySelectorAll('.opt span:first-child')].map(s=>s.textContent)}
 const tot=p.counts.reduce((a,c)=>a+c.n,0);
 el.innerHTML=el._o.map((o,i)=>{const n=p.counts.find(c=>c.opt===i)?.n||0,pc=tot?Math.round(n/tot*100):0;return `<button class="opt ${p.mine===i?'mine':''}" data-v="${i}"><i style="width:${pc}%"></i><span>${esc(o)}</span><span>${pc}%</span></button>`}).join('');
 el.onclick=async e=>{const b=e.target.closest('[data-v]');if(!b)return;try{await api('/api/vote',{msg:+id,opt:+b.dataset.v});poll()}catch(x){toast(x.message)}}}
function comp(){
 const c=S.chat,priv=c.role!=='member',s=c.settings,C=$('#comp');if(C.dataset.k===`${c.role}${c.muted}${JSON.stringify(s)}`)return;C.dataset.k=`${c.role}${c.muted}${JSON.stringify(s)}`;
 if(c.muted||(!s.chat&&!priv)){C.innerHTML=`<div class="mu" style="text-align:center;width:100%;padding:10px">${c.muted?'You are muted in this chat.':'Chat is turned off for members.'}</div>`;return}
 const can={file:priv||s.files,media:priv||s.media,poll:isMgr()};
 C.innerHTML=`<button class="iconb glass" id="at">${ic('clip')}</button><input id="tx" placeholder="Message" autocomplete="off"><button class="iconb" id="sd" style="background:linear-gradient(135deg,#3b82ff,#1448e6);border-radius:50%">${ic('send')}</button><input type="file" id="fi" hidden><input type="file" id="mi" accept="image/*,video/*" hidden>`;
 const send=async(o)=>{try{await api(`/api/chat/${S.cur}/send`,o);poll()}catch(e){toast(e.message)}};
 const txt=async()=>{const v=$('#tx').value.trim();if(!v)return;$('#tx').value='';$('#sg').innerHTML='';await send({body:v})};
 $('#sd').onclick=txt;$('#tx').onkeydown=e=>{if(e.key==='Enter')txt()};
 $('#tx').oninput=()=>{const m=/@(\w*)$/.exec($('#tx').value);if(!m){$('#sg').innerHTML='';return}
  let L=(S.members||[]).map(x=>x.username);if(isMgr()||s.mentions){L.push('everyone');(S.members||[]).forEach(x=>x.role!=='member'&&L.push(x.role))}
  L=[...new Set(L)].filter(x=>x.toLowerCase().startsWith(m[1].toLowerCase())).slice(0,8);$('#sg').innerHTML=L.map(x=>`<button data-u="${esc(x)}">@${esc(x)}</button>`).join('')};
 $('#sg').onclick=e=>{const b=e.target.closest('[data-u]');if(b){$('#tx').value=$('#tx').value.replace(/@(\w*)$/,'@'+b.dataset.u+' ');$('#sg').innerHTML='';$('#tx').focus()}};
 const rd=(f,kind)=>{if(!f)return;if(f.size>10485760)return toast('Max file size is 10 MB.');const r=new FileReader();r.onload=()=>send({kind,body:f.name,name:f.name,file:r.result});r.readAsDataURL(f)};
 $('#fi').onchange=e=>rd(e.target.files[0],'file');$('#mi').onchange=e=>rd(e.target.files[0],'media');
 $('#at').onclick=()=>{if($('.menu')){$('.menu').remove();return}const m=document.createElement('div');m.className='menu glass';
  m.innerHTML=(can.file?`<button data-k="f">${ic('file')}File</button>`:'')+(can.media?`<button data-k="m">${ic('image')}Photo or video</button>`:'')+(can.poll?`<button data-k="p">${ic('poll')}Poll</button>`:'')||'<div class="mu sm" style="padding:12px">Uploads are off for members.</div>';
  m.onclick=e=>{const b=e.target.closest('[data-k]');m.remove();if(!b)return;b.dataset.k==='f'?$('#fi').click():b.dataset.k==='m'?$('#mi').click():pollSheet(send)};$('.screen').append(m)};
}
function pollSheet(send){
 const s=sheet(`<h2 style="margin-bottom:12px">New poll</h2><label class="fld"><input id="pq" placeholder="Question"></label>${[1,2,3,4,5].map(i=>`<label class="fld"><input class="po" placeholder="Option ${i}${i>2?' (optional)':''}"></label>`).join('')}<button class="btn" id="pk">Send poll</button>`);
 $('#pk').onclick=()=>{const o=[...s.querySelectorAll('.po')].map(i=>i.value.trim()).filter(Boolean);if(!$('#pq').value.trim()||o.length<2)return toast('Add a question and at least 2 options.');s.remove();send({kind:'poll',body:$('#pq').value,options:o})}}
async function manage(){
 const r=await api(`/api/chat/${S.cur}?after=999999999&members=1`);S.members=r.members;const c=r.chat,s=c.settings,own=c.role==='owner';
 const T=[['chat','Members can chat'],['files','Members can send files'],['media','Members can send photos and videos'],['calls','Members can call'],['links','Members can send links'],['mentions','Members can use @everyone and @roles']];
 const sh=sheet(`<h2>Manage ${esc(c.title)}</h2><div class="lbl">Permissions</div>${T.map(t=>`<button class="row" style="padding:10px 0" data-s="${t[0]}"><div class="mid">${t[1]}</div><span class="sw ${s[t[0]]?'on':''}"></span></button>`).join('')}
 <div class="lbl">Members</div>${S.members.map(m=>`<div class="row" style="padding:8px 0;flex-wrap:wrap" data-u="${m.id}">${av(m.name,38)}<div class="mid"><b>${esc(m.name)}</b><div class="pv">@${esc(m.username)}</div></div>${m.role==='owner'?'<span class="tag">owner</span>':`<input class="ro" value="${esc(m.role)}" style="width:96px;height:38px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);padding:0 10px"><button class="iconb glass" data-m="1" style="${m.muted?'background:#fff;color:#0b2bb8':''}">${ic('x')}</button>`}</div>`).join('')}
 <div class="mu sm" style="margin:6px 0 14px">Role names are yours: Admin, Special, VIP, anything. Admin can manage. Other roles bypass member limits. The x button mutes or unmutes.</div>
 <label class="fld" style="display:flex;gap:8px"><input id="au" placeholder="Add by username" style="flex:1;min-width:0"><button class="iconb glass" id="ab" style="width:54px;height:54px">${ic('uplus')}</button></label>
 <button class="btn ghost" id="lv">Leave chat</button>`);
 sh.onclick=async e=>{try{const st=e.target.closest('[data-s]'),mu=e.target.closest('[data-m]');
  if(st){const k=st.dataset.s;s[k]=s[k]?0:1;st.querySelector('.sw').classList.toggle('on');await api(`/api/chat/${S.cur}/settings`,{[k]:s[k]});$('#comp').dataset.k=''}
  if(mu){const id=+mu.closest('[data-u]').dataset.u,m=S.members.find(x=>x.id===id);m.muted=m.muted?0:1;await api(`/api/chat/${S.cur}/member`,{user:id,muted:m.muted});mu.style.cssText=m.muted?'background:#fff;color:#0b2bb8':''}
  if(e.target.closest('#ab')){await api(`/api/chat/${S.cur}/add`,{username:$('#au').value});sh.remove();toast('Member added.')}
  if(e.target.closest('#lv')){await api(`/api/chat/${S.cur}/leave`,{});sh.remove();await sync();main()}
  if(e.target===sh)sh.remove()}catch(x){toast(x.message)}};
 sh.onchange=async e=>{if(e.target.classList.contains('ro')){try{await api(`/api/chat/${S.cur}/member`,{user:+e.target.closest('[data-u]').dataset.u,role:e.target.value});toast('Role saved.')}catch(x){toast(x.message)}}}
}

/* ---------- notifications ---------- */
async function notify(){
 if(!S.tok)return;
 try{const r=await api('/api/notify?since='+S.cursor),LN=window.Capacitor?.Plugins?.LocalNotifications;
  for(const it of r.items){
   if(it.mention){S.notes.unshift({name:it.name,title:it.title,body:it.body,r:0});S.notes=S.notes.slice(0,50);localStorage.notes=JSON.stringify(S.notes)}
   if(S.cur===it.chat&&document.visibilityState==='visible')continue;
   const body=`${it.title}\n    ${it.name}\n        ${it.body}`;
   LN?LN.schedule({notifications:[{id:it.id,title:it.mention?'Telex - mentioned you':'Telex',body,largeBody:body,smallIcon:'ic_launcher'}]}).catch(()=>{}):0}
  S.cursor=r.last;localStorage.cursor=r.last;if(r.items.length&&!S.cur){sync().then(()=>{paintTab();tabs()},()=>{})}
 }catch{}
}
(async()=>{if(!S.tok)return intro();try{S.me=(await api('/api/me')).user;S.me.birthday?main():birthday()}catch{S.tok?intro():0}})();
</script></body></html>
