"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ZENITH_PROPERTIES, type ZenithPropertyDetail } from "@/data/zenithInfraData";
import styles from "./ContactUsModal.module.css";

const INQUIRY_TYPES = [
  "Site Visit",
  "Brochure & Pricing",
  "NRI / Investment",
  "Commercial Lease",
] as const;

const INDIAN_CITIES = [
  "Mumbai",
  "Goa",
  "Bengaluru",
  "Gurugram",
  "Pune",
  "Hyderabad",
  "Navi Mumbai",
  "GIFT City",
];

type ContactResponse = {
  ok: boolean;
  leadId?: string;
  error?: string;
  channels?: {
    saved: boolean;
    ntfy: boolean;
    telegram: boolean;
    webhook: boolean;
  };
};

type Props = {
  open: boolean;
  developments?: ZenithPropertyDetail[];
  initialProperty?: ZenithPropertyDetail | null;
  onClose: () => void;
};

export default function ContactUsModal({
  open,
  developments = ZENITH_PROPERTIES,
  initialProperty,
  onClose,
}: Props) {
  const initialPropertyLabel = initialProperty
    ? (initialProperty.label ?? `${initialProperty.title} ${initialProperty.subtitle}`)
    : (developments[0]?.label ?? "");
  const initialCity =
    INDIAN_CITIES.find((c) => (initialProperty?.kitchen || "").toLowerCase().includes(c.toLowerCase())) ??
    "Mumbai";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState(initialCity);
  const [property, setProperty] = useState(initialPropertyLabel);
  const [inquiryType, setInquiryType] = useState<string>("Site Visit");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ContactResponse | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          city,
          property,
          inquiryType,
          message,
        }),
      });
      const data = (await res.json()) as ContactResponse;
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to send inquiry. Please try again.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919820000000";
  const whatsappText = encodeURIComponent(
    `Hello Zenith Infra, I am ${name || "interested"} (${phone}). Inquiry: ${inquiryType} for ${property} (${city}).${result?.leadId ? ` Ref: ${result.leadId}` : ""}`
  );
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="zenith-contact-backdrop"
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Contact Zenith Infra India"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className={styles.panel}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <aside className={styles.infoCol}>
              <div className={styles.infoGlow} aria-hidden="true" />
              <div>
                <span className={styles.eyebrow}>
                  <span className={styles.pulseDot} aria-hidden="true" />
                  Zenith Infra India · Instant Mobile Alert
                </span>
                <h2 className={styles.infoTitle}>Connect with Private Advisory</h2>
                <p className={styles.infoSub}>
                  Request RERA-verified floorplans, private chauffeur site visits, or NRI
                  investment briefings. Every submission triggers an instant mobile alert to our
                  advisory desk.
                </p>
              </div>

              <div className={styles.officeList}>
                <div className={styles.officeCard}>
                  <div className={styles.officeCity}>Mumbai HQ · Worli Sea Face</div>
                  <p className={styles.officeAddr}>
                    Zenith House, Dr. Annie Besant Rd, Worli, Mumbai 400018 · +91 22 4890 7200
                  </p>
                </div>
                <div className={styles.officeCard}>
                  <div className={styles.officeCity}>Gurugram · Golf Course Road</div>
                  <p className={styles.officeAddr}>
                    Sector 42, DLF Phase V, Gurugram 122002 · +91 124 412 8800
                  </p>
                </div>
                <div className={styles.officeCard}>
                  <div className={styles.officeCity}>Bengaluru · Outer Ring Road</div>
                  <p className={styles.officeAddr}>
                    Zenith One Atrium, Bellandur, Bengaluru 560103 · +91 80 4560 9100
                  </p>
                </div>
              </div>

              <div className={styles.directLinks}>
                <a className={styles.directPill} href="tel:+912248907200">
                  Call +91 22 4890 7200
                </a>
                <a className={styles.directPill} href="mailto:concierge@zenithinfra.in">
                  concierge@zenithinfra.in
                </a>
              </div>
            </aside>

            <div className={styles.formCol}>
              <div className={styles.formHeader}>
                <div>
                  <h3 className={styles.formTitle}>Send Your Details</h3>
                  <p className={styles.formSub}>
                    Our advisor responds within 15 minutes during IST business hours.
                  </p>
                </div>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={onClose}
                  aria-label="Close contact dialog"
                >
                  ×
                </button>
              </div>

              {result ? (
                <div className={styles.successBox}>
                  <span className={styles.successBadge}>✓ Inquiry Dispatched · {result.leadId}</span>
                  <p style={{ margin: 0, fontSize: "14px", color: "#334155", lineHeight: 1.55 }}>
                    Thank you, <strong>{name}</strong>. Your inquiry for{" "}
                    <strong>{property}</strong> ({city}) has been logged and pushed to our advisory
                    team&apos;s mobile desk.
                  </p>
                  <div className={styles.statusRow}>
                    <span className={styles.statusChip}>
                      {result.channels?.ntfy ? "Mobile Push Sent" : "Lead Logged"}
                    </span>
                    {result.channels?.telegram ? (
                      <span className={styles.statusChip}>Telegram Alert Sent</span>
                    ) : null}
                    {result.channels?.webhook ? (
                      <span className={styles.statusChip}>CRM Synced</span>
                    ) : null}
                  </div>
                  <div className={styles.successActions}>
                    <a
                      className={styles.waBtn}
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ping on WhatsApp
                    </a>
                    <button type="button" className={styles.doneBtn} onClick={onClose}>
                      Back
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: "flex", flexDirection: "column", gap: "12px" }}
                >
                  <div className={styles.typeRow} role="group" aria-label="Inquiry type">
                    {INQUIRY_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setInquiryType(type)}
                        className={`${styles.typePill} ${
                          inquiryType === type ? styles.typePillActive : ""
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>

                  <div className={styles.grid2}>
                    <label className={styles.field}>
                      Full Name *
                      <input
                        className={styles.input}
                        type="text"
                        required
                        placeholder="e.g. Aarav Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>
                    <label className={styles.field}>
                      Mobile Number *
                      <input
                        className={styles.input}
                        type="tel"
                        required
                        placeholder="+91 98200 xxxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className={styles.grid2}>
                    <label className={styles.field}>
                      Email Address
                      <input
                        className={styles.input}
                        type="email"
                        placeholder="name@company.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </label>
                    <label className={styles.field}>
                      Preferred City
                      <select
                        className={styles.select}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      >
                        {INDIAN_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className={styles.field}>
                    Development of Interest
                    <select
                      className={styles.select}
                      value={property}
                      onChange={(e) => setProperty(e.target.value)}
                    >
                      {developments.map((item) => {
                        const label = item.label ?? `${item.title} ${item.subtitle}`;
                        return (
                          <option key={item.id} value={label}>
                            {label} — {item.kitchen}
                          </option>
                        );
                      })}
                    </select>
                  </label>

                  <label className={styles.field}>
                    Message / Configuration Preference
                    <textarea
                      className={styles.textarea}
                      placeholder="e.g. Looking for a 4 BHK sea-facing unit, possession 2026..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </label>

                  {error ? <div className={styles.errorBox}>{error}</div> : null}

                  <button type="submit" className={styles.submitBtn} disabled={submitting}>
                    {submitting ? "Sending & Notifying Mobile..." : "Send Details & Notify Team"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
