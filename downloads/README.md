# Installer download payload

The website's **Download for Windows** buttons read a base64 installer payload from this folder, decode it in the browser, and save the original `.exe`.

The payload is a deployment artifact and is ignored by Git. Generate it from a built installer:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/prepare-download.ps1 `
  -Installer "src-tauri/target/release/bundle/nsis/Cutline_0.4.0_x64-setup.exe"
```

This writes:

```text
website/downloads/Cutline_0.4.0_x64-setup.exe.b64
```

Upload that file with the rest of the site. The button downloads it as:

```text
Cutline_0.4.0_x64-setup.exe
```

The current installer SHA-256 is:

```text
4633927D10724E6E28AC6366FE289D154B87C88181ED0D6968811F63AE99AB59
```
