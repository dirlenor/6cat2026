import { sectionHtml, type DcSectionProps } from "./dc-raw";

export function CapabilitiesSection({ parts }: DcSectionProps) {
  return sectionHtml(parts, "capabilities");
}
