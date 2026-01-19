import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChecklistItem } from "@/lib/mock-data";
import { AlertTriangle, XCircle, Printer, ClipboardList, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface RemediationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: ChecklistItem[];
}

export function RemediationDialog({ open, onOpenChange, items }: RemediationDialogProps) {
  const actionItems = items.filter(i => i.status === 'fail' || i.status === 'review');
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-xl flex items-center gap-2 text-destructive">
            <ClipboardList className="w-5 h-5" />
            Remediation Action Plan
          </DialogTitle>
          <DialogDescription>
            The following clinical documentation deficiencies must be corrected before resubmission.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto py-4 pr-2">
          {actionItems.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-lg border border-dashed">
               <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                 <ClipboardList className="w-6 h-6 text-green-600" />
               </div>
               <h3 className="text-sm font-medium text-slate-900">No Remediation Required</h3>
               <p className="text-xs text-slate-500 mt-1">All audit checks passed. You are ready to finalize.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-slate-50 p-4 rounded-md border text-sm text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-900">Instructions:</span> Please review the specific deficiencies below. For each item, locate the original page, make the necessary clinical addendum or correction, and re-upload the chart for validation.
              </div>

              <div className="space-y-4">
                {actionItems.map((item, index) => (
                  <div key={item.id} className="flex gap-4 p-4 rounded-lg border bg-white shadow-sm">
                    <div className="shrink-0 mt-1">
                      {item.status === 'fail' ? (
                        <XCircle className="w-5 h-5 text-destructive" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-warning" />
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="font-mono text-[10px] bg-slate-100 text-slate-600">
                              Page {item.sourcePage}
                            </Badge>
                            <Badge variant="outline" className={cn(
                              "font-mono text-[10px]",
                              item.status === 'fail' 
                                ? "bg-destructive/10 text-destructive border-destructive/20" 
                                : "bg-warning/10 text-warning-foreground border-warning/20"
                            )}>
                              {item.status === 'fail' ? 'CRITICAL FAILURE' : 'MANUAL REVIEW'}
                            </Badge>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-slate-400">#{index + 1}</span>
                      </div>
                      
                      <div className="bg-slate-50 p-3 rounded text-xs text-slate-700 border-l-2 border-slate-300">
                        <span className="font-semibold block mb-1 text-slate-900">Deficiency:</span>
                        {item.explanation}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-primary font-medium pt-1">
                        <ArrowRight className="w-3 h-3" />
                        Required Action: {item.category === 'Clinical' ? 'Clinical Addendum Required' : 'Administrative Correction Required'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 sm:justify-between border-t pt-4">
          <div className="text-[10px] text-muted-foreground self-end max-w-[250px] leading-tight">
            * This document is for internal QA use only. Do not submit to payer.
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
            <Button className="gap-2" disabled={actionItems.length === 0}>
              <Printer className="w-4 h-4" />
              Print Plan
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
