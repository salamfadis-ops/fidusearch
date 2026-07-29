import type { CrmDashboardMetrics, CrmLead, CrmLeadFilters } from "../../types/crm";

function normalizeSearchValue(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("fr-CH")
    .trim();
}

function matchesDateFilter(lead: CrmLead, filter: CrmLeadFilters["date"], now: Date) {
  if (filter === "all") return true;

  const createdAt = new Date(lead.createdAt);
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  if (filter === "today") {
    return createdAt >= start;
  }

  const days = filter === "7-days" ? 7 : 30;
  start.setDate(start.getDate() - (days - 1));
  return createdAt >= start;
}

export function filterCrmLeads(
  leads: CrmLead[],
  filters: CrmLeadFilters,
  now = new Date(),
) {
  const search = normalizeSearchValue(filters.search);

  return leads
    .filter((lead) => {
      const searchableValue = normalizeSearchValue(
        [
          lead.firstName,
          lead.lastName,
          lead.email,
          lead.phone,
          lead.canton ?? "",
          lead.notes,
        ].join(" "),
      );

      return (
        (!search || searchableValue.includes(search)) &&
        (filters.status === "all" || lead.status === filters.status) &&
        (filters.source === "all" || lead.source === filters.source) &&
        matchesDateFilter(lead, filters.date, now)
      );
    })
    .sort(
      (left, right) =>
        new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
    );
}

export function calculateCrmMetrics(leads: CrmLead[]): CrmDashboardMetrics {
  return {
    total: leads.length,
    pending: leads.filter((lead) => lead.status === "pending").length,
    active: leads.filter((lead) => ["contacted", "qualified"].includes(lead.status))
      .length,
    converted: leads.filter((lead) => lead.status === "converted").length,
  };
}
