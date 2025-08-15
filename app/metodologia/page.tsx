import Link from 'next/link'

export const metadata = {
  title: 'Metodología – PROPTECHMX',
  description: 'Cómo calculamos TIR, ROI y manejamos riesgos en PROPTECHMX.'
}

export default function Metodologia() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 prose prose-zinc">
      <h1 className="!mb-2">Metodología de cálculo y riesgos</h1>
      <p className="text-zinc-600">Esta guía explica cómo estimamos la <strong>TIR</strong>, el <strong>ROI</strong> y cómo interpretamos escenarios y riesgos. Es material informativo; no constituye asesoría financiera.</p>

      <h2>1) Definiciones</h2>
      <ul>
        <li><strong>ROI</strong>: retorno simple = (Ganancia neta / Inversión inicial).</li>
        <li><strong>TIR</strong>: tasa anual que hace que el VAN de los flujos sea 0. Considera el <em>timing</em> de los cobros y es más comparable entre proyectos de distinta duración.</li>
      </ul>

      <h2>2) Convenciones</h2>
      <ul>
        <li>Moneda base: MXN.</li>
        <li>Flujos mensuales; cierre por escrituración o salida del proyecto.</li>
        <li>Comisiones y gastos considerados antes de impuestos.</li>
      </ul>

      <h2>3) Plantilla de cálculo</h2>
      <p>Descarga la plantilla simple para estimar TIR/ROI con tus propios supuestos:</p>
      <p><a className="underline" href="/plantillas/plantilla_TIR.csv" download>Descargar plantilla CSV</a></p>

      <h2>4) Escenarios</h2>
      <p>Publicamos tres escenarios: base, optimista y estresado. El estresado suele incluir +3 meses de plazo y +5% de costos directos.</p>

      <h2>5) Riesgos</h2>
      <ul>
        <li><strong>Ejecución:</strong> retrasos de obra, sobrecostos.</li>
        <li><strong>Comercial:</strong> menor absorción, precio de venta inferior.</li>
        <li><strong>Legal:</strong> licencias y cumplimiento normativo.</li>
      </ul>

      <h2>6) Transparencia</h2>
      <ul>
        <li>Bitácora de obra con evidencias y actas por hito.</li>
        <li>Metodología auditable y documentos clave disponibles para revisión.</li>
      </ul>

      <p className="text-sm text-zinc-500">Última actualización: Agosto 2025.</p>

      <p><Link className="underline" href="/">Volver al inicio</Link></p>
    </main>
  )
}
