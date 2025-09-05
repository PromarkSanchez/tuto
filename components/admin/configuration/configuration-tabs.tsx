"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ConnectorsTab } from "./connectors-tab"
import { PoliciesTab } from "./policies-tab"
import { VisibilityTab } from "./visibility-tab"
import { RolesTab } from "./roles-tab"

export function ConfigurationTabs() {
  return (
    <Tabs defaultValue="connectors" className="space-y-6">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="connectors">Conectores</TabsTrigger>
        <TabsTrigger value="policies">Políticas</TabsTrigger>
        <TabsTrigger value="visibility">Visibilidad</TabsTrigger>
        <TabsTrigger value="roles">Roles y Permisos</TabsTrigger>
      </TabsList>

      <TabsContent value="connectors">
        <ConnectorsTab />
      </TabsContent>

      <TabsContent value="policies">
        <PoliciesTab />
      </TabsContent>

      <TabsContent value="visibility">
        <VisibilityTab />
      </TabsContent>

      <TabsContent value="roles">
        <RolesTab />
      </TabsContent>
    </Tabs>
  )
}
