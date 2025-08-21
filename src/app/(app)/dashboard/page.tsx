"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { BarChart, LineChart, TrendingUp, TrendingDown, Users, BrainCircuit } from "lucide-react";
import {
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useAuth } from "@/hooks/use-auth";
import { DASHBOARD_STATS, MONTHLY_DATA } from "@/lib/mock-data";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold font-headline tracking-tight">
        Welcome back, {user?.name}!
      </h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {DASHBOARD_STATS.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {stat.changeType === "positive" ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span className={stat.changeType === "positive" ? "text-green-600" : "text-red-600"}>{stat.change}</span>
                 vs last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Beneficiary Growth</CardTitle>
            <CardDescription>Monthly new beneficiaries vs. milch animals.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{}} className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={MONTHLY_DATA}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip content={<ChartTooltipContent />} />
                        <Legend content={<ChartLegendContent />} />
                        <Line type="monotone" dataKey="beneficiaries" stroke="hsl(var(--primary))" activeDot={{ r: 8 }} name="Beneficiaries" />
                        <Line type="monotone" dataKey="animals" stroke="hsl(var(--accent))" name="Milch Animals" />
                    </LineChart>
                </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI-Powered Insights</CardTitle>
            <CardDescription>Analysis and recommendations based on your data.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center h-64 text-center">
             <BrainCircuit className="h-12 w-12 text-primary mb-4" />
             <p className="text-lg font-semibold">Data Analysis in Progress</p>
             <p className="text-sm text-muted-foreground mt-1">
                Our AI is analyzing patterns in your dashboard data. Check back soon for actionable insights and recommendations to improve performance in your area.
             </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
