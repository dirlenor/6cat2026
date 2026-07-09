import { sectionHtml, type DcSectionProps } from "./dc-raw";

export function ContactSection({ parts }: DcSectionProps) {
  return sectionHtml(parts, "contact");
}
