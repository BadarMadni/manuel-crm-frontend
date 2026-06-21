"use client"

import { useEffect, useState } from "react"
import DashboardLayout from "@/components/layout/DashboardLayout"
import StatCard from "@/components/ui/StatCard"
import Badge from "@/components/ui/Badge"
import { api } from "@/lib/api"
import { formatCurrency, formatDate, daysUntil } from "@/lib/utils"
import { DashboardData } from "@/types"
import {
  Users, UserCircle, Code2, FolderKanban,
  DollarSign, TrendingUp, Clock, AlertCircle,
  ShieldCheck, BarChart3,
} from "lucide-react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from "recharts"

const STATUS_COLORS: Record<string, string> = {
  ONGOING: "#6366f1",
  DELIVERED: "#10b981",
  COMPLETED: "#22c55e",
  PAUSED: "#f59e0b",
  CANCELLED: "#ef4444",
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.dashboard().then((d: any) => { setData(d); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const statusChartData = data
    ? Object.entries(data.projectsByStatus).map(([status, count]) => ({
        name: status.charAt(0) + status.slice(1).toLowerCase(),
        count,
        status,
      }))
    : []

  return (
    <DashboardLayout title="Dashboard">
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Stats Grid — row 1: counts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard label="Total Leads" value={data?.stats.totalLeads || 0} icon={Users} gradient="linear-gradient(135deg,#6366f1,#8b5cf6)" index={0} />
            <StatCard label="Clients" value={data?.stats.totalClients || 0} icon={UserCircle} gradient="linear-gradient(135deg,#a855f7,#7c3aed)" index={1} />
            <StatCard label="Developers" value={data?.stats.totalDevelopers || 0} icon={Code2} gradient="linear-gradient(135deg,#06b6d4,#0284c7)" index={2} />
            <StatCard label="Projects" value={data?.stats.totalProjects || 0} icon={FolderKanban} gradient="linear-gradient(135deg,#4f46e5,#6366f1)" index={3} />
          </div>

          {/* Stats Grid — row 2: financials */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <StatCard label="Total Received" value={formatCurrency(data?.stats.totalReceived || 0)} icon={DollarSign} gradient="linear-gradient(135deg,#10b981,#059669)" index={0} />
            <StatCard label="Net Profit" value={formatCurrency(data?.stats.totalProfit || 0)} icon={TrendingUp} gradient="linear-gradient(135deg,#34d399,#10b981)" index={1} />
            <StatCard label="Project Value" value={formatCurrency(data?.stats.totalValue || 0)} icon={BarChart3} gradient="linear-gradient(135deg,#6366f1,#8b5cf6)" index={2} />
            <StatCard label="Pending" value={formatCurrency(data?.stats.totalPending || 0)} icon={Clock} gradient="linear-gradient(135deg,#f59e0b,#d97706)" index={3} />
            <StatCard label="Dev Payments" value={formatCurrency(data?.stats.totalDevPaid || 0)} icon={AlertCircle} gradient="linear-gradient(135deg,#f43f5e,#e11d48)" index={4} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Projects by Status Chart */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 animate-fade-in-up opacity-0 stagger-1">
              <h2 className="text-slate-800 font-semibold text-sm mb-4">Projects by Status</h2>
              {statusChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={statusChartData} barSize={32}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: 12 }} />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                      {statusChartData.map((entry) => (
                        <Cell key={entry.status} fill={STATUS_COLORS[entry.status] || "#6366f1"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-48 flex items-center justify-center text-slate-400 text-sm">No project data yet</div>
              )}
            </div>

            {/* Active Support Periods */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 animate-fade-in-up opacity-0 stagger-2">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck size={16} className="text-indigo-500" />
                <h2 className="text-slate-800 font-semibold text-sm">Active Support Periods</h2>
              </div>
              {data?.activeSupportPeriods && data.activeSupportPeriods.length > 0 ? (
                <div className="space-y-3">
                  {data.activeSupportPeriods.map((sp: any) => {
                    const days = daysUntil(sp.endDate)
                    return (
                      <div key={sp.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-slate-700 truncate">{sp.project?.title}</p>
                          <p className="text-xs text-slate-400 truncate">{sp.project?.client?.name}</p>
                        </div>
                        <span className={`ml-3 text-xs font-medium px-2.5 py-1 rounded-full ${days <= 7 ? "bg-red-100 text-red-600" : days <= 14 ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"}`}>
                          {days}d left
                        </span>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-36 text-slate-400">
                  <ShieldCheck size={28} className="mb-2 opacity-40" />
                  <p className="text-sm">No active support periods</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Projects */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 animate-fade-in-up opacity-0 stagger-3">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="text-slate-800 font-semibold text-sm">Recent Projects</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    {["Project", "Client", "Status", "Value", "Date"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data?.recentProjects && data.recentProjects.length > 0 ? (
                    data.recentProjects.map((project: any) => (
                      <tr key={project.id} className="table-row-hover border-b border-slate-50 last:border-0">
                        <td className="px-5 py-3 text-sm font-medium text-slate-700">{project.title}</td>
                        <td className="px-5 py-3 text-sm text-slate-500">{project.client?.name}</td>
                        <td className="px-5 py-3"><Badge status={project.status} /></td>
                        <td className="px-5 py-3 text-sm font-medium text-slate-700">{formatCurrency(project.totalValue)}</td>
                        <td className="px-5 py-3 text-sm text-slate-400">{formatDate(project.createdAt)}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-5 py-10 text-center text-sm text-slate-400">No projects yet</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
