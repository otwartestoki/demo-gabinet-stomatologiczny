import { landingSections, standalonePages, type LandingSectionType, type StandalonePageType } from "@/config/template";

export function getEnabledLandingSections() {
  return landingSections.filter((section) => section.enabled);
}

export function isLandingSectionEnabled(type: LandingSectionType) {
  return landingSections.some((section) => section.type === type && section.enabled);
}

export function getEnabledStandalonePages() {
  return standalonePages.filter((page) => page.enabled);
}

export function getStandalonePage(type: StandalonePageType) {
  return standalonePages.find((page) => page.type === type);
}

export function isStandalonePageEnabled(type: StandalonePageType) {
  return standalonePages.some((page) => page.type === type && page.enabled);
}
