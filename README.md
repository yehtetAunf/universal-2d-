#  Universal 2D Starter V1

Mobile-first static prototype for Cloudflare Pages + GitHub.

## Deploy from phone
1. Create a private GitHub repository named `universal-2d`.
2. Upload `index.html` at the repository root (and optionally this README).
3. In Cloudflare dashboard, go to Workers & Pages > Create > Pages > Connect to Git.
4. Authorize GitHub and select the repository.
5. Set production branch `main`, no build command, output directory `/` (root), and deploy.

## Features
- Multiple independent apps
- Per-app editable round times
- Per-app, per-date 2D entries stored locally in browser
- Canvas result card preview and PNG export

## Important
This is a **local-only prototype**. No authentication, shared database, Telegram bot, or editable uploaded templates are implemented. Do not treat it as a secure staff application. Data is stored in browser localStorage and may be lost when browser data is cleared. Before production, add server-side authentication, roles, audit logs, D1 persistence, R2 asset storage, and Telegram account linking.
