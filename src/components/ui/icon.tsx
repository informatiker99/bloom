import { cn } from "@/utils/cn";
import { DynamicIcon } from "lucide-react/dynamic";

const Icon = ({ name, className, strokeWidth = 1, hover }: any) => (
  <DynamicIcon
    name={name}
    strokeWidth={strokeWidth}
    className={cn(
      className,
      hover && "hover:text-slate-700 transition duration-150"
    )}
  />
);
export default Icon;
