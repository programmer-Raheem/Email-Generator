/**
 * Signature Image Generator
 * Automatically generates a transparent PNG image from signature text
 * using Charlotte Veronica Script font
 */

export interface SignatureImageOptions {
  text: string;
  fontFamily?: string;
  fontSize?: number;
  color?: string;
  backgroundColor?: string;
}

/**
 * Generate a high-quality signature image from text
 * @param options - Configuration for signature generation
 * @returns Promise<Blob> - PNG image blob ready for upload
 */
export async function generateSignatureImage(
  options: SignatureImageOptions
): Promise<Blob> {
  const {
    text,
    fontFamily = "'Charlotte Veronica Script', 'Great Vibes', cursive",
    fontSize = 96, // High resolution for quality
    color = "#353a3d",
    backgroundColor = "transparent",
  } = options;

  // Validate input
  if (!text || text.trim().length === 0) {
    throw new Error("Signature text cannot be empty");
  }

  return new Promise((resolve, reject) => {
    try {
      // Create offscreen canvas for high-quality rendering
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { alpha: true });

      if (!ctx) {
        throw new Error("Could not get canvas context");
      }

      // Set font properties for measurement
      ctx.font = `${fontSize}px ${fontFamily}`;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";

      // Measure text dimensions
      const metrics = ctx.measureText(text);
      const textWidth = Math.ceil(metrics.width);
      
      // Calculate text height (more accurate)
      const textHeight = Math.ceil(
        metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent
      );

      // Add padding for better appearance
      const paddingX = 10;
      const paddingY = 10;

      // Set canvas size to fit text with padding
      canvas.width = textWidth + paddingX * 2;
      canvas.height = textHeight + paddingY * 2;

      // Re-apply font after canvas resize (canvas resets context)
      ctx.font = `${fontSize}px ${fontFamily}`;
      ctx.textBaseline = "top";
      ctx.textAlign = "left";

      // Set text rendering quality
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Draw transparent background
      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Draw text with anti-aliasing
      ctx.fillStyle = color;
      ctx.fillText(text, paddingX, paddingY);

      // Convert canvas to blob (PNG format)
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("Failed to generate image blob"));
            return;
          }
          resolve(blob);
        },
        "image/png",
        1.0 // Maximum quality
      );
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Calculate optimal font size based on desired height
 * @param text - Signature text
 * @param targetHeight - Target height in pixels (default: 48)
 * @returns Optimal font size
 */
export function calculateOptimalFontSize(
  text: string,
  targetHeight: number = 48
): number {
  // Create temporary canvas for measurement
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return 96; // Fallback to default
  }

  // Start with a base font size
  let fontSize = 96;
  const fontFamily = "'Charlotte Veronica Script', 'Great Vibes', cursive";
  
  ctx.font = `${fontSize}px ${fontFamily}`;
  const metrics = ctx.measureText(text);
  
  const actualHeight =
    metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;

  // Calculate scaling factor to match target height
  const scaleFactor = targetHeight / actualHeight;
  fontSize = Math.round(fontSize * scaleFactor * 2); // 2x for retina quality

  return fontSize;
}

/**
 * Load font before generating image (ensures font is available)
 * @param fontFamily - Font family name
 * @returns Promise<boolean> - True if font loaded successfully
 */
export async function ensureFontLoaded(
  fontFamily: string = "Charlotte Veronica Script"
): Promise<boolean> {
  try {
    // Check if document.fonts API is available
    if (!document.fonts) {
      console.warn("Font Loading API not available");
      return true; // Assume font is available
    }

    // Wait for font to load (with timeout)
    await document.fonts.load(`96px "${fontFamily}"`);
    
    // Check if font is actually loaded
    const fontLoaded = document.fonts.check(`96px "${fontFamily}"`);
    
    if (!fontLoaded) {
      console.warn(`Font "${fontFamily}" not loaded, using fallback`);
    }
    
    return fontLoaded;
  } catch (error) {
    console.error("Error loading font:", error);
    return false;
  }
}

/**
 * Generate signature image with automatic font size calculation
 * @param text - Signature text
 * @param targetHeight - Desired height in pixels (default: 48)
 * @returns Promise<Blob> - PNG image blob
 */
export async function generateOptimizedSignatureImage(
  text: string,
  targetHeight: number = 48
): Promise<Blob> {
  // Ensure font is loaded before generating
  await ensureFontLoaded("Charlotte Veronica Script");

  // Calculate optimal font size
  const fontSize = calculateOptimalFontSize(text, targetHeight);

  // Generate image with calculated font size
  return generateSignatureImage({
    text,
    fontSize,
    color: "#353a3d",
    backgroundColor: "transparent",
  });
}
