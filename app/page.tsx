'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Building2, ShieldCheck, Coins, BarChart3, Clock, FileText, CheckCircle2, AlertTriangle, TrendingUp, Calculator, Menu, X } from 'lucide-react'
import { Button, Card, CardHeader, CardContent } from '@/components/ui'
import { projects } from '@/lib/projects'
import { formatCurrency, irrSimple, netAfterTax } from '@/lib/utils'
import ProjectModal from '@/components/ProjectModal'

export default function Page() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const [amount, setAmount] = useState(10000)
  const [months, setMonths] = useState(12)
  const [tir, setTir] = useState(16)
  const [taxPct, setTaxPct] = useState(10)

  const results = useMemo(() => {
    const gross = (amount || 0) * irrSimple(tir, months)
    const net = netAfterTax(gross, taxPct)
    const final = (amount || 0) + net
    return { gross, net, final }
  }, [amount, months, tir, taxPct])

  const [selected, setSelected] = useState<any>(null)
  const fundedPct = (p: any) => Math.min(100, Math.round((p.funded / p.goal) * 100))

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="w-6 h-6"/>
            <span className="font-extrabold tracking-tight">PROPTECHMX</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#proyectos" className="hover:opacity-70">Proyectos</a>
            <a href="#como-funciona" className="hover:opacity-70">Cómo funciona</a>
            <a href="#transparencia" className="hover:opacity-70">Transparencia</a>
            <a href="#faq" className="hover:opacity-70">FAQ</a>
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <Button className="bg-white">Ingresar</Button>
            <Button className="bg-zinc-900 text-white">Crear cuenta</Button>
          </div>
          <button className="md:hidden" onClick={()=>setMobileOpen(v=>!v)}>
            {mobileOpen ? <X/> : <Menu/>}
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden border-t border-zinc-200 bg-white">
            <div className="px-4 py-3 flex flex-col gap-3 text-sm">
              <a href="#proyectos" onClick={()=>setMobileOpen(false)}>Proyectos</a>
              <a href="#como-funciona" onClick={()=>setMobileOpen(false)}>Cómo funciona</a>
              <a href="#transparencia" onClick={()=>setMobileOpen(false)}>Transparencia</a>
              <a href="#faq" onClick={()=>setMobileOpen(false)}>FAQ</a>
              <div className="flex gap-2 pt-2">
                <Button className="bg-white flex-1">Ingresar</Button>
                <Button className="bg-zinc-900 text-white flex-1">Crear cuenta</Button>
              </div>
            </div>
          </div>
        )}
      </header>

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.5}} className="text-3xl md:text-5xl font-extrabold leading-tight">
              Invierte en <span className="bg-gradient-to-r from-zinc-900 to-zinc-600 bg-clip-text text-transparent">inmuebles de México</span> desde $100 MXN
            </motion.h1>
            <p className="mt-4 text-zinc-600 text-base md:text-lg">
              Rendimientos auditados, avance de obra con evidencias y liquidez programada. KYC en 2 minutos, SPEI o tarjeta.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-zinc-600">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="w-4 h-4"/>Fondos segregados</span>
              <span className="inline-flex items-center gap-2"><BarChart3 className="w-4 h-4"/>Metodología pública de TIR</span>
              <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4"/>Reportes mensuales</span>
            </div>
            <div className="mt-8 flex gap-3">
              <Button className="bg-zinc-900 text-white">Crear cuenta</Button>
              <Button className="bg-white">Ver oportunidades</Button>
            </div>
          </div>

          <Card className="md:translate-y-2">
            <CardHeader>
              <h3 className="font-semibold flex items-center gap-2"><Calculator className="w-4 h-4"/>Simulador de rendimiento neto</h3>
              <p className="text-sm text-zinc-500">Cálculo ilustrativo. No constituye recomendación de inversión.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm">
                  <span>Monto</span>
                  <input type="number" value={amount} onChange={e=>setAmount(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"/>
                </label>
                <label className="text-sm">
                  <span>Plazo (meses)</span>
                  <input type="number" value={months} onChange={e=>setMonths(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"/>
                </label>
                <label className="text-sm">
                  <span>TIR anual (%)</span>
                  <input type="number" value={tir} onChange={e=>setTir(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"/>
                </label>
                <label className="text-sm">
                  <span>Impuestos estimados (%)</span>
                  <input type="number" value={taxPct} onChange={e=>setTaxPct(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"/>
                </label>
              </div>
              <div className="grid grid-cols-3 gap-3 text-sm">
                <Card className="bg-zinc-50">
                  <CardContent>
                    <div className="text-zinc-500">Ganancia bruta</div>
                    <div className="text-lg font-bold">{formatCurrency(results.gross)}</div>
                  </CardContent>
                </Card>
                <Card className="bg-zinc-50">
                  <CardContent>
                    <div className="text-zinc-500">Impuestos (est.)</div>
                    <div className="text-lg font-bold">{formatCurrency(results.gross - results.net)}</div>
                  </CardContent>
                </Card>
                <Card className="bg-zinc-50">
                  <CardContent>
                    <div className="text-zinc-500">Valor final</div>
                    <div className="text-lg font-bold">{formatCurrency(results.final)}</div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="transparencia" className="py-8 bg-white border-y border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 grid sm:grid-cols-3 gap-4">
          {[
            {icon: <CheckCircle2 className="w-5 h-5"/>, label: 'Proyectos financiados', value: '32'},
            {icon: <TrendingUp className="w-5 h-5"/>, label: 'TIR promedio pagada', value: '16.9%'},
            {icon: <ShieldCheck className="w-5 h-5"/>, label: 'Auditorías trimestrales', value: 'Sí'},
          ].map((m, i)=> (
            <Card key={i} className="bg-gradient-to-b from-zinc-50 to-white">
              <CardContent className="flex items-center gap-3">
                {m.icon}
                <div>
                  <div className="text-2xl font-extrabold">{m.value}</div>
                  <div className="text-sm text-zinc-600">{m.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="proyectos" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Oportunidades</h2>
            <p className="text-zinc-600">Diversifica por ciudad, plazo y riesgo.</p>
          </div>
          <div className="hidden md:flex gap-2">
            <Button className="bg-white">Todos</Button>
            <Button className="bg-white">Financiando</Button>
            <Button className="bg-white">En obra</Button>
            <Button className="bg-white">Pagados</Button>
          </div>
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {projects.map((p)=> (
            <Card key={p.id} className="overflow-hidden">
              <div className="relative">
                <div className="relative w-full h-40">
                  <Image src={p.img} alt={p.title} fill className="object-cover"/>
                </div>
                <div className="absolute top-2 left-2">
                  <span className="inline-flex items-center rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium border border-zinc-200">{p.status}</span>
                </div>
              </div>
              <CardContent className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold leading-snug">{p.title}</h3>
                    <p className="text-sm text-zinc-500">{p.city}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <div className="text-zinc-500">TIR</div>
                    <div className="font-semibold">{p.tir}%</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">Plazo</div>
                    <div className="font-semibold">{p.termMonths}m</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">Mínimo</div>
                    <div className="font-semibold">{formatCurrency(p.minTicket)}</div>
                  </div>
                </div>
                <div>
                  <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-900" style={{width: `${Math.min(100, Math.round((p.funded / p.goal) * 100))}%`}} />
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">Financiado {Math.min(100, Math.round((p.funded / p.goal) * 100))}% — meta {formatCurrency(p.goal)}</div>
                </div>
                <div className="flex gap-2">
                  <Button className="bg-white flex-1" onClick={()=>setSelected(p)}>Ver ficha</Button>
                  <Button className="bg-zinc-900 text-white flex-1">Invertir</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="como-funciona" className="bg-white border-t border-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-3 gap-6">
          {[{
            icon: <FileText className="w-5 h-5"/>,
            title: 'Analizamos y publicamos',
            desc: 'Due diligence, riesgos, comparables y documentos clave disponibles para ti.',
          },{
            icon: <Coins className="w-5 h-5"/>,
            title: 'Invierte desde $100 MXN',
            desc: 'Depósito SPEI o tarjeta. Define tus límites con Auto‑Invest.',
          },{
            icon: <ShieldCheck className="w-5 h-5"/>,
            title: 'Seguimiento y pagos',
            desc: 'Avance de obra, reportes mensuales y distribución de retornos al cierre.',
          }].map((s, i)=> (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="w-10 h-10 rounded-2xl bg-zinc-900 text-white flex items-center justify-center mb-4">{s.icon}</div>
                <h3 className="font-semibold text-lg">{s.title}</h3>
                <p className="text-sm text-zinc-600 mt-1">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Preguntas frecuentes</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {[
            {q:'¿Cómo calculan la TIR?', a:'Usamos metodología pública con supuestos de flujo mensual; publicaremos plantilla auditable y sensibilidades.'},
            {q:'¿Dónde está mi dinero?', a:'Fondos segregados en institución financiera; PROPTECHMX opera la plataforma y la originación.'},
            {q:'¿Puedo salir antes?', a:'Mercado secundario con ventanas quincenales (fase 2). Aplican restricciones y mejores esfuerzos de liquidez.'},
            {q:'¿Impuestos?', a:'Panel fiscal con estimaciones y constancias descargables. Consulta a tu asesor para tu caso concreto.'},
          ].map((f,i)=> (
            <Card key={i}>
              <CardHeader className="font-semibold">{f.q}</CardHeader>
              <CardContent className="text-sm text-zinc-700">{f.a}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <footer className="bg-zinc-900 text-zinc-200">
        <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5"/>
              <span className="font-extrabold">PROPTECHMX</span>
            </div>
            <p className="text-sm mt-2 text-zinc-400">Plataforma de inversión inmobiliaria. Este prototipo es para fines demostrativos.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Legal</h4>
            <ul className="space-y-1 text-sm text-zinc-400">
              <li>Metodología</li>
              <li>Términos y condiciones</li>
              <li>Riesgos</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Recursos</h4>
            <ul className="space-y-1 text-sm text-zinc-400">
              <li>Academia</li>
              <li>Calculadoras</li>
              <li>Blog</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Contacto</h4>
            <ul className="space-y-1 text-sm text-zinc-400">
              <li>hola@proptechmx.mx</li>
              <li>Hermosillo, Sonora</li>
            </ul>
          </div>
        </div>
        <div className="border-top border-zinc-800 text-sm text-zinc-500 py-4 text-center">© {new Date().getFullYear()} PROPTECHMX</div>
      </footer>

      <ProjectModal project={selected} open={!!selected} onClose={()=>setSelected(null)} />
    </div>
  )
}
