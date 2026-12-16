import FeaturesExperience from "@/components/FeaturesExperience";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features | Women's IP Alliance (WIPA)",
  description:
    "Explore the global features powering Women's IP Alliance — including real-time messaging across 10 languages.",
};

export default function FeaturesPage() {
  return (
    <main style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh" }}>
      <FeaturesExperience />
    </main>
  );
}
