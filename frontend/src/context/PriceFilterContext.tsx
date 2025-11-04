// src/context/PriceFilterContext.tsx
"use client";
import React, { createContext, useContext, useState } from "react";

type PriceFilterContextType = {
  priceRange: [number, number];
  setPriceRange: React.Dispatch<React.SetStateAction<[number, number]>>;
};

const PriceFilterContext = createContext<PriceFilterContextType | undefined>(
  undefined
);

export const PriceFilterProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  return (
    <PriceFilterContext.Provider value={{ priceRange, setPriceRange }}>
      {children}
    </PriceFilterContext.Provider>
  );
};

export const usePriceFilter = () => {
  const ctx = useContext(PriceFilterContext);
  if (!ctx)
    throw new Error("usePriceFilter must be used within PriceFilterProvider");
  return ctx;
};
