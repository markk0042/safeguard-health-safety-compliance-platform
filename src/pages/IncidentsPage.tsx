import React, { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, Plus, Search, MapPin, Calendar } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import type { Incident } from "@shared/types";
export function IncidentsPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Form State
  const [newIncident, setNewIncident] = useState({
    type: "Near Miss",
    location: "",
    date: "",
    description: ""
  });
  const fetchIncidents = async () => {
    try {
      setIsLoading(true);
      const data = await api<{ items: Incident[] }>('/api/incidents?limit=100');
      setIncidents(data.items);
    } catch (error) {
      console.error("Failed to fetch incidents:", error);
      toast.error("Failed to load incidents");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchIncidents();
  }, []);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIncident.description.trim()) return;
    setIsSubmitting(true);
    try {
      await api('/api/incidents', {
        method: 'POST',
        body: JSON.stringify({
          ...newIncident,
          reportedBy: "Demo Admin" // Mocked user
        })
      });
      toast.success("Incident reported successfully", {
        description: "The safety team has been notified."
      });
      setIsDialogOpen(false);
      setNewIncident({ type: "Near Miss", location: "", date: "", description: "" });
      fetchIncidents(); // Refresh list
    } catch (error) {
      console.error("Failed to report incident:", error);
      toast.error("Failed to submit report");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Incident Reporting</h1>
            <p className="text-slate-500 dark:text-slate-400">Log and track safety incidents and near misses.</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-rose-600 hover:bg-rose-700 text-white gap-2">
                <Plus className="h-4 w-4" /> Report Incident
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>Report Safety Incident</DialogTitle>
                  <DialogDescription>
                    Provide details about the incident. This will be sent to the safety officer immediately.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="type" className="text-right">Type</Label>
                    <Select 
                      value={newIncident.type}
                      onValueChange={(val) => setNewIncident({...newIncident, type: val})}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Near Miss">Near Miss</SelectItem>
                        <SelectItem value="Accident">Accident</SelectItem>
                        <SelectItem value="Hazard">Hazard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="location" className="text-right">Location</Label>
                    <Input 
                      id="location" 
                      placeholder="e.g. Warehouse A" 
                      className="col-span-3" 
                      required 
                      value={newIncident.location}
                      onChange={(e) => setNewIncident({...newIncident, location: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="date" className="text-right">Date/Time</Label>
                    <Input 
                      id="date" 
                      type="datetime-local" 
                      className="col-span-3" 
                      required 
                      value={newIncident.date}
                      onChange={(e) => setNewIncident({...newIncident, date: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-start gap-4">
                    <Label htmlFor="description" className="text-right pt-2">Description</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Describe what happened..." 
                      className="col-span-3" 
                      required 
                      value={newIncident.description}
                      onChange={(e) => setNewIncident({...newIncident, description: e.target.value})}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isSubmitting} className="bg-rose-600 hover:bg-rose-700 text-white">
                    {isSubmitting ? "Submitting..." : "Submit Report"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input placeholder="Search incidents..." className="pl-9" />
          </div>
        </div>
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid gap-4">
            {incidents.map((incident) => (
              <Card key={incident.id} className="overflow-hidden border-slate-200 dark:border-slate-800 transition-all hover:shadow-md">
                <div className="flex flex-col md:flex-row">
                  <div className={cn(
                    "w-full md:w-2 bg-slate-100",
                    incident.status === "Open" ? "bg-rose-500" :
                    incident.status === "Investigating" ? "bg-amber-500" : "bg-emerald-500"
                  )} />
                  <div className="flex-1 p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className={cn(
                            "font-medium",
                            incident.type === "Accident" ? "border-rose-200 text-rose-700 bg-rose-50" :
                            incident.type === "Hazard" ? "border-amber-200 text-amber-700 bg-amber-50" :
                            "border-blue-200 text-blue-700 bg-blue-50"
                          )}>
                            {incident.type}
                          </Badge>
                          <span className="text-sm text-slate-500">#{incident.id.slice(0, 8)}</span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{incident.description}</h3>
                      </div>
                      <Badge className={cn(
                        incident.status === "Open" ? "bg-rose-100 text-rose-700 hover:bg-rose-100" :
                        incident.status === "Investigating" ? "bg-amber-100 text-amber-700 hover:bg-amber-100" :
                        "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                      )}>
                        {incident.status}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {incident.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(incident.date).toLocaleString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="h-4 w-4" />
                        Reported by {incident.reportedBy}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            {incidents.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                No incidents reported.
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}