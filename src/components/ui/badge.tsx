import { cn } from "@/utils/cn";
import React from "react";

const Badge = ({ content, className }: { content: any; className?: string }) => {
  return (
    <span
      className={cn(
        className,
        "flex items-center absolute bg-red-600 text-white text-xs p-0.5 size-4 md:size-5 text-center justify-center rounded-full"
      )}
    >
      {content}
    </span>
  );
};

export default Badge;
