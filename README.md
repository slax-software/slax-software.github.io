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

## Preview locally

Open `index.html` directly, or serve the folder:

```powershell
npx serve website
```

## Publish

Push the contents of `website/` to the root of the `slax-software.github.io` repository's `main` branch. GitHub Pages builds the user site automatically.
