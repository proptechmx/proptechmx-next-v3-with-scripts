import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/lib/projects'
import { Button, Card, CardHeader, CardContent } from '@/components/ui'
import { formatCurrency } from '@/lib/utils'
import { Building2, ArrowLeft, Calculator, BarChart3, AlertTriangle, FileText, TrendingUp } from 'lucide-react'

export default function ProjectPage({ params }: { params: { id: string }}) {
  const project = projects.find(p => p.id === params.id)
  if (!project) return notFound()

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-3">
          <Link href="/" className="inline-flex items-center text-sm text-zinc-600 hover:text-zinc-900">
            <ArrowLeft className="w-4 h-4 mr-1" /> Volver
          </Link>
          <div className="ml-auto font-extrabold">PROPTECHMX</div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <Building2 className="w-5 h-5" />
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold">{project.title}</h1>
            <p className="text-sm text-zinc-500">{project.city} · {project.status}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="relative w-full h-72 rounded-2xl overflow-hidden border border-zinc-200">
              <Image src={project.img} alt={project.title} fill className="object-cover" />
            </div>

            <Card className="mt-6">
              <CardHeader><h2 className="font-semibold">Descripción</h2></CardHeader>
              <CardContent className="text-sm text-zinc-700 space-y-3">
                <p>Desarrollo habitacional con estrategia de preventa y salida por escrituración. Flujo proveniente de apartados y cierre a escritura. Equipo con 4 proyectos previos entregados.</p>
                <p>Este perfil incluye indicadores de TIR, calendario estimado por hitos y principales riesgos de ejecución, comerciales y legales.</p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <Card>
                <CardHeader><h3 className="font-semibold flex items-center gap-2"><Calculator className="w-4 h-4" /> Supuestos</h3></CardHeader>
                <CardContent className="text-sm space-y-2">
                  <div className="flex items-center justify-between"><span>Costo del terreno</span><strong>{formatCurrency(3200000)}</strong></div>
                  <div className="flex items-center justify-between"><span>Costo de obra</span><strong>{formatCurrency(4200000)}</strong></div>
                  <div className="flex items-center justify-between"><span>Gastos y permisos</span><strong>{formatCurrency(600000)}</strong></div>
                  <div className="flex items-center justify-between"><span>Venta estimada</span><strong>{formatCurrency(9800000)}</strong></div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><h3 className="font-semibold flex items-center gap-2"><BarChart3 className="w-4 h-4" /> Sensibilidades</h3></CardHeader>
                <CardContent className="text-sm text-zinc-700">
                  Escenario base: +{project.tir}% TIR. Con +3 meses y +5% costo → ~12–13% TIR. Con −5% costo y ventas anticipadas → ~22–23% TIR.
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6">
              <CardHeader><h3 className="font-semibold flex items-center gap-2"><FileText className="w-4 h-4" /> Documentos (muestra)</h3></CardHeader>
              <CardContent className="text-sm">
                <ul className="list-disc pl-5 space-y-1">
                  <li>Licencia de construcción.pdf</li>
                  <li>Opinión de cumplimiento SAT.pdf</li>
                  <li>Contrato marco de inversión.pdf</li>
                  <li>Acta de avance 25%.pdf</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader><h3 className="font-semibold">Indicadores</h3></CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center justify-between"><span>TIR estimada</span><strong>{project.tir}%</strong></div>
                <div className="flex items-center justify-between"><span>Plazo</span><strong>{project.termMonths} meses</strong></div>
                <div className="flex items-center justify-between"><span>Riesgo</span><strong>{project.risk}</strong></div>
                <div className="flex items-center justify-between"><span>Ticket mínimo</span><strong>{formatCurrency(project.minTicket)}</strong></div>
                <div className="pt-2"><Button className="w-full bg-zinc-900 text-white">Invertir</Button></div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><h3 className="font-semibold flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Riesgos principales</h3></CardHeader>
              <CardContent className="text-sm space-y-2">
                <p><strong>Ejecución:</strong> retrasos de obra → mitigación con hitos y fianzas.</p>
                <p><strong>Comercial:</strong> menor velocidad de ventas → mitigación con preventas.</p>
                <p><strong>Legal:</strong> licencias y derechos → mitigación con data room y revisión notarial.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><h3 className="font-semibold flex items-center gap-2"><TrendingUp className="w-4 h-4" /> Comparables</h3></CardHeader>
              <CardContent className="text-sm text-zinc-700">
                Precio m² zona: {formatCurrency(26500)} · Renta m²: {formatCurrency(280)} · Cap rate objetivo: 6.8%–7.5%.
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
