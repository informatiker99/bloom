import { cn } from "@/utils/cn";
import { DynamicIcon } from "lucide-react/dynamic";

const Icon = ({ name, className, hover }: any) => (
  <DynamicIcon
    name={name}
    strokeWidth={1}
    className={cn(
      className,
      hover && "hover:text-slate-700 transition duration-150"
    )}
  />
);
export default Icon;
