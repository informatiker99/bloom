import { cn } from "@/lib/utils";
import React from "react";

const SkeletonDiv = ({ className }: { className: string }) => {
  return <div className={cn(className, "animate-pulse bg-gray-300 duration-700")}></div>;
};

export default SkeletonDiv;
