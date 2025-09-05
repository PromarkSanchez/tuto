import { ConfigurationTabs } from "@/components/admin/configuration/configuration-tabs"

export default function ConfiguracionPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Configuración del Sistema</h1>
        <p className="text-muted-foreground">
          Gestiona conectores, políticas y configuraciones generales del sistema Tutor IA
        </p>
      </div>

      <ConfigurationTabs />
    </div>
  )
}
