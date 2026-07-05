"use client";

import type { ReactNode } from "react";
import clsx from "clsx";

export default function PhoneMockup({
  children,
  size = "default",
  glow = true,
  time = "9:41",
  className,
}: {
  children: ReactNode;
  size?: "default" | "small";
  glow?: boolean;
  time?: string;
  className?: string;
}) {
  return (
    <div className={clsx("iphone-wrap", size === "small" && "small", className)}>
      {glow && <div className="iphone-glow" aria-hidden="true" />}
      <div className="iphone-frame">
        <div className="iphone-side-btn" aria-hidden="true" />
        <div className="iphone-screen">
          <div className="iphone-island" />
          <div className="iphone-reflection" aria-hidden="true" />
          <div className="iphone-content">
            <div
              style={{
                position: "absolute",
                top: 16,
                left: 24,
                right: 24,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "rgba(255,255,255,0.85)",
                zIndex: 3,
              }}
            >
              <span>{time}</span>
              <span>●●●●</span>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
