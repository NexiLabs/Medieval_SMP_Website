# Deployment Guide

The Medieval_SMP website is designed for deployment on Vercel.

## Requirements

- GitHub repository
- Vercel account
- Supabase project
- Environment variables

## Environment Variables

Add these in Vercel Project Settings:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

Optional future variables:

DISCORD_WEBHOOK_URL=
DISCORD_CLIENT_ID=
DISCORD_CLIENT_SECRET=

Deploy Steps

1. Push code to GitHub.


2. Import the repository into Vercel.


3. Add environment variables.


4. Deploy.


5. Add the Vercel URL to Discord OAuth redirects.


6. Add the Vercel URL to Supabase Auth redirects.



Local Development

npm install
npm run dev -- --webpack

Build

npm run build

Production Notes

Before public launch:

Disable local admin bypass

Test Discord OAuth

Confirm RLS policies

Add production redirect URLs

Check no secrets are committed EOF


cat > .env.example <<'EOF' NEXT_PUBLIC_SUPABASE_URL= NEXT_PUBLIC_SUPABASE_ANON_KEY=

Optional future values

DISCORD_WEBHOOK_URL= DISCORD_CLIENT_ID= DISCORD_CLIENT_SECRET= EOF

git add DATABASE.md API.md DEPLOYMENT.md .env.example git commit -m "Add database, API and deployment documentation" git push origin main
