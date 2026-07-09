import { sectionHtml, type DcSectionProps } from "./dc-raw";

export function CasesSection({ parts }: DcSectionProps) {
  return sectionHtml(parts, "cases");
}
