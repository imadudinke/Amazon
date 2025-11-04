// src/context/FilterProvider.tsx
"use client";
import React from "react";
import { PriceFilterProvider } from "./PriceFilterContext";
import { SoldFilterProvider } from "./SoldFilterContext";
import { RatingFilterProvider } from "./RateFilterContext";
import { LoadingProvider } from "./LoaderContext";

export const FilterProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <RatingFilterProvider>
      <PriceFilterProvider>
        <LoadingProvider>
          <SoldFilterProvider>{children}</SoldFilterProvider>
        </LoadingProvider>
      </PriceFilterProvider>
    </RatingFilterProvider>
  );
};
