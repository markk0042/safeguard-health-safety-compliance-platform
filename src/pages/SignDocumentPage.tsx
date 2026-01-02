import React, { useRef, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MOCK_DOCUMENTS } from "@/lib/mock-safeguard-data";
import { ArrowLeft, Eraser, Save, CheckCircle } from "lucide-react";
import SignatureCanvas from "react-signature-canvas";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
export function SignDocumentPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const sigCanvas = useRef<SignatureCanvas>(null);
  const [isSigned, setIsSigned] = useState(false);
  const [doc, setDoc] = useState(MOCK_DOCUMENTS.find(d => d.id === id));
  useEffect(() => {
    if (!doc) {
      toast.error("Document not found");
      navigate("/documents");
    }
  }, [doc, navigate]);
  if (!doc) return null;
  const clearSignature = () => {
    sigCanvas.current?.clear();
    setIsSigned(false);
  };
  const saveSignature = () => {
    if (sigCanvas.current?.isEmpty()) {
      toast.error("Please provide a signature first");
      return;
    }
    // In a real app, we would upload the base64 data
    // const dataURL = sigCanvas.current?.getTrimmedCanvas().toDataURL('image/png');
    toast.success("Document signed successfully!");
    setIsSigned(true);
    // Simulate API delay then redirect
    setTimeout(() => {
      navigate("/documents");
    }, 1500);
  };
  return (
    <AppLayout container={false} className="h-screen flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{doc.title}</h1>
            <p className="text-xs text-slate-500">Version 1.0 • {doc.dateAdded}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn(
            "text-xs font-medium px-2.5 py-0.5 rounded-full",
            doc.status === "Signed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
          )}>
            {doc.status}
          </span>
        </div>
      </header>
      {/* Main Content - Split View */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Document Viewer (Left) */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 bg-white dark:bg-slate-900 shadow-sm lg:mr-1">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <h1>{doc.title}</h1>
              <p className="lead">{doc.description}</p>
              <Separator className="my-6" />
              {doc.content ? (
                <div dangerouslySetInnerHTML={{ __html: doc.content }} />
              ) : (
                <div className="space-y-4 text-slate-600 dark:text-slate-300">
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                  <h3>1. Safety First</h3>
                  <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                  <h3>2. Reporting Procedures</h3>
                  <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                  <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 my-6">
                    <p className="font-medium text-sm text-center">End of Document</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Signature Panel (Right/Bottom) */}
        <div className="w-full lg:w-[400px] bg-slate-50 dark:bg-slate-950 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 flex flex-col shrink-0">
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">Acknowledge & Sign</h3>
            <p className="text-sm text-slate-500 mb-6">
              By signing below, you acknowledge that you have read and understood the contents of this document.
            </p>
            <Card className="flex-1 border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden relative mb-4 min-h-[200px]">
              {doc.status === "Signed" ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/50 dark:bg-slate-900/50">
                  <CheckCircle className="h-12 w-12 text-emerald-500 mb-2" />
                  <p className="font-medium text-emerald-700">Signed on {doc.dateAdded}</p>
                </div>
              ) : (
                <SignatureCanvas 
                  ref={sigCanvas}
                  penColor="black"
                  canvasProps={{
                    className: "w-full h-full cursor-crosshair"
                  }}
                  backgroundColor="transparent"
                />
              )}
              {!doc.status && <div className="absolute bottom-2 right-2 text-[10px] text-slate-400 pointer-events-none">Sign here</div>}
            </Card>
            {doc.status !== "Signed" && (
              <div className="flex gap-3">
                <Button variant="outline" onClick={clearSignature} className="flex-1" disabled={isSigned}>
                  <Eraser className="h-4 w-4 mr-2" /> Clear
                </Button>
                <Button onClick={saveSignature} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white" disabled={isSigned}>
                  <Save className="h-4 w-4 mr-2" /> {isSigned ? "Saved" : "Sign & Complete"}
                </Button>
              </div>
            )}
            {isSigned && (
               <Button onClick={() => navigate("/documents")} className="w-full mt-4" variant="outline">
                 Return to Documents
               </Button>
            )}
          </div>
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-400 text-center">
            Securely signed via SafeGuard Platform
          </div>
        </div>
      </div>
    </AppLayout>
  );
}