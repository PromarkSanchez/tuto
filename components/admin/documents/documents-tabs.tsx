"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UploadPdfTab } from "./upload-pdf-tab"
import { BlackboardImportTab } from "./blackboard-import-tab"
import { LinkedDocumentsTab } from "./linked-documents-tab"

export function DocumentsTabs() {
  return (
    <Tabs defaultValue="upload" className="space-y-6">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="upload">Subir PDF</TabsTrigger>
        <TabsTrigger value="blackboard">Importar desde Blackboard</TabsTrigger>
        <TabsTrigger value="linked">Documentos Vinculados</TabsTrigger>
      </TabsList>

      <TabsContent value="upload">
        <UploadPdfTab />
      </TabsContent>

      <TabsContent value="blackboard">
        <BlackboardImportTab />
      </TabsContent>

      <TabsContent value="linked">
        <LinkedDocumentsTab />
      </TabsContent>
    </Tabs>
  )
}
