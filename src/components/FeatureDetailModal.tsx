"use client";

import { useEffect, useState } from "react";
import type { ZenithPropertyDetail } from "@/data/zenithInfraData";
import styles from "./FeatureDetailModal.module.css";

type Props = {
  feature: ZenithPropertyDetail | null;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onOpenRoute: (route: string) => void;
};

export default function FeatureDetailModal({
  feature,
  totalCount,
  currentIndex,
  onClose,
  onNavigate,
  onOpenRoute,
}: Props) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(true);
  const [loanLakhs, setLoanLakhs] = useState(150); // ₹1.50 Cr default
  const [ratePct, setRatePct] = useState(8.5);
  const [tenureYrs, setTenureYrs] = useState(20);

  useEffect(() => {
    if (!feature) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNavigate((currentIndex + 1) % totalCount);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onNavigate((currentIndex - 1 + totalCount) % totalCount);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [feature, currentIndex, totalCount, onClose, onNavigate]);

  const galleryImages = feature
    ? Array.from(new Set([feature.image, ...(feature.gallery ?? [])].filter(Boolean)))
    : [];

  useEffect(() => {
    if (!feature || !autoTour || galleryImages.length <= 1) return;
    const timer = window.setInterval(() => {
      setActivePhotoIndex((prev) => (prev + 1) % galleryImages.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [feature, autoTour, galleryImages.length]);

  if (!feature) return null;

  const safePhotoIdx = activePhotoIndex < galleryImages.length ? activePhotoIndex : 0;
  const activePhoto = galleryImages[safePhotoIdx] ?? feature.image;
  const badgeTint = `color-mix(in oklab, ${feature.accent} 34%, transparent)`;

  const principal = loanLakhs * 100000;
  const monthlyRate = ratePct / 12 / 100;
  const months = tenureYrs * 12;
  const emi =
    monthlyRate > 0
      ? Math.round(
          (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
            (Math.pow(1 + monthlyRate, months) - 1)
        )
      : Math.round(principal / months);
  const formatInr = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={`${feature.title} ${feature.subtitle}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <div
          aria-hidden="true"
          className={styles.accentWash}
          style={{ background: feature.accent }}
        />

        <header className={styles.header}>
          <div className={styles.headerLeft}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={feature.image}
              alt={feature.alt ?? feature.label}
              className={styles.orbThumb}
            />
            <div className={styles.headerMeta}>
              <span className={styles.pillarTag} style={{ background: badgeTint }}>
                {String(currentIndex + 1).padStart(2, "0")} / {String(totalCount).padStart(2, "0")} ·{" "}
                {feature.kitchen}
              </span>
              <h2 className={styles.titleRow}>
                {feature.title} {feature.subtitle}
              </h2>
              <p className={styles.headline}>{feature.headline}</p>
            </div>
          </div>

          <div className={styles.headerActions}>
            {feature.brochureUrl ? (
              <a
                href={feature.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaBtn}
                style={{ textDecoration: "none", background: "#b8860b", color: "#ffffff" }}
              >
                Brochure PDF
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            ) : null}
            <button
              type="button"
              className={styles.ctaBtn}
              onClick={() => onOpenRoute(feature.route)}
            >
              Book Visit · {feature.chef}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M7 17 17 7M9 7h8v8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close modal"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </header>

        <div className={styles.body}>
          {/* Left column: Project Photo Gallery + Workflow + Metric Graph */}
          <div className={styles.col}>
            <section className={styles.cardBox} aria-label="Project photo gallery">
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>Project Photos &amp; Virtual Tour</h3>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span className={styles.sectionSub}>{galleryImages.length} Photos</span>
                  {galleryImages.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => setAutoTour((p) => !p)}
                      style={{
                        border: "1px solid #cbd5e1",
                        background: autoTour ? "#0f172a" : "#ffffff",
                        color: autoTour ? "#ffffff" : "#0f172a",
                        padding: "4px 10px",
                        borderRadius: "999px",
                        fontSize: "11.5px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      {autoTour ? "360° Tour: On" : "Play 360° Tour"}
                    </button>
                  ) : null}
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto}
                alt={feature.label ?? feature.title}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "14px",
                  display: "block",
                }}
              />
              {galleryImages.length > 1 ? (
                <div style={{ display: "flex", gap: "8px", marginTop: "10px", overflowX: "auto", paddingBottom: "4px" }}>
                  {galleryImages.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      style={{
                        border: idx === safePhotoIdx ? `2px solid ${feature.accent}` : "2px solid transparent",
                        padding: 0,
                        borderRadius: "8px",
                        overflow: "hidden",
                        cursor: "pointer",
                        flexShrink: 0,
                        background: "transparent",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgUrl}
                        alt=""
                        style={{ width: "64px", height: "46px", objectFit: "cover", display: "block" }}
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </section>

            <section className={styles.cardBox} aria-label="Feature workflow diagram">
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>{feature.flowTitle}</h3>
                <span className={styles.sectionSub}>End-to-End Zenith Infra Process</span>
              </div>

              <div className={styles.flowGrid}>
                {feature.flowNodes.map((node, idx) => (
                  <div key={node.step} className={styles.flowNode}>
                    <div className={styles.flowStepRow}>
                      <span className={styles.flowBadge} style={{ background: badgeTint }}>
                        {node.step}
                      </span>
                      {idx < feature.flowNodes.length - 1 ? (
                        <span className={styles.flowArrow} aria-hidden="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path
                              d="M5 12h14m-4-4 4 4-4 4"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      ) : (
                        <span
                          className={styles.flowArrow}
                          aria-hidden="true"
                          style={{ color: feature.accent, opacity: 1 }}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.5 14.4 9.6 21.5 12l-7.1 2.4L12 21.5l-2.4-7.1L2.5 12l7.1-2.4z" />
                          </svg>
                        </span>
                      )}
                    </div>
                    <h4 className={styles.flowLabel}>{node.label}</h4>
                    <p className={styles.flowDetail}>{node.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.cardBox} aria-label="Feature impact graph">
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>{feature.graphTitle}</h3>
                <span className={styles.sectionSub}>Zenith Quality Index</span>
              </div>

              <div className={styles.graphWrap}>
                {feature.graphBars.map((bar) => (
                  <div key={bar.label} className={styles.barItem}>
                    <div className={styles.barLabelRow}>
                      <span className={styles.barLabel}>{bar.label}</span>
                      <span className={styles.barValue}>{bar.value}%</span>
                    </div>
                    <div className={styles.barTrack}>
                      <div
                        className={styles.barFill}
                        style={{
                          width: `${bar.value}%`,
                          background: `linear-gradient(90deg, color-mix(in oklab, ${feature.accent} 70%, #0f172a 10%), ${feature.accent})`,
                        }}
                      />
                    </div>
                    <span className={styles.barNote}>{bar.note}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.cardBox} aria-label="Practice example">
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>In Practice</h3>
                <span className={styles.sectionSub}>Real Client Scenario</span>
              </div>
              <div className={styles.useCaseGrid}>
                <div className={styles.useCaseBlock}>
                  <span className={styles.useCaseTag}>Client Need</span>
                  <p className={styles.useCaseText}>{feature.useCase.scenario}</p>
                </div>
                <div
                  className={styles.useCaseBlock}
                  style={{
                    background: `color-mix(in oklab, ${feature.accent} 14%, #ffffff)`,
                  }}
                >
                  <span className={styles.useCaseTag}>Zenith Advantage</span>
                  <p className={styles.useCaseText}>{feature.useCase.outcome}</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right column: Detailed Pointer Messages & Highlights */}
          <div className={styles.col}>
            <section className={styles.cardBox} aria-label="Key feature pointers">
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>How This Works For You</h3>
                <span className={styles.sectionSub}>4 Key Highlights</span>
              </div>

              <div className={styles.pointerList}>
                {feature.pointers.map((pointer, idx) => (
                  <div key={pointer.title} className={styles.pointerCard}>
                    <div className={styles.pointerDot} style={{ background: badgeTint }}>
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h4 className={styles.pointerTitle}>{pointer.title}</h4>
                      <p className={styles.pointerText}>{pointer.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {feature.ingredients?.length ? (
              <section className={styles.cardBox} aria-label="Included capabilities">
                <div className={styles.sectionHeader}>
                  <h3 className={styles.sectionTitle}>Key Specifications</h3>
                  <span className={styles.sectionSub}>Included Standard</span>
                </div>
                <div className={styles.tagsRow}>
                  {feature.ingredients.map((item) => (
                    <span
                      key={item}
                      className={styles.tagChip}
                      style={{
                        background: `color-mix(in oklab, ${feature.accent} 20%, rgba(15, 23, 42, 0.04))`,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            ) : null}

            <section className={styles.cardBox} aria-label="Home loan EMI calculator">
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>Home Loan EMI Estimator</h3>
                <span className={styles.sectionSub}>Indicative INR</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px", fontWeight: 600 }}>
                  <span>Loan Amount: ₹{(loanLakhs / 100).toFixed(2)} Cr</span>
                  <span>Rate: {ratePct.toFixed(1)}% · {tenureYrs} Yrs</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={1000}
                  step={25}
                  value={loanLakhs}
                  onChange={(e) => setLoanLakhs(Number(e.target.value))}
                  aria-label="Loan amount in lakhs"
                />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#475569", display: "flex", flexDirection: "column", gap: "4px" }}>
                    Interest (% p.a.)
                    <input
                      type="number"
                      min={6}
                      max={15}
                      step={0.1}
                      value={ratePct}
                      onChange={(e) => setRatePct(Math.max(1, Number(e.target.value) || 8.5))}
                      style={{ padding: "6px 9px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                    />
                  </label>
                  <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#475569", display: "flex", flexDirection: "column", gap: "4px" }}>
                    Tenure (Years)
                    <input
                      type="number"
                      min={5}
                      max={30}
                      step={1}
                      value={tenureYrs}
                      onChange={(e) => setTenureYrs(Math.min(30, Math.max(1, Number(e.target.value) || 20)))}
                      style={{ padding: "6px 9px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                    />
                  </label>
                </div>
                <div
                  style={{
                    marginTop: "4px",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    background: `color-mix(in oklab, ${feature.accent} 14%, #f8fafc)`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#334155" }}>Estimated Monthly EMI</span>
                  <strong style={{ fontSize: "18px", fontWeight: 800, color: "#0f172a" }}>{formatInr(emi)}/mo</strong>
                </div>
              </div>
            </section>
          </div>
        </div>

        <footer className={styles.footer}>
          <div className={styles.navGroup}>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => onNavigate((currentIndex - 1 + totalCount) % totalCount)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m15 18-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Previous project
            </button>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => onNavigate((currentIndex + 1) % totalCount)}
            >
              Next project
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m9 18 6-6-6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <span className={styles.progressText}>
            Development {String(currentIndex + 1).padStart(2, "0")} of{" "}
            {String(totalCount).padStart(2, "0")} · Press Esc to return to orbit
          </span>

          <button
            type="button"
            className={styles.ctaBtn}
            onClick={() => onOpenRoute(feature.route)}
          >
            Book Private Tour
          </button>
        </footer>
      </div>
    </div>
  );
}
