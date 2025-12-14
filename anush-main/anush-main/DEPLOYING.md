# Deploying to Netlify

This project is configured and ready for deployment on Netlify.

## Prerequisites

- **Netlify Account**: Sign up at [netlify.com](https://www.netlify.com).
- **GitHub Account**: Recommended for continuous deployment.

## Deployment Methods

### Option 1: Deploy via GitHub (Recommended)

This method ensures your site updates automatically whenever you push changes to GitHub.

1.  **Push your code to GitHub**:
    -   Initialize a git repository if you haven't: `git init`, `git add .`, `git commit -m "Initial commit"`
    -   Create a repository on GitHub.
    -   Push your code: `git remote add origin <your-repo-url>`, `git push -u origin main`

2.  **Connect to Netlify**:
    -   Log in to your Netlify dashboard.
    -   Click **"Add new site"** > **"Import from existing project"**.
    -   Select **GitHub**.
    -   Authorize Netlify to access your repositories and select your `anush-main` repo.

3.  **Configure Build Settings**:
    -   **Base directory**: `anush-main` (IMPORTANT: Verify this if your root is the outer folder).
    -   **Build command**: `npm run build`
    -   **Publish directory**: `.next` (Netlify's Next.js adapter usually handles this automatically, often leaving it blank is fine).
    -   The project includes a `netlify.toml` file which should automatically configure the `Next.js Runtime` plugin.

4.  **Click "Deploy Site"**.

### Option 2: Deploy manually via Netlify CLI

If you have the Netlify CLI installed:

1.  Open your terminal in the `anush-main` directory.
2.  Run:
    ```bash
    npm install netlify-cli -g
    netlify login
    netlify link
    netlify deploy --build --prod
    ```

## Post-Deployment Checks

-   **Runtime Check**: Since the project uses specific Node versions (v20+), ensure Netlify uses the correct version. The `netlify.toml` sets `NODE_VERSION = "20.9.0"`.
-   **Environment Variables**: If you add API keys later, remember to add them in **Site configuration > Environment variables**.
