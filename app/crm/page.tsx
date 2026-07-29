import type { Metadata } from "next";

import { CrmDashboard } from "@/components/crm/crm-dashboard";
import { crmLeadFixtures } from "@/lib/crm/fixtures";

export const metadata: Metadata = {
  title: "CRM",
  description: "Préversion interne du CRM Fidusearch.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function CrmPage() {
  return (
    <main id="main-content">
      <CrmDashboard initialLeads={crmLeadFixtures} />
    </main>
  );
}
