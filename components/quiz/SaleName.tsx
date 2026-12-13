"use client";

import { useSyncExternalStore } from "react";
import { currentSale } from "@/lib/sales";

const subscribe = () => () => {};

/** The name of today's sale. The plans pages are prerendered, so the server's answer can be days old:
    the browser's own date replaces it right after hydration. */
export function SaleName() {
  return <>{useSyncExternalStore(subscribe, () => currentSale(), () => currentSale())}</>;
}
