import React from "react";

export interface UploadProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  onFileSelect?: (file: File) => void;
  error?: string;
  uploading?: boolean;
  progress?: number;
  imageUrl?: string | null;
  onReplace?: () => void;
}

export const Upload: React.FC<UploadProps> = ({
  label,
  onFileSelect,
  error,
  uploading = false,
  progress = 0,
  imageUrl = null,
  onReplace,
  className = "",
  ...props
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && onFileSelect) {
      onFileSelect(e.target.files[0]);
    }
  };

  // State: Uploading
  if (uploading) {
    return (
      <div className={`flex flex-col gap-1 w-full ${className}`}>
        {label && (
          <span className="font-label-md text-label-md text-on-surface-variant font-semibold">
            {label}
          </span>
        )}
        <div className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-primary rounded-xl bg-surface-container-lowest">
          <div className="flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-2"></div>
            <p className="font-body-md text-on-surface text-sm">Uploading...</p>
            {progress > 0 && (
              <p className="font-label-md text-on-surface-variant text-xs mt-1">{progress}%</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // State: Success (Image Uploaded)
  if (imageUrl) {
    return (
      <div className={`flex flex-col gap-1 w-full ${className}`}>
        {label && (
          <span className="font-label-md text-label-md text-on-surface-variant font-semibold">
            {label}
          </span>
        )}
        <div className="flex items-center gap-3 w-full p-3 border-2 border-outline-variant rounded-xl bg-surface-container-lowest">
          <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0 bg-surface-container">
            <img
              src={imageUrl}
              alt="Uploaded preview"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-grow">
            <p className="font-body-md text-on-surface text-sm font-medium mb-1">
              Image uploaded successfully
            </p>
            <p className="font-label-md text-on-surface-variant text-xs">
              Ready for export
            </p>
          </div>
          {onReplace && (
            <button
              type="button"
              onClick={onReplace}
              className="px-3 py-1.5 text-xs font-semibold text-primary hover:bg-surface-container-high rounded-lg transition-colors"
            >
              Replace
            </button>
          )}
        </div>
      </div>
    );
  }

  // State: Empty (Default)
  return (
    <div className={`flex flex-col gap-1 w-full ${className}`}>
      {label && (
        <span className="font-label-md text-label-md text-on-surface-variant font-semibold">
          {label}
        </span>
      )}
      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-outline-variant rounded-xl cursor-pointer hover:bg-surface-container-low transition-colors bg-surface-container-lowest">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <span className="material-symbols-outlined text-[28px] text-on-surface-variant mb-2">
            cloud_upload
          </span>
          <p className="font-body-md text-on-surface text-center px-4">
            Click to upload or drag & drop
          </p>
          <p className="font-label-md text-on-surface-variant text-[11px] mt-1">
            PNG, JPG up to 5MB
          </p>
        </div>
        <input type="file" className="hidden" onChange={handleFileChange} accept="image/png,image/jpeg,image/jpg,image/webp" {...props} />
      </label>
      {error && <span className="text-xs text-error font-body-md mt-0.5">{error}</span>}
    </div>
  );
};
