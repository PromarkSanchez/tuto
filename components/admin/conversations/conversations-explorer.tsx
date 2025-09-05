"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Search, Calendar, Star, Eye } from "lucide-react"
import { ConversationTranscript } from "./conversation-transcript"

interface Conversation {
  id: string
  studentId: string
  course: string
  startTime: string
  duration: string
  messageCount: number
  rating: number | null
  topics: string[]
  lastMessage: string
}

const mockConversations: Conversation[] = [
  {
    id: "conv_001",
    studentId: "EST_4A7B",
    course: "Anatomía I",
    startTime: "2024-09-05 14:30",
    duration: "12 min",
    messageCount: 8,
    rating: 5,
    topics: ["Sistema Nervioso", "Neuroanatomía", "Cerebro"],
    lastMessage: "Gracias por la explicación detallada sobre las meninges",
  },
  {
    id: "conv_002",
    studentId: "EST_9C2D",
    course: "Fisiología",
    startTime: "2024-09-05 13:15",
    duration: "8 min",
    messageCount: 6,
    rating: 4,
    topics: ["Cardiovascular", "Presión Arterial"],
    lastMessage: "¿Podrías explicar más sobre la regulación de la presión?",
  },
  {
    id: "conv_003",
    studentId: "EST_1E5F",
    course: "Bioquímica",
    startTime: "2024-09-05 11:45",
    duration: "15 min",
    messageCount: 12,
    rating: null,
    topics: ["Metabolismo", "Glucólisis", "Enzimas"],
    lastMessage: "Entiendo mejor el proceso de la glucólisis ahora",
  },
  {
    id: "conv_004",
    studentId: "EST_6G8H",
    course: "Anatomía I",
    startTime: "2024-09-05 10:20",
    duration: "6 min",
    messageCount: 4,
    rating: 3,
    topics: ["Huesos", "Esqueleto Axial"],
    lastMessage: "La respuesta no fue muy clara",
  },
]

export function ConversationsExplorer() {
  const [conversations] = useState<Conversation[]>(mockConversations)
  const [selectedCourse, setSelectedCourse] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRating, setSelectedRating] = useState("all")
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)

  const filteredConversations = conversations.filter((conv) => {
    const matchesCourse = selectedCourse === "all" || conv.course === selectedCourse
    const matchesSearch =
      conv.topics.some((topic) => topic.toLowerCase().includes(searchTerm.toLowerCase())) ||
      conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRating =
      selectedRating === "all" ||
      (selectedRating === "rated" && conv.rating !== null) ||
      (selectedRating === "unrated" && conv.rating === null) ||
      (selectedRating === "high" && conv.rating && conv.rating >= 4) ||
      (selectedRating === "low" && conv.rating && conv.rating <= 2)

    return matchesCourse && matchesSearch && matchesRating
  })

  const getRatingStars = (rating: number | null) => {
    if (rating === null) return <Badge variant="outline">Sin calificar</Badge>

    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
          />
        ))}
        <span className="ml-1 text-sm">{rating}</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros de Conversaciones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Buscar por tópico o mensaje</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  id="search"
                  placeholder="Palabras clave..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Curso</Label>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos los cursos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los cursos</SelectItem>
                  <SelectItem value="Anatomía I">Anatomía I</SelectItem>
                  <SelectItem value="Fisiología">Fisiología</SelectItem>
                  <SelectItem value="Bioquímica">Bioquímica</SelectItem>
                  <SelectItem value="Semiología">Semiología</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Calificación</Label>
              <Select value={selectedRating} onValueChange={setSelectedRating}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas las calificaciones" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="rated">Con calificación</SelectItem>
                  <SelectItem value="unrated">Sin calificar</SelectItem>
                  <SelectItem value="high">Alta (4-5 estrellas)</SelectItem>
                  <SelectItem value="low">Baja (1-2 estrellas)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Fecha</Label>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <Input type="date" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Conversations Table */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Conversaciones ({filteredConversations.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID Estudiante</TableHead>
                <TableHead>Curso</TableHead>
                <TableHead>Inicio</TableHead>
                <TableHead>Duración</TableHead>
                <TableHead>Mensajes</TableHead>
                <TableHead>Calificación</TableHead>
                <TableHead>Tópicos</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredConversations.map((conv) => (
                <TableRow key={conv.id}>
                  <TableCell className="font-mono text-sm">{conv.studentId}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{conv.course}</Badge>
                  </TableCell>
                  <TableCell>{conv.startTime}</TableCell>
                  <TableCell>{conv.duration}</TableCell>
                  <TableCell>{conv.messageCount}</TableCell>
                  <TableCell>{getRatingStars(conv.rating)}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {conv.topics.slice(0, 2).map((topic, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                      {conv.topics.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{conv.topics.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedConversation(conv.id)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </SheetTrigger>
                      <SheetContent className="w-[600px] sm:w-[800px]">
                        <SheetHeader>
                          <SheetTitle>Conversación {conv.id}</SheetTitle>
                        </SheetHeader>
                        <ConversationTranscript conversationId={conv.id} />
                      </SheetContent>
                    </Sheet>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
