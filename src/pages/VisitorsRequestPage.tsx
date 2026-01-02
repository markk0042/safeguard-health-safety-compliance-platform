import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { api } from "@/lib/api-client";
import { VisitorRequest } from "@shared/types";
import { Calendar, User, Building, FileText, Clock, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
const formSchema = z.object({
  visitorName: z.string().min(2, "Visitor name must be at least 2 characters"),
  visitorCompany: z.string().min(2, "Company name must be at least 2 characters"),
  purpose: z.string().min(5, "Please provide a clear purpose for the visit"),
  visitDate: z.string().refine((val) => {
    const date = new Date(val);
    return !isNaN(date.getTime()); // Basic valid date check
  }, "Invalid date"),
  hostPerson: z.string().min(2, "Host name is required"),
});
type FormValues = z.infer<typeof formSchema>;
export function VisitorsRequestPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      visitorName: "",
      visitorCompany: "",
      purpose: "",
      visitDate: "",
      hostPerson: "",
    }
  });
  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      await api<VisitorRequest>('/api/visitors-request', {
        method: 'POST',
        body: JSON.stringify(data)
      });
      setIsSuccess(true);
      toast.success("Visitor request submitted successfully", {
        description: "The safety team has been notified via email."
      });
      reset();
    } catch (error) {
      console.error("Failed to submit visitor request:", error);
      toast.error("Failed to submit request", {
        description: error instanceof Error ? error.message : "Please try again later."
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  if (isSuccess) {
    return (
      <AppLayout>
        <div className="max-w-2xl mx-auto py-12">
          <Card className="border-emerald-100 bg-emerald-50/50 dark:bg-emerald-950/10 dark:border-emerald-900">
            <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mb-2">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Request Submitted!</h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-md">
                Your visitor request has been successfully logged and sent to the safety team for approval. You will be notified once it is processed.
              </p>
              <div className="flex gap-4 pt-4">
                <Button variant="outline" onClick={() => navigate("/")}>
                  Return to Dashboard
                </Button>
                <Button 
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                  onClick={() => setIsSuccess(false)}
                >
                  Submit Another Request
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    );
  }
  return (
    <AppLayout>
      <div className="space-y-8 max-w-3xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Visitor Request</h1>
          <p className="text-slate-500 dark:text-slate-400">Submit details for upcoming site visitors for security clearance.</p>
        </div>
        <Card className="border-slate-200 dark:border-slate-800 shadow-sm">
          <CardHeader>
            <CardTitle>Visitor Details</CardTitle>
            <CardDescription>All fields are required for security compliance.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="visitorName" className="flex items-center gap-2">
                    <User className="h-4 w-4 text-slate-500" /> Visitor Name
                  </Label>
                  <Input 
                    id="visitorName" 
                    placeholder="Full Name" 
                    {...register("visitorName")} 
                    className={errors.visitorName ? "border-red-500 focus-visible:ring-red-500" : ""}
                  />
                  {errors.visitorName && (
                    <p className="text-xs text-red-500">{errors.visitorName.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="visitorCompany" className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-slate-500" /> Company / Organization
                  </Label>
                  <Input 
                    id="visitorCompany" 
                    placeholder="Company Name" 
                    {...register("visitorCompany")}
                    className={errors.visitorCompany ? "border-red-500 focus-visible:ring-red-500" : ""}
                  />
                  {errors.visitorCompany && (
                    <p className="text-xs text-red-500">{errors.visitorCompany.message}</p>
                  )}
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="visitDate" className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-500" /> Date & Time of Visit
                  </Label>
                  <Input 
                    id="visitDate" 
                    type="datetime-local" 
                    {...register("visitDate")}
                    className={errors.visitDate ? "border-red-500 focus-visible:ring-red-500" : ""}
                  />
                  {errors.visitDate && (
                    <p className="text-xs text-red-500">{errors.visitDate.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hostPerson" className="flex items-center gap-2">
                    <User className="h-4 w-4 text-slate-500" /> Host / Contact Person
                  </Label>
                  <Input 
                    id="hostPerson" 
                    placeholder="Who are they visiting?" 
                    {...register("hostPerson")}
                    className={errors.hostPerson ? "border-red-500 focus-visible:ring-red-500" : ""}
                  />
                  {errors.hostPerson && (
                    <p className="text-xs text-red-500">{errors.hostPerson.message}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="purpose" className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-slate-500" /> Purpose of Visit
                </Label>
                <Textarea 
                  id="purpose" 
                  placeholder="e.g., Site Inspection, Client Meeting, Delivery" 
                  className={`min-h-[100px] ${errors.purpose ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                  {...register("purpose")}
                />
                {errors.purpose && (
                  <p className="text-xs text-red-500">{errors.purpose.message}</p>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-4 border-t bg-slate-50/50 dark:bg-slate-900/50 p-6">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => navigate("/")}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white min-w-[140px]"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </AppLayout>
  );
}