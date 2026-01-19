import { CheckCircle2, XCircle, AlertTriangle, FileText } from "lucide-react";

export type AuditStatus = "pass" | "fail" | "review";

export interface ChecklistItem {
  id: string;
  title: string;
  status: AuditStatus;
  confidence: number;
  explanation: string;
  sourcePage: number;
  // Simulated bounding box: [x, y, width, height] in percentages
  sourceRect?: [number, number, number, number];
  category: "Technical" | "Clinical" | "Billing";
  verificationRequired?: boolean;
  manualInput?: string;
}

export const MOCK_AUDIT_ITEMS: ChecklistItem[] = [
  {
    id: "1",
    title: "Homebound Status Confirmed",
    status: "review",
    confidence: 45,
    explanation: "Primary model read 'confined to home,' but secondary model flagged 'patient walks dog daily' in nursing notes. Please verify.",
    sourcePage: 2,
    sourceRect: [10, 25, 80, 15],
    category: "Clinical"
  },
  {
    id: "2",
    title: "Face-to-Face Encounter",
    status: "pass",
    confidence: 95,
    explanation: "The F2F encounter is dated 10/01, and SOC is 10/03. This falls within the 30-day window.",
    sourcePage: 1,
    sourceRect: [15, 45, 60, 10],
    category: "Technical"
  },
  {
    id: "3",
    title: "Therapy Necessity",
    status: "review",
    confidence: 30,
    explanation: "Handwriting on Therapy Note is ambiguous. AI cannot distinguish between 'safe to discharge' and 'unsafe'. Human verification required.",
    sourcePage: 2,
    sourceRect: [20, 60, 50, 12],
    category: "Clinical",
    verificationRequired: true
  },
  {
    id: "4",
    title: "Physician Signature",
    status: "pass",
    confidence: 98,
    explanation: "Valid signature detected on Plan of Care. Date matches certification period.",
    sourcePage: 1,
    sourceRect: [60, 85, 30, 10],
    category: "Technical"
  },
  {
    id: "5",
    title: "OASIS Submission",
    status: "pass",
    confidence: 92,
    explanation: "OASIS submitted successfully within the required timeframe.",
    sourcePage: 3,
    sourceRect: [10, 10, 40, 8],
    category: "Billing"
  },
  {
    id: "6",
    title: "Drug Regimen Review",
    status: "fail",
    confidence: 88,
    explanation: "No evidence of drug regimen review found in the first 24 hours of admission.",
    sourcePage: 3,
    sourceRect: [10, 20, 80, 60],
    category: "Clinical"
  }
];
