import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import type { ReactNode } from "react";
import { BrandProvider } from "@/components/core/brand";
import { META } from "@/lib/content/itch-top-5";
import { FZ_BRAND } from "@/lib/quiz/fridayzoomiesOffer";
import styles from "../../quiz/itch/theme.module.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = { title: META.title, description: META.description };

export default function ItchTop5Layout({ children }: { children: ReactNode }) {
  return (
    <BrandProvider brand={FZ_BRAND}>
      <div className={`${styles.theme} ${bricolage.variable}`}>{children}</div>
    </BrandProvider>
  );
}
