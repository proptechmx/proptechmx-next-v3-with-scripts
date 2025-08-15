'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Building2, X, Calculator, BarChart3, AlertTriangle, FileText, TrendingUp } from 'lucide-react'
import { Button, Card, CardHeader, CardContent } from '@/components/ui'
import type { Project } from '@/lib/projects'
import { formatCurrency } from '@/lib/utils'

export default function ProjectModal({ project, open, onClose }: { project: Project | null, open: boolean, onClose: () => void }) {
  const [tab, setTab] = useState<'resumen' | 'finanzas' | 'riesgos' | 'documentos' | 'comparables'>('resumen')
  if (!open || !project) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl rounded-2xl bg-white shadow-xl border border-zinc-200">
        <div className="flex items-center justify-between p-4 border-b border-zinc-100">
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5" />
            <div>
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="text-sm text-zinc-500">{project.city} · {project.status}</p>
            </div>
          </div>
          <Button className="bg-zinc-900 text-white" onClick={onClose}><X className="w-4 h-4 mr-1"/>Cerrar</Button>
        </div>
        <div className="p-4">
          <div className="relative w-full h-56 overflow-hidden rounded-xl">
            <Image src={project.img} alt="Proyecto" fill className="object-cover" />
          </div>
        </div>

        <div className="px-4 pb-2 flex flex-wrap gap-2">
          {[
            {k:'resumen', label:'Resumen'},
            {k:'finanzas', label:'Datos financieros'},
            {k:'riesgos', label:'Riesgos'},
            {k:'documentos', label:'Documentos'},
            {k:'comparables', label:'Comparables'},
          ].map(t => (
            <Button key={t.k} onClick={()=>setTab(t.k as any)} className={tab===t.k?'bg-zinc-900 text-white':'bg-white'}>{t.label}</Button>
          ))}
        </div>

        <div className="p-4 space-y-4">
          {tab === 'resumen' && (
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardHeader><h4 className="font-semibold">Indicadores</h4></CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center justify-between"><span>TIR estimada</span><strong>{project.tir}%</strong></div>
                  <div className="flex items-center justify-between"><span>Plazo</span><strong>{project.termMonths} meses</strong></div>
                  <div className="flex items-center justify-between"><span>Riesgo</span><strong>{project.risk}</strong></div>
                  <div className="flex items-center justify-between"><span>Ticket mínimo</span><strong>{formatCurrency(project.minTicket)}</strong></div>
                </CardContent>
              </Card>
              <Card className="md:col-span-2">
                <CardHeader><h4 className="font-semibold">Descripción</h4></CardHeader>
                <CardContent className="text-sm text-zinc-700">
                  Desarrollo habitacional con estrategia de preventa y salida por escrituración. Flujo proveniente de apartados y cierre a escritura. Equipo con 4 proyectos previos entregados.
                </CardContent>
              </Card>
            </div>
          )}

          {tab === 'finanzas' && (
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader><h4 className="font-semibold flex items-center gap-2"><Calculator className="w-4 h-4"/>Supuestos</h4></CardHeader>
                <CardContent className="text-sm space-y-2">
                  <div className="flex items-center justify-between"><span>Costo del terreno</span><strong>{formatCurrency(3200000)}</strong></div>
                  <div className="flex items-center justify-between"><span>Costo de obra</span><strong>{formatCurrency(4200000)}</strong></div>
                  <div className="flex items-center justify-between"><span>Gastos y permisos</span><strong>{formatCurrency(600000)}</strong></div>
                  <div className="flex items-center justify-between"><span>Venta estimada</span><strong>{formatCurrency(9800000)}</strong></div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><h4 className="font-semibold flex items-center gap-2"><BarChart3 className="w-4 h-4"/>Sensibilidades</h4></CardHeader>
                <CardContent className="text-sm text-zinc-700">
                  Escenario base considera +18.5% TIR. Con +3 meses de retraso y +5% de costo, la TIR bajaría a ~12–13%. Con −5% costo y ventas anticipadas, subiría a ~22–23%.
                </CardContent>
              </Card>
            </div>
          )}

          {tab === 'riesgos' && (
            <Card>
              <CardHeader><h4 className="font-semibold flex items-center gap-2"><AlertTriangle className="w-4 h-4"/>Principales riesgos</h4></CardHeader>
              <CardContent className="text-sm space-y-2">
                <div className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 mt-0.5"/><p><strong>Riesgo de ejecución:</strong> retrasos de obra pueden desplazar retornos. Mitigación: hitos contractuales, fianzas y supervisión externa.</p></div>
                <div className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 mt-0.5"/><p><strong>Riesgo comercial:</strong> menor velocidad de ventas. Mitigación: preventas con penalizaciones y estudio de demanda.</p></div>
                <div className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 mt-0.5"/><p><strong>Riesgo legal:</strong> licencias y derechos. Mitigación: data room y revisión notarial.</p></div>
              </CardContent>
            </Card>
          )}

          {tab === 'documentos' && (
            <Card>
              <CardHeader><h4 className="font-semibold flex items-center gap-2"><FileText className="w-4 h-4"/>Data room (muestra)</h4></CardHeader>
              <CardContent className="text-sm">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Licencia de construcción.pdf</li>
                  <li>Opinion de cumplimiento SAT.pdf</li>
                  <li>Contrato marco de inversión.pdf</li>
                  <li>Acta de avance 25%.pdf</li>
                </ul>
              </CardContent>
            </Card>
          )}

          {tab === 'comparables' && (
            <Card>
              <CardHeader><h4 className="font-semibold flex items-center gap-2"><TrendingUp className="w-4 h-4"/>Mercado y comparables</h4></CardHeader>
              <CardContent className="text-sm text-zinc-700">
                Precio m² estimado zona: {formatCurrency(26500)} · Renta m²: {formatCurrency(280)} · Cap rate objetivo: 6.8%–7.5%. (Placeholder de datos; conectar a fuentes en fase 2.)
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
