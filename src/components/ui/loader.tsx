import { cn } from "@/utils/cn";
type LoaderProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};
const Loader = ({ className, size = "sm" }: LoaderProps) => {
  const loaderSize =
    size === "sm"
      ? "size-6"
      : size === "md"
      ? "size-8"
      : size === "lg"
      ? "size-14"
      : "";
  return (
    <div
      className={cn(
        loaderSize,
        className,
        "border-4 border-blue-500 border-t-transparent rounded-full animate-spin "
      )}
    ></div>
  );
};

export default Loader;
