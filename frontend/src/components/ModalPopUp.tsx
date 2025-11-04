import {
  X,
  ShoppingCart,
  CreditCard,
  Truck,
  RefreshCcw,
  ShieldCheck,
} from "lucide-react";
import { descriptionList } from "@/helper/descriptionList";
import { CheckCircle } from "lucide-react";
import { renderStars } from "./renderStars";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { cn } from "@/lib/utils";

interface Product {
  tag?: string;
  title: string;
  rating?: number;
  recent_sales?: string | null;
  price?: number;
  image_url: string;
}

interface ModalPopUpProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const ModalPopUp = ({ product, isOpen, onClose }: ModalPopUpProps) => {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen) return null;

  const increaseQty = () => setQuantity((q) => Math.min(q + 1, 10));
  const decreaseQty = () => setQuantity((q) => Math.max(q - 1, 1));

  return (
    <div
      className="fixed  inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      aria-modal
      role="dialog"
    >
      <div
        className={cn(
          "relative w-full max-w-6xl mx-4 md:mx-6",
          "bg-background text-foreground rounded-2xl shadow-2xl",
          "overflow-hidden"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 md:px-8 py-4 border-b bg-background/60 backdrop-blur">
          <div className="flex items-center gap-2">
            {product.tag && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 px-2.5 py-1 text-xs font-semibold">
                {product.tag}
              </span>
            )}
          </div>
          <Button
            aria-label="Close modal"
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <X className="size-5" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-4 p-5 md:p-8">
          <div className="">
            <div className="group relative aspect-square w-full overflow-hidden rounded-xl border bg-accent/20">
              <img
                src={product.image_url}
                alt={product.title}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-black/5 rounded-xl" />
            </div>
          </div>

          <div className="">
            <h2 className="text-2xl md:text-xl font-semibold leading-tight">
              {product.title}
            </h2>

            <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center">
                {renderStars(product.rating || 0)}
              </div>
              <Separator className="w-4" />
              <span>{product.recent_sales || "No recent sales"}</span>
            </div>

            <div className="mt-4 rounded-lg border bg-card p-4">
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold tracking-tight">
                  ${product.price?.toFixed(2)}
                </span>
                <span className="text-xs text-muted-foreground mb-1">USD</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Inclusive of taxes where applicable
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-1">
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Quantity
                </label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={decreaseQty}
                    aria-label="Decrease quantity"
                  >
                    −
                  </Button>
                  <Input
                    inputMode="numeric"
                    value={quantity}
                    onChange={(e) => {
                      const v = Number(e.target.value.replace(/[^0-9]/g, ""));
                      if (!Number.isNaN(v))
                        setQuantity(Math.min(Math.max(v, 1), 10));
                    }}
                    className="w-16 text-center"
                    aria-label="Quantity"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={increaseQty}
                    aria-label="Increase quantity"
                  >
                    +
                  </Button>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Max 10 per order
                </p>
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-end gap-3">
                <Button className="flex-1 min-w-40" size="lg">
                  <ShoppingCart className="size-4" /> Add to Cart
                </Button>
                <Button className="flex-1 min-w-40" size="lg" variant="outline">
                  <CreditCard className="size-4" /> Buy Now
                </Button>
              </div>
            </div>

            {/* Delivery & Returns */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div className="flex items-center gap-2 rounded-lg border p-3">
                <Truck className="size-4 text-blue-500" />
                <span className="text-muted-foreground">
                  Free delivery over $50
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border p-3">
                <RefreshCcw className="size-4 text-green-600" />
                <span className="text-muted-foreground">30-day returns</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border p-3">
                <ShieldCheck className="size-4 text-emerald-600" />
                <span className="text-muted-foreground">Secure checkout</span>
              </div>
            </div>

            {/* Bullets */}
            <ul className="mt-6 space-y-2 text-sm">
              {descriptionList(product.title)
                .slice(0, 6)
                .map((desc, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <CheckCircle className="size-4 text-emerald-600" />
                    <span>{desc}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
