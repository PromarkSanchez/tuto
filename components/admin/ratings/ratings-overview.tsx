"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Star, TrendingUp, TrendingDown } from "lucide-react"

const ratingDistribution = [
  { stars: 5, count: 450, percentage: 45 },
  { stars: 4, count: 300, percentage: 30 },
  { stars: 3, count: 150, percentage: 15 },
  { stars: 2, count: 70, percentage: 7 },
  { stars: 1, count: 30, percentage: 3 },
]

const ratingTrendData = [
  { course: "Anatomía I", rating: 4.6, trend: "up" },
  { course: "Fisiología", rating: 4.8, trend: "up" },
  { course: "Bioquímica", rating: 4.3, trend: "down" },
  { course: "Semiología", rating: 4.7, trend: "up" },
  { course: "Farmacología", rating: 4.2, trend: "down" },
]

const topComments = {
  positive: [
    "Excelente explicación sobre el sistema nervioso, muy detallada y fácil de entender",
    "El chatbot me ayudó mucho con los conceptos de fisiología cardiovascular",
    "Respuestas rápidas y precisas, perfecto para estudiar",
  ],
  negative: [
    "La respuesta sobre bioquímica no fue muy clara",
    "Necesita más ejemplos prácticos en las explicaciones",
    "A veces las respuestas son demasiado técnicas",
  ],
}

export function RatingsOverview() {
  const averageRating = 4.5
  const totalRatings = 1000
  const npsScore = 72

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Rating Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen de Calificaciones</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold">{averageRating}</div>
            <div className="flex justify-center items-center space-x-1 mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${
                    star <= Math.floor(averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Basado en {totalRatings.toLocaleString()} calificaciones
            </p>
          </div>

          <div className="space-y-2">
            {ratingDistribution.map((rating) => (
              <div key={rating.stars} className="flex items-center space-x-2">
                <span className="text-sm w-8">{rating.stars}★</span>
                <Progress value={rating.percentage} className="flex-1" />
                <span className="text-sm text-muted-foreground w-12">{rating.count}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">NPS Score</span>
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{npsScore}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rating Trends by Course */}
      <Card>
        <CardHeader>
          <CardTitle>Tendencia por Curso</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {ratingTrendData.map((course) => (
              <div key={course.course} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{course.course}</p>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{course.rating}</span>
                  </div>
                </div>
                <div className="flex items-center">
                  {course.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Comments */}
      <Card>
        <CardHeader>
          <CardTitle>Comentarios Destacados</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium text-sm text-green-700 mb-2">Comentarios Positivos</h4>
            <div className="space-y-2">
              {topComments.positive.slice(0, 2).map((comment, index) => (
                <p key={index} className="text-xs text-muted-foreground bg-green-50 p-2 rounded">
                  "{comment}"
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm text-red-700 mb-2">Comentarios Negativos</h4>
            <div className="space-y-2">
              {topComments.negative.slice(0, 2).map((comment, index) => (
                <p key={index} className="text-xs text-muted-foreground bg-red-50 p-2 rounded">
                  "{comment}"
                </p>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
