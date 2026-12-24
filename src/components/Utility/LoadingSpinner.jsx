import { cn } from "cn";
import { LoaderIcon } from "lucide-react";

function Spinner({ className, ...props }) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("size-6 animate-spin", className)}
      {...props}
    />
  );
}
const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center w-full gap-4 p-4">
      <Spinner />
    </div>
  );
};

export default LoadingSpinner;
