import React from "react";

export interface UploadProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  onFileSelect?: (file: File) => void;
  error?: string;
  uploading?: boolean;
  progress?: number;
  imageUrl?: string | null;
  onReplace?: () => void;
  onRemove?: () => void;
}

export const Upload: React.FC<UploadProps> = ({
  label,
  onFileSelect,
  error,
  uploading = false,
  progress = 0,
  imageUrl = null,
  onReplace,
  onRemove,
  className = "",
  ...props
}) => {
  const [isDragging, setIsDragging] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && onFileSelect) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handleReplaceClick = (e: React.MouseEvent) => {
    e.preventDefault();
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0] && onFileSelect) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        onFileSelect(file);
      }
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
          <div className="flex-grow justify-center flex flex-col">
            <p className="font-body-md text-on-surface text-sm font-medium leading-none mb-1">
              Uploaded successfully
            </p>
            <p className="font-label-md text-on-surface-variant text-xs leading-none">
              Ready for export
            </p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={handleReplaceClick}
              className="px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-surface-container-high rounded-lg transition-colors cursor-pointer"
            >
              Replace
            </button>
            {onRemove && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onRemove();
                }}
                className="px-2.5 py-1.5 text-xs font-semibold text-error hover:bg-surface-container-high rounded-lg transition-colors cursor-pointer"
              >
                Remove
              </button>
            )}
          </div>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileChange}
            accept="image/png,image/jpeg,image/jpg,image/webp"
            {...props}
          />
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
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors bg-surface-container-lowest ${
          isDragging 
            ? "border-primary bg-surface-container-low" 
            : "border-outline-variant hover:bg-surface-container-low"
        }`}
      >
        <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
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
      </div>
      {error && <span className="text-xs text-error font-body-md mt-0.5">{error}</span>}
    </div>
  );
};
