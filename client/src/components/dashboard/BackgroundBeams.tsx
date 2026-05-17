import React from "react";

export function BackgroundBeams({ children }: { children: React.ReactNode }) {
  return <div className="relative overflow-hidden">{children}</div>;
}
