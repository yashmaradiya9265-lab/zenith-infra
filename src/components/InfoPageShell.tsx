import Link from "next/link";
import type { ReactNode } from "react";

type InfoPageShellProps = {
  eyebrow: string;
  tag: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
};

export default function InfoPageShell({
  eyebrow,
  tag,
  title,
  summary,
  image,
  imageAlt,
  children,
}: InfoPageShellProps) {
  return (
    <main
      style={{
        minHeight: "100svh",
        background: "#faf9f6",
        color: "#0f172a",
        fontFamily: "var(--font-display, 'Outfit', ui-sans-serif, system-ui, sans-serif)",
        padding: "28px 5vw 72px",
      }}
    >
      <div style={{ maxWidth: "1120px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            marginBottom: "28px",
          }}
        >
          <Link
            href="/?modal=others"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 16px",
              borderRadius: "999px",
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              color: "#0f172a",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            ← Back
          </Link>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#b8860b",
            }}
          >
            {tag}
          </span>
        </div>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "28px",
            alignItems: "center",
            background: "#ffffff",
            borderRadius: "28px",
            padding: "28px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 20px 50px -24px rgba(15, 23, 42, 0.16)",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "11.5px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#b8860b",
              }}
            >
              {eyebrow}
            </span>
            <h1
              style={{
                margin: "8px 0 0",
                fontSize: "clamp(28px, 3.6vw, 42px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
              }}
            >
              {title}
            </h1>
            <p style={{ margin: "14px 0 0", fontSize: "15.5px", lineHeight: 1.65, color: "#475569" }}>
              {summary}
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={imageAlt}
            style={{
              width: "100%",
              height: "360px",
              objectFit: "cover",
              borderRadius: "20px",
              display: "block",
            }}
          />
        </section>

        {children}
      </div>
    </main>
  );
}
