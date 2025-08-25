import { Loader2 } from "lucide-react";

const LoadingSpinner = ({ size = "default", text = "Loading..." }) => {
  const sizeClasses = {
    small: "h-4 w-4",
    default: "h-8 w-8",
    large: "h-12 w-12",
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2
          className={`${sizeClasses[size]} animate-spin text-blue-600 mx-auto mb-4`}
        />
        {text && <p className="text-gray-600">{text}</p>}
      </div>
    </div>
  );
};

export default LoadingSpinner;
