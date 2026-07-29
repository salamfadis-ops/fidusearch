import type { KnowledgeSource } from "../types/knowledge";

export const KNOWLEDGE_SOURCES: readonly KnowledgeSource[] = [
  {
    id: "seco-legal-individual",
    authority: "SECO — Portail PME",
    title: "Entreprise individuelle : pour se lancer en solo",
    url: "https://www.kmu.admin.ch/fr/entreprise-individuelle-pour-se-lancer-en-solo",
    checkedAt: "2026-07-28",
  },
  {
    id: "seco-legal-sarl",
    authority: "SECO — Portail PME",
    title: "Forme juridique : Société à responsabilité limitée (Sàrl)",
    url: "https://www.kmu.admin.ch/fr/forme-juridique-societe-a-responsabilite-limitee-sarl",
    checkedAt: "2026-07-28",
  },
  {
    id: "seco-legal-sa",
    authority: "SECO — Portail PME",
    title: "Forme juridique : société anonyme (SA)",
    url: "https://www.kmu.admin.ch/fr/forme-juridique-la-societe-anonyme-sa-bases-legales",
    checkedAt: "2026-07-28",
  },
  {
    id: "seco-legal-association",
    authority: "SECO — Portail PME",
    title: "Association : une autre forme d’entreprise",
    url: "https://www.kmu.admin.ch/fr/association-une-autre-forme-dentreprise",
    checkedAt: "2026-07-28",
  },
  {
    id: "seco-company-registration",
    authority: "SECO — Portail PME",
    title: "Voici comment inscrire une entreprise",
    url: "https://www.kmu.admin.ch/fr/voici-comment-inscrire-une-entreprise",
    checkedAt: "2026-07-28",
  },
  {
    id: "seco-statutes",
    authority: "SECO — Portail PME",
    title: "Statuts : les exigences légales minimales",
    url: "https://www.kmu.admin.ch/fr/statuts-les-exigences-legales-minimales",
    checkedAt: "2026-07-28",
  },
  {
    id: "seco-independent-guide",
    authority: "SECO — Portail PME",
    title: "Indépendance : mode d’emploi",
    url: "https://www.kmu.admin.ch/fr/independance-mode-demploi",
    checkedAt: "2026-07-28",
  },
  {
    id: "estv-vat-liability",
    authority: "Administration fédérale des contributions",
    title: "Assujettissement à la TVA",
    url: "https://www.estv.admin.ch/estv/fr/home/mehrwertsteuer/mwst-steuerpflicht.html",
    checkedAt: "2026-07-28",
  },
  {
    id: "avs-independent-status",
    authority: "Centre d’information AVS/AI",
    title: "Cotisations des indépendants à l’AVS, à l’AI et aux APG",
    url: "https://www.ahv-iv.ch/p/2.02.f",
    checkedAt: "2026-07-28",
  },
  {
    id: "avs-lpp",
    authority: "Centre d’information AVS/AI",
    title: "Prévoyance professionnelle (PP/LPP)",
    url: "https://www.ahv-iv.ch/fr/Assurances-sociales/Autres-types-dassurance-sociale/Pr%C3%A9voyance-professionelle-PP",
    checkedAt: "2026-07-28",
  },
  {
    id: "suva-laa",
    authority: "Suva",
    title: "Assurance-accidents selon la LAA : qui est assuré",
    url: "https://www.suva.ch/fr-ch/assurance/assurance-accidents/assurance-accidents-laa/assurance-accidents-qui-est-assure",
    checkedAt: "2026-07-28",
  },
  {
    id: "seco-business-insurance",
    authority: "SECO — Portail PME",
    title: "Assurances sociales et assurances pour l’entreprise",
    url: "https://www.kmu.admin.ch/fr/assurances-sociales-et-assurances-pour-lentreprise",
    checkedAt: "2026-07-28",
  },
  {
    id: "seco-accounting",
    authority: "SECO — Portail PME",
    title: "Comptabilité et révision",
    url: "https://www.kmu.admin.ch/fr/comptabilite-et-revision-tout-savoir-les-finances-et-le-controlling",
    checkedAt: "2026-07-28",
  },
  {
    id: "seco-cybersecurity",
    authority: "SECO — Portail PME",
    title: "Cybersécurité",
    url: "https://www.kmu.admin.ch/fr/cybersecurite",
    checkedAt: "2026-07-28",
  },
] as const;

export function findKnowledgeSource(id: string) {
  return KNOWLEDGE_SOURCES.find((source) => source.id === id);
}
