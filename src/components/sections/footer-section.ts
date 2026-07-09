import { sectionHtml, type DcSectionProps } from "./dc-raw";

export function FooterSection({ parts }: DcSectionProps) {
  return sectionHtml(parts, "footer");
}
