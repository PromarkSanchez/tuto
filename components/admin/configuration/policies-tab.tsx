"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"

export function PoliciesTab() {
  const [retentionPolicy, setRetentionPolicy] = useState({
    enabled: true,
    defaultDays: 365,
    byCourseDays: {
      "anatomia-1": 730,
      fisiologia: 365,
      bioquimica: 365,
    },
  })

  const [anonymizationPolicy, setAnonymizationPolicy] = useState({
    autoAnonymize: true,
    anonymizeAfterDays: 90,
    removePersonalData: true,
    hashStudentIds: true,
  })

  const [consentPolicy, setConsentPolicy] = useState({
    requireConsent: true,
    consentText: "Al usar Tutor IA, acepto que mis conversaciones sean almacenadas para mejorar el servicio educativo.",
    showDataUsage: true,
  })

  const [termsPolicy, setTermsPolicy] = useState({
    termsText: "Términos y condiciones de uso del sistema Tutor IA - UPCH...",
    lastUpdated: "2024-09-01",
    requireAcceptance: true,
  })

  const handleSavePolicies = () => {
    console.log("Saving policies:", {
      retention: retentionPolicy,
      anonymization: anonymizationPolicy,
      consent: consentPolicy,
      terms: termsPolicy,
    })
  }

  return (
    <div className="space-y-6">
      {/* Retention Policy */}
      <Card>
        <CardHeader>
          <CardTitle>Política de Retención de Historiales</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Habilitar retención automática</Label>
              <p className="text-sm text-muted-foreground">
                Los historiales se eliminarán automáticamente después del período especificado
              </p>
            </div>
            <Switch
              checked={retentionPolicy.enabled}
              onCheckedChange={(checked) => setRetentionPolicy({ ...retentionPolicy, enabled: checked })}
            />
          </div>

          {retentionPolicy.enabled && (
            <>
              <div className="space-y-2">
                <Label htmlFor="default-retention">Retención por defecto (días)</Label>
                <Input
                  id="default-retention"
                  type="number"
                  value={retentionPolicy.defaultDays}
                  onChange={(e) =>
                    setRetentionPolicy({ ...retentionPolicy, defaultDays: Number.parseInt(e.target.value) })
                  }
                />
              </div>

              <Separator />

              <div className="space-y-3">
                <Label>Retención específica por curso</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Label className="w-24">Anatomía I:</Label>
                    <Input
                      type="number"
                      value={retentionPolicy.byCourseDays["anatomia-1"]}
                      onChange={(e) =>
                        setRetentionPolicy({
                          ...retentionPolicy,
                          byCourseDays: {
                            ...retentionPolicy.byCourseDays,
                            "anatomia-1": Number.parseInt(e.target.value),
                          },
                        })
                      }
                    />
                    <span className="text-sm text-muted-foreground">días</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Label className="w-24">Fisiología:</Label>
                    <Input
                      type="number"
                      value={retentionPolicy.byCourseDays["fisiologia"]}
                      onChange={(e) =>
                        setRetentionPolicy({
                          ...retentionPolicy,
                          byCourseDays: {
                            ...retentionPolicy.byCourseDays,
                            fisiologia: Number.parseInt(e.target.value),
                          },
                        })
                      }
                    />
                    <span className="text-sm text-muted-foreground">días</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Anonymization Policy */}
      <Card>
        <CardHeader>
          <CardTitle>Política de Anonimización</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Anonimización automática</Label>
              <p className="text-sm text-muted-foreground">
                Eliminar información personal identificable automáticamente
              </p>
            </div>
            <Switch
              checked={anonymizationPolicy.autoAnonymize}
              onCheckedChange={(checked) => setAnonymizationPolicy({ ...anonymizationPolicy, autoAnonymize: checked })}
            />
          </div>

          {anonymizationPolicy.autoAnonymize && (
            <div className="space-y-2">
              <Label htmlFor="anonymize-days">Anonimizar después de (días)</Label>
              <Input
                id="anonymize-days"
                type="number"
                value={anonymizationPolicy.anonymizeAfterDays}
                onChange={(e) =>
                  setAnonymizationPolicy({
                    ...anonymizationPolicy,
                    anonymizeAfterDays: Number.parseInt(e.target.value),
                  })
                }
              />
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Eliminar datos personales del contenido</Label>
              <Switch
                checked={anonymizationPolicy.removePersonalData}
                onCheckedChange={(checked) =>
                  setAnonymizationPolicy({ ...anonymizationPolicy, removePersonalData: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <Label>Hash de IDs de estudiantes</Label>
              <Switch
                checked={anonymizationPolicy.hashStudentIds}
                onCheckedChange={(checked) =>
                  setAnonymizationPolicy({ ...anonymizationPolicy, hashStudentIds: checked })
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Consent Policy */}
      <Card>
        <CardHeader>
          <CardTitle>Política de Consentimiento</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Requerir consentimiento explícito</Label>
              <p className="text-sm text-muted-foreground">Los estudiantes deben aceptar antes de usar el sistema</p>
            </div>
            <Switch
              checked={consentPolicy.requireConsent}
              onCheckedChange={(checked) => setConsentPolicy({ ...consentPolicy, requireConsent: checked })}
            />
          </div>

          {consentPolicy.requireConsent && (
            <div className="space-y-2">
              <Label htmlFor="consent-text">Texto de consentimiento</Label>
              <Textarea
                id="consent-text"
                value={consentPolicy.consentText}
                onChange={(e) => setConsentPolicy({ ...consentPolicy, consentText: e.target.value })}
                className="min-h-[100px]"
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <Label>Mostrar información sobre uso de datos</Label>
            <Switch
              checked={consentPolicy.showDataUsage}
              onCheckedChange={(checked) => setConsentPolicy({ ...consentPolicy, showDataUsage: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Terms Policy */}
      <Card>
        <CardHeader>
          <CardTitle>Términos y Condiciones</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="terms-text">Términos y condiciones</Label>
            <Textarea
              id="terms-text"
              value={termsPolicy.termsText}
              onChange={(e) => setTermsPolicy({ ...termsPolicy, termsText: e.target.value })}
              className="min-h-[150px]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="last-updated">Última actualización</Label>
              <Input
                id="last-updated"
                type="date"
                value={termsPolicy.lastUpdated}
                onChange={(e) => setTermsPolicy({ ...termsPolicy, lastUpdated: e.target.value })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label>Requerir aceptación</Label>
              <Switch
                checked={termsPolicy.requireAcceptance}
                onCheckedChange={(checked) => setTermsPolicy({ ...termsPolicy, requireAcceptance: checked })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSavePolicies} className="bg-red-800 hover:bg-red-900">
          Guardar Todas las Políticas
        </Button>
      </div>
    </div>
  )
}
