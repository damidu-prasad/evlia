# EVLIA — Free Database (Supabase) & Permanent Preview Host (Vercel) Setup Guide

## 1. Free Cloud Database + Image Storage (Supabase — Takes 2 Minutes)
1. Go to https://supabase.com and sign in with GitHub / Google (Free tier — no card required).
2. Click **New Project**, name it `evlia`, pick **Singapore** region (fastest for Sri Lanka!).
3. Open **SQL Editor** in the left menu -> paste the entire contents of `supabase/schema.sql` -> click **Run**.
   - This creates your PostgreSQL tables **AND** the public `evlia-media` image storage bucket automatically!
4. Go to **Project Settings -> API** and copy:
   - **Project URL** -> `NEXT_PUBLIC_SUPABASE_URL`
   - **service_role secret** -> `SUPABASE_SERVICE_ROLE_KEY`

## 2. Free Permanent Client Hosting Link (Vercel — Takes 2 Minutes)
1. Push this folder to a GitHub repo (or run `npx vercel` directly from `d:\projects\evlia`!).
2. Go to https://vercel.com -> **Add New Project** -> Import your repo (or accept defaults in `npx vercel`).
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_STORAGE_BUCKET` = `evlia-media`
   - *(Optional)* `GEMINI_API_KEY` for live Gemini AI responses
4. Click **Deploy** -> You immediately get a permanent free HTTPS URL like `https://evlia-boutique.vercel.app` to share with your client!

## 3. Instant Temporary Demo Link Right From Your PC
Whenever your local server is running (`npm run start`), you can create an instant public HTTPS link in 5 seconds with:
```powershell
ssh -R 80:localhost:3000 nokey@localhost.run
```
