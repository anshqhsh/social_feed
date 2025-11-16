"use client";

import { useEffect, useState } from "react";

export function MSWProvider({ children }: { children: React.ReactNode }) {
  const [mswReady, setMswReady] = useState(false);

  useEffect(() => {
    async function initMSW() {
      if (typeof window !== "undefined") {
        const { worker } = await import("@/mocks/browser");
        await worker.start({
          onUnhandledRequest: "bypass",
        });
        setMswReady(true);
      }
    }

    if (process.env.NODE_ENV === "development") {
      initMSW();
    } else {
      setMswReady(true);
    }
  }, []);

  if (!mswReady && process.env.NODE_ENV === "development") {
    return null;
  }

  return <>{children}</>;
}
