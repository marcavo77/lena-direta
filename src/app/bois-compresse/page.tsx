import { getPublicSupabase } from "@/lib/supabase/public"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ProductCard } from "@/components/shop/ProductCard"
import Link from "next/link"
import {
  Flame,
  Droplet,
  ShieldCheck,
  Truck,
  Trees,
  Award,
  ChevronRight,
  Sparkle,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Clock,
  Warehouse,
} from "lucide-react"

export const metadata = {
  title: "Leña Comprimida y Briquetas Densificadas | LeñaDirecta Aserradero",
  description:
    "Compra briquetas de madera densificada de día, packs de noche de larga duración (8h) y bloques 100% roble. Entrega en palé con carretilla todoterreno.",
}

// Rendu dynamique temps réel pour refléter immédiatement toute mise à jour catalogue
export const dynamic = "force-dynamic"

export default async function BoisCompressePage() {
  const supabase = getPublicSupabase()

  // Récupération des produits bois compressé et allumage
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .in("category", ["buches_compressees", "allumage"])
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
              <span className="text-stone-200">Leña Comprimida y Briquetas Densificadas</span>
            </nav>
          </div>
        </div>

        {/* Hero Banner Spécifique Catégorie */}
        <section className="bg-[#181615] border-b border-stone-800 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Flame className="w-4 h-4 fill-amber-500" />
                <span>Máximo Rendimiento Calorífico • Aserradero Directo</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-stone-100 tracking-tight leading-tight">
                Leña Comprimida y <span className="text-amber-500">Briquetas Densificadas</span>
              </h1>

              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Fabricadas exclusivamente a partir de serrín y virutas de roble y frondosas duras sin tratar, nuestras briquetas densificadas ofrecen un poder calorífico excepcional (&gt; 4,8 kWh/kg) con una humedad inferior al 9%.
              </p>

              {/* 4 Piliers Techniques */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs font-semibold">
                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-amber-400 font-bold text-base">&gt; 4,8 kWh/kg</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Poder calorífico (PCI)</div>
                </div>

                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-sky-400 font-bold text-base">&lt; 8,5%</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Humedad ultraseca</div>
                </div>

                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-emerald-400 font-bold text-base">Hasta 8 h</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Brasa continua (Pack noche)</div>
                </div>

                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-amber-400 font-bold text-base">3 veces menos</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Espacio de almacenaje requerido</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grille des Produits Bois Compressé */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-100">
                Nuestras Referencias Disponibles en Stock
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Acondicionadas en palés retractilados herméticos para un almacenaje seguro bajo techo o en garaje.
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

        {/* Tableau Comparatif : Bois Compressé vs Bûches Traditionnelles */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-10 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
                Comparativa Técnica de Aserradero
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-100 mt-1">
                ¿Por Qué Elegir Leña Comprimida?
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Comparativa certificada para 1 tonelada de combustible de madera
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-stone-800 text-stone-400 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4">Criterio de rendimiento</th>
                    <th className="py-3 px-4 bg-amber-500/10 text-amber-400 font-bold rounded-t-lg">
                      Briquetas Comprimidas LeñaDirecta
                    </th>
                    <th className="py-3 px-4 text-stone-300">Troncos Tradicionales</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800/80">
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-stone-300">Poder calorífico (PCI)</td>
                    <td className="py-3.5 px-4 bg-amber-500/5 font-bold text-amber-400">
                      4,8 a 5,0 kWh/kg (Calor intenso)
                    </td>
                    <td className="py-3.5 px-4 text-stone-400">3,8 a 4,0 kWh/kg</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-stone-300">Tasa de humedad</td>
                    <td className="py-3.5 px-4 bg-amber-500/5 font-bold text-emerald-400">
                      &lt; 8,5% (Lista para uso directo)
                    </td>
                    <td className="py-3.5 px-4 text-stone-400">18% a 20% (Norma H1)</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-stone-300">Espacio de almacenaje necesario</td>
                    <td className="py-3.5 px-4 bg-amber-500/5 font-bold text-stone-100">
                      1 m² por 1 palé (Limpio en garaje)
                    </td>
                    <td className="py-3.5 px-4 text-stone-400">3 a 4 m² bajo techo ventilado</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-stone-300">Producción de cenizas</td>
                    <td className="py-3.5 px-4 bg-amber-500/5 font-bold text-amber-400">
                      &lt; 1% (Cristal de la estufa limpio)
                    </td>
                    <td className="py-3.5 px-4 text-stone-400">2% a 3%</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-stone-300">Suciedad en el conducto</td>
                    <td className="py-3.5 px-4 bg-amber-500/5 font-bold text-emerald-400">
                      Casi nula (Cero hollín ni alquitrán)
                    </td>
                    <td className="py-3.5 px-4 text-stone-400">Baja a moderada si está bien seca</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Guide d'utilisation : Comment brûler les bûches densifiées */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="bg-[#181615] border border-stone-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-stone-100">
                  Consejos de uso de nuestro jefe de taller
                </h3>
                <p className="text-xs text-stone-400">
                  Nuestras recomendaciones para aprovechar al máximo tus briquetas densificadas
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-300">
              <div className="space-y-2 bg-stone-900/60 border border-stone-800 p-4 rounded-xl">
                <div className="font-bold text-stone-100 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">
                    1
                  </span>
                  <span>Una sola briqueta cada vez</span>
                </div>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Su poder calorífico es muy denso. Nunca cargues más de una briqueta comprimida en una estufa compacta, ya que la madera se expande ligeramente al arder.
                </p>
              </div>

              <div className="space-y-2 bg-stone-900/60 border border-stone-800 p-4 rounded-xl">
                <div className="font-bold text-stone-100 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">
                    2
                  </span>
                  <span>Encendido con lana de madera</span>
                </div>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Parte una rodaja de briqueta o utiliza una pastilla de lana de madera para iniciar la combustión sin disolventes químicos.
                </p>
              </div>

              <div className="space-y-2 bg-stone-900/60 border border-stone-800 p-4 rounded-xl">
                <div className="font-bold text-stone-100 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">
                    3
                  </span>
                  <span>Almacenaje siempre en lugar seco</span>
                </div>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Las briquetas comprimidas no toleran la humedad directa ni la lluvia. Guárdalas en un garaje cerrado, despensa o cuarto de calderas seco.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Rappel des dépôts et retrait Drive */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-stone-900/70 border border-stone-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-wider">
                <Warehouse className="w-4 h-4" />
                <span>Opción Recogida Drive en Aserradero</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-stone-100">
                Ahorra 40 € por palé recogiendo tu pedido en nuestros almacenes
              </h3>
              <p className="text-xs text-stone-400">
                Nuestros operarios cargan directamente tu remolque o furgoneta en la explotación o en nuestros almacenes colaboradores.
              </p>
            </div>

            <Link
              href="/nos-depots"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shrink-0 min-h-[44px]"
            >
              <span>Ver los 4 almacenes Drive</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
