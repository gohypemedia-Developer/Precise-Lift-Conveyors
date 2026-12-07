import React from "react";
import { cn } from "@/lib/utils";

interface UnderlineToBackgroundProps {
  children: React.ReactNode;
  className?: string;
  targetBgColor?: string;
}

export default function UnderlineToBackground({
  children,
  className,
}: UnderlineToBackgroundProps) {
  return (
    <span
      className={cn(
        "relative inline-block align-baseline text-[#FFA41B] underline decoration-[#FFA41B]/40 decoration-2 sm:decoration-4 underline-offset-4 transition-colors duration-300 hover:text-[#1C1B1F] hover:bg-[#FFA41B] px-1.5 rounded-md",
        className
      )}
    >
      {children}
    </span>
  );
}
