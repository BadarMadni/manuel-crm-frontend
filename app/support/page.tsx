"use client"

import { useEffect, useState, useCallback } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import Button from "@/components/ui/Button"
import ConfirmDialog from "@/components/ui/ConfirmDialog"
import EmptyState from "@/components/ui/EmptyState"
import { api } from "@/lib/api"
import { formatDate, daysUntil } from "@/lib/utils"
import { SupportPeriod } from "@/types"
import StatCard from "@/components/ui/StatCard"
import { ShieldCheck, ShieldOff, ShieldAlert, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const FILTERS = [
  { value: "", label: "All" },
  { value: "active", label: "Active" },
  { value: "expiring", label: "Expiring Soon" },
  { value: "expired", label: "Expired" },
]

export default function SupportPage() {
  const [periods, setPeriods] = useState<SupportPeriod[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("")
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const params: Record<string, string> = {}
      if (filter) params.filter = filter
      const data = await api.support.list(params) as SupportPeriod[]
      setPeriods(data)
    } finally { setLoading(false) }
  }, [filter])

  useEffect(() => { load() }, [load])

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try { await api.support.delete(deleteId); setDeleteId(null); load() }
    finally { setDeleting(false) }
  }

  const getStatusInfo = (sp: SupportPeriod) => {
    const days = sp.daysRemaining ?? daysUntil(sp.endDate)
    if (days < 0) return { label: "Expired", color: "text-red-600", bg: "bg-red-50", icon: ShieldOff, badge: "bg-red-100 text-red-700" }
    if (days <= 7) return { label: `${days}d left`, color: "text-amber-600", bg: "bg-amber-50", icon: ShieldAlert, badge: "bg-amber-100 text-amber-700" }
    return { label: `${days}d left`, color: "text-green-600", bg: "bg-green-50", icon: ShieldCheck, badge: "bg-green-100 text-green-700" }
  }

  const stats = {
    active: periods.filter((p) => (p.daysRemaining ?? daysUntil(p.endDate)) > 0).length,
    expiring: periods.filter((p) => { const d = p.daysRemaining ?? daysUntil(p.endDate); return d >= 0 && d <= 7 }).length,
    expired: periods.filter((p) => (p.daysRemaining ?? daysUntil(p.endDate)) < 0).length,
  }

  return (
    <DashboardLayout title="Support Periods">
      <div className="space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Active" value={stats.active} icon={ShieldCheck} gradient="linear-gradient(135deg,#10b981,#059669)" index={0} />
          <StatCard label="Expiring Soon" value={stats.expiring} icon={ShieldAlert} gradient="linear-gradient(135deg,#f59e0b,#d97706)" index={1} />
          <StatCard label="Expired" value={stats.expired} icon={ShieldOff} gradient="linear-gradient(135deg,#f43f5e,#e11d48)" index={2} />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                filter === f.value
                  ? "text-white shadow-sm"
                  : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"
              )}
              style={filter === f.value ? { background: "linear-gradient(135deg, #6366f1, #8b5cf6)" } : {}}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* List */}
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-7 h-7 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : periods.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <EmptyState icon={ShieldCheck} title="No support periods" description="Support periods are auto-created when a project is marked as Delivered" />
          </div>
        ) : (
          <div className="space-y-3">
            {periods.map((sp, i) => {
              const status = getStatusInfo(sp)
              const Icon = status.icon
              const project = sp.project as any
              return (
                <div key={sp.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 animate-fade-in-up opacity-0 hover:shadow-md transition-shadow" style={{ animationDelay: `${i * 0.04}s`, animationFillMode: "forwards" }}>
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-4">
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0", status.bg)}>
                        <Icon size={22} className={status.color} />
                      </div>
                      <div>
                        <h3 className="text-slate-800 font-semibold text-sm">{project?.title || "Unknown Project"}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{project?.client?.name}</p>
                        <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                          <span className="flex items-center gap-1 text-xs text-slate-500">
                            <Clock size={11} />
                            {formatDate(sp.startDate)} — {formatDate(sp.endDate)}
                          </span>
                          {project?.developers?.map((d: any) => (
                            <span key={d.id} className="text-xs text-slate-400">
                              Dev: {d.developer?.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={cn("px-3 py-1 rounded-full text-xs font-semibold", status.badge)}>
                        {status.label}
                      </span>
                      <button onClick={() => setDeleteId(sp.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
                        <ShieldOff size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting} confirmLabel="Remove" message="Remove this support period?" />
    </DashboardLayout>
  )
}
