import fs from "node:fs";
import path from "node:path";

export type DcSectionKey =
  | "hero"
  | "why"
  | "capabilities"
  | "services"
  | "work"
  | "cases"
  | "contact"
  | "footer";

export type DcExportParts = {
  prelude: string;
  stackOpen: string;
  stackClose: string;
  sections: Record<DcSectionKey, string>;
  modals: string;
  script: string;
};

const SECTION_MARKERS: Array<[DcSectionKey, string]> = [
  ["hero", "<!-- ===== HERO ===== -->"],
  ["why", "<!-- ===== WHY US (stacking panel) ===== -->"],
  ["capabilities", "<!-- ===== CAPABILITIES (stacking panel, running text) ===== -->"],
  ["services", "<!-- ===== LEISTUNGEN (pinned) ===== -->"],
  ["work", "<!-- ===== SERVICE CARDS GRID ===== -->"],
  ["cases", "<!-- ===== CASES (grid/list Flip) ===== -->"],
  ["contact", "<!-- ===== CTA ===== -->"],
  ["footer", "<!-- ===== FOOTER MARQUEE ===== -->"]
];

function readSource() {
  const filePath = path.join(process.cwd(), "Nokturn Agency.dc.html");
  return fs.readFileSync(filePath, "utf8");
}

function between(source: string, start: string, end: string) {
  const startIndex = source.indexOf(start);
  const endIndex = source.indexOf(end, startIndex + start.length);

  if (startIndex === -1 || endIndex === -1) {
    throw new Error(`DC export is missing ${start} or ${end}.`);
  }

  return source.slice(startIndex + start.length, endIndex);
}

function sliceFromMarker(source: string, marker: string, nextMarker: string) {
  const startIndex = source.indexOf(marker);
  const endIndex = source.indexOf(nextMarker, startIndex + marker.length);

  if (startIndex === -1 || endIndex === -1) {
    throw new Error(`DC export is missing section marker ${marker}.`);
  }

  return source.slice(startIndex, endIndex);
}

export function readDcExportParts(): DcExportParts {
  const source = readSource();
  const xdc = between(source, "<x-dc>", "</x-dc>");
  const scriptMatch = source.match(/<script type="text\/x-dc"[\s\S]*?<\/script>/);

  if (!scriptMatch) {
    throw new Error("DC export is missing the data-dc script block.");
  }

  const stackMarker = "<!-- ===== STACKING PANELS ===== -->";
  const stackClose = "</div><!-- /.stack -->";
  const modalsMarker = "<!-- ===== MODAL (TL;DR) ===== -->";

  const prelude = xdc.slice(0, xdc.indexOf(stackMarker) + stackMarker.length);
  const stackOpen = xdc.slice(
    xdc.indexOf(stackMarker) + stackMarker.length,
    xdc.indexOf(SECTION_MARKERS[0][1])
  );
  const stackCloseHtml = xdc.slice(
    xdc.indexOf(stackClose),
    xdc.indexOf(SECTION_MARKERS[3][1])
  );
  const modals = xdc.slice(xdc.indexOf(modalsMarker));

  const sections = Object.fromEntries(
    SECTION_MARKERS.map(([key, marker], index) => {
      const nextMarker = SECTION_MARKERS[index + 1]?.[1] ?? modalsMarker;
      return [key, sliceFromMarker(xdc, marker, nextMarker)];
    })
  ) as Record<DcSectionKey, string>;

  return {
    prelude,
    stackOpen,
    stackClose: stackCloseHtml,
    sections,
    modals,
    script: scriptMatch[0]
  };
}
