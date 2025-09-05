"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import { Download } from "lucide-react"

const dailyQuestionsData = [
  { date: "2024-08-29", questions: 1200 },
  { date: "2024-08-30", questions: 1350 },
  { date: "2024-08-31", questions: 1100 },
  { date: "2024-09-01", questions: 1400 },
  { date: "2024-09-02", questions: 1600 },
  { date: "2024-09-03", questions: 800 },
  { date: "2024-09-04", questions: 600 },
  { date: "2024-09-05", questions: 1247 },
]

const topCoursesData = [
  { course: "Anatomía I", usage: 450 },
  { course: "Fisiología", usage: 380 },
  { course: "Bioquímica", usage: 320 },
  { course: "Semiología", usage: 290 },
  { course: "Farmacología", usage: 250 },
]

const documentsData = [
  { document: "Anatomía del Sistema Nervioso.pdf", consultations: 245 },
  { document: "Fisiología Cardiovascular.pdf", consultations: 198 },
  { document: "Bioquímica Metabólica.pdf", consultations: 167 },
  { document: "Guía de Laboratorio.pdf", consultations: 134 },
  { document: "Semiología Clínica.pdf", consultations: 112 },
]

const ratingsData = [
  { rating: "5 estrellas", count: 450, percentage: 45 },
  { rating: "4 estrellas", count: 300, percentage: 30 },
  { rating: "3 estrellas", count: 150, percentage: 15 },
  { rating: "2 estrellas", count: 70, percentage: 7 },
  { rating: "1 estrella", count: 30, percentage: 3 },
]

const costsData = [
  { course: "Anatomía I", tokens: 125000, cost: 45.5 },
  { course: "Fisiología", tokens: 98000, cost: 35.2 },
  { course: "Bioquímica", tokens: 87000, cost: 31.8 },
  { course: "Semiología", tokens: 76000, cost: 28.4 },
  { course: "Farmacología", tokens: 65000, cost: 24.1 },
]

const responseTimeData = [
  { hour: "00:00", avgTime: 2.1 },
  { hour: "06:00", avgTime: 1.8 },
  { hour: "12:00", avgTime: 2.5 },
  { hour: "18:00", avgTime: 3.2 },
  { hour: "24:00", avgTime: 2.0 },
]

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
]

export function AnalyticsCharts() {
  const handleExportCSV = (chartName: string) => {
    console.log(`Exporting ${chartName} data to CSV`)
  }

  return (
    <div className="space-y-6">
      {/* Export Button */}
      <div className="flex justify-end">
        <Button onClick={() => handleExportCSV("all")} className="bg-red-800 hover:bg-red-900">
          <Download className="mr-2 h-4 w-4" />
          Exportar Todos los Datos (CSV)
        </Button>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Questions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Preguntas por Día</CardTitle>
            <Button variant="outline" size="sm" onClick={() => handleExportCSV("daily-questions")}>
              <Download className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyQuestionsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="questions"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-1))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Courses */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Top Cursos por Uso</CardTitle>
            <Button variant="outline" size="sm" onClick={() => handleExportCSV("top-courses")}>
              <Download className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCoursesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="course" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="usage" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Most Consulted Documents */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Documentos Más Consultados</CardTitle>
            <Button variant="outline" size="sm" onClick={() => handleExportCSV("documents")}>
              <Download className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={documentsData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="document" type="category" width={120} />
                <Tooltip />
                <Bar dataKey="consultations" fill="hsl(var(--chart-3))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Rating Distribution */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Distribución de Calificaciones</CardTitle>
            <Button variant="outline" size="sm" onClick={() => handleExportCSV("ratings")}>
              <Download className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ratingsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ rating, percentage }) => `${rating}: ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {ratingsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Costs by Course */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Costos/Tokens por Curso</CardTitle>
            <Button variant="outline" size="sm" onClick={() => handleExportCSV("costs")}>
              <Download className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={costsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="course" />
                <YAxis />
                <Tooltip
                  formatter={(value, name) => [
                    name === "cost" ? `$${value}` : `${value.toLocaleString()} tokens`,
                    name === "cost" ? "Costo" : "Tokens",
                  ]}
                />
                <Bar dataKey="cost" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Response Time */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Tiempo Medio de Respuesta</CardTitle>
            <Button variant="outline" size="sm" onClick={() => handleExportCSV("response-time")}>
              <Download className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}s`, "Tiempo promedio"]} />
                <Area
                  type="monotone"
                  dataKey="avgTime"
                  stroke="hsl(var(--chart-5))"
                  fill="hsl(var(--chart-5))"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
