import { sectionHtml, type DcSectionProps } from "./dc-raw";

export function ServicesSection({ parts }: DcSectionProps) {
  return sectionHtml(parts, "services");
}
