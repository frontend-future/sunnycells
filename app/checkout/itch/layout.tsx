import { Bricolage_Grotesque } from "next/font/google";
import { BrandProvider } from "@/components/core/brand";
import { FZ_BRAND } from "@/lib/quiz/fridayzoomiesOffer";
import styles from "@/app/quiz/itch/theme.module.css";

/* Same brand and theme the quiz checkout runs in, so the shared checkout component renders unchanged outside /quiz. */
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["500", "700", "800"], display: "swap" });

export default function CheckoutItchLayout({ children }: { children: React.ReactNode }) {
  return (
    <BrandProvider brand={FZ_BRAND}>
      <div className={`${styles.theme} ${bricolage.variable}`}>{children}</div>
    </BrandProvider>
  );
}
