import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MOCK_DOCUMENTS } from "@/lib/mock-safeguard-data";
import { FileText, Search, Filter, Download, Eye, PenTool } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
export function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const filteredDocs = MOCK_DOCUMENTS.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "all" ? true : 
                       activeTab === "pending" ? (doc.status === "Pending" || doc.status === "Overdue") :
                       doc.status === "Signed";
    return matchesSearch && matchesTab;
  });
  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Document Library</h1>
            <p className="text-slate-500 dark:text-slate-400">Manage and sign your safety documentation.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" /> Export List
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
              <FileText className="h-4 w-4" /> Upload Document
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input 
              placeholder="Search documents..." 
              className="pl-9 bg-white dark:bg-slate-950"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Tabs defaultValue="all" className="w-full md:w-auto" onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All Documents</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="signed">Signed</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDocs.map((doc) => (
            <Card key={doc.id} className="group flex flex-col transition-all hover:shadow-md border-slate-200 dark:border-slate-800">
              <CardHeader className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className={cn(
                    "font-normal",
                    doc.type === "Policy" ? "bg-blue-50 text-blue-700 border-blue-200" :
                    doc.type === "Risk Assessment" ? "bg-purple-50 text-purple-700 border-purple-200" :
                    "bg-slate-50 text-slate-700 border-slate-200"
                  )}>
                    {doc.type}
                  </Badge>
                  <Badge className={cn(
                    doc.status === "Signed" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" :
                    doc.status === "Overdue" ? "bg-rose-100 text-rose-700 hover:bg-rose-100" :
                    "bg-amber-100 text-amber-700 hover:bg-amber-100"
                  )}>
                    {doc.status}
                  </Badge>
                </div>
                <CardTitle className="line-clamp-2 text-lg">{doc.title}</CardTitle>
                <CardDescription className="line-clamp-2 mt-2">
                  {doc.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                  <span>Added: {doc.dateAdded}</span>
                  {doc.dueDate && (
                    <span className={cn(doc.status === "Overdue" ? "text-rose-600 font-medium" : "")}>
                      Due: {doc.dueDate}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  {doc.status !== "Signed" ? (
                    <Button asChild className="w-full bg-slate-900 hover:bg-slate-800 text-white gap-2">
                      <Link to={`/documents/${doc.id}/sign`}>
                        <PenTool className="h-4 w-4" /> Sign Now
                      </Link>
                    </Button>
                  ) : (
                    <Button asChild variant="outline" className="w-full gap-2">
                      <Link to={`/documents/${doc.id}/sign`}>
                        <Eye className="h-4 w-4" /> View Signed
                      </Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredDocs.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-200 rounded-lg">
              <FileText className="h-12 w-12 text-slate-300 mb-3" />
              <h3 className="text-lg font-medium text-slate-900">No documents found</h3>
              <p className="text-slate-500">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}