export type CantonReference = {
  id: string;
  label: string;
};

export const CANTONS: readonly CantonReference[] = [
  { id: "AG", label: "Argovie" },
  { id: "AR", label: "Appenzell Rhodes-Extérieures" },
  { id: "AI", label: "Appenzell Rhodes-Intérieures" },
  { id: "BL", label: "Bâle-Campagne" },
  { id: "BS", label: "Bâle-Ville" },
  { id: "BE", label: "Berne" },
  { id: "FR", label: "Fribourg" },
  { id: "GE", label: "Genève" },
  { id: "GL", label: "Glaris" },
  { id: "GR", label: "Grisons" },
  { id: "JU", label: "Jura" },
  { id: "LU", label: "Lucerne" },
  { id: "NE", label: "Neuchâtel" },
  { id: "NW", label: "Nidwald" },
  { id: "OW", label: "Obwald" },
  { id: "SG", label: "Saint-Gall" },
  { id: "SH", label: "Schaffhouse" },
  { id: "SZ", label: "Schwytz" },
  { id: "SO", label: "Soleure" },
  { id: "TI", label: "Tessin" },
  { id: "TG", label: "Thurgovie" },
  { id: "UR", label: "Uri" },
  { id: "VS", label: "Valais" },
  { id: "VD", label: "Vaud" },
  { id: "ZG", label: "Zoug" },
  { id: "ZH", label: "Zurich" },
] as const;

export function findCanton(value: string) {
  return CANTONS.find((canton) => canton.id === value || canton.label === value);
}
