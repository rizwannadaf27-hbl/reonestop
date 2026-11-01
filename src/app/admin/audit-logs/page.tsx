"use client";

import React, { useState, useEffect } from "react";
import { 
  ShieldAlert, ShieldCheck, Search, Filter, RefreshCw, 
  Eye, CheckCircle2, AlertTriangle, Calendar, User, 
  Sparkles, X, ChevronLeft, ChevronRight, Copy, Check
} from "lucide-react";

interface AuditLogItem {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  serviceId?: string | null;
  serviceName?: string | null;
  recordId?: string | null;
  status: string;
  details?: any;
  ipAddress?: string | null;
  userAgent?: string | null;
}

export default function AdminAuditLogsPage() {
  const [loading, setLoading] = useState(true);
  const [isSuperAdminUser, setIsSuperAdminUser] = useState(false);
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [distinctActions, setDistinctActions] = useState<string[]>([]);

  // Filters
  const [search, setSearch] = useState("");
  const [selectedAction, setSelectedAction] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [activeLog, setActiveLog] = useState<AuditLogItem | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchLogs = async (targetPage = page) => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: String(targetPage),
        limit: "25",
      });
      if (search.trim()) params.append("search", search.trim());
      if (selectedAction) params.append("action", selectedAction);
      if (selectedStatus) params.append("status", selectedStatus);

      const res = await fetch(`/api/admin/audit-logs?${params.toString()}`);
      if (res.status === 403) {
        setIsSuperAdminUser(false);
        setLoading(false);
        return;
      }

      if (res.ok) {
        const data = await res.json();
        setLogs(data.logs || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
        setDistinctActions(data.distinctActions || []);
        setIsSuperAdminUser(true);
      }
    } catch (err) {
      console.error("Fetch audit logs failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(1);
  }, [selectedAction, selectedStatus]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLogs(1);
  };

  const handleCopyJson = () => {
    if (!activeLog) return;
    navigator.clipboard.writeText(JSON.stringify(activeLog, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading && logs.length === 0) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-accent animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading Super Admin Audit Trail...</p>
        </div>
      </div>
    );
  }

  if (!isSuperAdminUser) {
    return (
      <div className="p-8 bg-red-50 border border-red-200 rounded-3xl text-center space-y-4 max-w-lg mx-auto">
        <ShieldAlert className="w-12 h-12 text-red-600 mx-auto" />
        <h2 className="font-serif text-2xl font-bold text-red-950">Super Admin Access Only</h2>
        <p className="text-xs text-red-800 leading-relaxed">
          System audit logs, permission changes, security transactions, and administrative event trails are strictly restricted to Super Administrators.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono font-bold tracking-widest uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Immutable Security Logs
          </div>
          <h1 className="font-serif text-3xl font-bold text-primary">
            Security &amp; Administrative Audit Trail
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Comprehensive audit logging of administrative changes, role modifications, service toggles, reordering, and requirement transactions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchLogs(page)}
          className="p-2.5 rounded-2xl bg-paper hover:bg-slate-100 border border-line text-slate-600 transition flex items-center gap-2 text-xs font-bold"
          title="Refresh Log Stream"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-accent" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-paper border border-line rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <form onSubmit={handleSearchSubmit} className="flex-1 w-full flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by user, action, service, record ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-line bg-white text-primary text-xs focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Action Filter */}
          <select
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="px-3 py-2 rounded-xl border border-line bg-white text-primary text-xs focus:outline-none"
          >
            <option value="">All Actions</option>
            {distinctActions.map((act) => (
              <option key={act} value={act}>
                {act}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 rounded-xl border border-line bg-white text-primary text-xs focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="FAILED">FAILED</option>
          </select>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white border border-line rounded-3xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-paper border-b border-line text-slate-600 font-mono uppercase text-[10px] tracking-wider">
                <th className="py-4 px-4">Timestamp</th>
                <th className="py-4 px-4">Acting User</th>
                <th className="py-4 px-4">Action</th>
                <th className="py-4 px-4">Service</th>
                <th className="py-4 px-4">Record ID</th>
                <th className="py-4 px-4 text-center">Status</th>
                <th className="py-4 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 italic">
                    No audit log records match the current filters.
                  </td>
                </tr>
              ) : (
                logs.map((log) => {
                  const date = new Date(log.timestamp);
                  const formattedDate = date.toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  });
                  const formattedTime = date.toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  });

                  return (
                    <tr key={log.id} className="hover:bg-slate-50/70 transition">
                      
                      {/* Timestamp */}
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-600 whitespace-nowrap">
                        <p className="font-semibold text-slate-800">{formattedDate}</p>
                        <p className="text-[10px] text-slate-400">{formattedTime}</p>
                      </td>

                      {/* Acting User */}
                      <td className="py-3.5 px-4 font-semibold text-primary">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span>{log.userName}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">
                          {log.userRole}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2 py-0.5 rounded-md font-mono text-[10px] font-bold bg-slate-100 text-slate-800 border border-slate-200">
                          {log.action}
                        </span>
                      </td>

                      {/* Service */}
                      <td className="py-3.5 px-4 text-slate-700">
                        {log.serviceName ? (
                          <span className="font-medium">{log.serviceName}</span>
                        ) : (
                          <span className="text-slate-400 italic text-[11px]">—</span>
                        )}
                      </td>

                      {/* Record ID */}
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500 max-w-[120px] truncate" title={log.recordId || ""}>
                        {log.recordId || "—"}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider ${
                          log.status === "SUCCESS"
                            ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                            : "bg-red-100 text-red-800 border border-red-300"
                        }`}>
                          {log.status}
                        </span>
                      </td>

                      {/* Details Modal Trigger */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setActiveLog(log)}
                          className="px-2.5 py-1 rounded-lg border border-line hover:border-accent text-slate-600 hover:text-accent font-bold text-[11px] transition inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect</span>
                        </button>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="py-4 px-6 border-t border-line flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing page <strong>{page}</strong> of <strong>{totalPages}</strong> ({total} total logs)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => {
                  const newPage = page - 1;
                  setPage(newPage);
                  fetchLogs(newPage);
                }}
                className="p-1.5 rounded-lg border border-line hover:bg-slate-50 disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => {
                  const newPage = page + 1;
                  setPage(newPage);
                  fetchLogs(newPage);
                }}
                className="p-1.5 rounded-lg border border-line hover:bg-slate-50 disabled:opacity-30"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* AUDIT LOG DETAILS MODAL */}
      {/* ───────────────────────────────────────────────────────────── */}
      {activeLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-line rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto custom-scrollbar">
            
            <button
              onClick={() => setActiveLog(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                  Audit Record
                </span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                  activeLog.status === "SUCCESS" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                }`}>
                  {activeLog.status}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary">
                {activeLog.action}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Logged at {new Date(activeLog.timestamp).toLocaleString("en-IN")}
              </p>
            </div>

            {/* Metadata Summary */}
            <div className="grid grid-cols-2 gap-3 bg-paper p-4 rounded-2xl border border-line text-xs mb-4">
              <div><span className="text-slate-400">User:</span> <strong className="text-primary">{activeLog.userName}</strong> ({activeLog.userRole})</div>
              <div><span className="text-slate-400">User ID:</span> <span className="font-mono">{activeLog.userId}</span></div>
              <div><span className="text-slate-400">Service:</span> {activeLog.serviceName || "—"}</div>
              <div><span className="text-slate-400">Record ID:</span> <span className="font-mono">{activeLog.recordId || "—"}</span></div>
              {activeLog.ipAddress && <div><span className="text-slate-400">IP:</span> <span className="font-mono">{activeLog.ipAddress}</span></div>}
              {activeLog.userAgent && <div className="col-span-2 truncate"><span className="text-slate-400">Agent:</span> <span className="font-mono text-[10px]">{activeLog.userAgent}</span></div>}
            </div>

            {/* Sanitized JSON Details */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                  Sanitized Details Payload
                </span>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="text-xs font-bold text-accent hover:underline flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Copy JSON"}</span>
                </button>
              </div>

              <pre className="p-4 bg-slate-900 text-emerald-400 rounded-2xl text-[11px] font-mono overflow-x-auto max-h-60 custom-scrollbar">
                {JSON.stringify(activeLog.details || {}, null, 2)}
              </pre>
            </div>

            <div className="pt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLog(null)}
                className="px-6 py-2 rounded-full bg-primary text-white font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition"
              >
                Close Inspector
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
