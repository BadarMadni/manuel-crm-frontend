import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface StatCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  gradient?: string
  sub?: string
  className?: string
  index?: number
  // legacy — ignored
  iconColor?: string
  iconBg?: string
  borderColor?: string
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  gradient = "linear-gradient(135deg, #6366f1, #8b5cf6)",
  sub,
  className,
  index = 0,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-5 shadow-lg animate-fade-in-up opacity-0",
        className
      )}
      style={{
        background: gradient,
        animationDelay: `${index * 0.05}s`,
        animationFillMode: "forwards",
      }}
    >
      {/* Shine overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />

      {/* Decorative ring — top right, subtle */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full border border-white/20 pointer-events-none" />
      <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full border border-white/10 pointer-events-none" />

      {/* Icon badge */}
      <div className="relative w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4">
        <Icon size={18} className="text-white" />
      </div>

      {/* Value */}
      <p className="relative text-2xl font-bold text-white leading-none truncate">{value}</p>
      <p className="relative text-xs text-white/70 mt-1.5 font-medium">{label}</p>
      {sub && <p className="relative text-xs text-white/50 mt-0.5">{sub}</p>}
    </div>
  )
}
