import React from "react";

export interface UploadProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  onFileSelect?: (file: File) => void;
  error?: string;
}

export const Upload: React.FC<UploadProps> = ({
  label,
  onFileSelect,
  error,
  className = "",
  ...props
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && onFileSelect) {
      onFileSelect(e.target.files[0]);
    }
  };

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
        <input type="file" className="hidden" onChange={handleFileChange} {...props} />
      </label>
      {error && <span className="text-xs text-error font-body-md mt-0.5">{error}</span>}
    </div>
  );
};
