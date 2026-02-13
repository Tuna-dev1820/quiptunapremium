# Quiptuna — READY TO DEPLOY (Netlify + Decap CMS + Identity)

## Features
- Listings directory with search & filters
- Listing detail pages (photos + Call/WhatsApp buttons)
- Admin panel: /admin (Decap CMS)
- Netlify Identity + Git Gateway posting (form-based)
- Quiptuna logo + favicon already embedded

## Deploy to Netlify
1) Create a GitHub repo and push this folder
2) Netlify → Add new site → Import from Git → choose the repo
3) Build command: npm run build
4) Publish directory: dist

## Enable Admin posting (one-time)
Netlify → Identity → Enable Identity
Netlify → Identity → Services → Enable Git Gateway
Netlify → Identity → Invite users → invite your email

Then open: https://YOUR-SITE.netlify.app/admin/
