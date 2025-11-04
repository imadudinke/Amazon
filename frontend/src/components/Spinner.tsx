import { ShoppingCart } from "lucide-react";

export const Spinner = () => {
  return (
    <div className="fixed inset-0 z-999 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        {/* Spinning Cart Icon */}
        <div className="animate-spin">
          <ShoppingCart className="w-12 h-12 text-blue-500" />
        </div>
        <p className="text-white text-lg font-semibold tracking-wide">
          Loading products...
        </p>
      </div>
    </div>
  );
};
