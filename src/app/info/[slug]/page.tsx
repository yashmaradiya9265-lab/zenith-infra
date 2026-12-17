import { notFound } from "next/navigation";
import InfoPageShell from "@/components/InfoPageShell";
import { readCmsData } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

export default async function DynamicOtherInfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await readCmsData();
  const item = cms.others.find((o) => o.slug === slug);
  if (!item) notFound();

  return (
    <InfoPageShell
      eyebrow={item.title}
      tag={item.tag}
      title={item.heroTitle || item.title}
      summary={item.summary}
      image={item.image}
      imageAlt={item.title}
    />
  );
}
