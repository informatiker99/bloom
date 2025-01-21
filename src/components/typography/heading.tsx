import { cn } from "@/utils/cn";
import React from "react";

const Heading = ({
  children,
  className,
}: {
  children: any;
  className?: string;
}) => {
  return <h3 className={cn(className)}>{children}</h3>;
};

export default Heading;
