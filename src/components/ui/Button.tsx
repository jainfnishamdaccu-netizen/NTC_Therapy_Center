import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "white" | "outline-white";
type ButtonSize = "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#542580] text-white hover:bg-[#35145e] focus-visible:outline-[#8055b5] shadow-sm hover:shadow-lg hover:shadow-purple-950/15",
  secondary:
    "border border-[#d5c5e4] bg-white text-[#542580] hover:border-[#542580] hover:bg-[#542580] hover:text-white focus-visible:outline-[#8055b5]",
  white:
    "bg-white text-[#542580] hover:bg-[#f1e8fc] hover:text-[#35145e] focus-visible:outline-white shadow-sm",
  "outline-white":
    "border border-white/50 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white focus-visible:outline-white",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-base",
};

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface LinkButtonProps extends BaseButtonProps {
  href: string;
  external?: boolean;
  type?: never;
  onClick?: never;
  disabled?: never;
}

interface ActionButtonProps extends BaseButtonProps {
  href?: never;
  external?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

type ButtonProps = LinkButtonProps | ActionButtonProps;

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-0",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={cn(classes, props.disabled && "cursor-not-allowed opacity-60")}
    >
      {children}
    </button>
  );
}
