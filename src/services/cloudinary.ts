// Cloudinary Upload Service
interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  format: string;
  width: number;
  height: number;
  delete_token?: string;
}

const ALLOWED_FORMATS = ['png', 'jpg', 'jpeg', 'webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export const cloudinaryService = {
  /**
   * Upload image to Cloudinary
   * @param file - Image file to upload
   * @returns Promise with Cloudinary secure_url
   */
  async uploadImage(file: File): Promise<CloudinaryUploadResponse> {
    // Validate file type
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    if (!fileExtension || !ALLOWED_FORMATS.includes(fileExtension)) {
      throw new Error(`Invalid file format. Allowed: ${ALLOWED_FORMATS.join(', ')}`);
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      throw new Error('File size exceeds 5MB limit');
    }

    // Get environment variables
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error('Cloudinary configuration missing');
    }

    // Create form data
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    formData.append('folder', 'employee-signatures');

    try {
      // Upload to Cloudinary
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Upload failed');
      }

      const data = await response.json();

      return {
        secure_url: data.secure_url,
        public_id: data.public_id,
        format: data.format,
        width: data.width,
        height: data.height,
        delete_token: data.delete_token,
      };
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Network error during upload');
    }
  },

  /**
   * Validate if file is a valid image
   */
  validateFile(file: File): { valid: boolean; error?: string } {
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    
    if (!fileExtension || !ALLOWED_FORMATS.includes(fileExtension)) {
      return {
        valid: false,
        error: `Invalid format. Allowed: ${ALLOWED_FORMATS.join(', ')}`,
      };
    }

    if (file.size > MAX_FILE_SIZE) {
      return {
        valid: false,
        error: 'File exceeds 5MB limit',
      };
    }

    return { valid: true };
  },

  /**
   * Delete image from Cloudinary (using delete_token for client-side, fallback to log)
   * @param publicIdOrUrl - The public ID or URL of the image to delete
   * @param deleteToken - Optional client-side delete token
   */
  async deleteImage(publicIdOrUrl: string, deleteToken?: string): Promise<boolean> {
    if (deleteToken) {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      try {
        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/delete_by_token`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token: deleteToken }),
          }
        );
        return response.ok;
      } catch (e) {
        console.error("Failed to delete from Cloudinary by token", e);
        return false;
      }
    }
    console.log(`[Cloudinary Service] Placeholder: Requesting deletion for asset: ${publicIdOrUrl}`);
    return true;
  },
};

/**
 * Legacy function for backward compatibility
 * @deprecated Use cloudinaryService.uploadImage instead
 */
export async function uploadToCloudinary(file: File): Promise<string> {
  const result = await cloudinaryService.uploadImage(file);
  return result.secure_url;
}

