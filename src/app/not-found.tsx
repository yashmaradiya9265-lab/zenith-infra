import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "#faf9f6",
        color: "#0f172a",
        fontFamily: "var(--font-display, 'Outfit', ui-sans-serif, system-ui, sans-serif)",
      }}
    >
      <div
        style={{
          maxWidth: "460px",
          width: "100%",
          textAlign: "center",
          background: "#ffffff",
          borderRadius: "24px",
          padding: "36px 28px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 20px 50px -24px rgba(15, 23, 42, 0.18)",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#b8860b",
          }}
        >
          Zenith Infra Ltd.
        </span>
        <h1 style={{ margin: "8px 0 0", fontSize: "44px", fontWeight: 800, letterSpacing: "-0.04em" }}>
          404
        </h1>
        <p style={{ margin: "8px 0 22px", fontSize: "14.5px", color: "#475569", lineHeight: 1.55 }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          style={{
            display: "inline-block",
            padding: "11px 22px",
            borderRadius: "999px",
            background: "#0f172a",
            color: "#ffffff",
            fontSize: "13.5px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
