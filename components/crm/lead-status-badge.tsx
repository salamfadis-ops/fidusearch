import { Badge } from "@/components/ui/badge";
import { CRM_STATUS_LABELS } from "@/lib/crm/config";
import type { CrmLeadStatus } from "@/types/crm";

const statusVariants = {
  pending: "warning",
  contacted: "info",
  qualified: "primary",
  converted: "success",
  archived: "neutral",
} as const;

export function LeadStatusBadge({ status }: { status: CrmLeadStatus }) {
  return (
    <Badge variant={statusVariants[status]} size="sm" dot>
      {CRM_STATUS_LABELS[status]}
    </Badge>
  );
}
