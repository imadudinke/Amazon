"use client";
import React, { createContext, useContext, useState } from "react";

type RatingFilterContextType = {
  rating: number;
  setRating: React.Dispatch<React.SetStateAction<number>>;
};

const RatingFilterContext = createContext<RatingFilterContextType | undefined>(
  undefined
);

export const RatingFilterProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [rating, setRating] = useState<number>(0);
  return (
    <RatingFilterContext.Provider value={{ rating, setRating }}>
      {children}
    </RatingFilterContext.Provider>
  );
};

export const useRatingFilter = () => {
  const ctx = useContext(RatingFilterContext);
  if (!ctx)
    throw new Error("useRatingFilter must be used within RatingFilterProvider");
  return ctx;
};
