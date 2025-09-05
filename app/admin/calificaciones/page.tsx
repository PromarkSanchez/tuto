import { RatingsOverview } from "@/components/admin/ratings/ratings-overview"
import { RatingsModeration } from "@/components/admin/ratings/ratings-moderation"

export default function CalificacionesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Calificaciones y Feedback</h1>
        <p className="text-muted-foreground">Analiza las calificaciones de los estudiantes y modera comentarios</p>
      </div>

      <RatingsOverview />
      <RatingsModeration />
    </div>
  )
}
