import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "warning";
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  let badgeStyles = "px-2 py-0.5 rounded text-[10px] font-label-md font-bold uppercase tracking-wider";

  if (variant === "primary") {
    badgeStyles += " bg-primary-container text-primary";
  } else if (variant === "secondary") {
    badgeStyles += " bg-secondary-container text-on-secondary-container";
  } else if (variant === "success") {
    badgeStyles += " bg-[#e2f9e8] text-[#137333]";
  } else if (variant === "warning") {
    badgeStyles += " bg-[#fef3d6] text-[#b06000]";
  }

  return (
    <span className={`${badgeStyles} ${className}`} {...props}>
      {children}
    </span>
  );
};
