"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { WashSlide } from "@/components/ui/colour-wash";
import type { DrumItem } from "@/components/ui/word-drum";
import type { OtherItem, WorkItem, ZenithPropertyDetail } from "@/data/zenithInfraData";
import styles from "./admin.module.css";

type TabId = "locations" | "developments" | "amenities" | "works" | "others";

const IMAGE_PRESETS = [
  { label: "Skyline Tower", src: "/images/zenith/skyline-residences.jpg" },
  { label: "Waterfront Villa", src: "/images/zenith/waterfront-villa.jpg" },
  { label: "Commercial Hub", src: "/images/zenith/commercial-tower.jpg" },
  { label: "Penthouse", src: "/images/zenith/penthouse-interior.jpg" },
  { label: "Biophilic Terraces", src: "/images/zenith/biophilic-terraces.jpg" },
  { label: "Sky Clubhouse", src: "/images/zenith/sky-clubhouse.jpg" },
];

const LOCATION_PALETTES = [
  { colour: "#d97706", ink: "#451a03" },
  { colour: "#0f766e", ink: "#ecfdf5" },
  { colour: "#3730a3", ink: "#eef2ff" },
  { colour: "#b45309", ink: "#fffbeb" },
  { colour: "#1e4d40", ink: "#ecfdf5" },
  { colour: "#881337", ink: "#fff1f2" },
  { colour: "#1e293b", ink: "#f8fafc" },
  { colour: "#5a32fa", ink: "#f3f0ff" },
  { colour: "#9a3412", ink: "#fff7ed" },
  { colour: "#115e59", ink: "#f0fdfa" },
];

const DEVELOPMENT_ACCENTS = [
  "#d97706",
  "#0f766e",
  "#3730a3",
  "#b45309",
  "#1e4d40",
  "#881337",
  "#1e293b",
  "#5a32fa",
  "#9a3412",
  "#0369a1",
];

export default function AdminStudio({ initialAuthenticated }: { initialAuthenticated: boolean }) {
  const [authChecked] = useState(true);
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<TabId>("locations");
  const [devCityFilter, setDevCityFilter] = useState<string>("All");
  const [devSearch, setDevSearch] = useState<string>("");
  const [locations, setLocations] = useState<WashSlide[]>([]);
  const [developments, setDevelopments] = useState<ZenithPropertyDetail[]>([]);
  const [amenities, setAmenities] = useState<DrumItem[]>([]);
  const [works, setWorks] = useState<WorkItem[]>([]);
  const [others, setOthers] = useState<OtherItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Modal edit state: index === -1 means adding new
  const [editKind, setEditKind] = useState<"locations" | "developments" | "amenities" | "works" | "others" | null>(null);
  const [editIndex, setEditIndex] = useState<number>(-1);

  // Form fields
  const [fWord, setFWord] = useState("");
  const [fTitle, setFTitle] = useState("");
  const [fSubtitle, setFSubtitle] = useState("");
  const [fCaption, setFCaption] = useState("");
  const [fAddress, setFAddress] = useState("");
  const [fWorkCity, setFWorkCity] = useState("");
  const [fWorkStatus, setFWorkStatus] = useState("Delivered 2025");
  const [fWorkArea, setFWorkArea] = useState("");
  const [fOtherTag, setFOtherTag] = useState("Company & Info");
  const [fOtherCta, setFOtherCta] = useState("Explore Details →");
  const [fSrc, setFSrc] = useState(IMAGE_PRESETS[0].src);
  const [fDivision, setFDivision] = useState("Residential Division");
  const [fLocationMeta, setFLocationMeta] = useState("Mumbai · MahaRERA");
  const [fSpecs, setFSpecs] = useState("3 & 4 BHK, IGBC Platinum, Vaastu-Aligned");
  const [fHeadline, setFHeadline] = useState("");
  const [fDevCity, setFDevCity] = useState("Mumbai");
  const [fProjectType, setFProjectType] = useState("Residential");
  const [fVirtualTourUrl, setFVirtualTourUrl] = useState("");
  const [fBrochureUrl, setFBrochureUrl] = useState("");
  const [fGallery, setFGallery] = useState<string[]>([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const loadAll = async () => {
    try {
      const cmsRes = await fetch("/api/cms", {
        cache: "no-store",
        headers: { "x-zenith-client": "1" },
      });
      if (cmsRes.ok) {
        const cms = await cmsRes.json();
        setLocations(cms.locations || []);
        setDevelopments(cms.developments || []);
        setAmenities(cms.amenities || []);
        setWorks(cms.works || []);
        setOthers(cms.others || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialAuthenticated) return;
    let active = true;
    fetch("/api/cms", {
      cache: "no-store",
      headers: { "x-zenith-client": "1" },
    })
      .then(async (cmsRes) => {
        if (!active || !cmsRes.ok) return;
        const cms = await cmsRes.json();
        setLocations(cms.locations || []);
        setDevelopments(cms.developments || []);
        setAmenities(cms.amenities || []);
        setWorks(cms.works || []);
        setOthers(cms.others || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Incorrect password.");
      } else {
        setLoginPassword("");
        setAuthenticated(true);
        loadAll();
      }
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin-auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const persistCms = async (
    nextLoc: WashSlide[],
    nextDev: ZenithPropertyDetail[],
    nextAm: DrumItem[],
    nextWorks: WorkItem[] = works,
    nextOthers: OtherItem[] = others,
    msg = "Saved to live website"
  ) => {
    setSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locations: nextLoc,
          developments: nextDev,
          amenities: nextAm,
          works: nextWorks,
          others: nextOthers,
        }),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        showToast("Session expired. Please sign in again.");
      } else if (res.ok) {
        setLocations(nextLoc);
        setDevelopments(nextDev);
        setAmenities(nextAm);
        setWorks(nextWorks);
        setOthers(nextOthers);
        showToast(msg);
      } else {
        showToast("Failed to save changes");
      }
    } finally {
      setSaving(false);
    }
  };

  const openLocationModal = (idx: number) => {
    setEditKind("locations");
    setEditIndex(idx);
    if (idx >= 0 && locations[idx]) {
      const item = locations[idx];
      setFWord(item.word);
      setFTitle(item.title ?? "");
      setFCaption(item.caption ?? "");
      setFAddress(item.address ?? "");
      setFSrc(item.src);
    } else {
      setFWord("");
      setFTitle("");
      setFCaption("");
      setFAddress("");
      setFSrc(IMAGE_PRESETS[0].src);
    }
  };

  const openDevelopmentModal = (idx: number) => {
    setEditKind("developments");
    setEditIndex(idx);
    if (idx >= 0 && developments[idx]) {
      const item = developments[idx];
      setFTitle(item.title);
      setFSubtitle(item.subtitle);
      setFCaption(item.description);
      setFSrc(item.image);
      setFDivision(item.chef);
      setFLocationMeta(item.kitchen || "");
      setFSpecs((item.ingredients || []).join(", "));
      setFHeadline(item.headline || "");
      const matchedLoc = locations.find((l) =>
        (item.city || item.kitchen || "").toLowerCase().includes(l.word.toLowerCase())
      );
      setFDevCity(item.city || matchedLoc?.word || locations[0]?.word || "Mumbai");
      setFProjectType(item.projectType || "Residential");
      setFVirtualTourUrl(item.virtualTourUrl || "");
      setFBrochureUrl(item.brochureUrl || "");
      setFGallery(item.gallery || []);
    } else {
      setFTitle("");
      setFSubtitle("");
      setFCaption("");
      setFSrc(IMAGE_PRESETS[0].src);
      setFDivision("Residential Division");
      setFLocationMeta("Mumbai · MahaRERA · 2026");
      setFSpecs("3 & 4 BHK, IGBC Platinum, Vaastu-Aligned");
      setFHeadline("");
      setFDevCity(locations[0]?.word || "Mumbai");
      setFProjectType("Residential");
      setFVirtualTourUrl("");
      setFBrochureUrl("");
      setFGallery([]);
    }
  };

  const openAmenityModal = (idx: number) => {
    setEditKind("amenities");
    setEditIndex(idx);
    if (idx >= 0 && amenities[idx]) {
      const item = amenities[idx];
      setFTitle(item.title);
      setFCaption(item.caption ?? "");
      setFSrc(item.src);
    } else {
      setFTitle("");
      setFCaption("");
      setFSrc(IMAGE_PRESETS[5].src);
    }
  };

  const openWorkModal = (idx: number) => {
    setEditKind("works");
    setEditIndex(idx);
    if (idx >= 0 && works[idx]) {
      const item = works[idx];
      setFTitle(item.name);
      setFWorkCity(item.city);
      setFWorkStatus(item.status);
      setFWorkArea(item.area);
      setFSrc(item.image);
      setFBrochureUrl(item.brochureUrl || "");
    } else {
      setFTitle("");
      setFWorkCity("Mumbai");
      setFWorkStatus("Delivered 2025");
      setFWorkArea("");
      setFSrc(IMAGE_PRESETS[0].src);
      setFBrochureUrl("");
    }
  };

  const openOtherModal = (idx: number) => {
    setEditKind("others");
    setEditIndex(idx);
    if (idx >= 0 && others[idx]) {
      const item = others[idx];
      setFTitle(item.title);
      setFHeadline(item.heroTitle);
      setFCaption(item.summary);
      setFOtherTag(item.tag);
      setFOtherCta(item.cta);
      setFSrc(item.image);
    } else {
      setFTitle("");
      setFHeadline("");
      setFCaption("");
      setFOtherTag("Company & Info");
      setFOtherCta("Read Details →");
      setFSrc(IMAGE_PRESETS[0].src);
    }
  };

  const uploadFile = async (file: File): Promise<string | null> => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.status === 401) {
        setAuthenticated(false);
        showToast("Session expired. Please sign in again.");
        return null;
      }
      if (!res.ok || !data.ok) {
        showToast(data.error || "Upload failed");
        return null;
      }
      return data.url as string;
    } catch {
      showToast("Network error during upload");
      return null;
    }
  };

  const handleImageUpload = async (file: File | null) => {
    if (!file) return;
    setUploadingImage(true);
    const url = await uploadFile(file);
    if (url) {
      setFSrc(url);
      showToast("Image uploaded");
    }
    setUploadingImage(false);
  };

  const handlePdfUpload = async (file: File | null) => {
    if (!file) return;
    setUploadingPdf(true);
    const url = await uploadFile(file);
    if (url) {
      setFBrochureUrl(url);
      showToast("Brochure PDF uploaded");
    }
    setUploadingPdf(false);
  };

  const handleGalleryUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingImage(true);
    const results = await Promise.all(Array.from(files).map((f) => uploadFile(f)));
    const uploaded = results.filter((u): u is string => Boolean(u));
    if (uploaded.length > 0) {
      setFGallery((prev) => [...prev, ...uploaded]);
      showToast(`${uploaded.length} gallery photo(s) uploaded`);
    }
    setUploadingImage(false);
  };

  const handleReplaceGalleryPhoto = async (idx: number, file: File | null) => {
    if (!file) return;
    setUploadingImage(true);
    const url = await uploadFile(file);
    if (url) {
      setFGallery((prev) => prev.map((u, i) => (i === idx ? url : u)));
      showToast("Gallery photo replaced");
    }
    setUploadingImage(false);
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editKind === "locations") {
      const paletteIdx = editIndex >= 0 ? editIndex : locations.length;
      const palette = LOCATION_PALETTES[paletteIdx % LOCATION_PALETTES.length];
      const item: WashSlide = {
        word: fWord.trim(),
        title: fTitle.trim(),
        caption: fCaption.trim(),
        address: fAddress.trim() || undefined,
        src: fSrc.trim(),
        alt: `${fTitle.trim()} — ${fWord.trim()}`,
        colour: palette.colour,
        ink: palette.ink,
      };
      const next = [...locations];
      if (editIndex >= 0) next[editIndex] = item;
      else next.push(item);
      await persistCms(next, developments, amenities, works, others, editIndex >= 0 ? "Location updated" : "Location added");
    } else if (editKind === "developments") {
      const template = developments[0];
      const existing = editIndex >= 0 ? developments[editIndex] : null;
      const specs = fSpecs
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const targetIdx = editIndex >= 0 ? editIndex : developments.length;
      const numStr = String(targetIdx + 1).padStart(2, "0");
      const autoAccent = DEVELOPMENT_ACCENTS[targetIdx % DEVELOPMENT_ACCENTS.length];
      const item: ZenithPropertyDetail = {
        ...(existing || template),
        id: existing?.id ?? Date.now(),
        route: "/#visit",
        eyebrow: existing?.eyebrow ?? `#${numStr} · Zenith Infra Flagship`,
        title: fTitle.trim(),
        subtitle: fSubtitle.trim() || "Residences",
        label: `${fTitle.trim()} ${fSubtitle.trim() || "Residences"}`.trim(),
        image: fSrc.trim(),
        alt: `${fTitle.trim()} ${fSubtitle.trim()}`.trim(),
        chef: fDivision.trim() || "Residential Division",
        kitchen: fLocationMeta.trim() || "India · RERA Registered",
        description: fCaption.trim(),
        accent: autoAccent,
        city: fDevCity.trim() || locations[0]?.word || "Mumbai",
        projectType: fProjectType.trim() || "Residential",
        virtualTourUrl: fVirtualTourUrl.trim() || undefined,
        ingredients: specs.length > 0 ? specs : ["RERA Registered", "IGBC Platinum"],
        headline: fHeadline.trim() || fCaption.trim(),
        brochureUrl: fBrochureUrl.trim() || undefined,
        gallery: fGallery.length > 0 ? fGallery : undefined,
      };
      const next = [...developments];
      if (editIndex >= 0) next[editIndex] = item;
      else next.push(item);
      await persistCms(locations, next, amenities, works, others, editIndex >= 0 ? "Development updated" : "Development added");
    } else if (editKind === "amenities") {
      const item: DrumItem = {
        title: fTitle.trim(),
        caption: fCaption.trim(),
        src: fSrc.trim(),
        alt: fTitle.trim(),
      };
      const next = [...amenities];
      if (editIndex >= 0) next[editIndex] = item;
      else next.push(item);
      await persistCms(locations, developments, next, works, others, editIndex >= 0 ? "Amenity updated" : "Amenity added");
    } else if (editKind === "works") {
      const item: WorkItem = {
        name: fTitle.trim(),
        city: fWorkCity.trim() || "India",
        status: fWorkStatus.trim() || "Delivered 2025",
        area: fWorkArea.trim(),
        image: fSrc.trim(),
        brochureUrl: fBrochureUrl.trim() || undefined,
      };
      const next = [...works];
      if (editIndex >= 0) next[editIndex] = item;
      else next.push(item);
      await persistCms(locations, developments, amenities, next, others, editIndex >= 0 ? "Work updated" : "Work added");
    } else if (editKind === "others") {
      const existing = editIndex >= 0 ? others[editIndex] : null;
      const slug =
        existing?.slug ||
        (fTitle
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") || `page-${Date.now()}`);
      const item: OtherItem = {
        slug,
        tag: fOtherTag.trim() || "Company & Info",
        title: fTitle.trim(),
        heroTitle: fHeadline.trim() || fTitle.trim(),
        summary: fCaption.trim(),
        cta: fOtherCta.trim() || "Read Details →",
        image: fSrc.trim(),
      };
      const next = [...others];
      if (editIndex >= 0) next[editIndex] = item;
      else next.push(item);
      await persistCms(locations, developments, amenities, works, next, editIndex >= 0 ? "Other page updated" : "Other page added");
    }
    setEditKind(null);
  };

  const handleDelete = async (kind: "locations" | "developments" | "amenities" | "works" | "others", idx: number) => {
    if (kind === "locations") {
      if (locations.length <= 1) return showToast("Keep at least 1 location");
      const next = locations.filter((_, i) => i !== idx);
      await persistCms(next, developments, amenities, works, others, "Location deleted");
    } else if (kind === "developments") {
      if (developments.length <= 1) return showToast("Keep at least 1 development");
      const next = developments.filter((_, i) => i !== idx);
      await persistCms(locations, next, amenities, works, others, "Development deleted");
    } else if (kind === "amenities") {
      if (amenities.length <= 1) return showToast("Keep at least 1 amenity");
      const next = amenities.filter((_, i) => i !== idx);
      await persistCms(locations, developments, next, works, others, "Amenity deleted");
    } else if (kind === "works") {
      if (works.length <= 1) return showToast("Keep at least 1 work item");
      const next = works.filter((_, i) => i !== idx);
      await persistCms(locations, developments, amenities, next, others, "Work deleted");
    } else {
      if (others.length <= 1) return showToast("Keep at least 1 page in Others");
      const next = others.filter((_, i) => i !== idx);
      await persistCms(locations, developments, amenities, works, next, "Page deleted");
    }
  };

  const handleReset = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      if (res.ok) {
        const { data } = await res.json();
        setLocations(data.locations);
        setDevelopments(data.developments);
        setAmenities(data.amenities);
        setWorks(data.works || []);
        setOthers(data.others || []);
        showToast("Restored default Indian portfolio");
      }
    } finally {
      setSaving(false);
    }
  };

  if (!authChecked) {
    return (
      <div className={styles.shell} style={{ display: "grid", placeItems: "center", padding: "24px" }}>
        <p style={{ color: "#64748b", fontSize: "14px" }}>Checking Zenith Infra Admin session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div
        className={styles.shell}
        style={{
          display: "grid",
          placeItems: "center",
          padding: "20px",
          background: "linear-gradient(155deg, #0f172a 0%, #1e293b 100%)",
        }}
      >
        <form
          onSubmit={handleLogin}
          style={{
            width: "min(100%, 410px)",
            background: "#ffffff",
            borderRadius: "24px",
            padding: "30px 28px",
            boxShadow: "0 30px 70px -20px rgba(0, 0, 0, 0.55)",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div className={styles.brandMark}>Z</div>
            <div>
              <h1 style={{ margin: 0, fontSize: "20px", fontWeight: 700 }}>Zenith Infra Admin</h1>
              <p style={{ margin: "2px 0 0", fontSize: "12.5px", color: "#64748b" }}>
                Protected CMS &amp; Lead Management
              </p>
            </div>
          </div>

          <label className={styles.field}>
            Admin Password
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <input
                className={styles.input}
                type={showPassword ? "text" : "password"}
                required
                autoFocus
                placeholder="Enter admin password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                style={{ paddingRight: "64px" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{
                  position: "absolute",
                  right: "10px",
                  border: 0,
                  background: "transparent",
                  color: "#64748b",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          {loginError ? (
            <div
              style={{
                padding: "9px 12px",
                borderRadius: "10px",
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                fontSize: "13px",
              }}
            >
              {loginError}
            </div>
          ) : null}

          <button type="submit" className={styles.btnPrimary} disabled={loggingIn} style={{ padding: "12px 16px" }}>
            {loggingIn ? "Verifying..." : "Unlock Admin Studio"}
          </button>

          <Link
            href="/"
            style={{
              textAlign: "center",
              fontSize: "13px",
              fontWeight: 600,
              color: "#64748b",
              textDecoration: "none",
              marginTop: "2px",
            }}
          >
            ← Back to Live Website
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.brandGroup}>
          <div className={styles.brandMark}>Z</div>
          <div>
            <h1 className={styles.brandTitle}>Zenith Infra · Admin Studio</h1>
            <p className={styles.brandSub}>Manage Locations, Developments, Amenities, Works &amp; Others</p>
          </div>
        </div>
        <div className={styles.topActions}>
          <button type="button" className={styles.btnSecondary} onClick={handleReset} disabled={saving}>
            Reset Defaults
          </button>
          <button type="button" className={styles.btnSecondary} onClick={handleLogout}>
            Logout
          </button>
          <Link href="/" className={styles.btnPrimary}>
            View Live Website →
          </Link>
        </div>
      </header>

      <main className={styles.container}>
        <div className={styles.tabsBar}>
          <div className={styles.tabs} role="tablist">
            <button
              type="button"
              className={`${styles.tabBtn} ${tab === "locations" ? styles.tabBtnActive : ""}`}
              onClick={() => setTab("locations")}
            >
              Locations <span className={styles.countPill}>{locations.length}</span>
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${tab === "developments" ? styles.tabBtnActive : ""}`}
              onClick={() => setTab("developments")}
            >
              Developments <span className={styles.countPill}>{developments.length}</span>
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${tab === "amenities" ? styles.tabBtnActive : ""}`}
              onClick={() => setTab("amenities")}
            >
              Amenities <span className={styles.countPill}>{amenities.length}</span>
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${tab === "works" ? styles.tabBtnActive : ""}`}
              onClick={() => setTab("works")}
            >
              Works <span className={styles.countPill}>{works.length}</span>
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${tab === "others" ? styles.tabBtnActive : ""}`}
              onClick={() => setTab("others")}
            >
              Others <span className={styles.countPill}>{others.length}</span>
            </button>
          </div>

          {tab === "locations" ? (
            <button type="button" className={styles.btnPrimary} onClick={() => openLocationModal(-1)}>
              + Add Location
            </button>
          ) : tab === "developments" ? (
            <button type="button" className={styles.btnPrimary} onClick={() => openDevelopmentModal(-1)}>
              + Add Development
            </button>
          ) : tab === "amenities" ? (
            <button type="button" className={styles.btnPrimary} onClick={() => openAmenityModal(-1)}>
              + Add Amenity
            </button>
          ) : tab === "works" ? (
            <button type="button" className={styles.btnPrimary} onClick={() => openWorkModal(-1)}>
              + Add Work
            </button>
          ) : tab === "others" ? (
            <button type="button" className={styles.btnPrimary} onClick={() => openOtherModal(-1)}>
              + Add Other Page
            </button>
          ) : null}
        </div>

        {loading ? (
          <p style={{ color: "#64748b" }}>Loading Zenith Infra CMS...</p>
        ) : tab === "locations" ? (
          <div className={styles.grid}>
            {locations.map((loc, idx) => (
              <article key={`${loc.word}-${idx}`} className={styles.card}>
                <div className={styles.cardMedia}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={loc.src} alt={loc.alt} className={styles.cardImg} />
                  <span className={styles.swatch} style={{ background: loc.colour }}>
                    {loc.word}
                  </span>
                </div>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardTitle}>{loc.title}</h2>
                  {loc.address ? <p className={styles.cardMeta}>{loc.address}</p> : null}
                  <p className={styles.cardDesc}>{loc.caption}</p>
                </div>
                <div className={styles.cardFooter}>
                  <button type="button" className={styles.btnEdit} onClick={() => openLocationModal(idx)}>
                    Edit
                  </button>
                  <button type="button" className={styles.btnDelete} onClick={() => handleDelete("locations", idx)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : tab === "developments" ? (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {["All", ...locations.map((l) => l.word)].map((cityName) => {
                  const active = devCityFilter === cityName;
                  const count =
                    cityName === "All"
                      ? developments.length
                      : developments.filter((d) => (d.city || "").toLowerCase() === cityName.toLowerCase()).length;
                  return (
                    <button
                      key={cityName}
                      type="button"
                      onClick={() => setDevCityFilter(cityName)}
                      className={`${styles.presetBtn} ${active ? styles.presetBtnActive : ""}`}
                      style={{ padding: "6px 12px", fontSize: "12px", borderRadius: "999px" }}
                    >
                      {cityName} ({count})
                    </button>
                  );
                })}
              </div>
              <input
                type="search"
                className={styles.input}
                placeholder="Search projects..."
                value={devSearch}
                onChange={(e) => setDevSearch(e.target.value)}
                style={{ width: "min(100%, 240px)", borderRadius: "999px", padding: "7px 14px" }}
              />
            </div>

            <div className={styles.grid}>
              {developments
                .map((dev, idx) => ({ dev, idx }))
                .filter(({ dev }) => {
                  const cityOk =
                    devCityFilter === "All" ||
                    (dev.city || "").toLowerCase() === devCityFilter.toLowerCase();
                  if (!cityOk) return false;
                  const q = devSearch.trim().toLowerCase();
                  if (!q) return true;
                  return `${dev.title} ${dev.subtitle} ${dev.kitchen ?? ""} ${dev.projectType ?? ""}`
                    .toLowerCase()
                    .includes(q);
                })
                .map(({ dev, idx }) => (
                  <article key={`${dev.id}-${idx}`} className={styles.card}>
                    <div className={styles.cardMedia}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={dev.image} alt={dev.alt ?? dev.label} className={styles.cardImg} />
                      <span className={styles.swatch} style={{ background: dev.accent }}>
                        #{String(idx + 1).padStart(2, "0")} · {dev.chef}
                      </span>
                    </div>
                    <div className={styles.cardBody}>
                      <h2 className={styles.cardTitle}>
                        {dev.title} {dev.subtitle}
                      </h2>
                      <p className={styles.cardMeta}>
                        {dev.city ? `${dev.city} · ` : ""}
                        {dev.projectType || dev.chef} · {1 + (dev.gallery?.length ?? 0)} Photo
                        {dev.gallery?.length ? "s" : ""}
                      </p>
                      <p className={styles.cardDesc}>{dev.description}</p>
                    </div>
                    <div className={styles.cardFooter}>
                      <button type="button" className={styles.btnEdit} onClick={() => openDevelopmentModal(idx)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className={styles.btnDelete}
                        onClick={() => handleDelete("developments", idx)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
            </div>
          </>
        ) : tab === "amenities" ? (
          <div className={styles.grid}>
            {amenities.map((am, idx) => (
              <article key={`${am.title}-${idx}`} className={styles.card}>
                <div className={styles.cardMedia}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={am.src} alt={am.alt} className={styles.cardImg} />
                </div>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardTitle}>{am.title}</h2>
                  <p className={styles.cardDesc}>{am.caption}</p>
                </div>
                <div className={styles.cardFooter}>
                  <button type="button" className={styles.btnEdit} onClick={() => openAmenityModal(idx)}>
                    Edit
                  </button>
                  <button type="button" className={styles.btnDelete} onClick={() => handleDelete("amenities", idx)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : tab === "works" ? (
          <div className={styles.grid}>
            {works.map((work, idx) => (
              <article key={`${work.name}-${idx}`} className={styles.card}>
                <div className={styles.cardMedia}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={work.image} alt={work.name} className={styles.cardImg} />
                  <span
                    className={styles.swatch}
                    style={{ background: work.status.startsWith("Delivered") ? "#0f766e" : "#b45309" }}
                  >
                    {work.status}
                  </span>
                </div>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardTitle}>{work.name}</h2>
                  <p className={styles.cardMeta}>{work.city}</p>
                  <p className={styles.cardDesc}>{work.area}</p>
                </div>
                <div className={styles.cardFooter}>
                  <button type="button" className={styles.btnEdit} onClick={() => openWorkModal(idx)}>
                    Edit
                  </button>
                  <button type="button" className={styles.btnDelete} onClick={() => handleDelete("works", idx)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.grid}>
            {others.map((item, idx) => (
              <article key={`${item.slug}-${idx}`} className={styles.card}>
                <div className={styles.cardMedia}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} className={styles.cardImg} />
                  <span className={styles.swatch} style={{ background: "#0f172a" }}>
                    {item.tag}
                  </span>
                </div>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardTitle}>{item.title}</h2>
                  <p className={styles.cardMeta}>{item.cta}</p>
                  <p className={styles.cardDesc}>{item.summary}</p>
                </div>
                <div className={styles.cardFooter}>
                  <button type="button" className={styles.btnEdit} onClick={() => openOtherModal(idx)}>
                    Edit
                  </button>
                  <button type="button" className={styles.btnDelete} onClick={() => handleDelete("others", idx)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {editKind ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditKind(null);
          }}
        >
          <form className={styles.modalPanel} onSubmit={handleSaveModal}>
            <div className={styles.modalHeader}>
              <h2 style={{ margin: 0, fontSize: "20px" }}>
                {editIndex >= 0 ? "Edit" : "Add"}{" "}
                {editKind === "locations"
                  ? "Location"
                  : editKind === "developments"
                  ? "Development"
                  : editKind === "amenities"
                  ? "Amenity"
                  : editKind === "works"
                  ? "Work"
                  : "Other Page"}
              </h2>
              <button type="button" className={styles.btnSecondary} onClick={() => setEditKind(null)}>
                Close
              </button>
            </div>

            {editKind === "locations" ? (
              <>
                <div className={styles.formGrid}>
                  <label className={styles.field}>
                    City / Display Word *
                    <input className={styles.input} required value={fWord} onChange={(e) => setFWord(e.target.value)} placeholder="e.g. Mumbai" />
                  </label>
                  <label className={styles.field}>
                    Headline Title *
                    <input className={styles.input} required value={fTitle} onChange={(e) => setFTitle(e.target.value)} placeholder="e.g. Worli Sea Face · Zenith Crest" />
                  </label>
                </div>
                <label className={styles.field}>
                  Full Site / Office Address
                  <input className={styles.input} value={fAddress} onChange={(e) => setFAddress(e.target.value)} placeholder="e.g. Dr. Annie Besant Rd, Worli, Mumbai 400018" />
                </label>
              </>
            ) : editKind === "developments" ? (
              <>
                <div className={styles.formGrid}>
                  <label className={styles.field}>
                    Project Name *
                    <input className={styles.input} required value={fTitle} onChange={(e) => setFTitle(e.target.value)} placeholder="e.g. Zenith Crest" />
                  </label>
                  <label className={styles.field}>
                    Subtitle *
                    <input className={styles.input} required value={fSubtitle} onChange={(e) => setFSubtitle(e.target.value)} placeholder="e.g. Residences" />
                  </label>
                </div>
                <div className={styles.formGrid}>
                  <label className={styles.field}>
                    Division
                    <input className={styles.input} value={fDivision} onChange={(e) => setFDivision(e.target.value)} placeholder="e.g. Residential Division" />
                  </label>
                  <label className={styles.field}>
                    Location &amp; RERA Status
                    <input className={styles.input} value={fLocationMeta} onChange={(e) => setFLocationMeta(e.target.value)} placeholder="e.g. Worli, Mumbai · MahaRERA" />
                  </label>
                </div>
                <div className={styles.formGrid}>
                  <label className={styles.field}>
                    City *
                    <select className={styles.select} value={fDevCity} onChange={(e) => setFDevCity(e.target.value)}>
                      {locations.map((loc) => (
                        <option key={loc.word} value={loc.word}>
                          {loc.word}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.field}>
                    Project Type *
                    <select className={styles.select} value={fProjectType} onChange={(e) => setFProjectType(e.target.value)}>
                      <option value="Residential">Residential</option>
                      <option value="Office & Business Hub">Office &amp; Business Hub</option>
                      <option value="Luxury Villas">Luxury Villas</option>
                      <option value="Smart Township">Smart Township</option>
                      <option value="Penthouses">Penthouses</option>
                      <option value="Business Hub & Club">Business Hub &amp; Club</option>
                    </select>
                  </label>
                </div>
                <label className={styles.field}>
                  Specs (comma separated)
                  <input className={styles.input} value={fSpecs} onChange={(e) => setFSpecs(e.target.value)} />
                </label>
                <label className={styles.field}>
                  360° Virtual Tour URL (optional — auto photo tour runs if blank)
                  <input className={styles.input} value={fVirtualTourUrl} onChange={(e) => setFVirtualTourUrl(e.target.value)} placeholder="https://my.matterport.com/show/..." />
                </label>
              </>
            ) : editKind === "amenities" ? (
              <label className={styles.field}>
                Amenity Title *
                <input className={styles.input} required value={fTitle} onChange={(e) => setFTitle(e.target.value)} placeholder="e.g. Infinity Sky Club" />
              </label>
            ) : editKind === "works" ? (
              <>
                <div className={styles.formGrid}>
                  <label className={styles.field}>
                    Work / Landmark Name *
                    <input className={styles.input} required value={fTitle} onChange={(e) => setFTitle(e.target.value)} placeholder="e.g. Zenith Chambers · BKC" />
                  </label>
                  <label className={styles.field}>
                    City *
                    <input className={styles.input} required value={fWorkCity} onChange={(e) => setFWorkCity(e.target.value)} placeholder="e.g. Mumbai" />
                  </label>
                </div>
                <div className={styles.formGrid}>
                  <label className={styles.field}>
                    Status *
                    <input className={styles.input} required value={fWorkStatus} onChange={(e) => setFWorkStatus(e.target.value)} placeholder="e.g. Delivered 2024 or Ongoing · 2026" />
                  </label>
                  <label className={styles.field}>
                    Scale / Area *
                    <input className={styles.input} required value={fWorkArea} onChange={(e) => setFWorkArea(e.target.value)} placeholder="e.g. 1.4M Sq. Ft. Commercial" />
                  </label>
                </div>
              </>
            ) : (
              <>
                <div className={styles.formGrid}>
                  <label className={styles.field}>
                    Card Title *
                    <input className={styles.input} required value={fTitle} onChange={(e) => setFTitle(e.target.value)} placeholder="e.g. Sustainability Charter" />
                  </label>
                  <label className={styles.field}>
                    Category Tag *
                    <input className={styles.input} required value={fOtherTag} onChange={(e) => setFOtherTag(e.target.value)} placeholder="e.g. Green Architecture" />
                  </label>
                </div>
                <div className={styles.formGrid}>
                  <label className={styles.field}>
                    Page Headline
                    <input className={styles.input} value={fHeadline} onChange={(e) => setFHeadline(e.target.value)} placeholder="Main heading on full page" />
                  </label>
                  <label className={styles.field}>
                    Button Label
                    <input className={styles.input} value={fOtherCta} onChange={(e) => setFOtherCta(e.target.value)} placeholder="e.g. Read Full Story →" />
                  </label>
                </div>
              </>
            )}

            {editKind !== "works" ? (
              <label className={styles.field}>
                Description / Caption *
                <textarea className={styles.textarea} rows={3} required value={fCaption} onChange={(e) => setFCaption(e.target.value)} />
              </label>
            ) : null}

            <div className={styles.field}>
              <span>Property Image *</span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px",
                  borderRadius: "12px",
                  border: "1px dashed #cbd5e1",
                  background: "#f8fafc",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={fSrc}
                  alt="Selected preview"
                  style={{
                    width: "68px",
                    height: "52px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    flexShrink: 0,
                    background: "#e2e8f0",
                  }}
                />
                <label
                  style={{
                    flex: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "9px 14px",
                    borderRadius: "9px",
                    background: "#0f172a",
                    color: "#ffffff",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: uploadingImage ? "wait" : "pointer",
                  }}
                >
                  {uploadingImage ? "Uploading..." : "Upload Image from Device"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    disabled={uploadingImage}
                    onChange={(e) => handleImageUpload(e.target.files?.[0] ?? null)}
                    style={{ display: "none" }}
                  />
                </label>
              </div>
              <div className={styles.presetRow}>
                {IMAGE_PRESETS.map((p) => (
                  <button
                    key={p.src}
                    type="button"
                    className={`${styles.presetBtn} ${fSrc === p.src ? styles.presetBtnActive : ""}`}
                    onClick={() => setFSrc(p.src)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {editKind === "developments" || editKind === "works" ? (
              <div className={styles.field}>
                <span>Project Brochure (PDF)</span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                    padding: "10px 12px",
                    borderRadius: "12px",
                    border: "1px dashed #cbd5e1",
                    background: "#f8fafc",
                  }}
                >
                  <span style={{ fontSize: "12.5px", color: "#475569", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {fBrochureUrl ? (
                      <a href={fBrochureUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#0f172a", fontWeight: 600 }}>
                        PDF Attached ↗
                      </a>
                    ) : (
                      "No PDF uploaded yet"
                    )}
                  </span>
                  <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                    {fBrochureUrl ? (
                      <button
                        type="button"
                        className={styles.presetBtn}
                        onClick={() => setFBrochureUrl("")}
                      >
                        Remove
                      </button>
                    ) : null}
                    <label
                      style={{
                        padding: "7px 12px",
                        borderRadius: "8px",
                        background: "#b8860b",
                        color: "#ffffff",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: uploadingPdf ? "wait" : "pointer",
                      }}
                    >
                      {uploadingPdf ? "Uploading..." : "Upload PDF"}
                      <input
                        type="file"
                        accept="application/pdf"
                        disabled={uploadingPdf}
                        onChange={(e) => handlePdfUpload(e.target.files?.[0] ?? null)}
                        style={{ display: "none" }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            ) : null}

            {editKind === "developments" ? (
              <div className={styles.field}>
                <span>Additional Project Gallery Photos ({fGallery.length})</span>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "9px 14px",
                    borderRadius: "10px",
                    border: "1px dashed #cbd5e1",
                    background: "#f8fafc",
                    color: "#0f172a",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    cursor: uploadingImage ? "wait" : "pointer",
                  }}
                >
                  + Add Multiple Photos from Device
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    disabled={uploadingImage}
                    onChange={(e) => handleGalleryUpload(e.target.files)}
                    style={{ display: "none" }}
                  />
                </label>
                {fGallery.length > 0 ? (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: "10px", marginTop: "8px" }}>
                    {fGallery.map((url, idx) => (
                      <div
                        key={`${url}-${idx}`}
                        style={{
                          position: "relative",
                          borderRadius: "10px",
                          border: "1px solid #e2e8f0",
                          overflow: "hidden",
                          background: "#ffffff",
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={url}
                          alt={`Gallery ${idx + 1}`}
                          style={{ width: "100%", height: "68px", objectFit: "cover", display: "block" }}
                        />
                        <div style={{ display: "flex", gap: "4px", padding: "5px", justifyContent: "space-between", background: "#f8fafc" }}>
                          <label
                            style={{
                              flex: 1,
                              textAlign: "center",
                              padding: "3px 5px",
                              borderRadius: "6px",
                              background: "#e2e8f0",
                              color: "#0f172a",
                              fontSize: "10.5px",
                              fontWeight: 600,
                              cursor: uploadingImage ? "wait" : "pointer",
                            }}
                          >
                            Edit
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/avif"
                              disabled={uploadingImage}
                              onChange={(e) => handleReplaceGalleryPhoto(idx, e.target.files?.[0] ?? null)}
                              style={{ display: "none" }}
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              const prevCover = fSrc;
                              setFSrc(url);
                              setFGallery((prev) => prev.map((u, i) => (i === idx ? prevCover : u)));
                              showToast("Moved to cover photo");
                            }}
                            title="Set as main cover photo"
                            style={{
                              border: 0,
                              padding: "3px 6px",
                              borderRadius: "6px",
                              background: "#fef3c7",
                              color: "#92400e",
                              fontSize: "10.5px",
                              fontWeight: 700,
                              cursor: "pointer",
                            }}
                          >
                            Cover
                          </button>
                          <button
                            type="button"
                            onClick={() => setFGallery((prev) => prev.filter((_, i) => i !== idx))}
                            aria-label="Delete photo"
                            style={{
                              border: 0,
                              padding: "3px 6px",
                              borderRadius: "6px",
                              background: "#fee2e2",
                              color: "#b91c1c",
                              fontSize: "10.5px",
                              fontWeight: 700,
                              cursor: "pointer",
                            }}
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" }}>
              <button type="button" className={styles.btnSecondary} onClick={() => setEditKind(null)}>
                Cancel
              </button>
              <button type="submit" className={styles.btnPrimary} disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {toast ? <div className={styles.toast}>{toast}</div> : null}
    </div>
  );
}
