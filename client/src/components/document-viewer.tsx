import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ZoomIn, ZoomOut, RotateCw, ChevronLeft, ChevronRight, Eye, Keyboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface DocumentViewerProps {
  initialPage: number;
  highlightRect?: [number, number, number, number]; // x, y, w, h in percentages
  verificationRequired?: boolean;
  onVerify?: (text: string) => void;
  onMarkUnreadable?: () => void;
  getImageForPage: (page: number) => string;
  totalPages?: number;
}

export function DocumentViewer({ initialPage, highlightRect, verificationRequired, onVerify, onMarkUnreadable, getImageForPage, totalPages = 3 }: DocumentViewerProps) {
  const [verificationText, setVerificationText] = useState("");
  const [viewPage, setViewPage] = useState(initialPage);

  // Sync local view page when prop changes (e.g. user clicks a new item)
  useEffect(() => {
    setViewPage(initialPage);
  }, [initialPage]);

  return (
    <div className="h-full flex flex-col bg-slate-100/50 relative">
      {/* Toolbar */}
      <div className="h-12 border-b bg-white flex items-center justify-between px-4 shrink-0 z-20 shadow-sm">
        <div className="flex items-center gap-2">
           <div className="flex items-center bg-slate-100 rounded-md p-0.5 h-8">
             <Button 
               variant="ghost" 
               size="icon" 
               className="h-7 w-7 rounded-sm"
               onClick={() => setViewPage(p => Math.max(1, p - 1))}
               disabled={viewPage <= 1}
             >
               <ChevronLeft className="w-4 h-4" />
             </Button>
             <div className="flex items-center justify-center px-2 h-full border-x border-white/50 min-w-[80px]">
               <span className="text-xs font-mono font-medium whitespace-nowrap">
                 Page {viewPage} / {totalPages}
               </span>
             </div>
             <Button 
               variant="ghost" 
               size="icon" 
               className="h-7 w-7 rounded-sm"
               onClick={() => setViewPage(p => Math.min(totalPages, p + 1))}
               disabled={viewPage >= totalPages}
             >
               <ChevronRight className="w-4 h-4" />
             </Button>
           </div>
        </div>
        
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-xs font-mono w-12 text-center">100%</span>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <div className="w-px h-4 bg-border mx-2" />
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <RotateCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Document Area */}
      <div className="flex-1 overflow-auto p-8 flex justify-center relative">
        <div className="relative shadow-xl bg-white max-w-3xl w-full min-h-[1000px] transition-all duration-300">
          <img 
            src={getImageForPage(viewPage)} 
            alt="Medical Chart" 
            className="w-full h-auto block opacity-90"
          />
          
          {/* Overlay Highlights (only show if we are on the correct page) */}
          <AnimatePresence>
            {highlightRect && viewPage === initialPage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="absolute border-2 border-yellow-500 bg-yellow-400/20 z-10 mix-blend-multiply cursor-pointer"
                style={{
                  left: `${highlightRect[0]}%`,
                  top: `${highlightRect[1]}%`,
                  width: `${highlightRect[2]}%`,
                  height: `${highlightRect[3]}%`,
                }}
              >
                <div className="absolute -top-7 left-0 bg-yellow-500 text-white text-[10px] px-2 py-1 rounded-sm font-bold tracking-wider shadow-sm flex items-center gap-1">
                  <Eye className="w-3 h-3" /> EVIDENCE FOUND
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Simulated Text Selection Layer (for visual effect) */}
          <div className="absolute inset-0 pointer-events-none mix-blend-multiply bg-gradient-to-b from-transparent via-transparent to-black/5" />
        </div>
      </div>

      {/* Human Verification Modal/Overlay */}
      <AnimatePresence>
        {verificationRequired && viewPage === initialPage && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t shadow-2xl p-6 z-30"
          >
            <div className="max-w-3xl mx-auto flex gap-6 items-start">
              <div className="h-12 w-12 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
                <Keyboard className="w-6 h-6 text-warning-foreground" />
              </div>
              
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    Human Verification Required
                    <span className="text-xs font-normal bg-warning/20 text-warning-foreground px-2 py-0.5 rounded-full">Low Confidence (30%)</span>
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    The AI cannot confidently decipher this handwritten note. Please transcribe the highlighted text exactly as it appears to update the audit logic.
                  </p>
                </div>

                <div className="grid gap-3">
                  <Label htmlFor="transcription">Transcription</Label>
                  <div className="flex gap-3">
                    <Textarea 
                      id="transcription" 
                      placeholder="Type what you see here..." 
                      className="min-h-[80px] font-mono text-sm bg-slate-50"
                      value={verificationText}
                      onChange={(e) => setVerificationText(e.target.value)}
                    />
                    <div className="flex flex-col gap-2">
                      <Button 
                        className="flex-1 bg-primary hover:bg-primary/90"
                        onClick={() => onVerify?.(verificationText)}
                        disabled={!verificationText}
                      >
                        Verify & Accept
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={onMarkUnreadable}
                      >
                        Mark Unreadable
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
