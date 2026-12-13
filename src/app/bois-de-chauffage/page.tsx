import { getPublicSupabase } from "@/lib/supabase/public"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ProductCard } from "@/components/shop/ProductCard"
import Link from "next/link"
import {
  Trees,
  Droplet,
  Truck,
  ShieldCheck,
  ChevronRight,
  Flame,
  Award,
  Warehouse,
  Ruler,
  HelpCircle,
  Calendar,
} from "lucide-react"

export const metadata = {
  title: "Leña de Calefacción en Estéreos y Palés | LeñaDirecta Aserradero",
  description:
    "Troncos de roble, carpe y haya partidos y secados bajo techo (< 20% humedad). Cortes de 25 cm, 33 cm y 50 cm apilados en palés de 2 a 4 estéreos.",
}

// Rendu dynamique temps réel pour refléter immédiatement toute mise à jour catalogue
export const dynamic = "force-dynamic"

export default async function BoisDeChauffagePage() {
  const supabase = getPublicSupabase()

  // Récupération des produits bois de chauffage et allumage
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .in("category", ["bois_buches", "allumage"])
    .order("unit_price_cents", { ascending: true })

  return (
    <div className="min-h-screen bg-[#121110] text-stone-100 flex flex-col font-sans">
      <Header />

      <main className="flex-1 pb-16">
        {/* Fil d'Ariane */}
        <div className="bg-[#1c1917] border-b border-stone-800 py-3.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <nav className="flex items-center gap-2 text-xs text-stone-400 font-medium">
              <Link href="/" className="hover:text-amber-400 transition-colors">
                Inicio
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
              <Link href="/catalogue" className="hover:text-amber-400 transition-colors">
                Tienda
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
              <span className="text-stone-200">Leña Tradicional</span>
            </nav>
          </div>
        </div>

        {/* Hero Section Bois de Chauffage */}
        <section className="bg-[#181615] border-b border-stone-800 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Trees className="w-4 h-4 text-emerald-400" />
                <span>100% Roble, Carpe y Haya • Bosques Certificados PEFC</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-stone-100 tracking-tight leading-tight">
                Leña de Calefacción <span className="text-amber-500">Seca y Partida</span>
              </h1>

              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Procedente de explotaciones forestales sostenibles y partida en nuestro aserradero, nuestra leña se seca de forma natural bajo naves abiertas ventiladas. Grado de humedad controlado inferior al 20% (Norma NF H1) para un encendido inmediato y un calor generoso.
              </p>

              {/* 4 Piliers Techniques Bois Traditionnel */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs font-semibold">
                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-sky-400 font-bold text-base">&lt; 20% H1</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Humedad controlada en aserradero</div>
                </div>

                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-emerald-400 font-bold text-base">Grupo 1 (G1)</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Frondosas duras de alta densidad</div>
                </div>

                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-amber-400 font-bold text-base">25, 33 y 50 cm</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Cortes calibrados y regulares</div>
                </div>

                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-stone-200 font-bold text-base">Palés Apilados</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Volumen garantizado sin huecos</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grille des Produits Bois Traditionnel */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-100">
                Nuestros Palés de Leña en Stock
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Troncos apilados y flejados con cuidado. Listos para almacenar bajo tu porche o leñera.
              </p>
            </div>

            <div className="text-xs font-bold text-stone-400 bg-stone-900 border border-stone-800 px-3.5 py-2 rounded-xl">
              {products?.length || 0} referencias en stock en aserradero
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products?.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>

        {/* Tableau d'équivalence officiel AFNOR : Stères vs m³ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
                  Transparencia y Normativa Forestal
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-stone-100 mt-1">
                  Entender la Equivalencia Estéreo / Metro Cúbico (m³)
                </h2>
                <p className="text-xs sm:text-sm text-stone-400 mt-1">
                  Tabla oficial de conversión según la norma AFNOR NF B55-001.
                </p>
              </div>

              <Link
                href="/#simulateur"
                className="inline-flex items-center gap-2 bg-stone-900 border border-stone-800 hover:border-amber-500/50 text-amber-400 font-bold text-xs px-4 py-2.5 rounded-xl transition-colors shrink-0"
              >
                <Ruler className="w-4 h-4" />
                <span>Abrir el simulador de estéreos</span>
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-stone-800 text-stone-400 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4">Longitud de los troncos</th>
                    <th className="py-3 px-4">Volumen aparente (m³ apilado)</th>
                    <th className="py-3 px-4">Coeficiente multiplicador</th>
                    <th className="py-3 px-4">Uso recomendado en estufa / hogar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800/80">
                  <tr className="hover:bg-stone-900/40">
                    <td className="py-3.5 px-4 font-bold text-stone-200">100 cm (1 metro de referencia)</td>
                    <td className="py-3.5 px-4 font-bold text-amber-400">1,00 m³</td>
                    <td className="py-3.5 px-4 text-stone-400">1,00</td>
                    <td className="py-3.5 px-4 text-stone-400">Grandes calderas de leña</td>
                  </tr>
                  <tr className="hover:bg-stone-900/40">
                    <td className="py-3.5 px-4 font-bold text-stone-200">50 cm</td>
                    <td className="py-3.5 px-4 font-bold text-amber-400">0,80 m³</td>
                    <td className="py-3.5 px-4 text-stone-400">1,25</td>
                    <td className="py-3.5 px-4 text-stone-400">Chimeneas abiertas amplias e inserts grandes</td>
                  </tr>
                  <tr className="hover:bg-stone-900/40 bg-amber-500/5">
                    <td className="py-3.5 px-4 font-bold text-amber-400">33 cm (Formato Estándar)</td>
                    <td className="py-3.5 px-4 font-bold text-amber-400">0,70 m³</td>
                    <td className="py-3.5 px-4 text-stone-400">1,43</td>
                    <td className="py-3.5 px-4 text-stone-200">La mayoría de estufas de leña e inserts modernos</td>
                  </tr>
                  <tr className="hover:bg-stone-900/40">
                    <td className="py-3.5 px-4 font-bold text-stone-200">25 cm</td>
                    <td className="py-3.5 px-4 font-bold text-amber-400">0,60 m³</td>
                    <td className="py-3.5 px-4 text-stone-400">1,67</td>
                    <td className="py-3.5 px-4 text-stone-400">Estufas compactas de alto rendimiento</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 text-xs text-stone-300 space-y-1">
              <div className="font-bold text-stone-200 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-amber-500" />
                <span>¿Por qué disminuye el volumen en m³ cuando el tronco es más corto?</span>
              </div>
              <p className="text-[11px] text-stone-400 leading-relaxed">
                Cuando los troncos de 1 metro se cortan en 33 cm o 25 cm, las piezas encajan mucho mejor entre sí. Los huecos de aire disminuyen, lo que reduce el volumen geométrico aparente (0,70 m³ en lugar de 1 m³), pero la cantidad de madera, el peso seco y el poder calorífico son exactamente los mismos.
              </p>
            </div>
          </div>
        </section>

        {/* Dépose tout-terrain & chariot élévateur */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="bg-[#181615] border border-stone-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-stone-100">
                  Descarga lo más cerca posible de tu zona de almacenaje
                </h3>
                <p className="text-xs text-stone-400">
                  Nuestro equipamiento logístico especializado te evita la tarea de transportar la leña a mano
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-300">
              <div className="space-y-2 bg-stone-900/60 border border-stone-800 p-4 rounded-xl">
                <div className="font-bold text-stone-100">Carretilla elevadora embarcada</div>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Equipada con ruedas anchas de baja presión, nuestra carretilla todoterreno circula sobre grava, caminos adoquinados y césped sin dañar tu propiedad.
                </p>
              </div>

              <div className="space-y-2 bg-stone-900/60 border border-stone-800 p-4 rounded-xl">
                <div className="font-bold text-stone-100">Descarga bajo porche o garaje</div>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Si el acceso cuenta con una altura libre de 2,10 m y un ancho de 2,30 m, la carretilla entra en tu garaje para depositar allí el palé.
                </p>
              </div>

              <div className="space-y-2 bg-stone-900/60 border border-stone-800 p-4 rounded-xl">
                <div className="font-bold text-stone-100">Cita previa telefónica</div>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Sin franjas imprecisas: nuestro transportista te llama al menos 24h antes para acordar la media jornada exacta según tu disponibilidad.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Retrait Drive */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-stone-900/70 border border-stone-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-wider">
                <Warehouse className="w-4 h-4" />
                <span>Recogida Drive en Aserradero</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-stone-100">
                ¿Dispones de remolque o furgoneta?
              </h3>
              <p className="text-xs text-stone-400">
                Disfruta de un descuento inmediato de 40 € por palé al recoger tu pedido en nuestra explotación forestal o en nuestros almacenes colaboradores.
              </p>
            </div>

            <Link
              href="/nos-depots"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shrink-0 min-h-[44px]"
            >
              <span>Elegir un almacén de recogida</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
