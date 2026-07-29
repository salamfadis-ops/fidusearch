import type { CrmLead, CrmLeadFilters, CrmLeadStatus } from "../../types/crm";

export type CrmLeadUpdate = {
  notes?: string;
  status?: CrmLeadStatus;
};

/**
 * Frontière de données du CRM. L’interface utilise actuellement des fixtures ;
 * un adapter Prisma pourra implémenter ce contrat sans modifier les composants.
 */
export interface CrmLeadRepository {
  list(filters?: Partial<CrmLeadFilters>): Promise<CrmLead[]>;
  findById(id: string): Promise<CrmLead | null>;
  update(id: string, values: CrmLeadUpdate): Promise<CrmLead>;
}
