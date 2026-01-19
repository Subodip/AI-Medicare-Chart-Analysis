import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChecklistItem } from "@/lib/mock-data";
import { CheckCircle2, AlertTriangle, XCircle, FileText, Download, UserCheck, Clock } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: ChecklistItem[];
}

export function ReportDialog({ open, onOpenChange, items }: ReportDialogProps) {
  const [reviewerName, setReviewerName] = useState("Sarah Jenkins, RN");
  
  const passCount = items.filter(i => i.status === 'pass').length;
  const failCount = items.filter(i => i.status === 'fail').length;
  const reviewCount = items.filter(i => i.status === 'review').length;
  const totalCount = items.length;
  
  // Risk Logic
  let riskLevel: "LOW" | "MEDIUM" | "HIGH" = "LOW";
  let riskColor = "text-emerald-600 bg-emerald-50 border-emerald-200";
  let recommendation = "Chart is clean. Low risk of denial.";
  
  if (failCount > 0) {
    riskLevel = "HIGH";
    riskColor = "text-red-600 bg-red-50 border-red-200";
    recommendation = "DO NOT SUBMIT. Critical compliance failures detected. Requires immediate remediation.";
  } else if (reviewCount > 0) {
    riskLevel = "MEDIUM";
    riskColor = "text-amber-600 bg-amber-50 border-amber-200";
    recommendation = "Proceed with caution. Resolve outstanding manual reviews before submission.";
  }

  const score = Math.round((passCount / totalCount) * 100);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-xl flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Audit Finalization Report
          </DialogTitle>
          <DialogDescription>
            Summary of compliance findings for Patient #XXXXXX
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* Risk Banner */}
          <div className={cn("p-4 rounded-lg border border-l-4 flex flex-col gap-2", riskColor)}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider opacity-80">TPE / ADR Risk Assessment</span>
              <span className="text-2xl font-black tracking-tight">{riskLevel} RISK</span>
            </div>
            <p className="text-sm font-medium leading-relaxed opacity-90">
              {recommendation}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-4">
            <div className="flex flex-col items-center justify-center p-3 bg-slate-50 rounded-lg border">
              <span className="text-2xl font-bold text-slate-700">{score}%</span>
              <span className="text-[10px] text-muted-foreground uppercase font-bold">Pass Rate</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3 bg-green-50/50 rounded-lg border border-green-100">
              <CheckCircle2 className="w-5 h-5 text-green-600 mb-1" />
              <span className="text-lg font-bold text-green-700">{passCount}</span>
              <span className="text-[10px] text-green-600/80 uppercase font-bold">Passed</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3 bg-amber-50/50 rounded-lg border border-amber-100">
              <AlertTriangle className="w-5 h-5 text-amber-600 mb-1" />
              <span className="text-lg font-bold text-amber-700">{reviewCount}</span>
              <span className="text-[10px] text-amber-600/80 uppercase font-bold">Review</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3 bg-red-50/50 rounded-lg border border-red-100">
              <XCircle className="w-5 h-5 text-red-600 mb-1" />
              <span className="text-lg font-bold text-red-700">{failCount}</span>
              <span className="text-[10px] text-red-600/80 uppercase font-bold">Failed</span>
            </div>
          </div>

          {/* Reviewer Info */}
          <div className="space-y-4 border-t pt-4">
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground uppercase tracking-wider">Manual Reviewer</Label>
                  <div className="relative">
                    <UserCheck className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                      value={reviewerName} 
                      onChange={(e) => setReviewerName(e.target.value)}
                      className="pl-9 bg-slate-50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground uppercase tracking-wider">Timestamp</Label>
                  <div className="relative">
                    <Clock className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input 
                      value={format(new Date(), "MMM dd, yyyy • HH:mm a")} 
                      disabled 
                      className="pl-9 bg-slate-50 text-muted-foreground"
                    />
                  </div>
                </div>
             </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
          <div className="text-[10px] text-muted-foreground self-end max-w-[200px] leading-tight">
            * This report is generated by AI and verified by human review. Retain for TPE defense.
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Download className="w-4 h-4" />
              Export PDF
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
