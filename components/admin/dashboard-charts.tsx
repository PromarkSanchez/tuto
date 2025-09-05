"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

const dailyQuestionsData = [
  { day: "Lun", questions: 1200 },
  { day: "Mar", questions: 1350 },
  { day: "Mié", questions: 1100 },
  { day: "Jue", questions: 1400 },
  { day: "Vie", questions: 1600 },
  { day: "Sáb", questions: 800 },
  { day: "Dom", questions: 600 },
]

const topCoursesData = [
  { course: "Anatomía I", usage: 450 },
  { course: "Fisiología", usage: 380 },
  { course: "Bioquímica", usage: 320 },
  { course: "Semiología", usage: 290 },
  { course: "Farmacología", usage: 250 },
  { course: "Patología", usage: 220 },
  { course: "Microbiología", usage: 180 },
  { course: "Histología", usage: 160 },
  { course: "Embriología", usage: 140 },
  { course: "Genética", usage: 120 },
]

export function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Daily Questions Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Preguntas por Día</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyQuestionsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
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

      {/* Top Courses Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Top 10 Cursos por Uso</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topCoursesData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="course" type="category" width={80} />
              <Tooltip />
              <Bar dataKey="usage" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
