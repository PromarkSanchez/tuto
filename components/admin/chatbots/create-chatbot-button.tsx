"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { CreateChatbotModal } from "./create-chatbot-modal"

export function CreateChatbotButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)} className="bg-red-800 hover:bg-red-900">
        <Plus className="mr-2 h-4 w-4" />
        Crear Chatbot
      </Button>
      <CreateChatbotModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}
