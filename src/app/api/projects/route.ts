import { NextResponse } from "next/server";
import { readCmsData } from "@/lib/cmsStore";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const isNav = req.headers.get("sec-fetch-mode") === "navigate";
  const isClient = req.headers.get("x-zenith-client") === "1";
  const isAdmin = await isAdminAuthenticated();
  if (isNav || (!isClient && !isAdmin)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city")?.trim().toLowerCase() || "";
  const type = searchParams.get("type")?.trim().toLowerCase() || "";
  const q = searchParams.get("q")?.trim().toLowerCase() || "";

  const cms = await readCmsData();
  const projects = cms.developments.filter((p) => {
    if (city && (p.city || "").toLowerCase() !== city) return false;
    if (type && type !== "all" && (p.projectType || p.chef || "").toLowerCase() !== type) return false;
    if (q) {
      const hay = `${p.title} ${p.subtitle} ${p.kitchen ?? ""} ${p.description} ${(p.ingredients ?? []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return NextResponse.json({ ok: true, count: projects.length, projects }, { headers: { "Cache-Control": "no-store" } });
}
