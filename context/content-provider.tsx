"use client";

import * as React from "react";

import type { PortfolioContent } from "@/types/content";

const ContentContext = React.createContext<PortfolioContent | null>(null);

type ContentProviderProps = {
  value: PortfolioContent;
  children: React.ReactNode;
};

export function ContentProvider({ value, children }: ContentProviderProps) {
  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
}

export function useContent() {
  const value = React.useContext(ContentContext);
  if (!value) {
    throw new Error("useContent must be used within ContentProvider");
  }
  return value;
}
