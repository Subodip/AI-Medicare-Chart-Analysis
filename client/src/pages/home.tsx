import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { UploadCloud, FileText, Check, Loader2, Shield, Brain, FileSearch, Scale, CheckCircle2, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { RecentAudits } from "@/components/recent-audits";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PROCESSING_STEPS = [
  { id: 1, text: "Initializing Secure OCR Engine...", icon: FileText, duration: 800 },
  { id: 2, text: "Extracting handwritten notes & signatures...", icon: FileSearch, duration: 1200 },
  { id: 3, text: "Decoding clinical abbreviations (SOB, WNL, ADLs)...", icon: Brain, duration: 1000 },
  { id: 4, text: "Cross-referencing CMS 2025 Guidelines...", icon: Shield, duration: 800 },
  { id: 5, text: "Running Dual-Model Consensus (Claude vs GPT-4o)...", icon: Scale, duration: 1500 },
  { id: 6, text: "Finalizing Risk Assessment Scores...", icon: CheckCircle2, duration: 600 },
];

export default function Home() {
  const [_, setLocation] = useLocation();
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    startUpload();
  };

  const startUpload = () => {
    setIsUploading(true);
  };

  useEffect(() => {
    if (!isUploading) return;

    let stepIndex = 0;
    
    const processNextStep = () => {
      if (stepIndex >= PROCESSING_STEPS.length) {
        setTimeout(() => setLocation("/dashboard"), 800);
        return;
      }

      setCurrentStep(stepIndex + 1);
      const stepDuration = PROCESSING_STEPS[stepIndex].duration;
      
      setTimeout(() => {
        stepIndex++;
        processNextStep();
      }, stepDuration);
    };

    processNextStep();

  }, [isUploading, setLocation]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* App Header */}
      <header className="h-16 bg-white border-b flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary" />
          <span className="font-bold text-lg tracking-tight text-slate-900">Auditor AI</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-right">
            <div className="font-medium text-slate-900">Sarah Jenkins, RN</div>
            <div className="text-xs text-slate-500">Clinical Auditor</div>
          </div>
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
            SJ
          </div>
          <Button variant="ghost" size="icon" onClick={() => setLocation("/")}>
            <LogOut className="w-4 h-4 text-slate-400" />
          </Button>
        </div>
      </header>

      <div className="flex-1 p-8 max-w-6xl mx-auto w-full">
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Audit Dashboard
          </h1>
          <p className="text-slate-600">
            Manage compliance audits and process new patient charts.
          </p>
        </div>

        <Tabs defaultValue="new" className="space-y-6">
          <TabsList className="grid w-full max-w-[400px] grid-cols-2">
            <TabsTrigger value="new">New Audit</TabsTrigger>
            <TabsTrigger value="history">Audit History</TabsTrigger>
          </TabsList>

          <TabsContent value="new" className="mt-0">
            <div className="grid grid-cols-1 gap-8">
              <div
                onDragOver={!isUploading ? handleDragOver : undefined}
                onDragLeave={!isUploading ? handleDragLeave : undefined}
                onDrop={!isUploading ? handleDrop : undefined}
                className={cn(
                  "relative group bg-white transition-all duration-500 min-h-[400px] flex flex-col justify-center items-center",
                  isUploading 
                    ? "rounded-xl shadow-2xl border border-slate-200 p-8"
                    : cn(
                      "border-2 border-dashed rounded-2xl p-12 cursor-pointer",
                      isDragging 
                        ? "border-primary bg-primary/5 scale-[1.02] shadow-xl" 
                        : "border-slate-200 hover:border-primary/50 hover:shadow-lg"
                    )
                )}
              >
                {!isUploading ? (
                  <div className="flex flex-col items-center justify-center space-y-6">
                    <div className={cn(
                      "w-20 h-20 rounded-full flex items-center justify-center transition-colors",
                      isDragging ? "bg-primary/20 text-primary" : "bg-slate-100 text-slate-400 group-hover:text-primary group-hover:bg-primary/10"
                    )}>
                      <UploadCloud className="w-10 h-10" />
                    </div>

                    <div className="space-y-2 text-center">
                      <h3 className="text-xl font-semibold text-slate-900">
                        Upload Patient Chart
                      </h3>
                      <p className="text-sm text-slate-500 max-w-xs mx-auto">
                        Drag and drop PDF or TIFF files here to begin automated TPE/ADR compliance check.
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 w-full max-w-xs">
                      <Button size="lg" className="w-full" onClick={startUpload}>
                        Select File
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="w-full max-w-md mx-auto flex flex-col h-full">
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                        <Loader2 className="w-8 h-8 text-primary animate-spin" />
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900">Processing Audit</h3>
                      <p className="text-sm text-slate-500 mt-1"> analyzing chart content...</p>
                    </div>

                    <div className="space-y-4 text-left flex-1 pl-2">
                      {PROCESSING_STEPS.map((step, index) => {
                        const isActive = currentStep === index + 1;
                        const isCompleted = currentStep > index + 1;
                        const isPending = currentStep <= index;

                        return (
                          <motion.div 
                            key={step.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: isPending ? 0.5 : 1, x: 0 }}
                            className={cn(
                              "flex items-center gap-3 transition-colors duration-300",
                              isActive ? "text-slate-900" : isCompleted ? "text-slate-400" : "text-slate-300"
                            )}
                          >
                            <div className={cn(
                              "w-6 h-6 rounded-full flex items-center justify-center border shrink-0 transition-all duration-300",
                              isCompleted 
                                ? "bg-green-500 border-green-500 text-white" 
                                : isActive
                                  ? "border-primary text-primary bg-primary/10"
                                  : "border-slate-200"
                            )}>
                              {isCompleted ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <step.icon className="w-3.5 h-3.5" />
                              )}
                            </div>
                            <span className={cn(
                              "text-sm font-medium",
                               isActive && "animate-pulse"
                            )}>
                              {step.text}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="mt-6 h-1 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-primary"
                        initial={{ width: "0%" }}
                        animate={{ width: `${(currentStep / PROCESSING_STEPS.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-0 h-[500px]">
            <RecentAudits />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
