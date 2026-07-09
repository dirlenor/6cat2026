import type { DcSectionProps } from "./dc-raw";

export function StackOpen({ parts }: DcSectionProps) {
  return parts.stackOpen;
}

export function StackClose({ parts }: DcSectionProps) {
  return parts.stackClose;
}
