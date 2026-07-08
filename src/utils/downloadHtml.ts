/**
 * Triggers a browser file download of the raw HTML signature content.
 */
export function downloadHtmlAsFile(htmlContent: string, filename: string = "signature.html"): void {
  try {
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Failed to download signature file:", error);
  }
}
