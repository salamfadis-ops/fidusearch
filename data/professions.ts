import type { ProfessionProfile } from "../types/diagnostic";

export const PROFESSION_PROFILES: readonly ProfessionProfile[] = [
  {
    id: "artisan",
    label: "Artisanat",
    category: "artisan",
    dataStatus: "verified",
    riskTags: ["physical-assets", "professional-liability", "employer"],
    preferredLegalForms: ["individual", "sarl"],
  },
  {
    id: "commerce",
    label: "Commerce",
    category: "commerce",
    dataStatus: "verified",
    riskTags: ["physical-assets", "digital", "international"],
    preferredLegalForms: ["individual", "sarl", "sa"],
  },
  {
    id: "regulated",
    label: "Activité potentiellement réglementée",
    category: "regulated",
    dataStatus: "verified",
    riskTags: ["regulated", "professional-liability"],
    preferredLegalForms: ["sarl", "sa"],
  },
  {
    id: "services",
    label: "Services",
    category: "services",
    dataStatus: "verified",
    riskTags: ["professional-liability", "digital"],
    preferredLegalForms: ["individual", "sarl"],
  },
  {
    id: "other",
    label: "Autre domaine",
    category: "other",
    dataStatus: "verified",
    riskTags: [],
    preferredLegalForms: ["individual", "sarl"],
  },
] as const;

export function findProfessionProfile(id: string) {
  return PROFESSION_PROFILES.find((profile) => profile.id === id);
}
