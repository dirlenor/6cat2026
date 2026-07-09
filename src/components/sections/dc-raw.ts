import type { DcExportParts, DcSectionKey } from "@/lib/dc-export";

export type DcSectionProps = {
  parts: DcExportParts;
};

export function sectionHtml(parts: DcExportParts, key: DcSectionKey) {
  return parts.sections[key];
}
