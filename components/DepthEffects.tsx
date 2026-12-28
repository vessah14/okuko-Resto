"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initDepth } from "@/lib/depth";

/** Parallaxe des grandes photos, réinitialisée à chaque page. */
export default function DepthEffects() {
  const pathname = usePathname();
  useEffect(() => {
    const controller = new AbortController();
    initDepth(controller.signal);
    return () => controller.abort();
  }, [pathname]);
  return null;
}
