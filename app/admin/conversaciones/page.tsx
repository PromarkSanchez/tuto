import { ConversationsExplorer } from "@/components/admin/conversations/conversations-explorer"

export default function ConversacionesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Conversaciones</h1>
        <p className="text-muted-foreground">
          Explora y analiza las conversaciones de los estudiantes con los chatbots
        </p>
      </div>

      <ConversationsExplorer />
    </div>
  )
}
