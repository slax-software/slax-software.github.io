# Cutline Website

A static landing page for Cutline. No build step and no external dependencies.

## Preview locally

Open `website/index.html` directly, or serve the folder:

```powershell
npx serve website
```

## Deploy with GitHub Pages

The repository includes `.github/workflows/pages.yml`, which uploads the `website/` folder as a Pages artifact.

1. Push the repository to GitHub.
2. Open the repository **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Run the **Deploy website** workflow, or push a change under `website/`.

GitHub Pages requires the repository to be public unless the account supports private Pages.

The page links to:

- `https://github.com/slax-software/cutline`
