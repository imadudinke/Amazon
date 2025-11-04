"use client";
import React, { createContext, useContext, useState } from "react";

type LoaderContextType = {
  isLoading: Boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

const LoaderContext = createContext<LoaderContextType | undefined>(undefined);

export const LoadingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <LoaderContext.Provider value={{ isLoading, setIsLoading }}>
      {children}
    </LoaderContext.Provider>
  );
};

export const useSetLoading = () => {
  const ctx = useContext(LoaderContext);
  if (!ctx) throw new Error("Unable to load");
  return ctx;
};
