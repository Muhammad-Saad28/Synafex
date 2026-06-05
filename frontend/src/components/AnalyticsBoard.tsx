import React from "react";
import Card from "./Card";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const chartData = [
  { month: "Jan", contacts: 240, leads: 80, orders: 34 },
  { month: "Feb", contacts: 310, leads: 95, orders: 42 },
  { month: "Mar", contacts: 280, leads: 110, orders: 51 },
  { month: "Apr", contacts: 420, leads: 140, orders: 60 },
  { month: "May", contacts: 390, leads: 160, orders: 78 },
  { month: "Jun", contacts: 530, leads: 200, orders: 95 },
];

interface Metric {
  label: string;
  value: string | number;
  change: string;
  positive: boolean;
}

const defaultMetrics: Metric[] = [
  { label: "Total Contacts", value: "2,340", change: "+12%", positive: true },
  { label: "Active Leads", value: "485", change: "+8%", positive: true },
  { label: "Orders Placed", value: "360", change: "+5%", positive: true },
  { label: "Avg. Response Time", value: "4.2 min", change: "-18%", positive: true },
];

interface AnalyticsBoardProps {
  metrics?: Metric[];
}

export default function AnalyticsBoard({ metrics = defaultMetrics }: AnalyticsBoardProps) {
  return (
    <div className="grid gap-5">
      {/* Metric tiles */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, i) => (
          <div
            key={metric.label}
            className="opacity-0 translate-y-4 animate-[fadeInUp_0.5s_ease-out_forwards]"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <Card className="relative overflow-hidden">
              <div className="absolute top-0 right-0 h-16 w-16 rounded-bl-full bg-primary/5" />
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <div className="mt-3 text-2xl font-bold">{metric.value}</div>
              <span
                className={`mt-1 inline-block text-xs font-semibold ${
                  metric.positive ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {metric.change} vs last period
              </span>
            </Card>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-5 xl:grid-cols-3">
        <div
          className="xl:col-span-2 opacity-0 translate-y-4 animate-[fadeInUp_0.6s_ease-out_forwards]"
          style={{ animationDelay: "0.4s" }}
        >
          <Card>
            <h3 className="mb-4 font-bold">Contacts, Leads & Orders Over Time</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="gradContacts" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#1e40af" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1e40af" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradLeads" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area dataKey="contacts" stroke="#1e40af" fill="url(#gradContacts)" strokeWidth={2} name="Contacts" />
                  <Area dataKey="leads" stroke="#14b8a6" fill="url(#gradLeads)" strokeWidth={2} name="Leads" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div
          className="opacity-0 translate-y-4 animate-[fadeInUp_0.6s_ease-out_forwards]"
          style={{ animationDelay: "0.5s" }}
        >
          <Card>
            <h3 className="mb-4 font-bold">Orders by Month</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#1e40af" radius={[6, 6, 0, 0]} name="Orders" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
