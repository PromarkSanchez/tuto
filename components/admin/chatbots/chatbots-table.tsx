"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Edit, ExternalLink, Download, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const chatbots = [
  {
    id: 1,
    curso: "Anatomía I",
    categoria: "Mis cursos",
    programa: "Medicina Humana",
    periodo: "2024-1",
    docentes: ["Dr. García", "Dra. López"],
    rating: 4.6,
    vistas: 1200,
    ultimaActividad: "Hace 2 horas",
    estado: "activo",
  },
  {
    id: 2,
    curso: "Fisiología",
    categoria: "Mi malla curricular",
    programa: "Medicina Humana",
    periodo: "2024-1",
    docentes: ["Dr. Martínez"],
    rating: 4.8,
    vistas: 980,
    ultimaActividad: "Hace 1 hora",
    estado: "activo",
  },
  {
    id: 3,
    curso: "Bioquímica",
    categoria: "Mi malla curricular",
    programa: "Medicina Humana",
    periodo: "2024-1",
    docentes: ["Dra. Rodríguez", "Dr. Silva"],
    rating: 4.3,
    vistas: 756,
    ultimaActividad: "Hace 30 min",
    estado: "activo",
  },
  {
    id: 4,
    curso: "Semiología",
    categoria: "Otros",
    programa: "Medicina Humana",
    periodo: "2024-1",
    docentes: ["Dr. Herrera"],
    rating: 4.7,
    vistas: 1100,
    ultimaActividad: "Hace 15 min",
    estado: "configurando",
  },
]

const getStatusBadge = (estado: string) => {
  switch (estado) {
    case "activo":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Activo</Badge>
    case "inactivo":
      return <Badge variant="secondary">Inactivo</Badge>
    case "configurando":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Configurando</Badge>
    default:
      return <Badge variant="outline">{estado}</Badge>
  }
}

const getCategoryBadge = (categoria: string) => {
  switch (categoria) {
    case "Mis cursos":
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Mis cursos</Badge>
    case "Mi malla curricular":
      return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">Mi malla curricular</Badge>
    case "Otros":
      return <Badge variant="outline">Otros</Badge>
    default:
      return <Badge variant="outline">{categoria}</Badge>
  }
}

export function ChatbotsTable() {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Curso</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead>Programa</TableHead>
              <TableHead>Periodo</TableHead>
              <TableHead>Docentes</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Vistas</TableHead>
              <TableHead>Última Actividad</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="w-[50px]">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {chatbots.map((chatbot) => (
              <TableRow key={chatbot.id}>
                <TableCell className="font-medium">{chatbot.curso}</TableCell>
                <TableCell>{getCategoryBadge(chatbot.categoria)}</TableCell>
                <TableCell>{chatbot.programa}</TableCell>
                <TableCell>{chatbot.periodo}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    {chatbot.docentes.map((docente, index) => (
                      <div key={index} className="text-sm">
                        {docente}
                      </div>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{chatbot.rating}</span>
                  </div>
                </TableCell>
                <TableCell>{chatbot.vistas.toLocaleString()}</TableCell>
                <TableCell className="text-muted-foreground">{chatbot.ultimaActividad}</TableCell>
                <TableCell>{getStatusBadge(chatbot.estado)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Abrir vista estudiante
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Exportar configuración
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
