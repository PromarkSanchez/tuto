"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Search,
  MoreHorizontal,
  RefreshCw,
  Eye,
  Unlink,
  Trash2,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react"

interface LinkedDocument {
  id: string
  name: string
  course: string
  size: number
  uploadDate: string
  indexStatus: "indexed" | "processing" | "error" | "pending"
  queries: number
  lastAccessed: string
}

const mockLinkedDocuments: LinkedDocument[] = [
  {
    id: "1",
    name: "Anatomía del Sistema Nervioso.pdf",
    course: "Anatomía I",
    size: 2.5,
    uploadDate: "2024-08-15",
    indexStatus: "indexed",
    queries: 245,
    lastAccessed: "Hace 2 horas",
  },
  {
    id: "2",
    name: "Guía de Laboratorio - Disección.pdf",
    course: "Anatomía I",
    size: 1.8,
    uploadDate: "2024-08-10",
    indexStatus: "indexed",
    queries: 156,
    lastAccessed: "Hace 1 día",
  },
  {
    id: "3",
    name: "Fisiología Cardiovascular.pdf",
    course: "Fisiología",
    size: 3.2,
    uploadDate: "2024-08-12",
    indexStatus: "processing",
    queries: 0,
    lastAccessed: "Nunca",
  },
  {
    id: "4",
    name: "Bioquímica Metabólica.pdf",
    course: "Bioquímica",
    size: 2.1,
    uploadDate: "2024-08-08",
    indexStatus: "error",
    queries: 0,
    lastAccessed: "Nunca",
  },
]

export function LinkedDocumentsTab() {
  const [documents] = useState<LinkedDocument[]>(mockLinkedDocuments)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCourse, setSelectedCourse] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "indexed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "processing":
        return <Clock className="h-4 w-4 text-blue-500 animate-spin" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "indexed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Indexado</Badge>
      case "processing":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Procesando</Badge>
      case "error":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Error</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pendiente</Badge>
      default:
        return null
    }
  }

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.course.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCourse = selectedCourse === "all" || doc.course === selectedCourse
    const matchesStatus = selectedStatus === "all" || doc.indexStatus === selectedStatus

    return matchesSearch && matchesCourse && matchesStatus
  })

  const handleReindex = (docId: string) => {
    console.log("Reindexing document:", docId)
  }

  const handleView = (docId: string) => {
    console.log("Viewing document:", docId)
  }

  const handleUnlink = (docId: string) => {
    console.log("Unlinking document:", docId)
  }

  const handleDelete = (docId: string) => {
    console.log("Deleting document:", docId)
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Buscar documento</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  id="search"
                  placeholder="Nombre o curso..."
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
              <Label>Estado de Indexación</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos los estados" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los estados</SelectItem>
                  <SelectItem value="indexed">Indexado</SelectItem>
                  <SelectItem value="processing">Procesando</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                  <SelectItem value="pending">Pendiente</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documents Table */}
      <Card>
        <CardHeader>
          <CardTitle>Documentos Vinculados ({filteredDocuments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Documento</TableHead>
                <TableHead>Curso</TableHead>
                <TableHead>Tamaño</TableHead>
                <TableHead>Fecha de Subida</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Consultas</TableHead>
                <TableHead>Último Acceso</TableHead>
                <TableHead className="w-[50px]">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-red-600" />
                      <span className="font-medium">{doc.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{doc.course}</Badge>
                  </TableCell>
                  <TableCell>{doc.size} MB</TableCell>
                  <TableCell>{doc.uploadDate}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(doc.indexStatus)}
                      {getStatusBadge(doc.indexStatus)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">{doc.queries}</span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{doc.lastAccessed}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleReindex(doc.id)}>
                          <RefreshCw className="mr-2 h-4 w-4" />
                          Reindexar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleView(doc.id)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Ver
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleUnlink(doc.id)}>
                          <Unlink className="mr-2 h-4 w-4" />
                          Desvincular
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(doc.id)} className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Eliminar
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
    </div>
  )
}
