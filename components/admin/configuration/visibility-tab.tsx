"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd"
import { GripVertical, Eye, EyeOff } from "lucide-react"

interface Category {
  id: string
  name: string
  displayName: string
  visible: boolean
  order: number
}

export function VisibilityTab() {
  const [categories, setCategories] = useState<Category[]>([
    {
      id: "mis-cursos",
      name: "mis-cursos",
      displayName: "Mis Cursos",
      visible: true,
      order: 1,
    },
    {
      id: "malla-curricular",
      name: "malla-curricular",
      displayName: "Mi Malla Curricular",
      visible: true,
      order: 2,
    },
    {
      id: "otros",
      name: "otros",
      displayName: "Otros Cursos",
      visible: true,
      order: 3,
    },
  ])

  const handleDragEnd = (result: any) => {
    if (!result.destination) return

    const items = Array.from(categories)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    // Update order numbers
    const updatedItems = items.map((item, index) => ({
      ...item,
      order: index + 1,
    }))

    setCategories(updatedItems)
  }

  const toggleVisibility = (categoryId: string) => {
    setCategories((prev) => prev.map((cat) => (cat.id === categoryId ? { ...cat, visible: !cat.visible } : cat)))
  }

  const updateDisplayName = (categoryId: string, newName: string) => {
    setCategories((prev) => prev.map((cat) => (cat.id === categoryId ? { ...cat, displayName: newName } : cat)))
  }

  const handleSaveVisibility = () => {
    console.log("Saving visibility configuration:", categories)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Configuración de Categorías para Estudiantes</CardTitle>
          <p className="text-sm text-muted-foreground">
            Configura el orden y nombres de las categorías que verán los estudiantes en el frontend
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="categories">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-3">
                  {categories.map((category, index) => (
                    <Draggable key={category.id} draggableId={category.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`flex items-center space-x-4 p-4 border rounded-lg ${
                            snapshot.isDragging ? "shadow-lg" : ""
                          }`}
                        >
                          <div {...provided.dragHandleProps}>
                            <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                          </div>

                          <Badge variant="outline" className="min-w-[60px]">
                            #{category.order}
                          </Badge>

                          <div className="flex-1 space-y-2">
                            <div className="flex items-center space-x-2">
                              <Label className="text-sm font-medium">ID:</Label>
                              <code className="text-sm bg-muted px-2 py-1 rounded">{category.name}</code>
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor={`display-${category.id}`} className="text-sm">
                                Nombre mostrado:
                              </Label>
                              <Input
                                id={`display-${category.id}`}
                                value={category.displayName}
                                onChange={(e) => updateDisplayName(category.id, e.target.value)}
                                className="max-w-xs"
                              />
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleVisibility(category.id)}
                              className={category.visible ? "text-green-600" : "text-red-600"}
                            >
                              {category.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                            </Button>
                            <Switch checked={category.visible} onCheckedChange={() => toggleVisibility(category.id)} />
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

          <div className="pt-4 border-t">
            <h4 className="font-medium mb-2">Vista previa para estudiantes:</h4>
            <div className="bg-muted p-4 rounded-lg">
              <div className="space-y-2">
                {categories
                  .filter((cat) => cat.visible)
                  .sort((a, b) => a.order - b.order)
                  .map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Badge>{category.order}</Badge>
                      <span className="text-sm">{category.displayName}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleSaveVisibility} className="bg-red-800 hover:bg-red-900">
              Guardar Configuración
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
