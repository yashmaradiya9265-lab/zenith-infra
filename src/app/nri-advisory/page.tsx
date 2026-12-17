import type { Metadata } from "next";
import InfoPageShell from "@/components/InfoPageShell";
import { DEFAULT_OTHERS } from "@/data/zenithInfraData";
import { readCmsData } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "NRI & Global Advisory | Zenith Infra Ltd.",
  description:
    "FEMA-compliant legal structuring, home loans, virtual tours, and turnkey property management for NRI and OCI buyers.",
};

export default async function NriAdvisoryPage() {
  const cms = await readCmsData();
  const entry = cms.others.find((o) => o.slug === "nri-advisory") ?? DEFAULT_OTHERS[2];

  return (
    <InfoPageShell
      eyebrow={entry.title}
      tag={entry.tag}
      title={entry.heroTitle || entry.title}
      summary={entry.summary}
      image={entry.image}
      imageAlt={entry.title}
    >
      <section
        style={{
          marginTop: "28px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "16px",
        }}
      >
        {[
          {
            title: "FEMA & Repatriation Guidance",
            desc: "Dedicated chartered accountants guide NRE, NRO, and FCNR(B) remittances and compliant repatriation of sale proceeds.",
          },
          {
            title: "Live 4K Virtual Walkthroughs",
            desc: "Schedule private video tours of actual show suites, sea-facing decks, and construction progress from anywhere in the world.",
          },
          {
            title: "Fast-Track NRI Home Loans",
            desc: "Pre-approved tie-ups with HDFC, ICICI, and SBI NRI desks for remote digital sanctioning and documentation.",
          },
          {
            title: "Turnkey Asset & Rental Care",
            desc: "End-to-end corporate tenant onboarding, interior fit-outs, and year-round villa/apartment maintenance.",
          },
        ].map((item) => (
          <div key={item.title} style={{ background: "#ffffff", borderRadius: "20px", padding: "22px", border: "1px solid #e2e8f0" }}>
            <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 700 }}>{item.title}</h2>
            <p style={{ margin: "8px 0 0", fontSize: "13.5px", lineHeight: 1.55, color: "#475569" }}>{item.desc}</p>
          </div>
        ))}
      </section>
    </InfoPageShell>
  );
}
