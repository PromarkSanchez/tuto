"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Download, Shield, Trash2, Bot, User } from "lucide-react"

interface Message {
  id: string
  sender: "student" | "bot"
  content: string
  timestamp: string
}

interface ConversationTranscriptProps {
  conversationId: string
}

const mockMessages: Message[] = [
  {
    id: "msg_001",
    sender: "student",
    content: "Hola, tengo una pregunta sobre el sistema nervioso central",
    timestamp: "14:30:15",
  },
  {
    id: "msg_002",
    sender: "bot",
    content:
      "¡Hola! Estaré encantado de ayudarte con el sistema nervioso central. ¿Qué aspecto específico te gustaría que explique?",
    timestamp: "14:30:18",
  },
  {
    id: "msg_003",
    sender: "student",
    content: "¿Podrías explicarme qué son las meninges y cuáles son sus funciones?",
    timestamp: "14:31:22",
  },
  {
    id: "msg_004",
    sender: "bot",
    content:
      "Las meninges son tres capas de tejido conectivo que envuelven y protegen el sistema nervioso central (cerebro y médula espinal). Estas capas son:\n\n1. **Duramadre**: La capa más externa y resistente\n2. **Aracnoides**: La capa media, con aspecto de telaraña\n3. **Piamadre**: La capa más interna y delicada\n\nSus principales funciones incluyen:\n- Protección física del tejido nervioso\n- Mantenimiento del líquido cefalorraquídeo\n- Soporte estructural",
    timestamp: "14:31:25",
  },
  {
    id: "msg_005",
    sender: "student",
    content: "Perfecto, ¿y qué pasa si hay una inflamación en las meninges?",
    timestamp: "14:33:10",
  },
  {
    id: "msg_006",
    sender: "bot",
    content:
      "La inflamación de las meninges se llama **meningitis**. Es una condición médica seria que puede ser causada por:\n\n- Infecciones bacterianas\n- Infecciones virales\n- Infecciones fúngicas\n- Causas no infecciosas (autoinmunes, medicamentos)\n\nLos síntomas típicos incluyen dolor de cabeza severo, rigidez del cuello, fiebre, y sensibilidad a la luz. Es una emergencia médica que requiere atención inmediata.",
    timestamp: "14:33:13",
  },
  {
    id: "msg_007",
    sender: "student",
    content: "Gracias por la explicación detallada sobre las meninges. Ha sido muy útil para entender mejor el tema.",
    timestamp: "14:35:45",
  },
  {
    id: "msg_008",
    sender: "bot",
    content:
      "¡Me alegra haber podido ayudarte! Si tienes más preguntas sobre neuroanatomía o cualquier otro tema de anatomía, no dudes en preguntar. ¡Que tengas un buen estudio!",
    timestamp: "14:35:48",
  },
]

export function ConversationTranscript({ conversationId }: ConversationTranscriptProps) {
  const [messages] = useState<Message[]>(mockMessages)

  const handleExportPDF = () => {
    console.log("Exporting conversation to PDF:", conversationId)
  }

  const handleExportCSV = () => {
    console.log("Exporting conversation to CSV:", conversationId)
  }

  const handleAnonymize = () => {
    console.log("Anonymizing PII in conversation:", conversationId)
  }

  const handleDelete = () => {
    console.log("Deleting conversation:", conversationId)
  }

  return (
    <div className="space-y-4 mt-6">
      {/* Conversation Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Información de la Conversación</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">ID:</span> {conversationId}
            </div>
            <div>
              <span className="font-medium">Estudiante:</span> EST_4A7B
            </div>
            <div>
              <span className="font-medium">Curso:</span> <Badge variant="outline">Anatomía I</Badge>
            </div>
            <div>
              <span className="font-medium">Duración:</span> 12 minutos
            </div>
            <div>
              <span className="font-medium">Mensajes:</span> {messages.length}
            </div>
            <div>
              <span className="font-medium">Calificación:</span> ⭐⭐⭐⭐⭐ (5/5)
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2">
        <Button onClick={handleExportPDF} variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Exportar PDF
        </Button>
        <Button onClick={handleExportCSV} variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Exportar CSV
        </Button>
        <Button onClick={handleAnonymize} variant="outline" size="sm">
          <Shield className="mr-2 h-4 w-4" />
          Anonimizar PII
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
              <Trash2 className="mr-2 h-4 w-4" />
              Eliminar
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Eliminar conversación?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción no se puede deshacer. La conversación será eliminada permanentemente del sistema.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
                Eliminar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <Separator />

      {/* Messages */}
      <div className="space-y-4 max-h-[500px] overflow-y-auto">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "student" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.sender === "student" ? "bg-red-100 text-red-900" : "bg-gray-100 text-gray-900"
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                {message.sender === "student" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                <span className="text-xs font-medium">{message.sender === "student" ? "Estudiante" : "Tutor IA"}</span>
                <span className="text-xs text-muted-foreground">{message.timestamp}</span>
              </div>
              <div className="whitespace-pre-wrap text-sm">{message.content}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
