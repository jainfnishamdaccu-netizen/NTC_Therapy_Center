import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export default function Card({
  children,
  className,
  interactive = true,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-[#e7dced] bg-white shadow-sm",
        interactive &&
          "transition-all duration-300 hover:-translate-y-1.5 hover:border-[#cdb7e5] hover:shadow-xl hover:shadow-purple-950/10",
        className
      )}
    >
      {children}
    </div>
  );
}
