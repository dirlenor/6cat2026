import { sectionHtml, type DcSectionProps } from "./dc-raw";

export function HeroSection({ parts }: DcSectionProps) {
  return sectionHtml(parts, "hero");
}
