import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  className = "",
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="font-label-md text-label-md text-on-surface-variant font-semibold"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-3 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface focus:outline-none focus:border-primary transition-colors font-body-md ${
          error ? "border-error focus:border-error" : ""
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-error font-body-md mt-0.5">{error}</span>}
      {!error && helperText && <span className="text-xs text-on-surface-variant font-body-md mt-0.5">{helperText}</span>}
    </div>
  );
};
