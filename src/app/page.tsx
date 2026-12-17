import FeaturesExperience from "@/components/FeaturesExperience";
import { readCmsData } from "@/lib/cmsStore";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Zenith Infra | Architectural Real Estate & Urban Developments",
  description:
    "Explore Zenith Infra's signature residential towers, Grade-A commercial hubs, waterfront villas, and sustainable urban infrastructure.",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ modal?: string }>;
}) {
  const [initialData, params] = await Promise.all([readCmsData(), searchParams]);
  const initialModal = params.modal === "others" ? "others" : params.modal === "works" ? "works" : null;

  return (
    <main style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh" }}>
      <FeaturesExperience initialData={initialData} initialModal={initialModal} />
    </main>
  );
}
