"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { WashSlide } from "@/components/ui/colour-wash";
import type { ZenithPropertyDetail } from "@/data/zenithInfraData";

type Props = {
  location: WashSlide | null;
  developments: ZenithPropertyDetail[];
  onClose: () => void;
  onOpenBlueprint: (project: ZenithPropertyDetail) => void;
  onBookVisit: (project: ZenithPropertyDetail) => void;
};

const TOUR_ZONES = [
  "Exterior Elevation & Facade",
  "Arrival Lobby & Podium",
  "Show Residence & Deck",
  "Sky Club & Amenities",
];

export default function LocationProjectsModal({
  location,
  developments,
  onClose,
  onOpenBlueprint,
  onBookVisit,
}: Props) {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllCities, setShowAllCities] = useState(false);
  const [tourProject, setTourProject] = useState<ZenithPropertyDetail | null>(null);
  const [tourIndex, setTourIndex] = useState(0);
  const [tourPlaying, setTourPlaying] = useState(true);
  const [cardPhotoIdx, setCardPhotoIdx] = useState<Record<number, number>>({});

  useEffect(() => {
    if (!location) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (tourProject) setTourProject(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [location, tourProject, onClose]);

  const tourImages = useMemo(() => {
    if (!tourProject) return [];
    const raw = [tourProject.image, ...(tourProject.gallery ?? [])];
    const unique = Array.from(new Set(raw.filter(Boolean)));
    if (unique.length === 1) {
      return [unique[0], "/images/zenith/penthouse-interior.jpg", "/images/zenith/sky-clubhouse.jpg"];
    }
    return unique;
  }, [tourProject]);

  useEffect(() => {
    if (!tourProject || !tourPlaying || tourImages.length <= 1) return;
    const timer = window.setInterval(() => {
      setTourIndex((prev) => (prev + 1) % tourImages.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [tourProject, tourPlaying, tourImages.length]);

  const cityProjects = useMemo(() => {
    if (!location) return [];
    if (showAllCities) return developments;
    const cityKey = location.word.trim().toLowerCase();
    const matched = developments.filter((d) => {
      if (d.city && d.city.trim().toLowerCase() === cityKey) return true;
      const hay = `${d.kitchen ?? ""} ${d.label ?? ""} ${d.title} ${d.description}`.toLowerCase();
      return hay.includes(cityKey);
    });
    return matched.length > 0 ? matched : developments;
  }, [location, developments, showAllCities]);

  const availableTypes = useMemo(() => {
    const types = Array.from(
      new Set(cityProjects.map((p) => p.projectType || p.chef || "Residential"))
    );
    return ["All", ...types];
  }, [cityProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cityProjects.filter((p) => {
      const typeMatch =
        selectedType === "All" || (p.projectType || p.chef || "Residential") === selectedType;
      if (!typeMatch) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.subtitle} ${p.kitchen ?? ""} ${p.description} ${(p.ingredients ?? []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [cityProjects, selectedType, searchQuery]);

  return (
    <AnimatePresence>
      {location ? (
        <motion.div
          key="location-projects-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${location.word} Projects`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              if (tourProject) setTourProject(null);
              else onClose();
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1400,
            display: "grid",
            placeItems: "center",
            padding: "14px",
            background: "rgba(15, 23, 42, 0.62)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: "min(100%, 1040px)",
              maxHeight: "calc(100svh - 28px)",
              overflowY: "auto",
              background: "#faf9f6",
              color: "#0f172a",
              borderRadius: "26px",
              padding: "24px",
              boxShadow: "0 32px 84px -20px rgba(15, 23, 42, 0.48)",
              fontFamily: "'Outfit', ui-sans-serif, system-ui, sans-serif",
            }}
          >
            {tourProject ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#b8860b" }}>
                      Interactive 360° Virtual Walkthrough
                    </span>
                    <h2 style={{ margin: "4px 0 0", fontSize: "22px", fontWeight: 800 }}>
                      {tourProject.title} {tourProject.subtitle}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTourProject(null)}
                    style={{
                      border: "1px solid #cbd5e1",
                      background: "#ffffff",
                      color: "#0f172a",
                      padding: "8px 14px",
                      borderRadius: "999px",
                      fontSize: "13px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    ← Back to {location.word} Projects
                  </button>
                </div>

                {tourProject.virtualTourUrl ? (
                  <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid #e2e8f0", background: "#0f172a" }}>
                    <iframe
                      src={tourProject.virtualTourUrl}
                      title={`${tourProject.label} Virtual Tour`}
                      style={{ width: "100%", height: "min(62svh, 520px)", border: 0, display: "block" }}
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div style={{ position: "relative", borderRadius: "20px", overflow: "hidden", background: "#0f172a", height: "min(58svh, 460px)" }}>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={tourImages[tourIndex % tourImages.length]}
                        src={tourImages[tourIndex % tourImages.length]}
                        alt={tourProject.label ?? tourProject.title}
                        initial={{ opacity: 0.4, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1.1 }}
                        exit={{ opacity: 0.4 }}
                        transition={{ opacity: { duration: 0.6 }, scale: { duration: 4.5, ease: "linear" } }}
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                    </AnimatePresence>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(180deg, rgba(15,23,42,0.15) 0%, rgba(15,23,42,0.72) 100%)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        padding: "18px",
                        color: "#ffffff",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ padding: "5px 12px", borderRadius: "999px", background: "rgba(15,23,42,0.65)", fontSize: "12px", fontWeight: 600 }}>
                          Scene {String((tourIndex % tourImages.length) + 1).padStart(2, "0")} / {String(tourImages.length).padStart(2, "0")} · {TOUR_ZONES[tourIndex % TOUR_ZONES.length]}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTourPlaying((p) => !p)}
                          style={{
                            border: "1px solid rgba(255,255,255,0.35)",
                            background: "rgba(15,23,42,0.65)",
                            color: "#ffffff",
                            padding: "6px 12px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: 600,
                            cursor: "pointer",
                            fontFamily: "inherit",
                          }}
                        >
                          {tourPlaying ? "Pause Tour" : "Play Tour"}
                        </button>
                      </div>

                      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "12px" }}>
                        <div>
                          <div style={{ fontSize: "12px", color: "#f5c451", fontWeight: 700 }}>{tourProject.kitchen}</div>
                          <p style={{ margin: "4px 0 0", fontSize: "14px", maxWidth: "520px", opacity: 0.92 }}>{tourProject.description}</p>
                        </div>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            type="button"
                            onClick={() => setTourIndex((prev) => (prev - 1 + tourImages.length) % tourImages.length)}
                            style={{
                              border: "1px solid rgba(255,255,255,0.35)",
                              background: "rgba(15,23,42,0.65)",
                              color: "#ffffff",
                              padding: "8px 14px",
                              borderRadius: "999px",
                              fontSize: "12.5px",
                              fontWeight: 600,
                              cursor: "pointer",
                              fontFamily: "inherit",
                            }}
                          >
                            ‹ Prev Scene
                          </button>
                          <button
                            type="button"
                            onClick={() => setTourIndex((prev) => (prev + 1) % tourImages.length)}
                            style={{
                              border: 0,
                              background: "#ffffff",
                              color: "#0f172a",
                              padding: "8px 14px",
                              borderRadius: "999px",
                              fontSize: "12.5px",
                              fontWeight: 700,
                              cursor: "pointer",
                              fontFamily: "inherit",
                            }}
                          >
                            Next Scene ›
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                  <div>
                    <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#b8860b" }}>
                      {location.word} · {location.title}
                    </span>
                    <h2 style={{ margin: "4px 0 0", fontSize: "clamp(22px, 2.8vw, 30px)", fontWeight: 800, letterSpacing: "-0.025em" }}>
                      Projects in {showAllCities ? "All Cities" : location.word}
                    </h2>
                    {location.address ? (
                      <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#64748b" }}>{location.address}</p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close city projects"
                    style={{
                      border: 0,
                      background: "rgba(15, 23, 42, 0.08)",
                      color: "#0f172a",
                      width: "36px",
                      height: "36px",
                      borderRadius: "999px",
                      fontSize: "18px",
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                  >
                    ×
                  </button>
                </div>

                {/* Property Type Filter + Search + All Cities Toggle */}
                <div style={{ marginTop: "16px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {availableTypes.map((type) => {
                      const active = selectedType === type;
                      const count =
                        type === "All"
                          ? cityProjects.length
                          : cityProjects.filter((p) => (p.projectType || p.chef || "Residential") === type).length;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedType(type)}
                          style={{
                            border: active ? "1px solid #0f172a" : "1px solid #cbd5e1",
                            background: active ? "#0f172a" : "#ffffff",
                            color: active ? "#ffffff" : "#334155",
                            padding: "7px 13px",
                            borderRadius: "999px",
                            fontSize: "12.5px",
                            fontWeight: 600,
                            cursor: "pointer",
                            fontFamily: "inherit",
                          }}
                        >
                          {type} ({count})
                        </button>
                      );
                    })}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                    <input
                      type="search"
                      placeholder={`Search in ${showAllCities ? "all cities" : location.word}...`}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{
                        padding: "7px 12px",
                        borderRadius: "999px",
                        border: "1px solid #cbd5e1",
                        background: "#ffffff",
                        fontSize: "12.5px",
                        fontFamily: "inherit",
                        outline: "none",
                        minWidth: "180px",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setShowAllCities((prev) => !prev);
                        setSelectedType("All");
                      }}
                      style={{
                        border: "1px solid #cbd5e1",
                        background: "#ffffff",
                        color: "#0f172a",
                        padding: "7px 12px",
                        borderRadius: "999px",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      {showAllCities ? `Filter: ${location.word} Only` : "View All Cities"}
                    </button>
                  </div>
                </div>

                <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
                  {filteredProjects.map((project) => {
                    const photos = Array.from(
                      new Set([project.image, ...(project.gallery ?? [])].filter(Boolean))
                    );
                    const currentIdx = (cardPhotoIdx[project.id] ?? 0) % photos.length;
                    return (
                      <article
                        key={project.id}
                        style={{
                          background: "#ffffff",
                          borderRadius: "20px",
                          border: "1px solid #e2e8f0",
                          overflow: "hidden",
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <div style={{ position: "relative" }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photos[currentIdx]}
                            alt={project.label ?? project.title}
                            style={{ width: "100%", height: "195px", objectFit: "cover", display: "block" }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              top: "12px",
                              left: "12px",
                              padding: "4px 10px",
                              borderRadius: "999px",
                              background: "rgba(15, 23, 42, 0.84)",
                              color: "#ffffff",
                              fontSize: "11px",
                              fontWeight: 700,
                            }}
                          >
                            {project.projectType || project.chef}
                          </span>
                        </div>

                        {photos.length > 1 ? (
                          <div style={{ display: "flex", gap: "6px", padding: "10px 14px 0", overflowX: "auto" }}>
                            {photos.map((url, idx) => (
                              <button
                                key={`${url}-${idx}`}
                                type="button"
                                onClick={() => setCardPhotoIdx((prev) => ({ ...prev, [project.id]: idx }))}
                                style={{
                                  border: idx === currentIdx ? `2px solid ${project.accent}` : "2px solid transparent",
                                  padding: 0,
                                  borderRadius: "6px",
                                  overflow: "hidden",
                                  cursor: "pointer",
                                  flexShrink: 0,
                                  background: "transparent",
                                }}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={url} alt="" style={{ width: "50px", height: "36px", objectFit: "cover", display: "block" }} />
                              </button>
                            ))}
                          </div>
                        ) : null}

                        <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
                          <div>
                            <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#b8860b" }}>{project.kitchen}</div>
                            <h3 style={{ margin: "2px 0 0", fontSize: "19px", fontWeight: 800 }}>
                              {project.title} {project.subtitle}
                            </h3>
                          </div>
                          <p style={{ margin: 0, fontSize: "13.5px", color: "#475569", lineHeight: 1.5 }}>
                            {project.description}
                          </p>
                          {project.ingredients?.length ? (
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "2px" }}>
                              {project.ingredients.map((spec) => (
                                <span
                                  key={spec}
                                  style={{
                                    fontSize: "11px",
                                    fontWeight: 600,
                                    padding: "4px 9px",
                                    borderRadius: "999px",
                                    background: "#f1f5f9",
                                    color: "#334155",
                                  }}
                                >
                                  {spec}
                                </span>
                              ))}
                            </div>
                          ) : null}

                          <div style={{ marginTop: "auto", paddingTop: "10px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                            <button
                              type="button"
                              onClick={() => {
                                setTourIndex(0);
                                setTourPlaying(true);
                                setTourProject(project);
                              }}
                              style={{
                                border: 0,
                                background: "#0f172a",
                                color: "#ffffff",
                                padding: "8px 13px",
                                borderRadius: "10px",
                                fontSize: "12.5px",
                                fontWeight: 600,
                                cursor: "pointer",
                                fontFamily: "inherit",
                              }}
                            >
                              360° Virtual Tour
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOpenBlueprint(project);
                              }}
                              style={{
                                border: "1px solid #cbd5e1",
                                background: "#ffffff",
                                color: "#0f172a",
                                padding: "8px 13px",
                                borderRadius: "10px",
                                fontSize: "12.5px",
                                fontWeight: 600,
                                cursor: "pointer",
                                fontFamily: "inherit",
                              }}
                            >
                              Full Details
                            </button>
                            {project.brochureUrl ? (
                              <a
                                href={project.brochureUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  border: "1px solid #b8860b",
                                  background: "#fffbeb",
                                  color: "#92400e",
                                  padding: "8px 12px",
                                  borderRadius: "10px",
                                  fontSize: "12.5px",
                                  fontWeight: 700,
                                  textDecoration: "none",
                                }}
                              >
                                PDF ↗
                              </a>
                            ) : null}
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onBookVisit(project);
                              }}
                              style={{
                                border: 0,
                                background: "rgba(15, 23, 42, 0.06)",
                                color: "#0f172a",
                                padding: "8px 12px",
                                borderRadius: "10px",
                                fontSize: "12.5px",
                                fontWeight: 600,
                                cursor: "pointer",
                                fontFamily: "inherit",
                              }}
                            >
                              Book Visit
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
