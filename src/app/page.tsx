import FeaturesExperience from "@/components/FeaturesExperience";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features | Women's IP Alliance (WIPA)",
  description:
    "Explore the global features powering Women's IP Alliance — including 10-language messaging, 14 platform pillars, and the WIPA Resource Library.",
};

export default function HomePage() {
  return (
    <main style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh" }}>
      <FeaturesExperience />
    </main>
  );
}
