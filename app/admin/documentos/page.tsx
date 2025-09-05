import { DocumentsTabs } from "@/components/admin/documents/documents-tabs"

export default function DocumentosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gestión de Documentos</h1>
        <p className="text-muted-foreground">Administra documentos PDF y contenido de Blackboard para los chatbots</p>
      </div>

      <DocumentsTabs />
    </div>
  )
}
