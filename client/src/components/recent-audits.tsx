import { FileText, CheckCircle2, XCircle, AlertTriangle, ChevronRight, Clock, Search, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface AuditReport {
  id: string;
  patientId: string;
  date: string;
  status: "pass" | "fail" | "review";
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  score: number;
}

const MOCK_PAST_REPORTS: AuditReport[] = [
  {
    id: "REP-2025-001",
    patientId: "Smith, J. (XXX-882)",
    date: "Dec 02, 2025",
    status: "pass",
    riskLevel: "LOW",
    score: 98
  },
  {
    id: "REP-2025-002",
    patientId: "Doe, M. (XXX-441)",
    date: "Dec 01, 2025",
    status: "review",
    riskLevel: "MEDIUM",
    score: 85
  },
  {
    id: "REP-2025-003",
    patientId: "Williams, R. (XXX-992)",
    date: "Nov 28, 2025",
    status: "fail",
    riskLevel: "HIGH",
    score: 62
  },
  {
    id: "REP-2025-004",
    patientId: "Johnson, T. (XXX-123)",
    date: "Nov 25, 2025",
    status: "pass",
    riskLevel: "LOW",
    score: 95
  },
  {
    id: "REP-2025-005",
    patientId: "Brown, L. (XXX-789)",
    date: "Nov 22, 2025",
    status: "review",
    riskLevel: "MEDIUM",
    score: 78
  }
];

export function RecentAudits() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredReports = MOCK_PAST_REPORTS.filter(report => 
    report.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-full flex flex-col bg-white rounded-xl border shadow-sm overflow-hidden">
      <div className="p-4 border-b bg-slate-50/50 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 font-semibold text-slate-900">
          <Clock className="w-4 h-4 text-slate-500" />
          Past Audit Reports
        </div>
        <div className="relative w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search patient or chart ID..." 
            className="pl-9 bg-white h-9 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto p-2">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 sticky top-0">
            <tr>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Chart ID</th>
              <th className="px-4 py-3 font-medium">Patient Name</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredReports.map((report) => (
              <tr 
                key={report.id} 
                className="group hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <td className="px-4 py-3 w-12">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center",
                    report.status === 'pass' && "bg-green-50 text-green-600",
                    report.status === 'review' && "bg-amber-50 text-amber-600",
                    report.status === 'fail' && "bg-red-50 text-red-600"
                  )}>
                    {report.status === 'pass' && <CheckCircle2 className="w-4 h-4" />}
                    {report.status === 'review' && <AlertTriangle className="w-4 h-4" />}
                    {report.status === 'fail' && <XCircle className="w-4 h-4" />}
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-slate-600">{report.id}</td>
                <td className="px-4 py-3 font-medium text-slate-900">{report.patientId}</td>
                <td className="px-4 py-3 text-slate-500">{report.date}</td>
                <td className="px-4 py-3 text-right">
                  <Button variant="ghost" size="sm" className="h-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    View
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
