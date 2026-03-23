# Medical Landing Page

This project is a modern, high-performance landing page built with React, Vite, and Tailwind CSS. It features a dark/light mode toggle, a revenue loss calculator, and AI-generated backgrounds.

## Deploying to Vercel

This project is fully configured and ready to be deployed to Vercel.

### Option 1: Deploy via GitHub (Recommended)
1. Export this project to GitHub using the **Export** option in the AI Studio settings menu.
2. Go to your [Vercel Dashboard](https://vercel.com/new) and click **Add New Project**.
3. Import the GitHub repository you just created.
4. **Crucial Step:** Before clicking Deploy, expand the **Environment Variables** section.
5. Add a new variable:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** *(Paste your Gemini API key here)*
6. Click **Deploy**. Vercel will automatically detect Vite and build your app.

### Option 2: Deploy via Vercel CLI
If you prefer using the command line:
1. Export the project as a ZIP file and extract it to your computer.
2. Install the Vercel CLI: `npm i -g vercel`
3. Run `vercel` in the project directory.
4. When prompted, set up the project and add the `GEMINI_API_KEY` environment variable using `vercel env add GEMINI_API_KEY`.
5. Run `vercel --prod` to deploy.

## Configuration Details
- **`vercel.json`**: Included to ensure proper client-side routing for Single Page Applications (SPA).
- **`vite.config.ts`**: Configured to securely inject the `GEMINI_API_KEY` during the Vercel build process.
