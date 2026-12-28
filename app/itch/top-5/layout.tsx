import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import type { ReactNode } from "react";
import { META } from "@/lib/content/itch-top-5";

const raleway = Raleway({ subsets: ["latin"], weight: ["400", "700", "800"], display: "swap", variable: "--font-raleway" });

export const metadata: Metadata = { title: META.title, description: META.description };

export default function Layout({ children }: { children: ReactNode }) {
  return <div className={raleway.variable}>{children}</div>;
}
