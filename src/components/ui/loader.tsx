import { cn } from "@/utils/cn";

const Loader = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        className,
        "w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
      )}
    ></div>
  );
};

export default Loader;
