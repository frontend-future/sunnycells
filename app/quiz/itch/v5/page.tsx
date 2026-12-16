import type { Metadata } from "next";
import { ItchAdvertorialV5 } from "@/components/itch-quiz/ItchAdvertorialV5";

export const metadata: Metadata = {
  description: "Why your dog keeps scratching, and how daily salmon oil supports their skin.",
};

export default function FridayZoomiesAdvertorialV5Page() {
  return <ItchAdvertorialV5 />;
}
