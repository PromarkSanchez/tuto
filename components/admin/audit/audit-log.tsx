"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Calendar, User, Bot, FileText, Trash2, Settings } from "lucide-react"

interface AuditEvent {
  id: string
  timestamp: string
  user: string
  action: string
  resource: string
  details: string
  ipAddress: string
  userAgent: string
  severity: "low" | "medium" | "high"
}

const mockAuditEvents: AuditEvent[] = [
  {
    id: "audit_001",
    timestamp: "2024-09-05 14:30:15",
    user: "Dr. Carlos García",
    action: "Crear Chatbot",
    resource: "Anatomía I - Chatbot",
    details: "Creado nuevo chatbot para el curso Anatomía I con configuración GPT-4",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    severity: "medium",
  },
  {
    id: "audit_002",
    timestamp: "2024-09-05 13:45:22",
    user: "Dra. María López",
    action: "Indexar Documento",
    resource: "Fisiología Cardiovascular.pdf",
    details: "Documento indexado exitosamente en el vector store",
    ipAddress: "192.168.1.105",
    userAgent: "Mozilla/5.0 (macOS; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
    severity: "low",
  },
  {
    id: "audit_003",
    timestamp: "2024-09-05 12:20:10",
    user: "Dr. Carlos García",
    action: "Eliminar Conversación",
    resource: "Conversación conv_456",
    details: "Conversación eliminada permanentemente por solicitud de privacidad",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    severity: "high",
  },
  {
    id: "audit_004",
    timestamp: "2024-09-05 11:15:33",
    user: "Sistema",
    action: "Anonimizar Datos",
    resource: "Conversaciones antiguas",
    details: "Proceso automático de anonimización ejecutado para 45 conversaciones",
    ipAddress: "127.0.0.1",
    userAgent: "Sistema Automático",
    severity: "medium",
  },
  {
    id: "audit_005",
    timestamp: "2024-09-05 10:30:45",
    user: "Dr. Juan Martínez",
    action: "Modificar Configuración",
    resource: "Configuración del Sistema",
    details: "Actualizada política de retención de datos a 365 días",
    ipAddress: "192.168.1.110",
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36",
    severity: "high",
  },
]

export function AuditLog() {
  const [events] = useState<AuditEvent[]>(mockAuditEvents)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAction, setSelectedAction] = useState("all")
  const [selectedSeverity, setSelectedSeverity] = useState("all")

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.details.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesAction = selectedAction === "all" || event.action.includes(selectedAction)
    const matchesSeverity = selectedSeverity === "all" || event.severity === selectedSeverity
    return matchesSearch && matchesAction && matchesSeverity
  })

  const getActionIcon = (action: string) => {
    if (action.includes("Chatbot")) return <Bot className="h-4 w-4 text-blue-600" />
    if (action.includes("Documento") || action.includes("Indexar"))
      return <FileText className="h-4 w-4 text-green-600" />
    if (action.includes("Eliminar")) return <Trash2 className="h-4 w-4 text-red-600" />
    if (action.includes("Configuración")) return <Settings className="h-4 w-4 text-purple-600" />
    return <User className="h-4 w-4 text-gray-600" />
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Alta</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Media</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Baja</Badge>
      default:
        return <Badge variant="outline">{severity}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros de Auditoría</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Buscar eventos</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  id="search"
                  placeholder="Usuario, acción, recurso..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Tipo de Acción</Label>
              <Select value={selectedAction} onValueChange={setSelectedAction}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas las acciones" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las acciones</SelectItem>
                  <SelectItem value="Crear">Crear</SelectItem>
                  <SelectItem value="Eliminar">Eliminar</SelectItem>
                  <SelectItem value="Modificar">Modificar</SelectItem>
                  <SelectItem value="Indexar">Indexar</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Severidad</Label>
              <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas las severidades" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="high">Alta</SelectItem>
                  <SelectItem value="medium">Media</SelectItem>
                  <SelectItem value="low">Baja</SelectItem>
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

      {/* Audit Events Table */}
      <Card>
        <CardHeader>
          <CardTitle>Eventos de Auditoría ({filteredEvents.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Usuario</TableHead>
                <TableHead>Acción</TableHead>
                <TableHead>Recurso</TableHead>
                <TableHead>Detalles</TableHead>
                <TableHead>Severidad</TableHead>
                <TableHead>IP</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEvents.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="font-mono text-sm">{event.timestamp}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{event.user}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getActionIcon(event.action)}
                      <span>{event.action}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <code className="text-sm bg-muted px-2 py-1 rounded">{event.resource}</code>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <p className="text-sm truncate" title={event.details}>
                      {event.details}
                    </p>
                  </TableCell>
                  <TableCell>{getSeverityBadge(event.severity)}</TableCell>
                  <TableCell className="font-mono text-sm">{event.ipAddress}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
