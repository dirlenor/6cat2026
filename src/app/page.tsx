import Script from "next/script";
import {
  CapabilitiesSection,
  CasesSection,
  ContactSection,
  FooterSection,
  HeroSection,
  ModalLayer,
  ServicesSection,
  SiteShell,
  StackClose,
  StackOpen,
  WhySection,
  WorkSection
} from "@/components/sections";
import { readDcExportParts } from "@/lib/dc-export";
import CursorDot from "@/components/cursor-dot";

function buildDcTemplate() {
  const parts = readDcExportParts();

  return `<x-dc>
${SiteShell({ parts })}
${StackOpen({ parts })}
${HeroSection({ parts })}
${WhySection({ parts })}
${StackClose({ parts })}
${CapabilitiesSection({ parts })}
${ServicesSection({ parts })}
${WorkSection({ parts })}
${CasesSection({ parts })}
${ContactSection({ parts })}
${FooterSection({ parts })}
${ModalLayer({ parts })}
</x-dc>
${parts.script}`;
}

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: buildDcTemplate() }} />
      <a
        className="line-badge"
        href="https://line.me/R/ti/p/@6catagency"
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="menu"
      >
        <span className="line-badge__mark">LINE</span>
        <span className="line-badge__text">
          <span className="line-badge__label">Add us on LINE</span>
          <span className="line-badge__id">@6catagency</span>
        </span>
      </a>
      <CursorDot />
      <Script src="/support.js" strategy="afterInteractive" />
    </>
  );
}
