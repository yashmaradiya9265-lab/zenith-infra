import { promises as fs } from "fs";
import path from "path";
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

export type ZenithCmsData = {
  locations: WashSlide[];
  developments: ZenithPropertyDetail[];
  amenities: DrumItem[];
  works: WorkItem[];
  others: OtherItem[];
};

const CMS_FILE = path.join(process.cwd(), "zenith-cms.json");

export function getDefaultCmsData(): ZenithCmsData {
  return {
    locations: DEFAULT_LOCATIONS,
    developments: ZENITH_PROPERTIES,
    amenities: DEFAULT_AMENITIES,
    works: DEFAULT_WORKS,
    others: DEFAULT_OTHERS,
  };
}

export async function readCmsData(): Promise<ZenithCmsData> {
  try {
    const raw = await fs.readFile(CMS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<ZenithCmsData>;
    const defaults = getDefaultCmsData();
    return {
      locations: Array.isArray(parsed.locations) && parsed.locations.length > 0 ? parsed.locations : defaults.locations,
      developments: Array.isArray(parsed.developments) && parsed.developments.length > 0 ? parsed.developments : defaults.developments,
      amenities: Array.isArray(parsed.amenities) && parsed.amenities.length > 0 ? parsed.amenities : defaults.amenities,
      works: Array.isArray(parsed.works) && parsed.works.length > 0 ? parsed.works : defaults.works,
      others: Array.isArray(parsed.others) && parsed.others.length > 0 ? parsed.others : defaults.others,
    };
  } catch {
    const defaults = getDefaultCmsData();
    await writeCmsData(defaults).catch(() => {});
    return defaults;
  }
}

export async function writeCmsData(data: ZenithCmsData): Promise<void> {
  await fs.writeFile(CMS_FILE, JSON.stringify(data, null, 2), "utf8");
}
