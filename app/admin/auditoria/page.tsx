import { AuditLog } from "@/components/admin/audit/audit-log"

export default function AuditoriaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Registro de Auditoría</h1>
        <p className="text-muted-foreground">Historial completo de eventos y acciones realizadas en el sistema</p>
      </div>

      <AuditLog />
    </div>
  )
}
