import { useState, useCallback } from 'react';
import { cloudinaryService } from '@/services/cloudinary';

export interface UploadState {
  uploading: boolean;
  progress: number;
  error: string | null;
  imageUrl: string | null;
}

export interface UseCloudinaryReturn {
  uploadState: UploadState;
  uploadImage: (file: File) => Promise<string | null>;
  resetUpload: () => void;
}

/**
 * Custom hook for Cloudinary image uploads
 * Manages upload state, progress, and error handling
 */
export const useCloudinary = (): UseCloudinaryReturn => {
  const [uploadState, setUploadState] = useState<UploadState>({
    uploading: false,
    progress: 0,
    error: null,
    imageUrl: null,
  });

  const uploadImage = useCallback(async (file: File): Promise<string | null> => {
    // Reset state
    setUploadState({
      uploading: true,
      progress: 0,
      error: null,
      imageUrl: null,
    });

    try {
      // Validate file
      const validation = cloudinaryService.validateFile(file);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // Simulate progress
      setUploadState(prev => ({ ...prev, progress: 30 }));

      // Upload to Cloudinary
      const result = await cloudinaryService.uploadImage(file);

      // Complete
      setUploadState({
        uploading: false,
        progress: 100,
        error: null,
        imageUrl: result.secure_url,
      });

      return result.secure_url;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Upload failed';
      
      setUploadState({
        uploading: false,
        progress: 0,
        error: errorMessage,
        imageUrl: null,
      });

      return null;
    }
  }, []);

  const resetUpload = useCallback(() => {
    setUploadState({
      uploading: false,
      progress: 0,
      error: null,
      imageUrl: null,
    });
  }, []);

  return {
    uploadState,
    uploadImage,
    resetUpload,
  };
};
