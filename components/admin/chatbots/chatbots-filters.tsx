"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function ChatbotsFilters() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="space-y-2">
            <Label htmlFor="search">Buscar curso</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input id="search" placeholder="Nombre del curso..." className="pl-10" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Programa</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Todos los programas" />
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
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Todos los periodos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024-1">2024-1</SelectItem>
                <SelectItem value="2024-2">2024-2</SelectItem>
                <SelectItem value="2023-2">2023-2</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Categoría</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Todas las categorías" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mis-cursos">Mis cursos</SelectItem>
                <SelectItem value="malla-curricular">Mi malla curricular</SelectItem>
                <SelectItem value="otros">Otros</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Estado</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Todos los estados" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="activo">Activo</SelectItem>
                <SelectItem value="inactivo">Inactivo</SelectItem>
                <SelectItem value="configurando">Configurando</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
