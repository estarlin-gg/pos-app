import React, { ReactNode } from "react";

interface ButtonProps {
  classes?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  children?: ReactNode;
  text?: string;
  disabled?: boolean;
  ariaLabel?: string;
}
export const Button = ({
  classes,
  children,
  onClick,
  text,
  disabled,
  ariaLabel,
}: ButtonProps) => {
  return (
    <button
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${classes}  capitalize`}
      onClick={onClick}
    >
      {text} {children}
    </button>
  );
};
