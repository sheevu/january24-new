<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1rtH1V1Z-2eNkYJ_bt0Gp7OVVhty40x4S

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set your API key(s) in `.env.local`:
   - `GEMINI_API_KEY` for the backend proxy (recommended for deployment)
   - `VITE_API_KEY` only if you want client-side generation or live audio in local dev
3. Run the app:
   `npm run dev`

Note: If you want to test the backend proxy locally without exposing the key to the browser, run `vercel dev` instead of `npm run dev`.

## Deploy to Vercel (secure API key)

1. Import the repo in Vercel.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Environment variables:
   - `GEMINI_API_KEY` (required)
   - `VITE_API_KEY` (optional, only needed for live audio in browser)
