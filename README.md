# Vocational Training Centres Website

This project is ready to be deployed to [Netlify](https://netlify.app) through GitHub.

## Deployment Steps

1.  **Push to GitHub**:
    -   Create a new repository on GitHub.
    -   Initialize your local project as a Git repository (if not already).
    -   Add your GitHub repository as a remote.
    -   Push your code to GitHub.

2.  **Connect to Netlify**:
    -   Log in to your [Netlify dashboard](https://app.netlify.com).
    -   Click **"Add new site"** and select **"Import from an existing project"**.
    -   Choose **GitHub** and authorize Netlify to access your repository.
    -   Select this repository.

3.  **Configure Build Settings**:
    -   Netlify should automatically detect the settings from `netlify.toml`:
        -   **Build command**: `npm run build`
        -   **Publish directory**: `dist`
    -   Click **"Deploy site"**.

4.  **Add Environment Variables**:
    -   Go to **Site settings > Environment variables**.
    -   Add `GEMINI_API_KEY` with your Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

## Project Structure

-   `src/App.tsx`: Main application code.
-   `netlify.toml`: Netlify deployment configuration.
-   `package.json`: Project dependencies and scripts.
