"use client";

import { Star, DollarSign, ShoppingBag, ChevronRight, X } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { useRatingFilter } from "@/context/RateFilterContext";
import { usePriceFilter } from "@/context/PriceFilterContext";
import { useSoldFilter } from "@/context/SoldFilterContext";

export function NavMain() {
  const { rating, setRating } = useRatingFilter();
  const { priceRange, setPriceRange } = usePriceFilter();
  const { totalSold, setTotalSold } = useSoldFilter();

  const clearAll = () => {
    setRating(0);
    setPriceRange([0, 1000]);
    setTotalSold([0, 100000]);
  };

  const setSoldMin = (min: number) => setTotalSold([min, 100000]);

  return (
    <SidebarGroup className="space-y-4 pt-6">
      <div className="flex items-center justify-between">
        <SidebarGroupLabel className="tracking-tight">
          Filters
        </SidebarGroupLabel>
        <button
          onClick={clearAll}
          className="text-xs font-semibold text-gray-500 hover:text-gray-700 underline-offset-4 hover:underline"
          aria-label="Clear all filters"
        >
          Clear all
        </button>
      </div>

      {/* Active chips summary */}
      <div className="flex flex-wrap gap-2 px-3">
        {rating > 0 && (
          <button
            onClick={() => setRating(0)}
            className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200 hover:bg-gray-200/70"
            aria-label={`Remove rating ${rating}+ filter`}
          >
            <Star className="h-3.5 w-3.5 text-yellow-500" /> {rating}+
            <X className="ml-1 h-3.5 w-3.5" />
          </button>
        )}
        {(priceRange[0] !== 0 || priceRange[1] !== 1000) && (
          <button
            onClick={() => setPriceRange([0, 1000])}
            className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200 hover:bg-gray-200/70"
            aria-label={`Remove price range ${priceRange[0]} to ${priceRange[1]}`}
          >
            <DollarSign className="h-3.5 w-3.5" /> ${priceRange[0]} – $
            {priceRange[1]}
            <X className="ml-1 h-3.5 w-3.5" />
          </button>
        )}
        {(totalSold[0] !== 0 || totalSold[1] !== 100000) && (
          <button
            onClick={() => setTotalSold([0, 100000])}
            className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200 hover:bg-gray-200/70"
            aria-label={`Remove total sold ${totalSold[0]}+ to ${totalSold[1]}+`}
          >
            <ShoppingBag className="h-3.5 w-3.5" /> {totalSold[0]}+ –{" "}
            {totalSold[1]}+
            <X className="ml-1 h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <SidebarMenu className="space-y-4 rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm p-2 bg-[radial-gradient(220px_120px_at_90%_-10%,#eff6ff,transparent)]">
        {/* 🎛️ Presets */}
        <div className="px-2">
          <div className="text-xs font-semibold text-gray-500 mb-2">
            Presets
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              {
                label: "Popular",
                apply: () => {
                  setRating(4);
                  setPriceRange([20, 300]);
                  setTotalSold([200, 100000]);
                },
              },
              {
                label: "Budget",
                apply: () => {
                  setRating(3);
                  setPriceRange([0, 80]);
                  setTotalSold([0, 100000]);
                },
              },
              {
                label: "Premium",
                apply: () => {
                  setRating(4);
                  setPriceRange([150, 1000]);
                  setTotalSold([0, 100000]);
                },
              },
              {
                label: "Top Rated",
                apply: () => {
                  setRating(5);
                  setPriceRange([50, 1000]);
                  setTotalSold([0, 100000]);
                },
              },
            ].map((p) => (
              <Button
                key={p.label}
                variant="outline"
                className="h-8 rounded-full border-gray-200 hover:bg-gray-50"
                onClick={p.apply}
              >
                {p.label}
              </Button>
            ))}
          </div>
        </div>

        {/* ⭐ Rating Filter */}
        <Collapsible defaultOpen>
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton className="rounded-xl hover:bg-gray-50">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="font-semibold text-gray-800">Rating</span>
                <ChevronRight className="ml-auto h-4 w-4 text-gray-400 transition-transform duration-200 data-[state=open]:rotate-90" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-3 pl-10">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRating(r)}
                    className="group h-9 w-9 grid place-items-center rounded-full hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
                    aria-label={`${r}+ stars`}
                  >
                    <Star
                      className={`h-5 w-5 transition-colors ${
                        r <= rating
                          ? "text-yellow-500"
                          : "text-gray-300 group-hover:text-gray-400"
                      }`}
                      fill={r <= rating ? "currentColor" : "none"}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs text-gray-500">
                  {rating}+ stars
                </span>
              </div>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>

        {/* 💰 Price Range Filter */}
        <Collapsible defaultOpen>
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton className="rounded-xl hover:bg-gray-50">
                <DollarSign className="h-4 w-4 text-teal-600" />
                <span className="font-semibold text-gray-800">Price Range</span>
                <ChevronRight className="ml-auto h-4 w-4 text-gray-400 transition-transform duration-200 data-[state=open]:rotate-90" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-3 pl-8 space-y-3">
              <Slider
                value={priceRange}
                onValueChange={(v) => setPriceRange(v as [number, number])}
                min={0}
                max={1000}
                step={10}
                aria-label="Price range"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="min-price" className="sr-only">
                    Min price
                  </Label>
                  <Input
                    id="min-price"
                    type="number"
                    className="w-full text-sm"
                    min={0}
                    max={priceRange[1]}
                    step={1}
                    value={priceRange[0]}
                    placeholder="$ Min"
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      if (Number.isNaN(v)) return;
                      setPriceRange([v, priceRange[1]]);
                    }}
                    onBlur={(e) => {
                      let v = Number(e.target.value);
                      if (Number.isNaN(v)) v = 0;
                      v = Math.max(0, Math.min(v, priceRange[1]));
                      setPriceRange([v, priceRange[1]]);
                    }}
                  />
                </div>
                <div>
                  <Label htmlFor="max-price" className="sr-only">
                    Max price
                  </Label>
                  <Input
                    id="max-price"
                    type="number"
                    className="w-full text-sm"
                    min={priceRange[0]}
                    max={1000}
                    step={1}
                    value={priceRange[1]}
                    placeholder="$ Max"
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      if (Number.isNaN(v)) return;
                      setPriceRange([priceRange[0], v]);
                    }}
                    onBlur={(e) => {
                      let v = Number(e.target.value);
                      if (Number.isNaN(v)) v = priceRange[0];
                      v = Math.min(1000, Math.max(v, priceRange[0]));
                      setPriceRange([priceRange[0], v]);
                    }}
                  />
                </div>
              </div>
              {(priceRange[0] !== 0 || priceRange[1] !== 1000) && (
                <div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8"
                    onClick={() => setPriceRange([0, 1000])}
                  >
                    Clear price
                  </Button>
                </div>
              )}
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>

        {/* 🛒 Total Sold Filter */}
        <Collapsible defaultOpen>
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton className="rounded-xl hover:bg-gray-50">
                <ShoppingBag className="h-4 w-4 text-sky-600" />
                <span className="font-semibold text-gray-800">Total Sold</span>
                <ChevronRight className="ml-auto h-4 w-4 text-gray-400 transition-transform duration-200 data-[state=open]:rotate-90" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-3 pl-8 space-y-3">
              <Slider
                value={totalSold}
                onValueChange={(v) => setTotalSold(v as [number, number])}
                min={0}
                max={100000}
                step={100}
                aria-label="Total sold"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>{totalSold[0]}+</span>
                <span>{totalSold[1]}+</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8"
                  onClick={() => setSoldMin(1000)}
                >
                  1,000+
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8"
                  onClick={() => setSoldMin(5000)}
                >
                  5,000+
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8"
                  onClick={() => setSoldMin(10000)}
                >
                  10,000+
                </Button>
              </div>
              {(totalSold[0] !== 0 || totalSold[1] !== 100000) && (
                <div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8"
                    onClick={() => setTotalSold([0, 100000])}
                  >
                    Clear sold
                  </Button>
                </div>
              )}
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>

        {/* Footer: only reset/clear as requested */}
        <div className="sticky bottom-2 pt-2 px-2">
          <Button
            variant="outline"
            onClick={clearAll}
            className="w-full border-gray-200 text-slate-700 hover:bg-slate-50"
          >
            Clear filters
          </Button>
        </div>
      </SidebarMenu>
    </SidebarGroup>
  );
}
