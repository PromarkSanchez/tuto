"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

const roles = [
  {
    id: "admin",
    name: "Administrador",
    description: "Acceso completo al sistema",
    permissions: [
      "Crear y editar chatbots",
      "Gestionar documentos",
      "Ver todas las conversaciones",
      "Exportar datos",
      "Configurar parámetros de IA",
      "Gestionar usuarios y roles",
      "Acceder a configuración del sistema",
      "Ver auditoría completa",
    ],
  },
  {
    id: "reviewer",
    name: "Revisor",
    description: "Acceso de solo lectura con capacidades limitadas",
    permissions: [
      "Ver chatbots existentes",
      "Ver conversaciones (solo lectura)",
      "Ver métricas y analytics",
      "Exportar reportes básicos",
      "Ver documentos vinculados",
    ],
  },
]

export function RolesTab() {
  return (
    <div className="space-y-6">
      {roles.map((role) => (
        <Card key={role.id}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <span>{role.name}</span>
                  <Badge variant={role.id === "admin" ? "default" : "secondary"}>{role.id}</Badge>
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Label className="text-sm font-medium">Permisos incluidos:</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {role.permissions.map((permission, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Switch checked={true} disabled />
                    <span className="text-sm">{permission}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader>
          <CardTitle>Configuración de Permisos Personalizados</CardTitle>
          <p className="text-sm text-muted-foreground">
            Próximamente: Capacidad para crear roles personalizados con permisos específicos
          </p>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <p>Esta funcionalidad estará disponible en una futura actualización</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
