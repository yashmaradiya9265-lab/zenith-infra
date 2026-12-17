import type { Metadata } from "next";
import InfoPageShell from "@/components/InfoPageShell";
import { DEFAULT_OTHERS } from "@/data/zenithInfraData";
import { readCmsData } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Zenith Infra Ltd. | Architectural Real Estate India",
  description:
    "Discover Zenith Infra Ltd.'s architectural legacy, IGBC Platinum sustainability standards, Vaastu-aligned planning, and 24M+ sq. ft. delivered across India.",
};

export default async function AboutPage() {
  const cms = await readCmsData();
  const entry = cms.others.find((o) => o.slug === "about") ?? DEFAULT_OTHERS[0];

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
          marginTop: "24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "12px",
        }}
      >
        {[
          { num: "24M+", label: "Sq. Ft. Delivered" },
          { num: `${cms.locations.length} Cities`, label: "Pan-India Presence" },
          { num: "10-Year", label: "Structural Warranty" },
          { num: "IGBC", label: "Platinum Certified" },
        ].map((s) => (
          <div
            key={s.label}
            style={{ padding: "16px 18px", borderRadius: "16px", background: "#ffffff", border: "1px solid #e2e8f0" }}
          >
            <div style={{ fontSize: "22px", fontWeight: 800 }}>{s.num}</div>
            <div style={{ fontSize: "12.5px", color: "#64748b", marginTop: "2px" }}>{s.label}</div>
          </div>
        ))}
      </section>

      <section
        style={{
          marginTop: "24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "18px",
        }}
      >
        {[
          {
            title: "Vaastu & Daylight Engineering",
            desc: "Every residence is oriented for natural cross-ventilation, morning sunlight, and zero wasted corridor space.",
            img: "/images/zenith/penthouse-interior.jpg",
          },
          {
            title: "Biophilic Urban Masterplans",
            desc: "Over 65% open landscaped podiums, rainwater harvesting lagoons, and native tree canopies cool microclimates by up to 4°C.",
            img: "/images/zenith/biophilic-terraces.jpg",
          },
          {
            title: "Hospitality-Grade Living",
            desc: "Residents enjoy 45,000 sq. ft. sky clubhouses, biometric access, EV-ready basements, and 24/7 concierge care.",
            img: "/images/zenith/sky-clubhouse.jpg",
          },
        ].map((card) => (
          <article
            key={card.title}
            style={{
              background: "#ffffff",
              borderRadius: "20px",
              overflow: "hidden",
              border: "1px solid #e2e8f0",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.img} alt={card.title} style={{ width: "100%", height: "190px", objectFit: "cover", display: "block" }} />
            <div style={{ padding: "18px" }}>
              <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>{card.title}</h2>
              <p style={{ margin: "8px 0 0", fontSize: "13.5px", lineHeight: 1.55, color: "#475569" }}>{card.desc}</p>
            </div>
          </article>
        ))}
      </section>
    </InfoPageShell>
  );
}
