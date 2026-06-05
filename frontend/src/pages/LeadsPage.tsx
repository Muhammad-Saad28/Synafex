import React from "react";
import { useQuery } from "@tanstack/react-query";
import Card from "../components/Card";
import Button from "../components/Button";
import { apiGet } from "../lib/api";
import { currency } from "../lib/utils";

type Lead = {
  id: string;
  title: string;
  value: number;
  probability: number;
  assigned_to?: string | null;
  created_at?: string;
};

export default function LeadsPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["leads", 1],
    queryFn: () => apiGet<{ data: Lead[] }>("/api/v1/leads?page=1&pageSize=20")
  });

  const rows: Lead[] = data?.data ?? [];

  return (
    <div className="grid gap-4 opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Leads</h1>
        <Button variant="secondary">New lead</Button>
      </div>
      <Card className="opacity-0 translate-y-4 animate-[fadeInUp_0.7s_ease-out_forwards]">
        {isLoading ? (
          <div>Loading leads…</div>
        ) : error ? (
          <div className="text-sm text-red-600">Error loading leads</div>
        ) : rows.length === 0 ? (
          <div className="text-sm text-muted-foreground">No leads found.</div>
        ) : (
          <table className="w-full text-left text-sm table-zebra">
            <thead>
              <tr className="border-b">
                <th className="py-3 font-semibold">Title</th>
                <th className="py-3 font-semibold">Value</th>
                <th className="py-3 font-semibold">Probability</th>
                <th className="py-3 font-semibold">Assigned</th>
                <th className="py-3 font-semibold">Created</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((lead) => (
                <tr key={lead.id} className="border-b transition-colors hover:bg-muted/50 cursor-pointer">
                  <td className="py-3 font-medium">{lead.title}</td>
                  <td className="py-3 font-semibold text-primary">{currency(lead.value)}</td>
                  <td className="py-3">
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                      {lead.probability}%
                    </span>
                  </td>
                  <td className="py-3">{lead.assigned_to ?? "—"}</td>
                  <td className="py-3 text-muted-foreground">{new Date(lead.created_at ?? "").toLocaleDateString() || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
