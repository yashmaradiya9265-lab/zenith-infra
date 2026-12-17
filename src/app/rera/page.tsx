import type { Metadata } from "next";
import InfoPageShell from "@/components/InfoPageShell";
import { DEFAULT_OTHERS } from "@/data/zenithInfraData";
import { readCmsData } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "RERA & Legal Compliance | Zenith Infra Ltd.",
  description:
    "Explore Zenith Infra's state-wise RERA registrations, 70% escrow protection, carpet-area transparency, and structural quality audits.",
};

export default async function ReraPage() {
  const cms = await readCmsData();
  const entry = cms.others.find((o) => o.slug === "rera") ?? DEFAULT_OTHERS[1];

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
            title: "70% Escrow Ring-Fencing",
            desc: "70% of project collections are deposited in a statutory RERA escrow account dedicated exclusively to land and construction costs.",
          },
          {
            title: "Transparent Carpet Area",
            desc: "All floorplans, agreements, and pricing sheets quote exact RERA-defined net usable carpet area with zero hidden loading.",
          },
          {
            title: "State RERA Registrations",
            desc: "Active compliance across MahaRERA (Mumbai, Pune, Navi Mumbai), Goa RERA, Karnataka RERA, Haryana RERA, and GIFT IFSC.",
          },
          {
            title: "Quarterly Structural Audits",
            desc: "Independent third-party concrete strength, waterproofing, and seismic safety audits published every quarter.",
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
