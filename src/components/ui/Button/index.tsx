import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "custom";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  let baseStyles = "font-label-md transition-all flex items-center justify-center";

  if (variant === "primary") {
    baseStyles += " px-stack-lg py-2.5 rounded-lg bg-primary text-on-primary hover:opacity-90 shadow-sm gap-2";
  } else if (variant === "secondary") {
    baseStyles += " px-stack-md py-3 bg-secondary-container text-on-secondary-container rounded-lg gap-stack-md";
  } else if (variant === "outline") {
    baseStyles += " px-stack-lg py-2.5 rounded-lg border border-outline text-on-surface hover:bg-surface-container-high transition-colors";
  } else if (variant === "ghost") {
    baseStyles += " p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors";
  }

  return (
    <button className={`${baseStyles} ${className}`} {...props}>
      {children}
    </button>
  );
};
