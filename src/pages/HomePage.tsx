import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MOCK_STATS, MOCK_DOCUMENTS, MOCK_INCIDENTS } from "@/lib/mock-safeguard-data";
import { ArrowRight, FileText, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
export function HomePage() {
  const pendingDocs = MOCK_DOCUMENTS.filter(d => d.status === "Pending" || d.status === "Overdue");
  const recentIncidents = MOCK_INCIDENTS.slice(0, 3);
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
          {MOCK_STATS.map((stat, i) => (
            <Card key={i} className="overflow-hidden border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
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
                  {stat.trend && " from last month"}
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
                {pendingDocs.length > 0 ? (
                  pendingDocs.slice(0, 4).map((doc) => (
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
                {recentIncidents.map((incident) => (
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
                          {incident.date}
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
                ))}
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