import { AnalyticsCharts } from "@/components/admin/analytics/analytics-charts"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">Métricas detalladas y análisis del uso del sistema Tutor IA</p>
      </div>

      <AnalyticsCharts />
    </div>
  )
}
