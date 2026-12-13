import Link from "next/link"
import {
  Trees,
  Award,
  ShieldCheck,
  Flame,
  Truck,
  HeartHandshake,
  ArrowRight,
  Phone,
  CheckCircle2,
  Warehouse,
} from "lucide-react"

export const metadata = {
  title: "¿Quiénes Somos? Explotación Forestal Artesanal | LeñaDirecta",
  description:
    "Descubre la historia de LeñaDirecta: explotación forestal y aserradero comprometido con una madera sostenible, local y certificada PEFC.",
}

export default function AboutPage() {
  return (
    <div className="bg-[#121110] min-h-screen text-stone-100 py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Fil d'Ariane */}
        <nav className="flex items-center gap-2 text-xs text-stone-400 mb-6 font-medium">
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-stone-200">Quiénes somos</span>
        </nav>

        {/* Hero Section Artisanal */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Trees className="w-4 h-4" />
            <span>Explotación Forestal y Comercio de Madera Noble</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-100 tracking-tight">
            La Excelencia de la Leña de Calefacción
          </h1>
          <p className="text-sm sm:text-base text-stone-300 mt-4 leading-relaxed max-w-3xl">
            En LeñaDirecta no somos un simple intermediario de internet: somos apasionados del sector forestal. Desde nuestra explotación central en Vilanova i la Geltrú (Barcelona) y nuestros aserraderos colaboradores, seleccionamos las mejores frondosas duras para ofrecer un calor auténtico, eficiente y sin humo.
          </p>
        </div>

        {/* 3 Valeurs Fondatrices */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-black">
              <Award className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-stone-100">100% Bosques Gestionados (PEFC)</h2>
            <p className="text-xs text-stone-400 leading-relaxed">
              Toda nuestra madera procede exclusivamente de bosques gestionados de forma sostenible bajo certificación PEFC y FSC. Cada árbol aprovechado forma parte de un plan de entresaca silvícola que favorece la regeneración del bosque.
            </p>
          </div>

          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-stone-950 flex items-center justify-center font-black">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-stone-100">Secado bajo Nave Ventilada</h2>
            <p className="text-xs text-stone-400 leading-relaxed">
              El secado es nuestra obsesión. Nuestras trozas se parten y se almacenan durante 18 a 24 meses bajo amplias naves aireadas, protegidas de la lluvia para garantizar una humedad residual estrictamente inferior al 20% (Calidad H1).
            </p>
          </div>

          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-black">
              <Truck className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-stone-100">Logística Propia Directa</h2>
            <p className="text-xs text-stone-400 leading-relaxed">
              Sin sorpresas en la entrega: camiones de 19 toneladas equipados con carretilla todoterreno, cita previa telefónica en 24-48h y descarga en palé retractilado lo más cerca posible de tu garaje.
            </p>
          </div>
        </div>

        {/* L'Engagement Zéro Déchet de Scierie */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-12 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/30">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-100">
                Nuestro compromiso de aprovechamiento integral de la madera
              </h2>
              <p className="text-xs text-stone-400">
                La economía circular aplicada a la silvicultura moderna
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-300">
            <div className="space-y-3 leading-relaxed">
              <p>
                En nuestro proceso de transformación, <strong>no se desperdicia absolutamente ninguna parte del árbol</strong>:
              </p>
              <ul className="space-y-2 text-stone-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>El tronco noble:</strong> partido en troncos regulares de 25 cm, 33 cm o 50 cm para leña de calefacción de alto rendimiento.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>El serrín y las virutas:</strong> desempolvados y prensados a alta presión mecánica para fabricar nuestros pellets Din+ y briquetas nocturnas sin colas ni aglutinantes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span><strong>La corteza natural:</strong> secada para acolchado hortícola y compost forestal.</span>
                </li>
              </ul>
            </div>

            <div className="bg-stone-900/70 p-5 rounded-xl border border-stone-800 space-y-3">
              <h3 className="font-bold text-stone-100 text-sm">
                Cifras que hablan por sí solas:
              </h3>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 bg-stone-950/60 rounded-lg border border-stone-800">
                  <div className="text-xl font-black text-amber-400">&lt; 18%</div>
                  <div className="text-[10px] text-stone-400 uppercase font-bold mt-1">Humedad media</div>
                </div>
                <div className="p-3 bg-stone-950/60 rounded-lg border border-stone-800">
                  <div className="text-xl font-black text-amber-400">100%</div>
                  <div className="text-[10px] text-stone-400 uppercase font-bold mt-1">Bosques certificados</div>
                </div>
                <div className="p-3 bg-stone-950/60 rounded-lg border border-stone-800">
                  <div className="text-xl font-black text-amber-400">4,2 kWh/kg</div>
                  <div className="text-[10px] text-stone-400 uppercase font-bold mt-1">Poder calorífico</div>
                </div>
                <div className="p-3 bg-stone-950/60 rounded-lg border border-stone-800">
                  <div className="text-xl font-black text-amber-400">0%</div>
                  <div className="text-[10px] text-stone-400 uppercase font-bold mt-1">Aditivos químicos</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Coordonnées & Visite du Dépôt */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-12 space-y-4">
          <h2 className="text-lg font-bold text-stone-100 flex items-center gap-2">
            <Warehouse className="w-5 h-5 text-amber-500" />
            <span>Nuestro Almacén Central y Explotación</span>
          </h2>
          <div className="text-xs text-stone-300 space-y-2">
            <p>
              <strong>LeñaDirecta Explotación y Almacén Central</strong>
              <br />
              Carretera de Vilanova a l&apos;Arboç, Km. 2, 08800 Vilanova i la Geltrú, Barcelona, España.
            </p>
            <p className="text-stone-400">
              Atención y recogida Drive de palés: de lunes a viernes de 8:00 a 18:00, y sábados por la mañana de 8:30 a 12:30.
            </p>
          </div>
        </div>

        {/* CTA Vers Catalogue */}
        <div className="text-center">
          <Link
            href="/catalogue"
            className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8 py-4 rounded-xl text-sm transition-all"
          >
            <span>Descubrir nuestros estéreos de leña y pellets</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
