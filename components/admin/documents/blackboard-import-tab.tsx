"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Calendar, Database } from "lucide-react"

interface BlackboardDocument {
  id: string
  name: string
  type: string
  size: number
  date: string
  source: string
  selected: boolean
}

export function BlackboardImportTab() {
  const [selectedProgram, setSelectedProgram] = useState("")
  const [selectedPeriod, setSelectedPeriod] = useState("")
  const [selectedCourse, setSelectedCourse] = useState("")
  const [documents, setDocuments] = useState<BlackboardDocument[]>([])
  const [loading, setLoading] = useState(false)

  const mockDocuments: BlackboardDocument[] = [
    {
      id: "1",
      name: "Anatomía del Sistema Nervioso.pdf",
      type: "PDF",
      size: 2.5,
      date: "2024-08-15",
      source: "Contenido del Curso",
      selected: false,
    },
    {
      id: "2",
      name: "Guía de Laboratorio - Disección.pdf",
      type: "PDF",
      size: 1.8,
      date: "2024-08-10",
      source: "Material de Laboratorio",
      selected: false,
    },
    {
      id: "3",
      name: "Examen Parcial - Anatomía I.pdf",
      type: "PDF",
      size: 0.5,
      date: "2024-07-20",
      source: "Evaluaciones",
      selected: false,
    },
    {
      id: "4",
      name: "Presentación - Huesos del Cráneo.pptx",
      type: "PowerPoint",
      size: 15.2,
      date: "2024-08-05",
      source: "Presentaciones",
      selected: false,
    },
  ]

  const loadDocuments = () => {
    if (!selectedProgram || !selectedPeriod || !selectedCourse) return

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setDocuments(mockDocuments.map((doc) => ({ ...doc, selected: false })))
      setLoading(false)
    }, 1000)
  }

  const toggleDocument = (id: string) => {
    setDocuments((prev) => prev.map((doc) => (doc.id === id ? { ...doc, selected: !doc.selected } : doc)))
  }

  const toggleAll = () => {
    const allSelected = documents.every((doc) => doc.selected)
    setDocuments((prev) => prev.map((doc) => ({ ...doc, selected: !allSelected })))
  }

  const selectedCount = documents.filter((doc) => doc.selected).length

  const handleImport = () => {
    const selectedDocs = documents.filter((doc) => doc.selected)
    console.log("Importing documents:", selectedDocs)
    // Here would be the actual import logic
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Seleccionar Curso de Blackboard</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Programa</Label>
              <Select value={selectedProgram} onValueChange={setSelectedProgram}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona programa" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="medicina">Medicina Humana</SelectItem>
                  <SelectItem value="enfermeria">Enfermería</SelectItem>
                  <SelectItem value="obstetricia">Obstetricia</SelectItem>
                  <SelectItem value="tecnologia">Tecnología Médica</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Periodo</Label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona periodo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024-1">2024-1</SelectItem>
                  <SelectItem value="2024-2">2024-2</SelectItem>
                  <SelectItem value="2023-2">2023-2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Curso</Label>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona curso" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="anatomia-1">Anatomía I</SelectItem>
                  <SelectItem value="fisiologia">Fisiología</SelectItem>
                  <SelectItem value="bioquimica">Bioquímica</SelectItem>
                  <SelectItem value="semiologia">Semiología</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            onClick={loadDocuments}
            disabled={!selectedProgram || !selectedPeriod || !selectedCourse || loading}
            className="mt-4 bg-red-800 hover:bg-red-900"
          >
            <Database className="mr-2 h-4 w-4" />
            {loading ? "Cargando..." : "Cargar Documentos"}
          </Button>
        </CardContent>
      </Card>

      {/* Documents List */}
      {documents.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Documentos Disponibles</CardTitle>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-muted-foreground">
                  {selectedCount} de {documents.length} seleccionados
                </span>
                <Button onClick={handleImport} disabled={selectedCount === 0} className="bg-red-800 hover:bg-red-900">
                  Vincular e Indexar ({selectedCount})
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">
                    <Checkbox
                      checked={documents.length > 0 && documents.every((doc) => doc.selected)}
                      onCheckedChange={toggleAll}
                    />
                  </TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Tamaño</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Fuente</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell>
                      <Checkbox checked={doc.selected} onCheckedChange={() => toggleDocument(doc.id)} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-red-600" />
                        <span className="font-medium">{doc.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{doc.type}</Badge>
                    </TableCell>
                    <TableCell>{doc.size} MB</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{doc.date}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{doc.source}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
