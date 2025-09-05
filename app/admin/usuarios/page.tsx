import { UsersManagement } from "@/components/admin/users/users-management"

export default function UsuariosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gestión de Usuarios y Roles</h1>
        <p className="text-muted-foreground">Administra usuarios del sistema y asigna roles y permisos</p>
      </div>

      <UsersManagement />
    </div>
  )
}
