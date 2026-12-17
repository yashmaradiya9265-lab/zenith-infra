"use client";

import React, { useEffect, useRef, useState } from "react";
import ColourWash, { type WashSlide } from "./ui/colour-wash";
import { DEFAULT_LOCATIONS } from "@/data/zenithInfraData";

type FeaturesLanguageWashProps = {
  slides?: WashSlide[];
  startAtEnd?: boolean;
  onReachEnd?: () => void;
  onOpenMenu?: () => void;
  onSelectLocation?: (slide: WashSlide, index: number) => void;
};

export default function FeaturesLanguageWash({
  slides = DEFAULT_LOCATIONS,
  startAtEnd = false,
  onReachEnd,
  onOpenMenu,
  onSelectLocation,
}: FeaturesLanguageWashProps) {
  const LANGUAGE_SLIDES = slides.length > 0 ? slides : DEFAULT_LOCATIONS;
  const trackRef = useRef<HTMLDivElement>(null);
  const initialIdx = startAtEnd ? LANGUAGE_SLIDES.length - 1 : 0;
  const [activeIndex, setActiveIndex] = useState(initialIdx);
  const activeIndexRef = useRef(initialIdx);
  const endedRef = useRef(false);
  const onReachEndRef = useRef(onReachEnd);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    onReachEndRef.current = onReachEnd;
  }, [onReachEnd]);

  useEffect(() => {
    const mountedAt = Date.now();
    const triggerEnd = () => {
      if (Date.now() - mountedAt < 450) return;
      if (endedRef.current) return;
      endedRef.current = true;
      onReachEndRef.current?.();
    };

    if (startAtEnd && trackRef.current) {
      const track = trackRef.current;
      const trackTop = window.scrollY + track.getBoundingClientRect().top;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const targetScroll =
        trackTop + ((LANGUAGE_SLIDES.length - 0.55) / LANGUAGE_SLIDES.length) * scrollable;
      window.scrollTo({ top: targetScroll, behavior: "instant" as ScrollBehavior });
      activeIndexRef.current = LANGUAGE_SLIDES.length - 1;
      setActiveIndex(LANGUAGE_SLIDES.length - 1);
    }

    const getProgress = () => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
      return scrolled / scrollable;
    };

    const onScroll = () => {
      const progress = getProgress();
      const next = Math.min(
        LANGUAGE_SLIDES.length - 1,
        Math.max(0, Math.floor(progress * LANGUAGE_SLIDES.length))
      );
      if (next !== activeIndexRef.current) {
        activeIndexRef.current = next;
        setActiveIndex(next);
      }
      if (
        activeIndexRef.current === LANGUAGE_SLIDES.length - 1 &&
        progress >= 0.985
      ) {
        triggerEnd();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY <= 0) return;
      if (
        activeIndexRef.current === LANGUAGE_SLIDES.length - 1 &&
        getProgress() >= 0.96
      ) {
        triggerEnd();
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onScroll);
    };
  }, [LANGUAGE_SLIDES.length, startAtEnd]);

  const handleManualIndexChange = (nextIndex: number) => {
    if (
      activeIndexRef.current === LANGUAGE_SLIDES.length - 1 &&
      nextIndex === 0
    ) {
      if (!endedRef.current) {
        endedRef.current = true;
        onReachEndRef.current?.();
      }
      return;
    }
    setActiveIndex(nextIndex);
    const track = trackRef.current;
    if (!track) return;
    const trackTop = window.scrollY + track.getBoundingClientRect().top;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetScroll =
      trackTop + ((nextIndex + 0.5) / LANGUAGE_SLIDES.length) * scrollable;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  return (
    <div
      ref={trackRef}
      style={{
        position: "relative",
        height: `${LANGUAGE_SLIDES.length * 52}vh`,
        width: "100%",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100svh",
          width: "100%",
          overflow: "hidden",
        }}
      >
        {/* Top subtle bar: label + 3-bars hamburger menu */}
        <div
          style={{
            position: "absolute",
            top: "26px",
            left: "5vw",
            right: "5vw",
            zIndex: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            pointerEvents: "none",
            color: LANGUAGE_SLIDES[activeIndex]?.ink ?? "#ffffff",
            transition: "color 0.8s ease",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            opacity: 0.9,
          }}
        >
          <span>Zenith Infra India · {LANGUAGE_SLIDES.length} Prime Cities</span>
          <button
            type="button"
            onClick={() => onOpenMenu?.()}
            aria-label="Open navigation menu"
            style={{
              pointerEvents: "auto",
              appearance: "none",
              border: 0,
              background: "transparent",
              color: "inherit",
              padding: "8px",
              margin: "-8px",
              borderRadius: "10px",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 6.5h16M4 12h16M4 17.5h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <ColourWash
          slides={LANGUAGE_SLIDES}
          interval={0}
          duration={0.75}
          controlledIndex={activeIndex}
          onIndexChange={handleManualIndexChange}
          onSelectSlide={onSelectLocation}
        />
      </div>
    </div>
  );
}
