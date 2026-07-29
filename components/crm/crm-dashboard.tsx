"use client";

import { useDeferredValue, useMemo, useState } from "react";

import { CrmMetrics } from "@/components/crm/crm-metrics";
import { LeadDetail } from "@/components/crm/lead-detail";
import { LeadList } from "@/components/crm/lead-list";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  CRM_DATE_LABELS,
  CRM_SOURCE_LABELS,
  CRM_STATUS_LABELS,
  crmContent,
} from "@/lib/crm/config";
import { calculateCrmMetrics, filterCrmLeads } from "@/lib/crm/filter-leads";
import {
  CRM_LEAD_SOURCES,
  CRM_LEAD_STATUSES,
  type CrmDateFilter,
  type CrmLead,
  type CrmLeadFilters,
  type CrmLeadSource,
  type CrmLeadStatus,
} from "@/types/crm";

const DEFAULT_FILTERS: CrmLeadFilters = {
  search: "",
  status: "all",
  source: "all",
  date: "all",
};

export function CrmDashboard({ initialLeads }: { initialLeads: CrmLead[] }) {
  const [leads, setLeads] = useState(initialLeads);
  const [filters, setFilters] = useState<CrmLeadFilters>(DEFAULT_FILTERS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(
    initialLeads[0]?.id ?? null,
  );
  const deferredSearch = useDeferredValue(filters.search);
  const filteredLeads = useMemo(
    () => filterCrmLeads(leads, { ...filters, search: deferredSearch }),
    [deferredSearch, filters, leads],
  );
  const metrics = useMemo(() => calculateCrmMetrics(leads), [leads]);
  const selectedLead =
    filteredLeads.find((lead) => lead.id === selectedLeadId) ?? filteredLeads[0] ?? null;
  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "all" ||
    filters.source !== "all" ||
    filters.date !== "all";

  function updateFilter<Key extends keyof CrmLeadFilters>(
    key: Key,
    value: CrmLeadFilters[Key],
  ) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function updateLead(
    leadId: string,
    values: Partial<Pick<CrmLead, "notes" | "status">>,
  ) {
    setLeads((current) =>
      current.map((lead) => (lead.id === leadId ? { ...lead, ...values } : lead)),
    );
  }

  function selectLead(lead: CrmLead) {
    setSelectedLeadId(lead.id);

    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => {
        document.getElementById("lead-detail")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  }

  return (
    <section className="min-h-screen bg-surface-subtle/55 pb-14">
      <div className="border-b border-white/10 bg-brand-950 text-white">
        <Container size="lg" className="flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-7 place-items-center rounded-sm bg-brand-300 text-xs font-bold text-brand-950">
              F
            </span>
            <span className="text-sm font-semibold tracking-[-0.02em]">
              {crmContent.navigation.product}
            </span>
          </div>
          <Badge className="border-white/15 bg-white/10 text-white" size="sm" dot>
            {crmContent.navigation.environment}
          </Badge>
        </Container>
      </div>

      <Container size="lg">
        <div className="mt-6 flex items-start gap-3 rounded-lg border border-warning/15 bg-warning-soft p-4 text-warning-foreground">
          <span aria-hidden="true" className="mt-0.5 font-bold">
            !
          </span>
          <div>
            <p className="text-sm font-semibold">{crmContent.security.title}</p>
            <p className="mt-1 text-xs leading-5">{crmContent.security.description}</p>
          </div>
        </div>

        <header className="py-8 sm:py-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            {crmContent.header.eyebrow}
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
                {crmContent.header.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                {crmContent.header.description}
              </p>
            </div>
            <Badge variant="outline" size="lg">
              {crmContent.list.resultCount(filteredLeads.length)}
            </Badge>
          </div>
        </header>

        <CrmMetrics metrics={metrics} />

        <section
          aria-label="Recherche et filtres"
          className="mt-5 rounded-xl border border-border bg-surface p-4 shadow-xs"
        >
          <div className="grid gap-3 lg:grid-cols-[minmax(15rem,1fr)_11rem_12rem_11rem_auto]">
            <div className="relative">
              <label htmlFor="crm-search" className="sr-only">
                {crmContent.filters.searchLabel}
              </label>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
              >
                ⌕
              </span>
              <Input
                id="crm-search"
                type="search"
                value={filters.search}
                onChange={(event) => updateFilter("search", event.target.value)}
                placeholder={crmContent.filters.searchPlaceholder}
                className="pl-9"
              />
            </div>

            <label className="sr-only" htmlFor="crm-status-filter">
              {crmContent.filters.statusLabel}
            </label>
            <Select
              id="crm-status-filter"
              value={filters.status}
              onChange={(event) =>
                updateFilter("status", event.target.value as CrmLeadStatus | "all")
              }
            >
              <option value="all">{crmContent.filters.allStatuses}</option>
              {CRM_LEAD_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {CRM_STATUS_LABELS[status]}
                </option>
              ))}
            </Select>

            <label className="sr-only" htmlFor="crm-source-filter">
              {crmContent.filters.sourceLabel}
            </label>
            <Select
              id="crm-source-filter"
              value={filters.source}
              onChange={(event) =>
                updateFilter("source", event.target.value as CrmLeadSource | "all")
              }
            >
              <option value="all">{crmContent.filters.allSources}</option>
              {CRM_LEAD_SOURCES.map((source) => (
                <option key={source} value={source}>
                  {CRM_SOURCE_LABELS[source]}
                </option>
              ))}
            </Select>

            <label className="sr-only" htmlFor="crm-date-filter">
              {crmContent.filters.dateLabel}
            </label>
            <Select
              id="crm-date-filter"
              value={filters.date}
              onChange={(event) =>
                updateFilter("date", event.target.value as CrmDateFilter)
              }
            >
              {(Object.entries(CRM_DATE_LABELS) as [CrmDateFilter, string][]).map(
                ([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ),
              )}
            </Select>

            <Button
              variant="secondary"
              disabled={!hasActiveFilters}
              onClick={() => setFilters(DEFAULT_FILTERS)}
            >
              {crmContent.filters.reset}
            </Button>
          </div>
        </section>

        <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <section
            aria-labelledby="lead-list-title"
            className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
              <h2 id="lead-list-title" className="font-semibold tracking-[-0.02em]">
                {crmContent.list.title}
              </h2>
              <span className="text-xs text-muted-foreground" aria-live="polite">
                {crmContent.list.resultCount(filteredLeads.length)}
              </span>
            </div>
            <div className="p-3 lg:p-0">
              <LeadList
                leads={filteredLeads}
                selectedLeadId={selectedLead?.id ?? null}
                onSelectLead={selectLead}
                onResetFilters={() => setFilters(DEFAULT_FILTERS)}
              />
            </div>
          </section>

          <LeadDetail
            key={selectedLead?.id ?? "empty"}
            lead={selectedLead}
            onStatusChange={(leadId, status) => updateLead(leadId, { status })}
            onSaveNotes={(leadId, notes) => updateLead(leadId, { notes })}
          />
        </div>
      </Container>
    </section>
  );
}
