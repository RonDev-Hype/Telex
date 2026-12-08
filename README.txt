TELEX (beta) - not affiliated with Telegram.

1. SERVER (stores all data in a local SQLite file, no Firebase/Supabase)
   Needs Node 22.13+. Run:  node server.js
   Env: PORT (3000), DB (telex.db), GOOGLE_CLIENT_ID, APK_URL, SUPPORT_EMAIL
   Host it anywhere with a public URL (VPS, Render, Railway). The same server
   also serves the download website (site.html) at "/".
   Keep telex.db on a persistent disk.

2. APK (GitHub Actions)
   Push this folder to a GitHub repo. In Settings > Secrets and variables >
   Actions > Variables add:
     TELEX_SERVER      e.g. https://telex.yourdomain.com
     GOOGLE_CLIENT_ID  (optional, for Continue with Google)
   The workflow builds telex.apk, attaches it to the run and to the "beta"
   release, and writes a success/failure summary.

Files are flat on purpose: the workflow builds the Android project itself.
The only folder is .github/workflows because GitHub requires it there.
