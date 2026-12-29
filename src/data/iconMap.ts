import type { ClinicIconName } from "@/components/ui/ClinicIcon3D";

export const serviceIconMap: Record<string, ClinicIconName> = {
  acupuncture: "acupuncture",
  cupping: "cupping",
  "pain-moxibustion": "moxibustion",
  "salt-therapy": "salt",
  "bach-flower": "flower",
  "eft-tapping": "eft",
};

export const expertiseIconMap: Record<string, ClinicIconName> = {
  "tcm-pulse": "pulse",
  "master-tung": "acupuncture",
  "sa-am": "yinyang",
  "balance-method": "yinyang",
  "five-elements": "chakra",
  "sujok-6ki": "leaf",
  "pranic-chakra": "chakra",
  "distance-healing": "eft",
};

export const productIconMap: Record<string, ClinicIconName> = {
  "khuzama-body-soak": "salt",
  "onion-herbals-growth-oil": "bottle",
  "hair-wash-powder": "leaf",
  "nisha-nikhar-henna": "flower",
  "onion-herbals-pain-relief-roll-on": "bottle",
  "onion-herbals-ginger-oil": "bottle",
};
