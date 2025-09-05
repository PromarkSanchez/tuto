"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Star, MoreHorizontal, Eye, EyeOff, Reply, Flag } from "lucide-react"

interface Comment {
  id: string
  studentId: string
  course: string
  rating: number
  comment: string
  date: string
  status: "visible" | "hidden" | "flagged"
  hasResponse: boolean
}

const mockComments: Comment[] = [
  {
    id: "comment_001",
    studentId: "EST_4A7B",
    course: "Anatomía I",
    rating: 5,
    comment:
      "Excelente explicación sobre el sistema nervioso, muy detallada y fácil de entender. El chatbot respondió todas mis dudas de manera clara.",
    date: "2024-09-05",
    status: "visible",
    hasResponse: false,
  },
  {
    id: "comment_002",
    studentId: "EST_9C2D",
    course: "Fisiología",
    rating: 2,
    comment:
      "La respuesta sobre la presión arterial no fue muy clara. Necesito más ejemplos prácticos para entender mejor el tema.",
    date: "2024-09-04",
    status: "visible",
    hasResponse: true,
  },
  {
    id: "comment_003",
    studentId: "EST_1E5F",
    course: "Bioquímica",
    rating: 4,
    comment: "Buena información sobre metabolismo, pero podría ser más específica en algunos puntos técnicos.",
    date: "2024-09-03",
    status: "flagged",
    hasResponse: false,
  },
]

export function RatingsModeration() {
  const [comments, setComments] = useState<Comment[]>(mockComments)
  const [selectedComment, setSelectedComment] = useState<string | null>(null)
  const [responseText, setResponseText] = useState("")

  const getRatingStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
          />
        ))}
      </div>
    )
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "visible":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Visible</Badge>
      case "hidden":
        return <Badge variant="secondary">Oculto</Badge>
      case "flagged":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Marcado</Badge>
      default:
        return null
    }
  }

  const handleToggleVisibility = (commentId: string) => {
    setComments((prev) =>
      prev.map((comment) =>
        comment.id === commentId
          ? { ...comment, status: comment.status === "visible" ? "hidden" : "visible" }
          : comment,
      ),
    )
  }

  const handleFlag = (commentId: string) => {
    setComments((prev) =>
      prev.map((comment) => (comment.id === commentId ? { ...comment, status: "flagged" } : comment)),
    )
  }

  const handleResponse = (commentId: string) => {
    if (responseText.trim()) {
      console.log(`Responding to comment ${commentId}:`, responseText)
      setComments((prev) =>
        prev.map((comment) => (comment.id === commentId ? { ...comment, hasResponse: true } : comment)),
      )
      setResponseText("")
      setSelectedComment(null)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Moderación de Comentarios</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Estudiante</TableHead>
              <TableHead>Curso</TableHead>
              <TableHead>Calificación</TableHead>
              <TableHead>Comentario</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Respuesta</TableHead>
              <TableHead>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {comments.map((comment) => (
              <>
                <TableRow key={comment.id}>
                  <TableCell className="font-mono text-sm">{comment.studentId}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{comment.course}</Badge>
                  </TableCell>
                  <TableCell>{getRatingStars(comment.rating)}</TableCell>
                  <TableCell className="max-w-xs">
                    <p className="text-sm truncate" title={comment.comment}>
                      {comment.comment}
                    </p>
                  </TableCell>
                  <TableCell>{comment.date}</TableCell>
                  <TableCell>{getStatusBadge(comment.status)}</TableCell>
                  <TableCell>
                    {comment.hasResponse ? (
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Respondido</Badge>
                    ) : (
                      <Badge variant="outline">Sin respuesta</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleToggleVisibility(comment.id)}>
                          {comment.status === "visible" ? (
                            <>
                              <EyeOff className="mr-2 h-4 w-4" />
                              Ocultar
                            </>
                          ) : (
                            <>
                              <Eye className="mr-2 h-4 w-4" />
                              Mostrar
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSelectedComment(comment.id)}>
                          <Reply className="mr-2 h-4 w-4" />
                          Responder
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleFlag(comment.id)}>
                          <Flag className="mr-2 h-4 w-4" />
                          Marcar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>

                {/* Response Row */}
                {selectedComment === comment.id && (
                  <TableRow>
                    <TableCell colSpan={8} className="bg-muted/50">
                      <div className="space-y-3 p-4">
                        <div className="text-sm font-medium">Responder como Equipo Tutor IA:</div>
                        <Textarea
                          placeholder="Escribe tu respuesta al comentario del estudiante..."
                          value={responseText}
                          onChange={(e) => setResponseText(e.target.value)}
                          className="min-h-[100px]"
                        />
                        <div className="flex space-x-2">
                          <Button
                            onClick={() => handleResponse(comment.id)}
                            disabled={!responseText.trim()}
                            className="bg-red-800 hover:bg-red-900"
                          >
                            Enviar Respuesta
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => {
                              setSelectedComment(null)
                              setResponseText("")
                            }}
                          >
                            Cancelar
                          </Button>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
