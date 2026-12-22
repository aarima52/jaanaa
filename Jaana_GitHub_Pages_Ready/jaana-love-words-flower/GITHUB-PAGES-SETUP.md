# Publish Jaana on GitHub Pages (free)

This project is configured for a GitHub repository named **jaana-love-words**.

## Upload
1. Create a **public** GitHub repository named `jaana-love-words`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. Make sure the default branch is named `main`.

## Enable publishing
1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab. The workflow builds and publishes the site automatically.
4. When the workflow succeeds, visit:
   `https://YOUR-GITHUB-USERNAME.github.io/jaana-love-words/`

Every later push to `main` triggers a new deployment.

## Important
GitHub Pages sites are public. Anyone who has or discovers the link can view the site; this setup does not add a password or private access control.
