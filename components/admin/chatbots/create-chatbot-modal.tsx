"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CreateChatbotModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CreateChatbotModal({ isOpen, onClose }: CreateChatbotModalProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Datos básicos
    nombre: "",
    categoria: "",
    programa: "",
    periodo: "",
    blackboardId: "",
    // RAG/IA
    proveedor: "",
    modelo: "",
    temperatura: 0.7,
    maxTokens: 2000,
    embeddings: "",
    chunkSize: 1000,
    chunkOverlap: 200,
    vectorStore: "",
    guardarHistorial: true,
    feedbackEstrellas: true,
    // Permisos
    permisos: "admin",
  })

  const steps = [
    { id: 1, title: "Datos del Curso" },
    { id: 2, title: "Configuración RAG/IA" },
    { id: 3, title: "Permisos" },
  ]

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
  }

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = () => {
    // Aquí iría la lógica para crear el chatbot
    console.log("Crear chatbot:", formData)
    onClose()
    setStep(1)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Crear Nuevo Chatbot</DialogTitle>
        </DialogHeader>

        {/* Steps indicator */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((s, index) => (
            <div key={s.id} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= s.id ? "bg-red-800 text-white" : "bg-gray-200 text-gray-600"
                }`}
              >
                {s.id}
              </div>
              <span className={`ml-2 text-sm ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`}>
                {s.title}
              </span>
              {index < steps.length - 1 && (
                <div className={`w-12 h-px mx-4 ${step > s.id ? "bg-red-800" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Datos del Curso */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre del Curso</Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                placeholder="Ej: Anatomía I"
              />
            </div>

            <div className="space-y-2">
              <Label>Categoría</Label>
              <Select
                value={formData.categoria}
                onValueChange={(value) => setFormData({ ...formData, categoria: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mis-cursos">Mis cursos</SelectItem>
                  <SelectItem value="malla-curricular">Mi malla curricular</SelectItem>
                  <SelectItem value="otros">Otros</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Programa</Label>
                <Select
                  value={formData.programa}
                  onValueChange={(value) => setFormData({ ...formData, programa: value })}
                >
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
                <Select
                  value={formData.periodo}
                  onValueChange={(value) => setFormData({ ...formData, periodo: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona periodo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2024-1">2024-1</SelectItem>
                    <SelectItem value="2024-2">2024-2</SelectItem>
                    <SelectItem value="2025-1">2025-1</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="blackboardId">Blackboard Course ID (Opcional)</Label>
              <Input
                id="blackboardId"
                value={formData.blackboardId}
                onChange={(e) => setFormData({ ...formData, blackboardId: e.target.value })}
                placeholder="ID del curso en Blackboard"
              />
            </div>
          </div>
        )}

        {/* Step 2: RAG/IA Configuration */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4">Configuración del Modelo de IA</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Proveedor LLM</Label>
                  <Select
                    value={formData.proveedor}
                    onValueChange={(value) => setFormData({ ...formData, proveedor: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona proveedor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="openai">OpenAI</SelectItem>
                      <SelectItem value="anthropic">Anthropic</SelectItem>
                      <SelectItem value="groq">Groq</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Modelo</Label>
                  <Select
                    value={formData.modelo}
                    onValueChange={(value) => setFormData({ ...formData, modelo: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona modelo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4">GPT-4</SelectItem>
                      <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                      <SelectItem value="claude-3">Claude 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="temperatura">Temperatura: {formData.temperatura}</Label>
                  <input
                    type="range"
                    id="temperatura"
                    min="0"
                    max="1"
                    step="0.1"
                    value={formData.temperatura}
                    onChange={(e) => setFormData({ ...formData, temperatura: Number.parseFloat(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxTokens">Max Tokens</Label>
                  <Input
                    id="maxTokens"
                    type="number"
                    value={formData.maxTokens}
                    onChange={(e) => setFormData({ ...formData, maxTokens: Number.parseInt(e.target.value) })}
                  />
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-lg font-medium mb-4">Configuración RAG</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Modelo de Embeddings</Label>
                  <Select
                    value={formData.embeddings}
                    onValueChange={(value) => setFormData({ ...formData, embeddings: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona modelo de embeddings" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text-embedding-ada-002">text-embedding-ada-002</SelectItem>
                      <SelectItem value="text-embedding-3-small">text-embedding-3-small</SelectItem>
                      <SelectItem value="text-embedding-3-large">text-embedding-3-large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="chunkSize">Chunk Size</Label>
                    <Input
                      id="chunkSize"
                      type="number"
                      value={formData.chunkSize}
                      onChange={(e) => setFormData({ ...formData, chunkSize: Number.parseInt(e.target.value) })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="chunkOverlap">Chunk Overlap</Label>
                    <Input
                      id="chunkOverlap"
                      type="number"
                      value={formData.chunkOverlap}
                      onChange={(e) => setFormData({ ...formData, chunkOverlap: Number.parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Vector Store</Label>
                  <Select
                    value={formData.vectorStore}
                    onValueChange={(value) => setFormData({ ...formData, vectorStore: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona vector store" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pinecone">Pinecone</SelectItem>
                      <SelectItem value="chroma">Chroma</SelectItem>
                      <SelectItem value="weaviate">Weaviate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-lg font-medium mb-4">Opciones Adicionales</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Guardar historial por curso</Label>
                    <p className="text-sm text-muted-foreground">Permite revisar conversaciones pasadas</p>
                  </div>
                  <Switch
                    checked={formData.guardarHistorial}
                    onCheckedChange={(checked) => setFormData({ ...formData, guardarHistorial: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Feedback de estrellas</Label>
                    <p className="text-sm text-muted-foreground">Permite a estudiantes calificar respuestas</p>
                  </div>
                  <Switch
                    checked={formData.feedbackEstrellas}
                    onCheckedChange={(checked) => setFormData({ ...formData, feedbackEstrellas: checked })}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Permisos */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nivel de Permisos</Label>
              <Select
                value={formData.permisos}
                onValueChange={(value) => setFormData({ ...formData, permisos: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona nivel de permisos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Administrador</SelectItem>
                  <SelectItem value="observador">Observador</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium mb-2">Permisos incluidos:</h4>
              {formData.permisos === "admin" ? (
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Crear y editar chatbots</li>
                  <li>• Gestionar documentos</li>
                  <li>• Ver todas las conversaciones</li>
                  <li>• Exportar datos</li>
                  <li>• Configurar parámetros de IA</li>
                </ul>
              ) : (
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Ver chatbots existentes</li>
                  <li>• Ver conversaciones (solo lectura)</li>
                  <li>• Ver métricas y analytics</li>
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={handlePrevious} disabled={step === 1}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Anterior
          </Button>

          {step < 3 ? (
            <Button onClick={handleNext} className="bg-red-800 hover:bg-red-900">
              Siguiente
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="bg-red-800 hover:bg-red-900">
              Crear Chatbot
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
