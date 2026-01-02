import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Download, CheckCircle2, Clock, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
// Mock data for the compliance audit log
const MOCK_AUDIT_LOGS = [
  {
    id: "log-001",
    user: "John Doe",
    action: "Signed Document",
    document: "Health & Safety Policy 2025",
    timestamp: "2025-04-12 14:30:00",
    status: "Completed",
    ip: "192.168.1.45"
  },
  {
    id: "log-002",
    user: "Jane Smith",
    action: "Viewed Document",
    document: "Fire Safety Risk Assessment",
    timestamp: "2025-04-12 11:15:22",
    status: "Pending",
    ip: "192.168.1.22"
  },
  {
    id: "log-003",
    user: "Mike Johnson",
    action: "Signed Document",
    document: "COSHH Assessment - Cleaning Agents",
    timestamp: "2025-04-11 09:45:10",
    status: "Completed",
    ip: "192.168.1.10"
  },
  {
    id: "log-004",
    user: "Sarah Williams",
    action: "Reported Incident",
    document: "N/A",
    timestamp: "2025-04-10 16:20:05",
    status: "Completed",
    ip: "192.168.1.56"
  },
  {
    id: "log-005",
    user: "John Doe",
    action: "Viewed Document",
    document: "Working at Height Procedure",
    timestamp: "2025-04-10 10:05:33",
    status: "Pending",
    ip: "192.168.1.45"
  }
];
export function CompliancePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const filteredLogs = MOCK_AUDIT_LOGS.filter(log => {
    const matchesSearch = 
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.document.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" ? true : log.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });
  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Compliance Audit</h1>
            <p className="text-slate-500 dark:text-slate-400">Track user acknowledgments and system activities.</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export Audit Log
          </Button>
        </div>
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle>Activity Log</CardTitle>
                <CardDescription>Recent user actions and document signatures.</CardDescription>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                  <Input
                    placeholder="Search logs..."
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-[150px]">
                    <SelectValue placeholder="Filter Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Document / Context</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="font-medium">{log.user}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {log.action.includes("Signed") ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                            ) : log.action.includes("Viewed") ? (
                              <FileText className="h-4 w-4 text-blue-500" />
                            ) : (
                              <Clock className="h-4 w-4 text-amber-500" />
                            )}
                            {log.action}
                          </div>
                        </TableCell>
                        <TableCell>{log.document}</TableCell>
                        <TableCell className="text-slate-500">{log.timestamp}</TableCell>
                        <TableCell>
                          <Badge variant={log.status === "Completed" ? "default" : "secondary"} 
                            className={log.status === "Completed" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : ""}>
                            {log.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center">
                        No results found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}