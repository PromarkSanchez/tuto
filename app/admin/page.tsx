import { DashboardKPIs } from "@/components/admin/dashboard-kpis"
import { DashboardCharts } from "@/components/admin/dashboard-charts"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Resumen general del sistema Tutor IA - UPCH</p>
      </div>

      <DashboardKPIs />
      <DashboardCharts />
    </div>
  )
}
