import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
};

export function Button({
  variant = "default",
  className = "",
  ...props
}: ButtonProps) {
  const variantClass =
    variant === "outline"
      ? "button-outline"
      : variant === "ghost"
        ? "table-action"
        : "button-primary";
  return <button className={`${variantClass} ${className}`.trim()} {...props} />;
}
