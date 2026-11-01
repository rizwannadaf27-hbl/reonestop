"use client";

import React, { useState, useEffect } from "react";
import { 
  Megaphone, Plus, Edit3, Trash2, ArrowUp, ArrowDown, 
  ShieldCheck, ShieldAlert, Users, User, Check, X, 
  AlertCircle, Sparkles, RefreshCw, Eye, EyeOff, 
  Lock, CheckSquare, Square, Info
} from "lucide-react";

interface ServiceAssignment {
  id: string;
  serviceId: string;
  userId?: string | null;
  groupId?: string | null;
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  canPublish: boolean;
  canRespondEmail: boolean;
  user?: { id: string; name: string; email: string; role: string } | null;
  group?: { id: string; name: string; description?: string } | null;
}

interface ReService {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  icon?: string | null;
  displayOrder: number;
  isActive: boolean;
  showOnHome: boolean;
  isSystem: boolean;
  requirementsCount: number;
  assignments: ServiceAssignment[];
}

interface UserOption {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface GroupOption {
  id: string;
  name: string;
  description?: string | null;
  _count?: { members: number };
}

export default function AdminServicesPage() {
  const [loading, setLoading] = useState(true);
  const [isSuperAdminUser, setIsSuperAdminUser] = useState(false);
  const [services, setServices] = useState<ReService[]>([]);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [groups, setGroups] = useState<GroupOption[]>([]);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [activeService, setActiveService] = useState<ReService | null>(null);

  // Create / Edit Form State
  const [formName, setFormName] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formDisplayOrder, setFormDisplayOrder] = useState(1);
  const [formIsActive, setFormIsActive] = useState(true);
  const [formShowOnHome, setFormShowOnHome] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Assignment Form State
  const [assignType, setAssignType] = useState<"user" | "group">("user");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [perms, setPerms] = useState({
    canView: true,
    canCreate: false,
    canEdit: false,
    canUpdate: false,
    canDelete: false,
    canPublish: false,
    canRespondEmail: false,
  });

  const fetchServicesData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/services");
      if (res.status === 403) {
        setIsSuperAdminUser(false);
        setLoading(false);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setServices(data.services || []);
        setUsers(data.users || []);
        setGroups(data.groups || []);
        setIsSuperAdminUser(true);
      } else {
        const data = await res.json();
        setActionError(data.error || "Failed to load services");
      }
    } catch (err: any) {
      setActionError(err.message || "Failed to fetch services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServicesData();
  }, []);

  const showNotification = (msg: string, isError = false) => {
    if (isError) {
      setActionError(msg);
      setActionSuccess(null);
    } else {
      setActionSuccess(msg);
      setActionError(null);
    }
    setTimeout(() => {
      setActionError(null);
      setActionSuccess(null);
    }, 6000);
  };

  // Reordering: move up or move down
  const handleMoveOrder = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= services.length) return;

    const newServices = [...services];
    const temp = newServices[index];
    newServices[index] = newServices[targetIndex];
    newServices[targetIndex] = temp;

    // Optimistic update
    setServices(newServices);

    try {
      const orderedIds = newServices.map((s) => s.id);
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reorder", orderedIds }),
      });

      if (!res.ok) {
        const data = await res.json();
        showNotification(data.error || "Failed to reorder", true);
        fetchServicesData();
      } else {
        showNotification("Service display order updated.");
      }
    } catch (err: any) {
      showNotification(err.message || "Reorder failed", true);
      fetchServicesData();
    }
  };

  // Toggle Active
  const handleToggleActive = async (service: ReService) => {
    const newStatus = !service.isActive;
    try {
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "toggleActive",
          id: service.id,
          isActive: newStatus,
        }),
      });

      if (res.ok) {
        setServices((prev) =>
          prev.map((s) => (s.id === service.id ? { ...s, isActive: newStatus } : s))
        );
        showNotification(`Service '${service.name}' is now ${newStatus ? "Active" : "Inactive"}.`);
      } else {
        const data = await res.json();
        showNotification(data.error || "Failed to update status", true);
      }
    } catch (err: any) {
      showNotification(err.message, true);
    }
  };

  // Toggle Show on Home
  const handleToggleHome = async (service: ReService) => {
    const newStatus = !service.showOnHome;
    try {
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "toggleShowOnHome",
          id: service.id,
          showOnHome: newStatus,
        }),
      });

      if (res.ok) {
        setServices((prev) =>
          prev.map((s) => (s.id === service.id ? { ...s, showOnHome: newStatus } : s))
        );
        showNotification(`Service '${service.name}' home visibility updated.`);
      } else {
        const data = await res.json();
        showNotification(data.error || "Failed to update home visibility", true);
      }
    } catch (err: any) {
      showNotification(err.message, true);
    }
  };

  // Delete Service with Data Protection check
  const handleDeleteService = async (service: ReService) => {
    if (!window.confirm(`Are you sure you want to delete '${service.name}'?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/services?id=${service.id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (res.ok) {
        setServices((prev) => prev.filter((s) => s.id !== service.id));
        showNotification(`Service '${service.name}' deleted successfully.`);
      } else {
        // Show detailed data protection error
        showNotification(data.error || "Delete operation failed", true);
      }
    } catch (err: any) {
      showNotification(err.message, true);
    }
  };

  // Open Create Modal
  const openCreateModal = () => {
    setFormName("");
    setFormSlug("");
    setFormDesc("");
    setFormDisplayOrder(services.length + 1);
    setFormIsActive(true);
    setFormShowOnHome(true);
    setIsCreateModalOpen(true);
  };

  // Handle Create Service
  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          slug: formSlug,
          description: formDesc,
          displayOrder: Number(formDisplayOrder),
          isActive: formIsActive,
          showOnHome: formShowOnHome,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setIsCreateModalOpen(false);
        showNotification("Service created successfully!");
        fetchServicesData();
      } else {
        showNotification(data.error || "Failed to create service", true);
      }
    } catch (err: any) {
      showNotification(err.message, true);
    } finally {
      setSubmitting(false);
    }
  };

  // Open Edit Modal
  const openEditModal = (service: ReService) => {
    setActiveService(service);
    setFormName(service.name);
    setFormSlug(service.slug);
    setFormDesc(service.description || "");
    setFormDisplayOrder(service.displayOrder);
    setFormIsActive(service.isActive);
    setFormShowOnHome(service.showOnHome);
    setIsEditModalOpen(true);
  };

  // Handle Edit Service
  const handleEditService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeService) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/services", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: activeService.id,
          name: formName,
          slug: formSlug,
          description: formDesc,
          displayOrder: Number(formDisplayOrder),
          isActive: formIsActive,
          showOnHome: formShowOnHome,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setIsEditModalOpen(false);
        showNotification("Service updated successfully!");
        fetchServicesData();
      } else {
        showNotification(data.error || "Failed to update service", true);
      }
    } catch (err: any) {
      showNotification(err.message, true);
    } finally {
      setSubmitting(false);
    }
  };

  // Open Assign Modal
  const openAssignModal = (service: ReService) => {
    setActiveService(service);
    setSelectedUserId(users[0]?.id || "");
    setSelectedGroupId(groups[0]?.id || "");
    setPerms({
      canView: true,
      canCreate: false,
      canEdit: false,
      canUpdate: false,
      canDelete: false,
      canPublish: false,
      canRespondEmail: false,
    });
    setIsAssignModalOpen(true);
  };

  // Handle Save Assignment
  const handleSaveAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeService) return;
    setSubmitting(true);

    try {
      const payload: any = {
        action: "assign",
        serviceId: activeService.id,
        permissions: perms,
      };

      if (assignType === "user") {
        payload.userId = selectedUserId;
      } else {
        payload.groupId = selectedGroupId;
      }

      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        showNotification("Service assignment saved successfully!");
        fetchServicesData();
        // Update activeService modal assignments list
        if (data.assignment) {
          setActiveService((prev) =>
            prev ? { ...prev, assignments: [...prev.assignments.filter(a => a.id !== data.assignment.id), data.assignment] } : null
          );
        }
      } else {
        showNotification(data.error || "Failed to assign", true);
      }
    } catch (err: any) {
      showNotification(err.message, true);
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Remove Assignment
  const handleRemoveAssignment = async (assignmentId: string) => {
    try {
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "removeAssignment", assignmentId }),
      });

      if (res.ok) {
        showNotification("Assignment removed.");
        if (activeService) {
          setActiveService({
            ...activeService,
            assignments: activeService.assignments.filter((a) => a.id !== assignmentId),
          });
        }
        fetchServicesData();
      } else {
        const data = await res.json();
        showNotification(data.error || "Failed to remove assignment", true);
      }
    } catch (err: any) {
      showNotification(err.message, true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-accent animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading RE-Services CMS...</p>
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
          RE-Services configuration, reordering, role assignments, and permission controls are restricted exclusively to Super Administrators.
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
            <Sparkles className="w-3.5 h-3.5" /> Super Admin Control
          </div>
          <h1 className="font-serif text-3xl font-bold text-primary">
            RE-Services Management &amp; Permissions CMS
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Configure core real estate services, reorder menu items, assign individual users or groups, and define granular role permissions.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition shadow-md flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Notifications */}
      {actionSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {actionError && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-2xl text-xs flex items-center gap-2 animate-in fade-in">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Services Table */}
      <div className="bg-white border border-line rounded-3xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-paper border-b border-line text-slate-600 font-mono uppercase text-[10px] tracking-wider">
                <th className="py-4 px-4 text-center w-16">Order</th>
                <th className="py-4 px-4">Service Name</th>
                <th className="py-4 px-4">Slug</th>
                <th className="py-4 px-4 text-center">Status</th>
                <th className="py-4 px-4 text-center">Home Menu</th>
                <th className="py-4 px-4">Assigned Team &amp; Perms</th>
                <th className="py-4 px-4 text-center">Requests</th>
                <th className="py-4 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {services.map((service, idx) => (
                <tr key={service.id} className="hover:bg-slate-50/70 transition">
                  
                  {/* Order & Reordering buttons */}
                  <td className="py-4 px-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="font-mono font-bold text-slate-700 w-5">{service.displayOrder}</span>
                      <div className="flex flex-col gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveOrder(idx, "up")}
                          className="p-1 hover:bg-slate-200 rounded text-slate-500 disabled:opacity-20"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === services.length - 1}
                          onClick={() => handleMoveOrder(idx, "down")}
                          className="p-1 hover:bg-slate-200 rounded text-slate-500 disabled:opacity-20"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </td>

                  {/* Name & Description */}
                  <td className="py-4 px-4 font-semibold text-primary">
                    <div>
                      <span className="text-sm font-serif font-bold">{service.name}</span>
                      {service.isSystem && (
                        <span className="ml-2 px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-mono">
                          CORE
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 font-normal line-clamp-1 max-w-xs mt-0.5">
                      {service.description || "No description"}
                    </p>
                  </td>

                  {/* Slug */}
                  <td className="py-4 px-4 font-mono text-[11px] text-slate-500">
                    {service.slug}
                  </td>

                  {/* Active Toggle */}
                  <td className="py-4 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(service)}
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold font-mono transition uppercase ${
                        service.isActive
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                          : "bg-slate-100 text-slate-600 border border-slate-300"
                      }`}
                    >
                      {service.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>

                  {/* Show on Home Toggle */}
                  <td className="py-4 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => handleToggleHome(service)}
                      className={`p-1.5 rounded-xl border transition ${
                        service.showOnHome
                          ? "bg-accent/20 border-accent text-primary"
                          : "bg-paper border-line text-slate-400"
                      }`}
                      title={service.showOnHome ? "Visible on Home" : "Hidden from Home"}
                    >
                      {service.showOnHome ? <Eye className="w-4 h-4 text-accent" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </td>

                  {/* Assignments & Perms */}
                  <td className="py-4 px-4">
                    {service.assignments.length === 0 ? (
                      <span className="text-slate-400 italic text-[11px]">No officers assigned</span>
                    ) : (
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {service.assignments.map((a) => {
                          const label = a.user ? a.user.name : `Group: ${a.group?.name}`;
                          return (
                            <span
                              key={a.id}
                              className="inline-flex items-center gap-1 bg-paper border border-line px-2 py-0.5 rounded-lg text-[10px] font-medium text-slate-700"
                              title={`Permissions: ${Object.entries(a).filter(([k, v]) => k.startsWith("can") && v === true).map(([k]) => k).join(", ")}`}
                            >
                              {a.user ? <User className="w-3 h-3 text-accent" /> : <Users className="w-3 h-3 text-accent" />}
                              <span>{label}</span>
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </td>

                  {/* Requirements count */}
                  <td className="py-4 px-4 text-center">
                    <span className="font-mono font-bold bg-secondary px-2.5 py-1 rounded-full text-slate-700 border border-line">
                      {service.requirementsCount || 0}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openAssignModal(service)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-accent border border-line"
                        title="Manage Assignments & Permissions"
                      >
                        <ShieldCheck className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(service)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-accent border border-line"
                        title="Edit Service"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteService(service)}
                        className="p-1.5 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-600 border border-line"
                        title="Delete Service (Subject to Data Protection)"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* CREATE MODAL */}
      {/* ───────────────────────────────────────────────────────────── */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-line rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-2xl font-bold text-primary mb-1">Add New RE-Service</h3>
            <p className="text-xs text-slate-500 mb-6">Create a configurable service in the RE OneStopPage suite.</p>

            <form onSubmit={handleCreateService} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Service Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Property Valuation"
                  value={formName}
                  onChange={(e) => {
                    setFormName(e.target.value);
                    if (!formSlug) {
                      setFormSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, "_"));
                    }
                  }}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Unique Slug <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. property_valuation"
                  value={formSlug}
                  onChange={(e) => setFormSlug(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-primary font-mono focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Brief summary of what this real estate service provides..."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full p-3 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formDisplayOrder}
                    onChange={(e) => setFormDisplayOrder(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2 pt-4">
                  <label className="flex items-center gap-2 cursor-pointer font-bold text-primary">
                    <input
                      type="checkbox"
                      checked={formIsActive}
                      onChange={(e) => setFormIsActive(e.target.checked)}
                      className="rounded accent-accent"
                    />
                    <span>Active Status</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer font-bold text-primary">
                    <input
                      type="checkbox"
                      checked={formShowOnHome}
                      onChange={(e) => setFormShowOnHome(e.target.checked)}
                      className="rounded accent-accent"
                    />
                    <span>Show on Home Menu</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-5 py-2 rounded-full border border-line font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 rounded-full bg-accent hover:bg-accent-hover text-primary font-bold uppercase tracking-wider disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Create Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* EDIT MODAL */}
      {/* ───────────────────────────────────────────────────────────── */}
      {isEditModalOpen && activeService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-line rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-2xl font-bold text-primary mb-1">Edit RE-Service</h3>
            <p className="text-xs text-slate-500 mb-6">Modify configuration for {activeService.name}.</p>

            <form onSubmit={handleEditService} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Service Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Unique Slug <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formSlug}
                  onChange={(e) => setFormSlug(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-primary font-mono focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full p-3 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formDisplayOrder}
                    onChange={(e) => setFormDisplayOrder(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="space-y-2 pt-4">
                  <label className="flex items-center gap-2 cursor-pointer font-bold text-primary">
                    <input
                      type="checkbox"
                      checked={formIsActive}
                      onChange={(e) => setFormIsActive(e.target.checked)}
                      className="rounded accent-accent"
                    />
                    <span>Active Status</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer font-bold text-primary">
                    <input
                      type="checkbox"
                      checked={formShowOnHome}
                      onChange={(e) => setFormShowOnHome(e.target.checked)}
                      className="rounded accent-accent"
                    />
                    <span>Show on Home Menu</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-5 py-2 rounded-full border border-line font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 rounded-full bg-accent hover:bg-accent-hover text-primary font-bold uppercase tracking-wider disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Update Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* ASSIGNMENTS & 7 GRANULAR PERMISSIONS MODAL */}
      {/* ───────────────────────────────────────────────────────────── */}
      {isAssignModalOpen && activeService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-line rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar">
            <button
              onClick={() => setIsAssignModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="mb-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold">Permissions Control</span>
              <h3 className="font-serif text-2xl font-bold text-primary mt-0.5">
                Manage Roles for {activeService.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Assign individual team members or entire user groups with 7 granular permissions.
              </p>
            </div>

            {/* Current Assignments List */}
            <div className="space-y-3 mb-6">
              <h4 className="font-bold text-primary uppercase text-[10px] tracking-wider">
                Currently Assigned ({activeService.assignments.length})
              </h4>
              {activeService.assignments.length === 0 ? (
                <p className="text-xs text-slate-400 italic bg-paper p-3 rounded-xl border border-line">
                  No users or groups assigned to this service yet.
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {activeService.assignments.map((a) => (
                    <div
                      key={a.id}
                      className="bg-paper border border-line rounded-xl p-3 flex items-center justify-between text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          {a.user ? <User className="w-4 h-4 text-accent" /> : <Users className="w-4 h-4 text-accent" />}
                          <span className="font-bold text-primary">
                            {a.user ? `${a.user.name} (${a.user.email})` : `Group: ${a.group?.name}`}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 text-[10px]">
                          {a.canView && <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded">View</span>}
                          {a.canCreate && <span className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">Create</span>}
                          {a.canEdit && <span className="bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded">Edit</span>}
                          {a.canUpdate && <span className="bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded">Update</span>}
                          {a.canDelete && <span className="bg-red-50 text-red-700 px-1.5 py-0.5 rounded">Delete</span>}
                          {a.canPublish && <span className="bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded">Publish</span>}
                          {a.canRespondEmail && <span className="bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded">Email</span>}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveAssignment(a.id)}
                        className="p-1 text-slate-400 hover:text-red-600 transition"
                        title="Remove Assignment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* New Assignment Form */}
            <form onSubmit={handleSaveAssignment} className="space-y-4 pt-4 border-t border-line text-xs">
              <h4 className="font-bold text-primary uppercase text-[10px] tracking-wider">
                Assign User or Group
              </h4>

              {/* Type Switcher */}
              <div className="flex gap-4">
                <label className="flex items-center gap-1.5 cursor-pointer font-bold text-primary">
                  <input
                    type="radio"
                    name="assignType"
                    checked={assignType === "user"}
                    onChange={() => setAssignType("user")}
                    className="accent-accent"
                  />
                  <span>Individual User</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer font-bold text-primary">
                  <input
                    type="radio"
                    name="assignType"
                    checked={assignType === "group"}
                    onChange={() => setAssignType("group")}
                    className="accent-accent"
                  />
                  <span>User Group</span>
                </label>
              </div>

              {/* Selector */}
              {assignType === "user" ? (
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-600 mb-1">
                    Select User
                  </label>
                  <select
                    value={selectedUserId}
                    onChange={(e) => setSelectedUserId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-primary text-xs"
                  >
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.email}) — Role: {u.role}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-600 mb-1">
                    Select User Group
                  </label>
                  <select
                    value={selectedGroupId}
                    onChange={(e) => setSelectedGroupId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-primary text-xs"
                  >
                    {groups.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.name} ({g._count?.members || 0} members)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* 7 Granular Permission Checkboxes */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-600 mb-2">
                  7 Granular Permissions
                </label>
                <div className="grid grid-cols-2 gap-2.5 bg-paper p-4 rounded-2xl border border-line">
                  {[
                    { key: "canView", label: "View (canView)", desc: "Access and inspect records" },
                    { key: "canCreate", label: "Create (canCreate)", desc: "Add new service items" },
                    { key: "canEdit", label: "Edit (canEdit)", desc: "Modify property/item details" },
                    { key: "canUpdate", label: "Update (canUpdate)", desc: "Update status & notes" },
                    { key: "canDelete", label: "Delete (canDelete)", desc: "Remove items or requests" },
                    { key: "canPublish", label: "Publish (canPublish)", desc: "Make visible publicly" },
                    { key: "canRespondEmail", label: "Respond Email", desc: "Send direct inquiry replies" },
                  ].map((p) => {
                    const isChecked = (perms as any)[p.key];
                    return (
                      <label key={p.key} className="flex items-start gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => setPerms({ ...perms, [p.key]: e.target.checked })}
                          className="mt-0.5 rounded accent-accent"
                        />
                        <div>
                          <p className="font-bold text-primary text-[11px]">{p.label}</p>
                          <p className="text-[10px] text-slate-400">{p.desc}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAssignModalOpen(false)}
                  className="px-5 py-2 rounded-full border border-line font-bold text-slate-600 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2 rounded-full bg-accent hover:bg-accent-hover text-primary font-bold uppercase tracking-wider disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Save Assignment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
