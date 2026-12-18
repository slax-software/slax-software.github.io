# Cutline Website

Live at **https://slax-software.github.io/**

The site is published from the [`slax-software.github.io`](https://github.com/slax-software/slax-software.github.io) repository. GitHub serves user sites from a repository named exactly `<username>.github.io`.

## Files

```text
website/
├── index.html
├── styles.css
└── assets/
    ├── cutline-icon.svg
    ├── cutline-ui.svg
    ├── feature-looks.svg
    ├── feature-timeline.svg
    ├── feature-export.svg
    └── github-banner.svg
```

All artwork is SVG so the site stays sharp and the repository stays text-friendly.

## Installer download

The **Download for Windows** button fetches `downloads/Cutline_0.4.0_x64-setup.exe.b64`, decodes it in the browser, and saves the original installer. The payload is a deployment artifact and is ignored by Git.

Generate it from a built installer:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/prepare-download.ps1 `
  -Installer "src-tauri/target/release/bundle/nsis/Cutline_0.4.0_x64-setup.exe"
```

## Preview locally

Open `index.html` directly, or serve the folder:

```powershell
npx serve website
```

## Publish

Push the contents of `website/` to the root of the `slax-software.github.io` repository's `main` branch. GitHub Pages builds the user site automatically.
