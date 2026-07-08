/**
 * Copies the raw HTML string to the user's system clipboard.
 */
export async function copyHtmlToClipboard(htmlContent: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(htmlContent);
    return true;
  } catch (error) {
    console.error("Failed to copy signature HTML:", error);
    return false;
  }
}
