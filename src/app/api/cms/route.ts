import { NextResponse } from "next/server";
import { getDefaultCmsData, readCmsData, writeCmsData, type ZenithCmsData } from "@/lib/cmsStore";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const isNav = req.headers.get("sec-fetch-mode") === "navigate";
  const isClient = req.headers.get("x-zenith-client") === "1";
  const isAdmin = await isAdminAuthenticated();
  if (isNav || (!isClient && !isAdmin)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const data = await readCmsData();
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Partial<ZenithCmsData>;
    const current = await readCmsData();
    const next: ZenithCmsData = {
      locations: Array.isArray(body.locations) ? body.locations : current.locations,
      developments: Array.isArray(body.developments) ? body.developments : current.developments,
      amenities: Array.isArray(body.amenities) ? body.amenities : current.amenities,
      works: Array.isArray(body.works) ? body.works : current.works,
      others: Array.isArray(body.others) ? body.others : current.others,
    };
    await writeCmsData(next);
    return NextResponse.json({ ok: true, data: next });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid CMS payload." }, { status: 400 });
  }
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as { action?: string };
    if (body.action === "reset") {
      const defaults = getDefaultCmsData();
      await writeCmsData(defaults);
      return NextResponse.json({ ok: true, data: defaults });
    }
    return NextResponse.json({ ok: false, error: "Unknown action." }, { status: 400 });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
