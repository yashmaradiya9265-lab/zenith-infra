"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { DEFAULT_OTHERS, DEFAULT_WORKS, type OtherItem, type WorkItem } from "@/data/zenithInfraData";

export type InfoModalTab = "works" | "others" | null;

type Props = {
  activeTab: InfoModalTab;
  works?: WorkItem[];
  others?: OtherItem[];
  onClose: () => void;
};

function getOtherHref(slug: string): string {
  if (slug === "about") return "/about";
  if (slug === "rera") return "/rera";
  if (slug === "nri-advisory") return "/nri-advisory";
  return `/info/${slug}`;
}

export default function MenuInfoModal({
  activeTab,
  works = DEFAULT_WORKS,
  others = DEFAULT_OTHERS,
  onClose,
}: Props) {
  const worksList = works.length > 0 ? works : DEFAULT_WORKS;
  const othersList = others.length > 0 ? others : DEFAULT_OTHERS;
  useEffect(() => {
    if (!activeTab) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeTab, onClose]);

  return (
    <AnimatePresence>
      {activeTab ? (
        <motion.div
          key={`menu-info-${activeTab}`}
          role="dialog"
          aria-modal="true"
          aria-label={activeTab === "works" ? "Zenith Infra Works" : "Zenith Infra Others"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1400,
            display: "grid",
            placeItems: "center",
            padding: "16px",
            background: "rgba(15, 23, 42, 0.56)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: "min(100%, 860px)",
              maxHeight: "calc(100svh - 32px)",
              overflowY: "auto",
              background: "#ffffff",
              color: "#0f172a",
              borderRadius: "24px",
              padding: "28px",
              boxShadow: "0 30px 72px -20px rgba(15, 23, 42, 0.42)",
              fontFamily: "'Outfit', ui-sans-serif, system-ui, sans-serif",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
              <div>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#b8860b",
                  }}
                >
                  {activeTab === "works" ? "Zenith Infra · Track Record" : "Zenith Infra · Governance & More"}
                </span>
                <h2 style={{ margin: "4px 0 0", fontSize: "26px", fontWeight: 700, letterSpacing: "-0.025em" }}>
                  {activeTab === "works" ? "Our Works & Landmarks" : "About, RERA & Advisory"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                style={{
                  border: 0,
                  background: "rgba(15, 23, 42, 0.06)",
                  color: "#0f172a",
                  width: "34px",
                  height: "34px",
                  borderRadius: "999px",
                  fontSize: "18px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>

            {activeTab === "works" ? (
              <>
                <div
                  style={{
                    marginTop: "18px",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                    gap: "12px",
                  }}
                >
                  {[
                    { num: "24M+", label: "Sq. Ft. Delivered" },
                    { num: "14,500+", label: "Happy Families" },
                    { num: "100%", label: "RERA On-Time Delivery" },
                    { num: "18", label: "IGBC / LEED Awards" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      style={{
                        padding: "14px 16px",
                        borderRadius: "14px",
                        background: "#f8fafc",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <div style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.03em" }}>{stat.num}</div>
                      <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: "18px",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: "14px",
                  }}
                >
                  {worksList.map((work, idx) => (
                    <div
                      key={`${work.name}-${idx}`}
                      style={{
                        borderRadius: "16px",
                        overflow: "hidden",
                        border: "1px solid #e2e8f0",
                        background: "#ffffff",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={work.image}
                        alt={work.name}
                        style={{ width: "100%", height: "130px", objectFit: "cover", display: "block" }}
                      />
                      <div style={{ padding: "12px 14px" }}>
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 700,
                            color: work.status.startsWith("Delivered") ? "#0f766e" : "#b45309",
                          }}
                        >
                          {work.status} · {work.city}
                        </span>
                        <h3 style={{ margin: "4px 0 2px", fontSize: "15.5px", fontWeight: 700 }}>{work.name}</h3>
                        <p style={{ margin: 0, fontSize: "12.5px", color: "#64748b" }}>{work.area}</p>
                        {work.brochureUrl ? (
                          <a
                            href={work.brochureUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "5px",
                              marginTop: "8px",
                              fontSize: "12px",
                              fontWeight: 700,
                              color: "#0f172a",
                              textDecoration: "none",
                            }}
                          >
                            View Brochure PDF ↗
                          </a>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div
                style={{
                  marginTop: "18px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                  gap: "14px",
                }}
              >
                {othersList.map((item, idx) => (
                  <Link
                    key={`${item.slug}-${idx}`}
                    href={getOtherHref(item.slug)}
                    onClick={onClose}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: "18px",
                      overflow: "hidden",
                      border: "1px solid #e2e8f0",
                      background: "#f8fafc",
                      textDecoration: "none",
                      color: "inherit",
                      transition: "transform 180ms ease, box-shadow 180ms ease",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: "100%", height: "120px", objectFit: "cover", display: "block" }}
                    />
                    <div style={{ padding: "16px", display: "flex", flexDirection: "column", flex: 1 }}>
                      <span
                        style={{
                          fontSize: "10.5px",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "#b8860b",
                        }}
                      >
                        {item.tag}
                      </span>
                      <h3 style={{ margin: "4px 0 0", fontSize: "16.5px", fontWeight: 700 }}>{item.title}</h3>
                      <p style={{ margin: "6px 0 14px", fontSize: "13px", color: "#475569", lineHeight: 1.5, flex: 1 }}>
                        {item.summary}
                      </p>
                      <span style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a" }}>{item.cta}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div style={{ marginTop: "20px", display: "flex", justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  border: "1px solid #cbd5e1",
                  background: "#ffffff",
                  color: "#0f172a",
                  padding: "10px 18px",
                  borderRadius: "11px",
                  fontSize: "13.5px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
