"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/** Edge swipe to go back (native-like) on nested screens */
export function SwipeBack({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const startX = useRef(0);
  const startY = useRef(0);

  useEffect(() => {
    const onStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      startX.current = t.clientX;
      startY.current = t.clientY;
    };
    const onEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - startX.current;
      const dy = Math.abs(t.clientY - startY.current);
      if (startX.current < 24 && dx > 80 && dy < 50) {
        router.back();
      }
    };
    document.addEventListener("touchstart", onStart, { passive: true });
    document.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      document.removeEventListener("touchstart", onStart);
      document.removeEventListener("touchend", onEnd);
    };
  }, [router]);

  return <>{children}</>;
}
