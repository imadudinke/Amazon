"use client";
import React, { createContext, useContext, useState } from "react";

type SoldFilterContextType = {
  totalSold: [number, number];
  setTotalSold: React.Dispatch<React.SetStateAction<[number, number]>>;
};

const SoldFilterContext = createContext<SoldFilterContextType | undefined>(
  undefined
);

export const SoldFilterProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [totalSold, setTotalSold] = useState<[number, number]>([0, 100000]);
  return (
    <SoldFilterContext.Provider value={{ totalSold, setTotalSold }}>
      {children}
    </SoldFilterContext.Provider>
  );
};

export const useSoldFilter = () => {
  const ctx = useContext(SoldFilterContext);
  if (!ctx)
    throw new Error("useSoldFilter must be used within SoldFilterProvider");
  return ctx;
};
