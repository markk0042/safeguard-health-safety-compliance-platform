import React, { useRef, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Eraser, Save, CheckCircle } from "lucide-react";
import SignatureCanvas from "react-signature-canvas";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api-client";
import { useTheme } from "@/hooks/use-theme";
import type { SafetyDocument } from "@shared/types";
export function SignDocumentPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  // Use any for ref to avoid type issues if @types/react-signature-canvas is missing
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sigCanvas = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<SafetyDocument | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [signerName, setSignerName] = useState("Demo Admin");
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const fetchDoc = async () => {
      if (!id) return;
      try {
        const data = await api<SafetyDocument>(`/api/documents/${id}`);
        setDoc(data);
      } catch (error) {
        console.error("Failed to fetch document:", error);
        toast.error("Document not found");
        navigate("/documents");
      } finally {
        setIsLoading(false);
      }
    };
    fetchDoc();
  }, [id, navigate]);
  // Robust ResizeObserver to handle canvas sizing
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        // Use contentRect for precise content box dimensions
        const { width, height } = entry.contentRect;
        // Only update if dimensions are valid and actually changed
        if (width > 0 && height > 0) {
          setCanvasSize(prev => {
            if (Math.abs(prev.width - width) < 2 && Math.abs(prev.height - height) < 2) {
              return prev;
            }
            return { width, height };
          });
        }
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  // Clear canvas when size changes to prevent distortion, but only if not signed
  useEffect(() => {
    if (canvasSize.width > 0 && canvasSize.height > 0 && sigCanvas.current) {
      // Optional: clear on resize if needed, or just let it redraw
      // sigCanvas.current.clear(); 
    }
  }, [canvasSize]);
  const clearSignature = () => {
    sigCanvas.current?.clear();
  };
  const saveSignature = async () => {
    if (sigCanvas.current?.isEmpty()) {
      toast.error("Please provide a signature first");
      return;
    }
    if (!signerName.trim()) {
      toast.error("Please provide a signer name");
      return;
    }
    setIsSubmitting(true);
    try {
      // Get signature as PNG
      const signatureData = sigCanvas.current?.getTrimmedCanvas().toDataURL('image/png');
      await api(`/api/documents/${id}/sign`, {
        method: 'POST',
        body: JSON.stringify({
          userId: "user-123", // Mocked user ID
          userName: signerName.trim(),
          signatureData
        })
      });
      toast.success("Document signed successfully!");
      if (doc) {
        setDoc({ ...doc, status: "Signed" });
      }
      setTimeout(() => {
        navigate("/documents");
      }, 1500);
    } catch (error) {
      console.error("Failed to sign document:", error);
      toast.error("Failed to submit signature");
    } finally {
      setIsSubmitting(false);
    }
  };
  if (isLoading) {
    return (
      <AppLayout container={false} className="h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-8 bg-slate-200 rounded-full mb-4" />
          <div className="h-4 w-32 bg-slate-200 rounded" />
        </div>
      </AppLayout>
    );
  }
  if (!doc) return null;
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
            {/* Signature Container with ResizeObserver Ref */}
            {/* Added min-h-[200px] to ensure it has size before JS loads */}
            <Card 
              ref={containerRef}
              className="flex-1 min-h-[200px] border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden relative mb-4"
            >
              {doc.status === "Signed" ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/50 dark:bg-slate-900/50">
                  <CheckCircle className="h-12 w-12 text-emerald-500 mb-2" />
                  <p className="font-medium text-emerald-700">Signed on {doc.dateAdded}</p>
                </div>
              ) : (
                <SignatureCanvas
                  ref={sigCanvas}
                  penColor={isDark ? "white" : "black"}
                  canvasProps={{
                    width: canvasSize.width,
                    height: canvasSize.height,
                    className: "cursor-crosshair block touch-none" // touch-none is critical for mobile
                  }}
                  backgroundColor="transparent"
                />
              )}
              {!doc.status && <div className="absolute bottom-2 right-2 text-[10px] text-slate-400 pointer-events-none">Sign here</div>}
            </Card>
            {doc.status !== "Signed" && (
              <div className="space-y-2 mb-4">
                <Label htmlFor="signerName">Signer Name</Label>
                <Input
                  id="signerName"
                  value={signerName}
                  onChange={(e) => setSignerName(e.target.value)}
                  placeholder="Enter your full name"
                  disabled={isSubmitting}
                />
              </div>
            )}
            {doc.status !== "Signed" && (
              <div className="flex gap-3">
                <Button variant="outline" onClick={clearSignature} className="flex-1" disabled={isSubmitting}>
                  <Eraser className="h-4 w-4 mr-2" /> Clear
                </Button>
                <Button onClick={saveSignature} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white" disabled={isSubmitting}>
                  <Save className="h-4 w-4 mr-2" /> {isSubmitting ? "Saving..." : "Sign & Complete"}
                </Button>
              </div>
            )}
            {doc.status === "Signed" && (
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