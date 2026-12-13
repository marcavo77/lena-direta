import { getPublicSupabase } from "@/lib/supabase/public"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ProductCard } from "@/components/shop/ProductCard"
import Link from "next/link"
import {
  Flame,
  Award,
  ShieldCheck,
  Truck,
  Droplet,
  ChevronRight,
  Warehouse,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock,
} from "lucide-react"

export const metadata = {
  title: "Pellets de Madera Din+ / EnPlus A1 | LeñaDirecta Aserradero",
  description:
    "Pellets de madera 100% coníferas certificados Din+ y EnPlus A1. Palés de 66 sacos de 15 kg o a granel en camión cisterna con pesaje certificado.",
}

// Rendu dynamique temps réel pour refléter immédiatement toute mise à jour catalogue
export const dynamic = "force-dynamic"

export default async function GranulesDeBoisPage() {
  const supabase = getPublicSupabase()

  // Récupération des produits granulés et pellets
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("category", "granules_pellets")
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
              <span className="text-stone-200">Pellets de Madera</span>
            </nav>
          </div>
        </div>

        {/* Hero Section Pellets */}
        <section className="bg-[#181615] border-b border-stone-800 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4 text-amber-500" />
                <span>Doble Certificación Din+ 7A304 y EnPlus A1</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-stone-100 tracking-tight leading-tight">
                Pellets de Madera <span className="text-amber-500">Calidad Premium</span>
              </h1>

              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Elaborados a partir de subproductos de aserradero (serrín de coníferas sin corteza ni aglutinantes químicos), nuestros pellets de madera garantizan una combustión completa, un calor constante y una suciedad mínima en tu estufa o caldera.
              </p>

              {/* 4 Piliers Techniques Pellets */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs font-semibold">
                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-amber-400 font-bold text-base">&gt; 4,9 kWh/kg</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Alto poder calorífico</div>
                </div>

                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-emerald-400 font-bold text-base">&lt; 0,5%</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Tasa de cenizas residuales</div>
                </div>

                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-sky-400 font-bold text-base">&lt; 8%</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Humedad media</div>
                </div>

                <div className="bg-stone-900 border border-stone-800 p-3 rounded-xl">
                  <div className="text-stone-200 font-bold text-base">&gt; 98,5%</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">Durabilidad mecánica (sin polvo)</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grille des Produits Granulés */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-100">
                Nuestros Formatos de Pellets en Stock
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Disponibles en palé de 66 sacos de 15 kg (990 kg) o a granel con camión cisterna con soplador.
              </p>
            </div>

            <div className="text-xs font-bold text-stone-400 bg-stone-900 border border-stone-800 px-3.5 py-2 rounded-xl">
              {products?.length || 0} referencias en stock en aserradero
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {products?.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>

        {/* Spécifications Techniques Din+ & EnPlus A1 */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-10 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
                Especificaciones de Calidad
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-100 mt-1">
                Ficha de Análisis de Laboratorio
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Resultados de los análisis por lote según las normas europeas ISO 17225-2
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-stone-900/80 border border-stone-800 rounded-xl p-4 space-y-2">
                <div className="flex justify-between pb-2 border-b border-stone-800">
                  <span className="text-stone-400">Origen de la madera</span>
                  <span className="font-bold text-stone-200">100% Coníferas (Pino, Pícea, Abeto)</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-stone-800">
                  <span className="text-stone-400">Diámetro de los pellets</span>
                  <span className="font-bold text-stone-200">6 mm (± 0,5 mm)</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-stone-800">
                  <span className="text-stone-400">Longitud media</span>
                  <span className="font-bold text-stone-200">3,15 a 40 mm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Densidad aparente</span>
                  <span className="font-bold text-stone-200">&gt; 650 kg/m³</span>
                </div>
              </div>

              <div className="bg-stone-900/80 border border-stone-800 rounded-xl p-4 space-y-2">
                <div className="flex justify-between pb-2 border-b border-stone-800">
                  <span className="text-stone-400">Contenido en finos (polvo)</span>
                  <span className="font-bold text-emerald-400">&lt; 0,5% al ensacado</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-stone-800">
                  <span className="text-stone-400">Temperatura de fusión de cenizas</span>
                  <span className="font-bold text-stone-200">&gt; 1 200 °C (Antiescoria)</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-stone-800">
                  <span className="text-stone-400">Aglutinantes o aditivos químicos</span>
                  <span className="font-bold text-emerald-400">0% (Solo lignina natural)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Certificaciones de auditoría</span>
                  <span className="font-bold text-amber-400">Din+ 7A304 • EnPlus A1 FR014</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Focus Livraison Vrac Camion Souffleur */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="bg-[#181615] border border-stone-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-stone-100">
                  Entrega a Granel con Camión Cisterna con Soplador
                </h3>
                <p className="text-xs text-stone-400">
                  Específico para calderas automáticas y silos textiles o de obra
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-300">
              <div className="space-y-2 bg-stone-900/60 border border-stone-800 p-4 rounded-xl">
                <div className="font-bold text-stone-100">Pesaje certificado embarcado</div>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Nuestros camiones disponen de báscula homologada. Pagas exactamente las toneladas inyectadas en tu silo, con ticket impreso in situ.
                </p>
              </div>

              <div className="space-y-2 bg-stone-900/60 border border-stone-800 p-4 rounded-xl">
                <div className="font-bold text-stone-100">Aspiración de polvo</div>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Una manguera de retorno con filtro ciclónico aspira el aire y el posible polvo durante el llenado, garantizando un silo limpio y sin sobrepresión.
                </p>
              </div>

              <div className="space-y-2 bg-stone-900/60 border border-stone-800 p-4 rounded-xl">
                <div className="font-bold text-stone-100">Manguera flexible de hasta 35 metros</div>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  El camión puede permanecer estacionado en la vía pública o en tu patio asfaltado mientras se conecta al racor de llenado de tu instalación.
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
                <span>Recogida Drive en Almacén</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-stone-100">
                -40 € en tu palé de 66 sacos con recogida Drive
              </h3>
              <p className="text-xs text-stone-400">
                Nuestros operarios colocan el palé completo directamente con carretilla elevadora en tu vehículo o remolque en la explotación o en nuestros almacenes.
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
