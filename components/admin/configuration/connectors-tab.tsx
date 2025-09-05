"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { CheckCircle, AlertCircle, Database, Cloud } from "lucide-react"

export function ConnectorsTab() {
  const [blackboardConfig, setBlackboardConfig] = useState({
    authType: "service-account",
    serviceUrl: "",
    clientId: "",
    clientSecret: "",
    username: "",
    password: "",
    connected: false,
  })

  const [storageConfig, setStorageConfig] = useState({
    type: "postgresql",
    host: "localhost",
    port: "5432",
    database: "tutor_ia",
    username: "postgres",
    password: "",
    vectorExtension: true,
    connected: true,
  })

  const [bucketConfig, setBucketConfig] = useState({
    provider: "aws-s3",
    bucketName: "",
    accessKey: "",
    secretKey: "",
    region: "us-east-1",
    connected: false,
  })

  const handleTestConnection = (connector: string) => {
    console.log(`Testing connection for ${connector}`)
    // Simulate connection test
  }

  const handleSaveConfig = (connector: string) => {
    console.log(`Saving configuration for ${connector}`)
  }

  return (
    <div className="space-y-6">
      {/* Blackboard Connector */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Database className="h-5 w-5 text-red-600" />
              <CardTitle>Blackboard Learn</CardTitle>
            </div>
            <Badge className={blackboardConfig.connected ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
              {blackboardConfig.connected ? (
                <>
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Conectado
                </>
              ) : (
                <>
                  <AlertCircle className="mr-1 h-3 w-3" />
                  Desconectado
                </>
              )}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Tipo de Autenticación</Label>
            <Select
              value={blackboardConfig.authType}
              onValueChange={(value) => setBlackboardConfig({ ...blackboardConfig, authType: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="service-account">Service Account</SelectItem>
                <SelectItem value="oauth">OAuth 2.0</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bb-url">URL del Servicio</Label>
              <Input
                id="bb-url"
                placeholder="https://blackboard.upch.pe"
                value={blackboardConfig.serviceUrl}
                onChange={(e) => setBlackboardConfig({ ...blackboardConfig, serviceUrl: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bb-client-id">Client ID</Label>
              <Input
                id="bb-client-id"
                placeholder="Application Key"
                value={blackboardConfig.clientId}
                onChange={(e) => setBlackboardConfig({ ...blackboardConfig, clientId: e.target.value })}
              />
            </div>
          </div>

          {blackboardConfig.authType === "service-account" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="bb-username">Usuario</Label>
                <Input
                  id="bb-username"
                  value={blackboardConfig.username}
                  onChange={(e) => setBlackboardConfig({ ...blackboardConfig, username: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bb-password">Contraseña</Label>
                <Input
                  id="bb-password"
                  type="password"
                  value={blackboardConfig.password}
                  onChange={(e) => setBlackboardConfig({ ...blackboardConfig, password: e.target.value })}
                />
              </div>
            </div>
          )}

          {blackboardConfig.authType === "oauth" && (
            <div className="space-y-2">
              <Label htmlFor="bb-secret">Client Secret</Label>
              <Input
                id="bb-secret"
                type="password"
                placeholder="Application Secret"
                value={blackboardConfig.clientSecret}
                onChange={(e) => setBlackboardConfig({ ...blackboardConfig, clientSecret: e.target.value })}
              />
            </div>
          )}

          <div className="flex space-x-2">
            <Button onClick={() => handleTestConnection("blackboard")} variant="outline">
              Probar Conexión
            </Button>
            <Button onClick={() => handleSaveConfig("blackboard")} className="bg-red-800 hover:bg-red-900">
              Guardar Configuración
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Storage Configuration */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Database className="h-5 w-5 text-blue-600" />
              <CardTitle>Base de Datos</CardTitle>
            </div>
            <Badge className={storageConfig.connected ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
              {storageConfig.connected ? (
                <>
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Conectado
                </>
              ) : (
                <>
                  <AlertCircle className="mr-1 h-3 w-3" />
                  Desconectado
                </>
              )}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Tipo de Base de Datos</Label>
            <Select
              value={storageConfig.type}
              onValueChange={(value) => setStorageConfig({ ...storageConfig, type: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="postgresql">PostgreSQL + pgvector</SelectItem>
                <SelectItem value="supabase">Supabase</SelectItem>
                <SelectItem value="neon">Neon</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="db-host">Host</Label>
              <Input
                id="db-host"
                value={storageConfig.host}
                onChange={(e) => setStorageConfig({ ...storageConfig, host: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="db-port">Puerto</Label>
              <Input
                id="db-port"
                value={storageConfig.port}
                onChange={(e) => setStorageConfig({ ...storageConfig, port: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="db-name">Base de Datos</Label>
              <Input
                id="db-name"
                value={storageConfig.database}
                onChange={(e) => setStorageConfig({ ...storageConfig, database: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="db-user">Usuario</Label>
              <Input
                id="db-user"
                value={storageConfig.username}
                onChange={(e) => setStorageConfig({ ...storageConfig, username: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="db-password">Contraseña</Label>
            <Input
              id="db-password"
              type="password"
              value={storageConfig.password}
              onChange={(e) => setStorageConfig({ ...storageConfig, password: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Extensión pgvector habilitada</Label>
              <p className="text-sm text-muted-foreground">Requerida para búsqueda vectorial</p>
            </div>
            <Switch
              checked={storageConfig.vectorExtension}
              onCheckedChange={(checked) => setStorageConfig({ ...storageConfig, vectorExtension: checked })}
            />
          </div>

          <div className="flex space-x-2">
            <Button onClick={() => handleTestConnection("storage")} variant="outline">
              Probar Conexión
            </Button>
            <Button onClick={() => handleSaveConfig("storage")} className="bg-red-800 hover:bg-red-900">
              Guardar Configuración
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* File Storage */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Cloud className="h-5 w-5 text-green-600" />
              <CardTitle>Almacenamiento de Archivos</CardTitle>
            </div>
            <Badge className={bucketConfig.connected ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
              {bucketConfig.connected ? (
                <>
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Conectado
                </>
              ) : (
                <>
                  <AlertCircle className="mr-1 h-3 w-3" />
                  Desconectado
                </>
              )}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Proveedor</Label>
            <Select
              value={bucketConfig.provider}
              onValueChange={(value) => setBucketConfig({ ...bucketConfig, provider: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="aws-s3">Amazon S3</SelectItem>
                <SelectItem value="vercel-blob">Vercel Blob</SelectItem>
                <SelectItem value="google-cloud">Google Cloud Storage</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bucket-name">Nombre del Bucket</Label>
              <Input
                id="bucket-name"
                placeholder="tutor-ia-documents"
                value={bucketConfig.bucketName}
                onChange={(e) => setBucketConfig({ ...bucketConfig, bucketName: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bucket-region">Región</Label>
              <Input
                id="bucket-region"
                value={bucketConfig.region}
                onChange={(e) => setBucketConfig({ ...bucketConfig, region: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="access-key">Access Key</Label>
              <Input
                id="access-key"
                value={bucketConfig.accessKey}
                onChange={(e) => setBucketConfig({ ...bucketConfig, accessKey: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="secret-key">Secret Key</Label>
              <Input
                id="secret-key"
                type="password"
                value={bucketConfig.secretKey}
                onChange={(e) => setBucketConfig({ ...bucketConfig, secretKey: e.target.value })}
              />
            </div>
          </div>

          <div className="flex space-x-2">
            <Button onClick={() => handleTestConnection("bucket")} variant="outline">
              Probar Conexión
            </Button>
            <Button onClick={() => handleSaveConfig("bucket")} className="bg-red-800 hover:bg-red-900">
              Guardar Configuración
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
