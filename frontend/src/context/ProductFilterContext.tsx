"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type ProductFilters = {
  rating: number;
  priceRange: [number, number];
  totalSold: [number, number];
};

type ProductFilterContextType = {
  filters: ProductFilters;
  updateFilters: (newFilters: Partial<ProductFilters>) => void;
  resetFilters: () => void;
};

const defaultFilters: ProductFilters = {
  rating: 0,
  priceRange: [0, 1000],
  totalSold: [0, 5000],
};

const ProductFilterContext = createContext<
  ProductFilterContextType | undefined
>(undefined);

export const ProductFilterProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [filters, setFilters] = useState<ProductFilters>(defaultFilters);

  const updateFilters = (newFilters: Partial<ProductFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const resetFilters = () => setFilters(defaultFilters);

  return (
    <ProductFilterContext.Provider
      value={{ filters, updateFilters, resetFilters }}
    >
      {children}
    </ProductFilterContext.Provider>
  );
};

export const useProductFilters = () => {
  const context = useContext(ProductFilterContext);
  if (!context) {
    throw new Error(
      "useProductFilters must be used within a ProductFilterProvider"
    );
  }
  return context;
};
