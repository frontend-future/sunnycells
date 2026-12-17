import type { Metadata } from "next";
import { JointAdvertorial } from "@/components/itch-quiz/JointAdvertorial";

export const metadata: Metadata = {
  description: "Why your dog is slow to get up, and how daily omega oil supports their joints.",
};

export default function JointAdvertorialPage() {
  return <JointAdvertorial />;
}
