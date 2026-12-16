"use client";

import { useEffect } from "react";
import type { WipaFeatureDetail } from "@/data/wipaFeaturesData";
import styles from "./FeatureDetailModal.module.css";

type Props = {
  feature: WipaFeatureDetail | null;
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

  if (!feature) return null;

  const badgeTint = `color-mix(in oklab, ${feature.accent} 34%, transparent)`;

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
            <button
              type="button"
              className={styles.ctaBtn}
              onClick={() => onOpenRoute(feature.route)}
            >
              Visit {feature.chef}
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
          {/* Left column: Workflow Flow Diagram + Metric Graph + Real-World Scenario */}
          <div className={styles.col}>
            <section className={styles.cardBox} aria-label="Feature workflow diagram">
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>{feature.flowTitle}</h3>
                <span className={styles.sectionSub}>End-to-End Platform Flow</span>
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
                <span className={styles.sectionSub}>Member Value Index</span>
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
                <span className={styles.sectionSub}>Real WIPA Member Scenario</span>
              </div>
              <div className={styles.useCaseGrid}>
                <div className={styles.useCaseBlock}>
                  <span className={styles.useCaseTag}>Member Need</span>
                  <p className={styles.useCaseText}>{feature.useCase.scenario}</p>
                </div>
                <div
                  className={styles.useCaseBlock}
                  style={{
                    background: `color-mix(in oklab, ${feature.accent} 14%, #ffffff)`,
                  }}
                >
                  <span className={styles.useCaseTag}>Platform Outcome</span>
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
                <span className={styles.sectionSub}>4 Key Takeaways</span>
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
                  <h3 className={styles.sectionTitle}>Included Highlights</h3>
                  <span className={styles.sectionSub}>Ready on Membership</span>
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
              Previous feature
            </button>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => onNavigate((currentIndex + 1) % totalCount)}
            >
              Next feature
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
            Pillar {String(currentIndex + 1).padStart(2, "0")} of{" "}
            {String(totalCount).padStart(2, "0")} · Press Esc to return to orbit
          </span>

          <button
            type="button"
            className={styles.ctaBtn}
            onClick={() => onOpenRoute("/plans")}
          >
            Join WIPA
          </button>
        </footer>
      </div>
    </div>
  );
}
