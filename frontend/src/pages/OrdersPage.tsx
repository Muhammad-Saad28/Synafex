import React from "react";
import { useQuery } from "@tanstack/react-query";
import Card from "../components/Card";
import Button from "../components/Button";
import { apiGet } from "../lib/api";
import { currency } from "../lib/utils";

type Order = {
  id: string;
  total_amount: number;
  currency: string;
  status: string;
  created_at?: string;
  contact?: { name?: string };
};

export default function OrdersPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["orders", 1],
    queryFn: () => apiGet<{ data: Order[] }>("/api/v1/orders?page=1&pageSize=20")
  });

  const rows: Order[] = data?.data ?? [];

  return (
    <div className="grid gap-4 opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Orders</h1>
        <Button variant="secondary">New order</Button>
      </div>
      <Card className="opacity-0 translate-y-4 animate-[fadeInUp_0.7s_ease-out_forwards]">
        {isLoading ? (
          <div>Loading orders…</div>
        ) : error ? (
          <div className="text-sm text-red-600">Error loading orders</div>
        ) : rows.length === 0 ? (
          <div className="text-sm text-muted-foreground">No orders found.</div>
        ) : (
          <table className="w-full text-left text-sm table-zebra">
            <thead>
              <tr className="border-b">
                <th className="py-3 font-semibold">Order</th>
                <th className="py-3 font-semibold">Customer</th>
                <th className="py-3 font-semibold">Status</th>
                <th className="py-3 font-semibold">Amount</th>
                <th className="py-3 font-semibold">Created</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((order) => (
                <tr key={order.id} className="border-b transition-colors hover:bg-muted/50 cursor-pointer">
                  <td className="py-3 font-medium text-muted-foreground">{order.id.slice(0, 8)}</td>
                  <td className="py-3 font-medium">{order.contact?.name ?? "—"}</td>
                  <td className="py-3">
                    <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 font-semibold">{currency(order.total_amount)}</td>
                  <td className="py-3 text-muted-foreground">{new Date(order.created_at ?? "").toLocaleDateString() || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
