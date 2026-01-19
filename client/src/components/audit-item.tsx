import { ChecklistItem } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, AlertTriangle, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface AuditItemProps {
  item: ChecklistItem;
  isSelected: boolean;
  onClick: () => void;
}

export function AuditItem({ item, isSelected, onClick }: AuditItemProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "pass": return "bg-success border-success text-success";
      case "fail": return "bg-destructive border-destructive text-destructive";
      case "review": return "bg-warning border-warning text-warning";
      default: return "bg-muted border-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pass": return <CheckCircle2 className="w-5 h-5 text-success" />;
      case "fail": return <XCircle className="w-5 h-5 text-destructive" />;
      case "review": return <AlertTriangle className="w-5 h-5 text-warning" />;
      default: return null;
    }
  };

  return (
    <motion.div
      layoutId={`item-${item.id}`}
      onClick={onClick}
      className={cn(
        "group relative p-4 mb-3 rounded-lg border cursor-pointer transition-all duration-200 hover:shadow-md",
        isSelected 
          ? "bg-white border-primary shadow-md ring-1 ring-primary/20" 
          : "bg-white border-border hover:border-primary/50"
      )}
    >
      {/* Status Stripe */}
      <div className={cn(
        "absolute left-0 top-0 bottom-0 w-1 rounded-l-lg",
        item.status === "pass" && "bg-success",
        item.status === "fail" && "bg-destructive",
        item.status === "review" && "bg-warning"
      )} />

      <div className="pl-3 flex items-start gap-3">
        <div className="mt-0.5 shrink-0">
          {getStatusIcon(item.status)}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className={cn(
              "font-medium text-sm truncate pr-2",
              isSelected ? "text-primary" : "text-foreground"
            )}>
              {item.title}
            </h3>
            <div className="flex items-center gap-2">
              {(item.status === 'fail' || item.status === 'review') && (
                <Badge variant="outline" className="font-mono text-[10px] h-5 px-1.5 bg-slate-50 text-slate-500 border-slate-200">
                  Pg {item.sourcePage}
                </Badge>
              )}
              <Badge variant="outline" className="font-mono text-[10px] tracking-wider text-muted-foreground">
                {item.confidence}% CONF
              </Badge>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {item.explanation}
          </p>

          {item.status === 'review' && (
            <div className="mt-2 flex items-center gap-2">
              <Badge variant="secondary" className="text-[10px] bg-warning/10 text-warning-foreground hover:bg-warning/20 border-warning/20">
                Manual Review Required
              </Badge>
            </div>
          )}
        </div>

        <ChevronRight className={cn(
          "w-4 h-4 text-muted-foreground transition-transform",
          isSelected ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0"
        )} />
      </div>
    </motion.div>
  );
}
