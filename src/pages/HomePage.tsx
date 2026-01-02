import React, { useEffect, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, AlertTriangle, CheckCircle2, Clock, CheckCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import type { SafetyDocument, Incident } from "@shared/types";
import { toast } from "sonner";
interface DashboardStats {
  complianceScore: number;
  pendingActions: number;
  openIncidents: number;
  totalDocuments: number;
  recentDocs: SafetyDocument[];
  recentIncidents: Incident[];
}
export function HomePage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await api<DashboardStats>('/api/stats');
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
        toast.error("Failed to load dashboard data");
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);
  if (isLoading) {
    return (
      <AppLayout>
        <div className="space-y-8 animate-pulse">
          <div className="h-10 w-48 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-32 bg-slate-200 dark:bg-slate-800 rounded-lg" />
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4 h-96 bg-slate-200 dark:bg-slate-800 rounded-lg" />
            <div className="col-span-3 h-96 bg-slate-200 dark:bg-slate-800 rounded-lg" />
          </div>
        </div>
      </AppLayout>
    );
  }
  const statCards = [
    {
      label: "Compliance Score",
      value: `${stats?.complianceScore ?? 0}%`,
      change: "Current Status",
      trend: "up",
      icon: CheckCircle,
      color: "text-emerald-600",
      link: "/compliance"
    },
    {
      label: "Pending Actions",
      value: stats?.pendingActions ?? 0,
      change: "Requires Attention",
      trend: stats?.pendingActions ? "down" : "neutral",
      icon: Clock,
      color: "text-amber-600",
      link: "/documents?tab=pending"
    },
    {
      label: "Open Incidents",
      value: stats?.openIncidents ?? 0,
      change: "Active Cases",
      trend: stats?.openIncidents ? "down" : "neutral",
      icon: AlertTriangle,
      color: "text-blue-600",
      link: "/incidents"
    },
    {
      label: "Total Documents",
      value: stats?.totalDocuments ?? 0,
      change: "System Wide",
      trend: "up",
      icon: FileText,
      color: "text-slate-600",
      link: "/documents"
    },
  ];
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Dashboard</h1>
            <p className="text-slate-500 dark:text-slate-400">Welcome back, Admin. Here's your safety overview.</p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link to="/incidents">Report Incident</Link>
            </Button>
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white">
              <Link to="/documents">View Documents</Link>
            </Button>
          </div>
        </div>
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat, i) => (
            <Card 
              key={i} 
              className="overflow-hidden border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer hover:scale-[1.02]"
              onClick={() => navigate(stat.link)}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {stat.label}
                </CardTitle>
                <stat.icon className={cn("h-4 w-4", stat.color)} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stat.value}</div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <span className={cn(
                    "font-medium",
                    stat.trend === "up" ? "text-emerald-600" :
                    stat.trend === "down" ? "text-rose-600" : "text-slate-600"
                  )}>
                    {stat.change}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        {/* Main Content Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Pending Actions */}
          <Card className="col-span-4 border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader>
              <CardTitle>Pending Actions</CardTitle>
              <CardDescription>Documents requiring your attention or signature.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats?.recentDocs && stats.recentDocs.length > 0 ? (
                  stats.recentDocs.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between rounded-lg border p-4 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-full",
                          doc.status === "Overdue" ? "bg-rose-100 text-rose-600" : "bg-amber-100 text-amber-600"
                        )}>
                          <FileText className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-medium leading-none text-slate-900 dark:text-slate-100">{doc.title}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Due: {doc.dueDate || "No date"} • {doc.type}
                          </p>
                        </div>
                      </div>
                      <Button asChild size="sm" variant={doc.status === "Overdue" ? "destructive" : "default"} className={doc.status !== "Overdue" ? "bg-slate-900 text-white hover:bg-slate-800" : ""}>
                        <Link to={`/documents/${doc.id}/sign`}>Sign Now</Link>
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <CheckCircle2 className="h-12 w-12 text-emerald-500 mb-3" />
                    <p className="text-lg font-medium text-slate-900">All caught up!</p>
                    <p className="text-sm text-slate-500">You have no pending documents to sign.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          {/* Recent Incidents */}
          <Card className="col-span-3 border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader>
              <CardTitle>Recent Incidents</CardTitle>
              <CardDescription>Latest safety reports and hazards.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {stats?.recentIncidents && stats.recentIncidents.length > 0 ? (
                  stats.recentIncidents.map((incident) => (
                    <div key={incident.id} className="flex items-start gap-4">
                      <div className={cn(
                        "mt-0.5 flex h-2 w-2 shrink-0 rounded-full",
                        incident.status === "Open" ? "bg-rose-500" :
                        incident.status === "Investigating" ? "bg-amber-500" : "bg-emerald-500"
                      )} />
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none text-slate-900 dark:text-slate-100">
                          {incident.type} at {incident.location}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                          {incident.description}
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
                            {new Date(incident.date).toLocaleDateString()}
                          </span>
                          <span className={cn(
                            "text-[10px] font-medium px-1.5 py-0.5 rounded-full",
                            incident.status === "Open" ? "bg-rose-100 text-rose-700" :
                            incident.status === "Investigating" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                          )}>
                            {incident.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-slate-500 text-sm">
                    No recent incidents reported.
                  </div>
                )}
                <Button asChild variant="ghost" className="w-full justify-start text-slate-500 hover:text-slate-900 pl-0">
                  <Link to="/incidents" className="flex items-center gap-2">
                    View all incidents <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}