import { useState } from "react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { AuditItem } from "@/components/audit-item";
import { DocumentViewer } from "@/components/document-viewer";
import { ReportDialog } from "@/components/report-dialog";
import { RemediationDialog } from "@/components/remediation-dialog";
import { MOCK_AUDIT_ITEMS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  FileCheck, 
  AlertCircle, 
  ShieldCheck, 
  Printer,
  Search
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";

// Images
import page1Image from "@assets/generated_images/medical_chart_document_with_handwriting.png";
import page2Image from "@assets/generated_images/medical_nursing_notes_with_handwriting.png";
import page3Image from "@assets/generated_images/medical_medication_administration_record.png";
import page4Image from "@assets/generated_images/medical_lab_results_report.png";
import page5Image from "@assets/generated_images/medical_discharge_summary_document.png";

const getPageImage = (page: number) => {
  switch (page) {
    case 1: return page1Image;
    case 2: return page2Image;
    case 3: return page3Image;
    case 4: return page4Image;
    case 5: return page5Image;
    default: return page1Image;
  }
};

export default function Dashboard() {
  const [selectedItemId, setSelectedItemId] = useState<string | null>("1");
  const [auditItems, setAuditItems] = useState(MOCK_AUDIT_ITEMS);
  const [filter, setFilter] = useState<'all' | 'review' | 'fail'>('all');
  const [reportOpen, setReportOpen] = useState(false);
  const [remediationOpen, setRemediationOpen] = useState(false);
  
  const selectedItem = auditItems.find(item => item.id === selectedItemId);

  // Calculate stats
  const reviewCount = auditItems.filter(i => i.status === 'review').length;
  const failCount = auditItems.filter(i => i.status === 'fail').length;
  const riskLevel = failCount > 0 ? "HIGH" : reviewCount > 0 ? "MEDIUM" : "LOW";
  const riskColor = failCount > 0 ? "text-destructive" : reviewCount > 0 ? "text-warning" : "text-success";

  const filteredItems = auditItems.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const handleVerification = (text: string) => {
    if (!selectedItemId) return;
    
    setAuditItems(prev => prev.map(item => {
      if (item.id === selectedItemId) {
        return {
          ...item,
          status: 'pass', // Assume pass after verification for this demo
          confidence: 100,
          explanation: `Verified by human operator: "${text}"`,
          verificationRequired: false,
          manualInput: text
        };
      }
      return item;
    }));
  };

  const handleMarkUnreadable = () => {
    if (!selectedItemId) return;
    
    setAuditItems(prev => prev.map(item => {
      if (item.id === selectedItemId) {
        return {
          ...item,
          status: 'fail',
          confidence: 0,
          explanation: "Manual Review Unsuccessful: Text marked as unreadable by operator.",
          verificationRequired: false,
          manualInput: undefined
        };
      }
      return item;
    }));
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background font-sans text-foreground">
      {/* Header */}
      <header className="h-16 border-b bg-white flex items-center justify-between px-6 shrink-0 z-10 relative">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              Audit #ADR-2025-892
            </h1>
            <div className="text-xs text-muted-foreground flex items-center gap-2">
              <span>Patient: XXXXXX</span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
              <span>DOS: 10/01/2024 - 10/30/2024</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-md border border-slate-100">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Audit Risk</div>
                <div className={`text-sm font-bold ${riskColor} flex items-center gap-1.5`}>
                    {riskLevel === "MEDIUM" && <AlertCircle className="w-4 h-4" />}
                    {riskLevel}
                </div>
            </div>
            
            <div className="h-8 w-px bg-border" />

            <div className="flex items-center gap-2">
                <Button variant="outline" className="gap-2" onClick={() => setRemediationOpen(true)}>
                    <Printer className="w-4 h-4" />
                    Print Remediation Report
                </Button>
                <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={() => setReportOpen(true)}>
                    <FileCheck className="w-4 h-4" />
                    Finalize Report
                </Button>
            </div>
        </div>
      </header>

      <ReportDialog 
        open={reportOpen} 
        onOpenChange={setReportOpen} 
        items={auditItems} 
      />

      <RemediationDialog
        open={remediationOpen}
        onOpenChange={setRemediationOpen}
        items={auditItems}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal">
          
          {/* Left Panel: Checklist */}
          <ResizablePanel defaultSize={35} minSize={25} maxSize={45} className="bg-white z-10">
            <div className="h-full flex flex-col">
              {/* Filter/Search */}
              <div className="p-4 border-b space-y-3">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search audit criteria..." className="pl-9 bg-slate-50" />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    <Badge 
                      variant={filter === 'all' ? 'secondary' : 'outline'} 
                      className={cn(
                        "rounded-md px-3 py-1 cursor-pointer transition-colors",
                        filter === 'all' ? "bg-slate-200 hover:bg-slate-300" : "hover:bg-slate-50"
                      )}
                      onClick={() => setFilter('all')}
                    >
                      All ({auditItems.length})
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className={cn(
                        "rounded-md px-3 py-1 cursor-pointer transition-colors border-warning text-warning",
                        filter === 'review' ? "bg-warning/20 hover:bg-warning/30" : "bg-warning/5 hover:bg-warning/10"
                      )}
                      onClick={() => setFilter('review')}
                    >
                      Review ({reviewCount})
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className={cn(
                        "rounded-md px-3 py-1 cursor-pointer transition-colors border-destructive text-destructive",
                        filter === 'fail' ? "bg-destructive/20 hover:bg-destructive/30" : "bg-destructive/5 hover:bg-destructive/10"
                      )}
                      onClick={() => setFilter('fail')}
                    >
                      Fail ({failCount})
                    </Badge>
                </div>
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
                <div className="space-y-1">
                  {filteredItems.length === 0 ? (
                    <div className="text-center py-8 text-sm text-muted-foreground">
                      No items match this filter.
                    </div>
                  ) : (
                    filteredItems.map((item) => (
                      <AuditItem
                        key={item.id}
                        item={item}
                        isSelected={selectedItemId === item.id}
                        onClick={() => setSelectedItemId(item.id)}
                      />
                    ))
                  )}
                </div>
              </div>
              
              {/* Legend/Footer */}
              <div className="p-4 border-t bg-slate-50 text-xs text-muted-foreground text-center">
                AI Confidence Score based on Dual-Model consensus
              </div>
            </div>
          </ResizablePanel>
          
          <ResizableHandle withHandle />
          
          {/* Right Panel: Document Viewer */}
          <ResizablePanel defaultSize={65} className="bg-slate-100">
             {selectedItem ? (
               <DocumentViewer 
                 initialPage={selectedItem.sourcePage}
                 highlightRect={selectedItem.sourceRect}
                 verificationRequired={selectedItem.verificationRequired}
                 onVerify={handleVerification}
                 onMarkUnreadable={handleMarkUnreadable}
                 getImageForPage={getPageImage}
                 totalPages={5}
               />
             ) : (
               <div className="h-full flex items-center justify-center text-muted-foreground">
                 Select an item to view evidence
               </div>
             )}
          </ResizablePanel>
          
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
