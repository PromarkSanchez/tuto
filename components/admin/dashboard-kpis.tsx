import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, GraduationCap, MessageCircle, Star, FileText, DollarSign } from "lucide-react"

const kpis = [
  {
    title: "Chatbots Activos",
    value: "24",
    change: "+2 este mes",
    icon: Bot,
    color: "text-blue-600",
  },
  {
    title: "Cursos con IA",
    value: "18",
    change: "+3 este mes",
    icon: GraduationCap,
    color: "text-green-600",
  },
  {
    title: "Preguntas/día",
    value: "1,247",
    change: "+12% vs ayer",
    icon: MessageCircle,
    color: "text-purple-600",
  },
  {
    title: "Calificación Promedio",
    value: "4.6",
    change: "⭐⭐⭐⭐⭐",
    icon: Star,
    color: "text-yellow-600",
  },
  {
    title: "Docs Indexados",
    value: "2,847",
    change: "+156 esta semana",
    icon: FileText,
    color: "text-indigo-600",
  },
  {
    title: "Tokens/Costo",
    value: "$247",
    change: "Este mes",
    icon: DollarSign,
    color: "text-red-600",
  },
]

export function DashboardKPIs() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {kpis.map((kpi) => {
        const Icon = kpi.icon
        return (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
              <Icon className={`h-5 w-5 ${kpi.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{kpi.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{kpi.change}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
