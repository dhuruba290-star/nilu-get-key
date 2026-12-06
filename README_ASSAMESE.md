# NILU MODS Free Key Server — Netlify setup

## 1) GitHub / Netlify
1. এই ZIP extract কৰি project-টো GitHub repository-ত upload কৰা।
2. Netlify-ত **Add new project → Import an existing project** বাছনি কৰি repository connect কৰা।
3. Build command `npm run build` আৰু Publish directory `public` ৰাখা।

## 2) Environment variables
Netlify dashboard → Site configuration → Environment variables-ত এই দুটা variable যোগ কৰা:

- `ADMIN_PASSWORD` = নিজৰ নতুন admin password
- `SESSION_SECRET` = দীঘল random secret (কমেও 32 characters)

**সুৰক্ষা:** Chat-ত দিয়া password-টো প্ৰকাশ হৈ গৈছে, সেয়ে deploy কৰাৰ আগতে নতুন password ব্যৱহাৰ কৰা। `ADMIN_PASSWORD` কেতিয়াও HTML/JavaScript-ত নাৰাখিবা।

## 3) Deploy
1. `npm install` locally চলোৱা বা Netlify-ৰ build-ত dependency install হ'বলৈ দিয়া।
2. Deploy site-টো publish কৰা।
3. Site URL-ত `/` খুলিলে Free Key page, `/admin.html` খুলিলে Admin panel পাবা।

## 4) API
- `GET /.netlify/functions/get-key` — নতুন 24-hour key তৈয়াৰ কৰে।
- `POST /.netlify/functions/verify-key` body: `{"key":"NILU-..."}`
- `POST /.netlify/functions/admin-login` body: `{"password":"..."}`
- `GET /.netlify/functions/admin-keys` — `Authorization: Bearer <token>` লাগে।
- `POST /.netlify/functions/admin-keys` body: `{"key":"NILU-...","action":"revoke"}` আৰু admin token লাগে।

## Important
- Key data Netlify Blobs-ত সংৰক্ষণ হয়; function আৰু Blobs-ৰ বাবে Netlify deploy environment লাগে।
- Free key endpoint public; production-ত abuse/rate-limit protection যোগ কৰা উচিত।
- এই starter-টো সাধাৰণ app/key access control-ৰ বাবে। কোনো third-party app-ৰ paid access, license বা security bypass কৰিবলৈ ব্যৱহাৰ নকৰিবা।
