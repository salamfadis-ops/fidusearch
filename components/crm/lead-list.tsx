import { Button } from "@/components/ui/button";
import { LeadStatusBadge } from "@/components/crm/lead-status-badge";
import { CRM_SOURCE_LABELS, crmContent } from "@/lib/crm/config";
import { formatCrmDate, getLeadInitials } from "@/lib/crm/formatters";
import { cn } from "@/lib/utils";
import type { CrmLead } from "@/types/crm";

type LeadListProps = {
  leads: CrmLead[];
  selectedLeadId: string | null;
  onResetFilters: () => void;
  onSelectLead: (lead: CrmLead) => void;
};

function LeadIdentity({ lead }: { lead: CrmLead }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-md bg-brand-soft text-xs font-semibold text-brand-soft-foreground"
      >
        {getLeadInitials(lead.firstName, lead.lastName)}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-foreground">
          {lead.firstName} {lead.lastName}
        </span>
        <span className="block truncate text-xs text-muted-foreground">{lead.email}</span>
      </span>
    </div>
  );
}

export function LeadList({
  leads,
  onResetFilters,
  onSelectLead,
  selectedLeadId,
}: LeadListProps) {
  if (leads.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border-strong bg-surface p-10 text-center">
        <div className="mx-auto flex size-11 items-center justify-center rounded-lg bg-muted text-xl">
          ⌕
        </div>
        <h3 className="mt-4 font-semibold text-foreground">
          {crmContent.list.emptyTitle}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {crmContent.list.emptyDescription}
        </p>
        <Button variant="secondary" size="sm" className="mt-5" onClick={onResetFilters}>
          {crmContent.filters.reset}
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-medium">
                {crmContent.list.columns.lead}
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                {crmContent.list.columns.status}
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                {crmContent.list.columns.source}
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                {crmContent.list.columns.date}
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                {crmContent.list.columns.notes}
              </th>
              <th scope="col" className="px-5 py-3 text-right font-medium">
                <span className="sr-only">{crmContent.list.columns.action}</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leads.map((lead) => (
              <tr
                key={lead.id}
                className={cn(
                  "transition-colors hover:bg-surface-subtle",
                  selectedLeadId === lead.id && "bg-brand-50/70",
                )}
              >
                <td className="max-w-56 px-5 py-4">
                  <LeadIdentity lead={lead} />
                </td>
                <td className="px-4 py-4">
                  <LeadStatusBadge status={lead.status} />
                </td>
                <td className="px-4 py-4 text-xs text-muted-foreground">
                  {CRM_SOURCE_LABELS[lead.source]}
                </td>
                <td className="px-4 py-4 text-xs whitespace-nowrap text-muted-foreground">
                  <time dateTime={lead.createdAt}>{formatCrmDate(lead.createdAt)}</time>
                </td>
                <td className="max-w-64 px-4 py-4">
                  <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
                    {lead.notes || crmContent.list.noNotes}
                  </p>
                </td>
                <td className="px-5 py-4 text-right">
                  <Button variant="ghost" size="sm" onClick={() => onSelectLead(lead)}>
                    {crmContent.list.open}
                    <span aria-hidden="true">→</span>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="grid gap-3 lg:hidden">
        {leads.map((lead) => (
          <li key={lead.id}>
            <button
              type="button"
              onClick={() => onSelectLead(lead)}
              className={cn(
                "w-full rounded-xl border bg-surface p-4 text-left shadow-xs transition-colors focus-visible:ring-3 focus-visible:ring-ring/20 focus-visible:outline-none",
                selectedLeadId === lead.id ? "border-primary/40" : "border-border",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <LeadIdentity lead={lead} />
                <LeadStatusBadge status={lead.status} />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span>{CRM_SOURCE_LABELS[lead.source]}</span>
                <time dateTime={lead.createdAt}>{formatCrmDate(lead.createdAt)}</time>
                {lead.canton ? <span>{lead.canton}</span> : null}
              </div>
              <p className="mt-3 line-clamp-2 text-xs leading-5 text-muted-foreground">
                {lead.notes || crmContent.list.noNotes}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
