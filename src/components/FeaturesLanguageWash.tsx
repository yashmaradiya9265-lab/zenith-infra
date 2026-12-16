"use client";

import React, { useEffect, useRef, useState } from "react";
import ColourWash, { type WashSlide } from "./ui/colour-wash";

const LANGUAGE_SLIDES: WashSlide[] = [
  {
    src: "/1.png",
    alt: "Michele S. Katz — English IP Leadership",
    word: "English",
    title: "English · Global Hub",
    caption: "Default platform experience across North America, the UK, and global IP offices.",
    colour: "#f2933a",
    ink: "#4a2006",
  },
  {
    src: "/adriana-barrera.png",
    alt: "Adriana Barrera — Spanish IP Community",
    word: "Español",
    title: "Español · LatAm & España",
    caption: "Conecta y colabora sin barreras en patentes, marcas y litigios internacionales.",
    colour: "#d9a6b6",
    ink: "#591d34",
  },
  {
    src: "/Rafaella Oliveira.png",
    alt: "Rafaella Oliveira — Portuguese IP Community",
    word: "Português",
    title: "Português · Brasil & Europa",
    caption: "Tradução ao vivo em mensagens e fóruns para toda a comunidade lusófona de PI.",
    colour: "#e8d37f",
    ink: "#4b3907",
  },
  {
    src: "/roba.jpg",
    alt: "Roba Hamam — French IP Community",
    word: "Français",
    title: "Français · Europe & Monde",
    caption: "Échangez instantanément avec des consœurs en propriété intellectuelle dans le monde entier.",
    colour: "#1e7680",
    ink: "#eefaf9",
  },
  {
    src: "/5.jpeg",
    alt: "Claudia Kaya — German IP Community",
    word: "Deutsch",
    title: "Deutsch · DACH IP Hub",
    caption: "Nahtlose Echtzeit-Übersetzung für Patentanwältinnen und IP-Führungskräfte.",
    colour: "#8a3d9b",
    ink: "#f6dff9",
  },
  {
    src: "/Dr Shweta_AIPPI (1).png",
    alt: "Dr. Shweta Singh — Hindi IP Community",
    word: "हिन्दी",
    title: "हिन्दी · भारत IP नेटवर्क",
    caption: "वैश्विक बौद्धिक संपदा समुदाय के साथ अपनी भाषा में तुरंत जुड़ें और संवाद करें।",
    colour: "#5a32fa",
    ink: "#f3f0ff",
  },
  {
    src: "/Tina Nan.png",
    alt: "Tina Nan — Mandarin Chinese IP Community",
    word: "中文",
    title: "中文 · 大中华区知识产权",
    caption: "实时跨语言消息与界面翻译，连接全球女性知识产权领袖。",
    colour: "#0f766e",
    ink: "#ecfdf5",
  },
  {
    src: "/Maria khan.webp",
    alt: "Maria Farrukh Irfan Khan — Arabic RTL IP Community",
    word: "العربية",
    title: "العربية · دعم كامل من اليمين لليسار",
    caption: "واجهة وترجمة فورية كاملة من اليمين إلى اليسار للتواصل العالمي السلس.",
    colour: "#9d174d",
    ink: "#fdf2f8",
  },
  {
    src: "/editha-r-hechanova.jpg",
    alt: "Editha R. Hechanova — Japanese & APAC IP Community",
    word: "日本語",
    title: "日本語 · アジア太平洋知財ハブ",
    caption: "リアルタイム自動翻訳で、国境を越えた特許・商標の連携をよりスムーズに。",
    colour: "#1e293b",
    ink: "#f8fafc",
  },
  {
    src: "/uploads/profiles/nataliagulyaeva-1794474226605-1796026494027.png",
    alt: "Natalia Gulyaeva — Russian IP Community",
    word: "Русский",
    title: "Русский · Международная сеть ИС",
    caption: "Мгновенный перевод сообщений в реальном времени для глобального сотрудничества.",
    colour: "#b45309",
    ink: "#fffbeb",
  },
];

type FeaturesLanguageWashProps = {
  onReachEnd?: () => void;
  onOpenMenu?: () => void;
};

export default function FeaturesLanguageWash({
  onReachEnd,
  onOpenMenu,
}: FeaturesLanguageWashProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const endedRef = useRef(false);
  const onReachEndRef = useRef(onReachEnd);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    onReachEndRef.current = onReachEnd;
  }, [onReachEnd]);

  useEffect(() => {
    const triggerEnd = () => {
      if (endedRef.current) return;
      endedRef.current = true;
      onReachEndRef.current?.();
    };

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
  }, []);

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
          <span>WIPA Platform · 10 Languages Supported</span>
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
        />
      </div>
    </div>
  );
}
