"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FeaturesLanguageWash from "@/components/FeaturesLanguageWash";
import FeatureDetailModal from "@/components/FeatureDetailModal";
import FeaturesResourceLibrary from "@/components/FeaturesResourceLibrary";
import { DishOrbitCarousel } from "@/components/ui/dish-orbit-carousel";
import { WIPA_FEATURES } from "@/data/wipaFeaturesData";

gsap.registerPlugin(ScrollTrigger);

type ViewPhase = "languages" | "fading" | "dishes" | "library";
type MenuOptionId = "languages" | "dishes" | "library";

const MENU_ITEMS: Array<{
  id: MenuOptionId;
  num: string;
  title: string;
  meta: string;
}> = [
  { id: "languages", num: "01", title: "Languages", meta: "10 Languages" },
  { id: "dishes", num: "02", title: "Features", meta: "14 Pillars" },
  { id: "library", num: "03", title: "Resource Library", meta: "13 Resources" },
];

const WIPA_SITE_URL =
  process.env.NEXT_PUBLIC_WIPA_SITE_URL || "https://www.womensipalliance.com";

export default function FeaturesExperience() {
  const [phase, setPhase] = useState<ViewPhase>("languages");
  const [dishesVisible, setDishesVisible] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLanguagesEnd = useCallback(() => {
    setPhase((prev) => (prev === "languages" ? "fading" : prev));
  }, []);

  useEffect(() => {
    if (phase !== "fading") return;
    const timer = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      setPhase("dishes");
    }, 650);
    return () => {
      window.clearTimeout(timer);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "dishes") return;
    let cancelled = false;
    const raf1 = requestAnimationFrame(() => {
      if (cancelled) return;
      ScrollTrigger.refresh();
      setDishesVisible(true);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
    };
  }, [phase]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const switchToPhase = (target: MenuOptionId) => {
    setMenuOpen(false);
    setModalIndex(null);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (target !== "dishes") setDishesVisible(false);
    setPhase(target);
  };

  const openMainSiteRoute = useCallback((route: string) => {
    const base = WIPA_SITE_URL.replace(/\/$/, "");
    const target = `${base}${route.startsWith("/") ? route : `/${route}`}`;
    window.open(target, "_blank", "noopener,noreferrer");
  }, []);

  const activeMenuId: MenuOptionId =
    phase === "dishes" ? "dishes" : phase === "library" ? "library" : "languages";

  return (
    <>
      {phase === "library" ? (
        <FeaturesResourceLibrary onOpenMenu={() => setMenuOpen((prev) => !prev)} />
      ) : phase === "dishes" ? (
        <div
          style={{
            opacity: dishesVisible ? 1 : 0,
            transition: "opacity 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <DishOrbitCarousel
            dishes={WIPA_FEATURES}
            loop={true}
            ariaLabel="WIPA platform features"
            tabLabels={["Overview", "Highlights"]}
            primaryActionLabel="Know more"
            secondaryActionLabel="Join WIPA"
            cardFooterMode="feature"
            badgeMode="index"
            onPlay={(_dish, idx) => setModalIndex(idx)}
            onOrder={() => openMainSiteRoute("/plans")}
            onMenu={() => setMenuOpen((prev) => !prev)}
          />
        </div>
      ) : (
        <div
          style={{
            opacity: phase === "fading" ? 0 : 1,
            transition: "opacity 650ms cubic-bezier(0.22, 1, 0.36, 1)",
            pointerEvents: phase === "fading" ? "none" : "auto",
          }}
        >
          <FeaturesLanguageWash
            onReachEnd={handleLanguagesEnd}
            onOpenMenu={() => setMenuOpen((prev) => !prev)}
          />
        </div>
      )}

      <FeatureDetailModal
        feature={modalIndex !== null ? WIPA_FEATURES[modalIndex] ?? null : null}
        totalCount={WIPA_FEATURES.length}
        currentIndex={modalIndex ?? 0}
        onClose={() => setModalIndex(null)}
        onNavigate={(nextIdx) => setModalIndex(nextIdx)}
        onOpenRoute={(route) => {
          setModalIndex(null);
          openMainSiteRoute(route);
        }}
      />

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="features-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Features view selector"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setMenuOpen(false);
            }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1300,
              background: "rgba(15, 23, 42, 0.14)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "fixed",
                top: "70px",
                right: "5vw",
                width: "min(86vw, 286px)",
                fontFamily: "'Outfit', ui-sans-serif, system-ui, sans-serif",
                background: "rgba(255, 255, 255, 0.84)",
                backdropFilter: "blur(24px) saturate(160%)",
                WebkitBackdropFilter: "blur(24px) saturate(160%)",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.65)",
                boxShadow:
                  "0 24px 56px -14px rgba(15, 23, 42, 0.22), 0 1px 0 rgba(15, 23, 42, 0.06) inset",
                padding: "8px",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              {MENU_ITEMS.map((item) => {
                const isActive = activeMenuId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    onClick={() => switchToPhase(item.id)}
                    style={{
                      position: "relative",
                      border: 0,
                      background: isActive ? "rgba(15, 23, 42, 0.06)" : "transparent",
                      borderRadius: "14px",
                      padding: "13px 14px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      color: "#0f172a",
                      fontFamily: "inherit",
                      transition: "background-color 220ms ease",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "11px" }}>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 500,
                          letterSpacing: "0.02em",
                          fontVariantNumeric: "tabular-nums",
                          color: isActive ? "#0f172a" : "rgba(15, 23, 42, 0.42)",
                          transition: "color 220ms ease",
                        }}
                      >
                        {item.num}
                      </span>
                      <span
                        style={{
                          fontSize: "16px",
                          fontWeight: isActive ? 600 : 400,
                          letterSpacing: "-0.02em",
                          color: isActive ? "#0f172a" : "rgba(15, 23, 42, 0.72)",
                          transition: "color 220ms ease",
                        }}
                      >
                        {item.title}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          fontSize: "11.5px",
                          fontWeight: 400,
                          color: "rgba(15, 23, 42, 0.48)",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {item.meta}
                      </span>
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          background: isActive ? "#5a32fa" : "rgba(15, 23, 42, 0.14)",
                          boxShadow: isActive ? "0 0 10px rgba(90, 50, 250, 0.55)" : "none",
                          transition: "all 260ms ease",
                        }}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
