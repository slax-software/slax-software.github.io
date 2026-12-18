const buttons = document.querySelectorAll("[data-installer-url]");

for (const button of buttons) {
  button.addEventListener("click", async () => {
    if (button.disabled) return;
    const label = button.querySelector("[data-download-label]");
    const original = label ? label.textContent : "";
    button.disabled = true;
    if (label) label.textContent = "Preparing installer…";

    try {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const response = await fetch(button.dataset.installerUrl, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const encoded = (await response.text()).trim();
      const binary = atob(encoded);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) {
        bytes[index] = binary.charCodeAt(index);
      }
      const blob = new Blob([bytes], {
        type: "application/vnd.microsoft.portable-executable",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = button.dataset.installerName || "Cutline-setup.exe";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 15_000);
      if (label) label.textContent = "Download started";
    } catch {
      if (label) label.textContent = "Download unavailable";
    } finally {
      button.disabled = false;
      window.setTimeout(() => {
        if (label) label.textContent = original;
      }, 4_000);
    }
  });
}
