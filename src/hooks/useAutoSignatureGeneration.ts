/**
 * Auto Signature Generation Hook
 * Automatically generates signature images and uploads to Cloudinary
 */

import { useEffect, useRef, useState, useCallback } from "react";
import { generateOptimizedSignatureImage } from "@/utils/generateSignatureImage";
import { cloudinaryService } from "@/services/cloudinary";

export interface UseAutoSignatureGenerationOptions {
  signatureName: string;
  enabled?: boolean;
  debounceMs?: number;
  onSuccess?: (cloudinaryUrl: string, deleteToken?: string) => void;
  onError?: (error: string) => void;
}

export interface AutoSignatureGenerationState {
  isGenerating: boolean;
  progress: number;
  error: string | null;
  cloudinaryUrl: string | null;
}

/**
 * Hook that automatically generates signature images and uploads to Cloudinary
 * @param options - Configuration options
 * @returns State and control functions
 */
export function useAutoSignatureGeneration(
  options: UseAutoSignatureGenerationOptions
): AutoSignatureGenerationState {
  const {
    signatureName,
    enabled = true,
    debounceMs = 800,
    onSuccess,
    onError,
  } = options;

  const [state, setState] = useState<AutoSignatureGenerationState>({
    isGenerating: false,
    progress: 0,
    error: null,
    cloudinaryUrl: null,
  });

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const previousSignatureRef = useRef<string>("");
  const abortControllerRef = useRef<AbortController | null>(null);
  const isFirstRun = useRef<boolean>(true);

  /**
   * Generate and upload signature image
   */
  const generateAndUpload = useCallback(
    async (text: string) => {
      // Validate input
      if (!text || text.trim().length === 0) {
        setState((prev) => ({
          ...prev,
          isGenerating: false,
          error: null,
          cloudinaryUrl: null,
        }));
        return;
      }

      // Abort any pending requests
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        setState((prev) => ({
          ...prev,
          isGenerating: true,
          progress: 10,
          error: null,
        }));

        // Step 1: Generate signature image (PNG blob)
        setState((prev) => ({ ...prev, progress: 30 }));
        const imageBlob = await generateOptimizedSignatureImage(text, 48);

        // Step 2: Convert blob to File for upload
        setState((prev) => ({ ...prev, progress: 40 }));
        const file = new File([imageBlob], `signature-${Date.now()}.png`, {
          type: "image/png",
        });

        // Step 3: Upload to Cloudinary
        setState((prev) => ({ ...prev, progress: 60 }));
        const result = await cloudinaryService.uploadImage(file);

        if (!result || !result.secure_url) {
          throw new Error("Failed to upload to Cloudinary");
        }

        // Step 4: Success
        setState({
          isGenerating: false,
          progress: 100,
          error: null,
          cloudinaryUrl: result.secure_url,
        });

        // Call success callback
        if (onSuccess) {
          onSuccess(result.secure_url, result.delete_token);
        }
      } catch (error: any) {
        // Handle errors gracefully
        const errorMessage =
          error.message || "Failed to generate signature image";

        setState({
          isGenerating: false,
          progress: 0,
          error: errorMessage,
          cloudinaryUrl: null,
        });

        // Call error callback
        if (onError) {
          onError(errorMessage);
        }

        console.error("Signature generation error:", error);
      }
    },
    [onSuccess, onError]
  );

  /**
   * Debounced effect that triggers generation on signature name change
   */
  useEffect(() => {
    // Skip if disabled
    if (!enabled) {
      return;
    }

    // Skip generation on initial load when component mounts or hook is first enabled
    if (isFirstRun.current) {
      isFirstRun.current = false;
      previousSignatureRef.current = signatureName;
      return;
    }

    // Skip if signature name hasn't changed
    if (signatureName === previousSignatureRef.current) {
      return;
    }

    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Skip if empty
    if (!signatureName || signatureName.trim().length === 0) {
      setState({
        isGenerating: false,
        progress: 0,
        error: null,
        cloudinaryUrl: null,
      });
      previousSignatureRef.current = signatureName;
      return;
    }

    // Set debounced timer
    debounceTimerRef.current = setTimeout(() => {
      generateAndUpload(signatureName);
      previousSignatureRef.current = signatureName;
    }, debounceMs);

    // Cleanup
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [signatureName, enabled, debounceMs, generateAndUpload]);

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      // Clear timer
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      // Abort pending requests
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return state;
}
