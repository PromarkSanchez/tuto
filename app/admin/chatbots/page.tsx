import { ChatbotsTable } from "@/components/admin/chatbots/chatbots-table"
import { ChatbotsFilters } from "@/components/admin/chatbots/chatbots-filters"
import { CreateChatbotButton } from "@/components/admin/chatbots/create-chatbot-button"

export default function ChatbotsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Chatbots por Curso</h1>
          <p className="text-muted-foreground">Gestiona los chatbots de IA para cada curso</p>
        </div>
        <CreateChatbotButton />
      </div>

      <ChatbotsFilters />
      <ChatbotsTable />
    </div>
  )
}
