"use client"

import { useState } from "react"
import Sidebar from "./Sidebar"
import Header from "./Header"
import BottomNav from "./BottomNav"

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen flex overflow-x-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-64 min-w-0 overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} title={title} />
        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden pb-24 lg:pb-6">
          {children}
        </main>
      </div>

      <BottomNav />
    </div>
  )
}
