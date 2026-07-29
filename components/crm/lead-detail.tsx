"use client";

import { useState } from "react";

import { LeadStatusBadge } from "@/components/crm/lead-status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CRM_SOURCE_LABELS, CRM_STATUS_LABELS, crmContent } from "@/lib/crm/config";
import { formatCrmDate, getLeadInitials } from "@/lib/crm/formatters";
import { CRM_LEAD_STATUSES, type CrmLead, type CrmLeadStatus } from "@/types/crm";

type LeadDetailProps = {
  lead: CrmLead | null;
  onSaveNotes: (leadId: string, notes: string) => void;
  onStatusChange: (leadId: string, status: CrmLeadStatus) => void;
};

export function LeadDetail({ lead, onSaveNotes, onStatusChange }: LeadDetailProps) {
  const [notes, setNotes] = useState(lead?.notes ?? "");
  const [saved, setSaved] = useState(false);

  if (!lead) {
    return (
      <aside
        id="lead-detail"
        className="rounded-xl border border-dashed border-border-strong bg-surface p-7 text-center lg:sticky lg:top-24"
      >
        <div className="mx-auto flex size-11 items-center justify-center rounded-lg bg-muted text-lg">
          ↗
        </div>
        <h2 className="mt-4 font-semibold text-foreground">
          {crmContent.detail.emptyTitle}
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {crmContent.detail.emptyDescription}
        </p>
      </aside>
    );
  }

  return (
    <aside
      id="lead-detail"
      aria-labelledby="lead-detail-title"
      className="scroll-mt-24 rounded-xl border border-border bg-surface p-5 shadow-md lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground"
          >
            {getLeadInitials(lead.firstName, lead.lastName)}
          </span>
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-primary uppercase">
              {crmContent.detail.eyebrow}
            </p>
            <h2
              id="lead-detail-title"
              className="truncate text-lg font-semibold tracking-[-0.02em] text-foreground"
            >
              {lead.firstName} {lead.lastName}
            </h2>
          </div>
        </div>
        <LeadStatusBadge status={lead.status} />
      </div>

      <div className="mt-6 rounded-lg border border-border bg-surface-subtle p-4">
        <h3 className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
          {crmContent.detail.contact}
        </h3>
        <dl className="mt-3 space-y-3 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">{crmContent.detail.email}</dt>
            <dd className="mt-0.5 truncate font-medium">
              <a
                className="hover:text-primary hover:underline"
                href={`mailto:${lead.email}`}
              >
                {lead.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">{crmContent.detail.phone}</dt>
            <dd className="mt-0.5 font-medium">
              <a
                className="hover:text-primary hover:underline"
                href={`tel:${lead.phone}`}
              >
                {lead.phone}
              </a>
            </dd>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <dt className="text-xs text-muted-foreground">
                {crmContent.detail.canton}
              </dt>
              <dd className="mt-0.5 font-medium">{lead.canton ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">{crmContent.detail.score}</dt>
              <dd className="mt-0.5 font-medium">
                {lead.score !== undefined ? `${lead.score}/100` : "—"}
              </dd>
            </div>
          </div>
        </dl>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <div>
          <label
            htmlFor="lead-status"
            className="text-xs font-medium text-muted-foreground"
          >
            {crmContent.detail.status}
          </label>
          <Select
            id="lead-status"
            value={lead.status}
            onChange={(event) => {
              onStatusChange(lead.id, event.target.value as CrmLeadStatus);
              setSaved(true);
            }}
            className="mt-1.5"
          >
            {CRM_LEAD_STATUSES.map((status) => (
              <option key={status} value={status}>
                {CRM_STATUS_LABELS[status]}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            {crmContent.detail.source}
          </p>
          <div className="mt-2">
            <Badge variant="outline">{CRM_SOURCE_LABELS[lead.source]}</Badge>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="lead-notes" className="text-xs font-medium text-muted-foreground">
          {crmContent.detail.notes}
        </label>
        <Textarea
          id="lead-notes"
          value={notes}
          onChange={(event) => {
            setNotes(event.target.value);
            setSaved(false);
          }}
          placeholder={crmContent.detail.notesPlaceholder}
          className="mt-1.5 min-h-32"
        />
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[0.6875rem] text-muted-foreground">
            {crmContent.detail.localOnly}
          </span>
          <Button
            size="sm"
            onClick={() => {
              onSaveNotes(lead.id, notes.trim());
              setSaved(true);
            }}
          >
            {crmContent.detail.saveNote}
          </Button>
        </div>
        <p className="mt-2 min-h-5 text-xs text-success-foreground" aria-live="polite">
          {saved ? crmContent.detail.saved : null}
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
        <span>{crmContent.detail.createdAt}</span>
        <time dateTime={lead.createdAt}>{formatCrmDate(lead.createdAt)}</time>
      </div>
    </aside>
  );
}
