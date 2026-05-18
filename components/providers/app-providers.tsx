"use client";

import { useEffect } from "react";
import { OfflineBanner } from "@/components/offline/offline-banner";
import { registerServiceWorker } from "@/lib/offline/register-sw";

export function AppProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    registerServiceWorker();
    const splash = document.getElementById("app-splash");
    if (splash) {
      requestAnimationFrame(() => {
        splash.classList.add("hidden");
        setTimeout(() => splash.remove(), 400);
      });
    }
  }, []);

  return (
    <>
      <OfflineBanner />
      {children}
    </>
  );
}
