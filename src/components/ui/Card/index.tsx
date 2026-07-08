import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  selected?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  selected = false,
  className = "",
  ...props
}) => {
  return (
    <div
      className={`template-card p-stack-lg rounded-xl flex flex-col cursor-pointer relative ${
        selected ? "selected" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
