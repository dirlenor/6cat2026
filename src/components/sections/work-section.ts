import { sectionHtml, type DcSectionProps } from "./dc-raw";

export function WorkSection({ parts }: DcSectionProps) {
  return sectionHtml(parts, "work");
}
