"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FeaturesLanguageWash from "@/components/FeaturesLanguageWash";
import FeatureDetailModal from "@/components/FeatureDetailModal";
import FeaturesResourceLibrary from "@/components/FeaturesResourceLibrary";
import ContactUsModal from "@/components/ContactUsModal";
import MenuInfoModal, { type InfoModalTab } from "@/components/MenuInfoModal";
import LocationProjectsModal from "@/components/LocationProjectsModal";
import { DishOrbitCarousel } from "@/components/ui/dish-orbit-carousel";
import type { WashSlide } from "@/components/ui/colour-wash";
import type { DrumItem } from "@/components/ui/word-drum";
import {
  DEFAULT_AMENITIES,
  DEFAULT_LOCATIONS,
  DEFAULT_OTHERS,
  DEFAULT_WORKS,
  ZENITH_PROPERTIES,
  type OtherItem,
  type WorkItem,
  type ZenithPropertyDetail,
} from "@/data/zenithInfraData";

gsap.registerPlugin(ScrollTrigger);

type ViewPhase = "languages" | "fading" | "dishes" | "library";
type MenuOptionId = "languages" | "dishes" | "library";

type InitialCmsData = {
  locations: WashSlide[];
  developments: ZenithPropertyDetail[];
  amenities: DrumItem[];
  works?: WorkItem[];
  others?: OtherItem[];
};

export default function FeaturesExperience({
  initialData,
  initialModal = null,
}: {
  initialData?: InitialCmsData;
  initialModal?: InfoModalTab;
}) {
  const [locations, setLocations] = useState<WashSlide[]>(initialData?.locations ?? DEFAULT_LOCATIONS);
  const [developments, setDevelopments] = useState<ZenithPropertyDetail[]>(
    initialData?.developments ?? ZENITH_PROPERTIES
  );
  const [amenities, setAmenities] = useState<DrumItem[]>(initialData?.amenities ?? DEFAULT_AMENITIES);
  const [works, setWorks] = useState<WorkItem[]>(initialData?.works ?? DEFAULT_WORKS);
  const [others, setOthers] = useState<OtherItem[]>(initialData?.others ?? DEFAULT_OTHERS);
  const [cmsVersion, setCmsVersion] = useState(0);
  const lastHashRef = useRef<string>(
    JSON.stringify({
      locations: initialData?.locations ?? DEFAULT_LOCATIONS,
      developments: initialData?.developments ?? ZENITH_PROPERTIES,
      amenities: initialData?.amenities ?? DEFAULT_AMENITIES,
      works: initialData?.works ?? DEFAULT_WORKS,
      others: initialData?.others ?? DEFAULT_OTHERS,
    })
  );
  const [phase, setPhase] = useState<ViewPhase>("languages");
  const [locationsStartAtEnd, setLocationsStartAtEnd] = useState(false);
  const [dishesVisible, setDishesVisible] = useState(false);
  const [currentDishIndex, setCurrentDishIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [infoModalTab, setInfoModalTab] = useState<InfoModalTab>(initialModal);
  const [selectedLocation, setSelectedLocation] = useState<WashSlide | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactProperty, setContactProperty] = useState<ZenithPropertyDetail | null>(null);
  const atZeroSinceRef = useRef<number>(0);
  const atLastSinceRef = useRef<number>(0);

  useEffect(() => {
    if (window.location.search.includes("modal=")) {
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const syncCms = () => {
      fetch("/api/cms", {
        cache: "no-store",
        headers: { "x-zenith-client": "1" },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!active || !data) return;
          const nextLoc = Array.isArray(data.locations) && data.locations.length > 0 ? data.locations : DEFAULT_LOCATIONS;
          const nextDev = Array.isArray(data.developments) && data.developments.length > 0 ? data.developments : ZENITH_PROPERTIES;
          const nextAm = Array.isArray(data.amenities) && data.amenities.length > 0 ? data.amenities : DEFAULT_AMENITIES;
          const nextWorks = Array.isArray(data.works) && data.works.length > 0 ? data.works : DEFAULT_WORKS;
          const nextOthers = Array.isArray(data.others) && data.others.length > 0 ? data.others : DEFAULT_OTHERS;
          const nextHash = JSON.stringify({ locations: nextLoc, developments: nextDev, amenities: nextAm, works: nextWorks, others: nextOthers });
          if (nextHash !== lastHashRef.current) {
            lastHashRef.current = nextHash;
            setLocations(nextLoc);
            setDevelopments(nextDev);
            setAmenities(nextAm);
            setWorks(nextWorks);
            setOthers(nextOthers);
            setCmsVersion((v) => v + 1);
          }
        })
        .catch(() => {});
    };

    syncCms();
    const onFocus = () => syncCms();
    const onVisibility = () => {
      if (document.visibilityState === "visible") syncCms();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      active = false;
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const BOTTOM_NAV_ITEMS: Array<{
    id: MenuOptionId;
    title: string;
  }> = [
    { id: "languages", title: "Locations" },
    { id: "dishes", title: "Developments" },
    { id: "library", title: "Amenities" },
  ];

  const DROPDOWN_MENU_ITEMS: Array<{
    id: "works" | "others";
    num: string;
    title: string;
    meta: string;
  }> = [
    { id: "works", num: "01", title: "Works", meta: "Delivered & Ongoing" },
    { id: "others", num: "02", title: "Others", meta: "About · RERA · NRI" },
  ];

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

  const openContact = useCallback((property: ZenithPropertyDetail | null = null) => {
    setMenuOpen(false);
    setContactProperty(property);
    setContactOpen(true);
  }, []);

  const switchToPhase = (target: MenuOptionId) => {
    setMenuOpen(false);
    setModalIndex(null);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (target !== "dishes") setDishesVisible(false);
    if (target === "dishes") setCurrentDishIndex(0);
    if (target === "languages") setLocationsStartAtEnd(false);
    setPhase(target);
  };

  // Ensure returning to Locations starts at top (Mumbai) unless reversing via scroll from Developments
  useEffect(() => {
    if (phase !== "languages" || locationsStartAtEnd) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    });
    return () => cancelAnimationFrame(raf);
  }, [phase, locationsStartAtEnd]);

  // Track how long user has been on the first (index 0) or last development
  useEffect(() => {
    if (phase === "dishes" && currentDishIndex === 0) {
      atZeroSinceRef.current = Date.now();
    }
    if (phase === "dishes" && currentDishIndex === developments.length - 1) {
      atLastSinceRef.current = Date.now();
    }
  }, [phase, currentDishIndex, developments.length]);

  // Smooth scroll transitions between Locations <-> Developments <-> Amenities
  useEffect(() => {
    if (modalIndex !== null || contactOpen || menuOpen) return;
    if (phase !== "dishes" && phase !== "library") return;

    const goBackToLocationsReverse = () => {
      setDishesVisible(false);
      setLocationsStartAtEnd(true);
      setPhase("languages");
    };

    const goToAmenities = () => {
      setDishesVisible(false);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      setPhase("library");
    };

    const goBackToDevelopments = () => {
      setCurrentDishIndex(0);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      setPhase("dishes");
    };

    const onWheel = (e: WheelEvent) => {
      if (phase === "dishes") {
        if (currentDishIndex === 0 && Date.now() - atZeroSinceRef.current >= 180 && e.deltaY < -10) {
          goBackToLocationsReverse();
        } else if (
          currentDishIndex === developments.length - 1 &&
          Date.now() - atLastSinceRef.current >= 300 &&
          e.deltaY > 20
        ) {
          goToAmenities();
        }
      } else if (phase === "library") {
        if (window.scrollY <= 12 && e.deltaY < -18) {
          goBackToDevelopments();
        }
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0]?.clientY ?? 0;
      const diff = currentY - touchStartY;
      if (phase === "dishes") {
        if (currentDishIndex === 0 && Date.now() - atZeroSinceRef.current >= 180 && diff > 40) {
          goBackToLocationsReverse();
        } else if (
          currentDishIndex === developments.length - 1 &&
          Date.now() - atLastSinceRef.current >= 300 &&
          diff < -50
        ) {
          goToAmenities();
        }
      } else if (phase === "library") {
        if (window.scrollY <= 12 && diff > 50) {
          goBackToDevelopments();
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [phase, currentDishIndex, modalIndex, contactOpen, menuOpen, developments.length]);

  const activeMenuId: MenuOptionId =
    phase === "dishes" ? "dishes" : phase === "library" ? "library" : "languages";

  return (
    <>
      {phase === "library" ? (
        <FeaturesResourceLibrary
          key={`am-${cmsVersion}`}
          items={amenities}
          onOpenMenu={() => setMenuOpen((prev) => !prev)}
        />
      ) : phase === "dishes" ? (
        <div
          style={{
            opacity: dishesVisible ? 1 : 0,
            transition: "opacity 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <DishOrbitCarousel
            key={`dev-${cmsVersion}`}
            dishes={developments}
            loop={false}
            showTopBar={false}
            ariaLabel="Zenith Infra flagship developments"
            tabLabels={["Overview", "Specs"]}
            primaryActionLabel="Explore blueprint"
            secondaryActionLabel="Book site visit"
            cardFooterMode="feature"
            badgeMode="index"
            onChange={(idx) => setCurrentDishIndex(idx)}
            onPlay={(_dish, idx) => setModalIndex(idx)}
            onOrder={(_dish, idx) => openContact(developments[idx] ?? developments[0])}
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
            key={`loc-${cmsVersion}-${locationsStartAtEnd ? "end" : "start"}`}
            slides={locations}
            startAtEnd={locationsStartAtEnd}
            onReachEnd={handleLanguagesEnd}
            onOpenMenu={() => setMenuOpen((prev) => !prev)}
            onSelectLocation={(slide) => setSelectedLocation(slide)}
          />
        </div>
      )}

      {/* Centered 3-step section switcher at bottom on desktop */}
      <nav
        aria-label="Portfolio sections"
        className="zenith-top-switcher"
        style={{
          position: "fixed",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1240,
          alignItems: "center",
          gap: "4px",
          padding: "4px",
          borderRadius: "999px",
          border: "1px solid rgba(15, 23, 42, 0.1)",
          background: "rgba(255, 255, 255, 0.82)",
          backdropFilter: "blur(14px) saturate(160%)",
          WebkitBackdropFilter: "blur(14px) saturate(160%)",
          boxShadow: "0 8px 24px -10px rgba(15, 23, 42, 0.16)",
          fontFamily: "'Outfit', ui-sans-serif, system-ui, sans-serif",
        }}
      >
        {BOTTOM_NAV_ITEMS.map((item) => {
          const active = activeMenuId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => switchToPhase(item.id)}
              style={{
                position: "relative",
                border: 0,
                background: "transparent",
                padding: "6px 13px",
                borderRadius: "999px",
                fontSize: "12px",
                fontWeight: active ? 600 : 500,
                color: active ? "#ffffff" : "#334155",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "color 200ms ease",
              }}
            >
              {active ? (
                <motion.span
                  layoutId="zenith-top-nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "999px",
                    background: "#0f172a",
                    zIndex: -1,
                  }}
                />
              ) : null}
              {item.title}
            </button>
          );
        })}
      </nav>

      {/* Back to Locations pill when viewing Developments or Amenities */}
      {phase === "dishes" || phase === "library" ? (
        <button
          type="button"
          onClick={() => switchToPhase("languages")}
          aria-label="Back to Locations"
          style={{
            position: "fixed",
            top: phase === "library" ? "56px" : "18px",
            left: "5vw",
            zIndex: 1250,
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 14px",
            borderRadius: "999px",
            border: "1px solid rgba(15, 23, 42, 0.14)",
            background: "rgba(255, 255, 255, 0.88)",
            backdropFilter: "blur(14px) saturate(160%)",
            WebkitBackdropFilter: "blur(14px) saturate(160%)",
            color: "#0f172a",
            fontFamily: "'Outfit', ui-sans-serif, system-ui, sans-serif",
            fontSize: "12.5px",
            fontWeight: 600,
            letterSpacing: "0.01em",
            boxShadow: "0 8px 24px -8px rgba(15, 23, 42, 0.16)",
            cursor: "pointer",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m15 18-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Locations
        </button>
      ) : null}

      {/* Persistent floating Contact Us pill positioned cleanly beside top-right menu */}
      <button
        type="button"
        onClick={() => openContact(null)}
        aria-label="Contact Zenith Infra"
        style={{
          position: "fixed",
          top: "18px",
          right: "calc(5vw + 52px)",
          zIndex: 1250,
          display: "inline-flex",
          alignItems: "center",
          gap: "7px",
          padding: "8px 14px",
          borderRadius: "999px",
          border: "1px solid rgba(15, 23, 42, 0.14)",
          background: "rgba(255, 255, 255, 0.86)",
          backdropFilter: "blur(14px) saturate(160%)",
          WebkitBackdropFilter: "blur(14px) saturate(160%)",
          color: "#0f172a",
          fontFamily: "'Outfit', ui-sans-serif, system-ui, sans-serif",
          fontSize: "12.5px",
          fontWeight: 600,
          letterSpacing: "0.01em",
          boxShadow: "0 8px 24px -8px rgba(15, 23, 42, 0.2)",
          cursor: "pointer",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: "7px",
            height: "7px",
            borderRadius: "50%",
            background: "#16a34a",
            boxShadow: "0 0 0 3px rgba(22, 163, 74, 0.2)",
          }}
        />
        Contact Us
      </button>

      {/* Fixed 3-bars hamburger menu button for Developments view */}
      {phase === "dishes" ? (
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Open navigation menu"
          style={{
            position: "fixed",
            top: "18px",
            right: "5vw",
            zIndex: 1250,
            width: "38px",
            height: "38px",
            display: "grid",
            placeItems: "center",
            borderRadius: "10px",
            border: "1px solid rgba(15, 23, 42, 0.12)",
            background: "rgba(255, 255, 255, 0.86)",
            backdropFilter: "blur(14px) saturate(160%)",
            WebkitBackdropFilter: "blur(14px) saturate(160%)",
            color: "#0f172a",
            boxShadow: "0 8px 24px -8px rgba(15, 23, 42, 0.16)",
            cursor: "pointer",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      ) : null}

      <FeatureDetailModal
        feature={modalIndex !== null ? developments[modalIndex] ?? null : null}
        totalCount={developments.length}
        currentIndex={modalIndex ?? 0}
        onClose={() => setModalIndex(null)}
        onNavigate={(nextIdx) => setModalIndex(nextIdx)}
        onOpenRoute={() => {
          const target = modalIndex !== null ? developments[modalIndex] : developments[0];
          setModalIndex(null);
          openContact(target ?? null);
        }}
      />

      <ContactUsModal
        key={contactOpen ? `contact-${contactProperty?.id ?? "general"}` : "contact-closed"}
        open={contactOpen}
        developments={developments}
        initialProperty={contactProperty}
        onClose={() => setContactOpen(false)}
      />

      <MenuInfoModal
        activeTab={infoModalTab}
        works={works}
        others={others}
        onClose={() => setInfoModalTab(null)}
      />

      <LocationProjectsModal
        key={selectedLocation ? selectedLocation.word : "loc-closed"}
        location={selectedLocation}
        developments={developments}
        onClose={() => setSelectedLocation(null)}
        onOpenBlueprint={(project) => {
          const idx = developments.findIndex((d) => d.id === project.id);
          if (idx >= 0) setModalIndex(idx);
        }}
        onBookVisit={(project) => openContact(project)}
      />

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="features-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Zenith Infra navigation"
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
                width: "min(86vw, 296px)",
                fontFamily: "'Outfit', ui-sans-serif, system-ui, sans-serif",
                background: "rgba(255, 255, 255, 0.9)",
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
              {DROPDOWN_MENU_ITEMS.map((item) => {
                const isActive = infoModalTab === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    onClick={() => {
                      setMenuOpen(false);
                      setInfoModalTab(item.id);
                    }}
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
                          background: isActive ? "#b8860b" : "rgba(15, 23, 42, 0.14)",
                          boxShadow: isActive ? "0 0 10px rgba(184, 134, 11, 0.5)" : "none",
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
