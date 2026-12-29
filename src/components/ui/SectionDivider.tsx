import { cn } from "@/lib/utils";

interface SectionDividerProps {
  variant?: "lavender" | "purple";
  className?: string;
}

export default function SectionDivider({
  variant = "lavender",
  className,
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative z-10 w-full overflow-hidden",
        variant === "purple"
          ? "bg-gradient-to-b from-[#ede5f7]/70 via-[#f5effa] to-transparent"
          : "bg-gradient-to-b from-[#35145e]/8 via-[#ede5f7]/45 to-transparent",
        className
      )}
    >
      <div className="mx-auto flex h-6 max-w-7xl items-center justify-center px-6 sm:h-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#8055b5]/35 to-transparent" />
        <span className="mx-3 h-1.5 w-1.5 shrink-0 rotate-45 rounded-[1px] bg-[#8055b5]/50" />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#8055b5]/35 to-transparent" />
      </div>
    </div>
  );
}
