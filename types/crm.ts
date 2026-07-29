export const CRM_LEAD_STATUSES = [
  "pending",
  "contacted",
  "qualified",
  "converted",
  "archived",
] as const;

export type CrmLeadStatus = (typeof CRM_LEAD_STATUSES)[number];

export const CRM_LEAD_SOURCES = [
  "diagnostic",
  "landing",
  "business-start",
  "referral",
  "other",
] as const;

export type CrmLeadSource = (typeof CRM_LEAD_SOURCES)[number];

export type CrmLead = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: CrmLeadStatus;
  notes: string;
  createdAt: string;
  source: CrmLeadSource;
  canton?: string;
  score?: number;
};

export type CrmDateFilter = "all" | "today" | "7-days" | "30-days";

export type CrmLeadFilters = {
  search: string;
  status: CrmLeadStatus | "all";
  source: CrmLeadSource | "all";
  date: CrmDateFilter;
};

export type CrmDashboardMetrics = {
  total: number;
  pending: number;
  active: number;
  converted: number;
};
