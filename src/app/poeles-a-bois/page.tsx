import { getAllProducts } from "@/lib/products"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ProductCard } from "@/components/shop/ProductCard"
import Link from "next/link"
import Image from "next/image"
import {
  Flame,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  Clock,
  Award,
  Zap,
  Utensils,
  Thermometer,
} from "lucide-react"

export const metadata = {
  title: "Estufas de Leña con Horno y Estufas de Pellets | LeñaDirecta",
  description:
    "Descubre nuestras estufas de leña con horno integrado, estufas nórdicas de hierro fundido y estufas de pellets estancas con WiFi. Alta eficiencia EcoDesign 2022 y Flamme Verte 7 estrellas. Entrega en palé protegido.",
}

// Rendu dynamique temps réel pour refléter immédiatement toute mise à jour catalogue
export const dynamic = "force-dynamic"

export default async function PoelesABoisPage() {
  const allProducts = await getAllProducts()
  const stoveProducts = allProducts.filter((p) => p.category === "poeles")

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
              <span className="text-stone-200">Estufas de Leña y Cocinas con Horno</span>
            </nav>
          </div>
        </div>

        {/* HERO SECTION DE LA CATÉGORIE POÊLES */}
        <section className="relative overflow-hidden bg-[#171514] border-b border-stone-800 py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Colonne Gauche : Argumentaire & Titre */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <Utensils className="w-3.5 h-3.5 text-amber-500" />
                  <span>Calefacción de Alto Rendimiento y Horno de Cocción</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-stone-100 tracking-tight leading-tight">
                  Estufas de Leña con Horno y Equipos de Calefacción
                </h1>

                <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                  Combina el placer de un fuego acogedor con el sabor inimitable de la cocina a la leña.
                  Nuestras estufas de hierro fundido y acero refractario incorporan un horno superior acristalado con termómetro de precisión,
                  ofreciendo una calefacción autónoma económica y asados perfectos.
                </p>

                {/* 4 Puces Métier Fortes */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-bold text-stone-300">
                  <div className="flex items-center gap-2 bg-stone-900/90 border border-stone-800 p-2.5 rounded-lg">
                    <Thermometer className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>Horno superior acristalado y termómetro</span>
                  </div>
                  <div className="flex items-center gap-2 bg-stone-900/90 border border-stone-800 p-2.5 rounded-lg">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Norma EcoDesign 2022 y Flamme Verte</span>
                  </div>
                  <div className="flex items-center gap-2 bg-stone-900/90 border border-stone-800 p-2.5 rounded-lg">
                    <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>Rendimiento certificado &gt; 80%</span>
                  </div>
                  <div className="flex items-center gap-2 bg-stone-900/90 border border-stone-800 p-2.5 rounded-lg">
                    <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Entrega en palé embalado</span>
                  </div>
                </div>
              </div>

              {/* Colonne Droite : Visuel du Poêle avec Four en Situation Réelle */}
              <div className="lg:col-span-5">
                <div className="relative aspect-4/5 rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 shadow-2xl">
                  <Image
                    src="/images/products/poele-a-bois-avec-four-gourmet.jpg"
                    alt="Estufa de leña con horno integrado en funcionamiento con llamas vivas"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-stone-950/90 border border-stone-800 backdrop-blur-sm p-3.5 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-stone-100">Hogar Calefactor + Horno Superior</div>
                      <div className="text-[11px] text-stone-400">Pan, gratinados, pizzas y calor suave</div>
                    </div>
                    <span className="text-amber-400 font-extrabold shrink-0 bg-stone-900 border border-amber-500/30 px-2 py-1 rounded">
                      9 a 11 kW
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION GRILLE DES PRODUITS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-wider mb-1.5">
                <Award className="w-4 h-4" />
                <span>Nuestros Modelos y Precios Directos</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-100 tracking-tight">
                Gama de Estufas de Leña, Cocinas y Pellets
              </h2>
            </div>
            <span className="text-xs text-stone-400 font-medium">
              {stoveProducts.length} modelos disponibles
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {stoveProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>

        {/* SECTION LES AVANTAGES DU POÊLE AVEC FOUR */}
        <section className="bg-stone-900 border-t border-b border-stone-800 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <span className="text-amber-500 text-xs font-bold uppercase tracking-wider">
                Confort y Autonomía
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-stone-100 mt-1">
                ¿Por Qué Elegir una Estufa de Leña con Horno Integrado?
              </h3>
              <p className="text-xs sm:text-sm text-stone-400 mt-2">
                El equilibrio perfecto entre la independencia energética y el arte culinario tradicional al fuego de leña.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-5">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4">
                  <Utensils className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-stone-100 text-base mb-2">Cocina Económica 2 en 1</h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Aprovecha el calor de tus troncos para cocinar tus platos sin gastar un solo kilovatio de electricidad. Ideal para guisos a fuego lento y asados sabrosos.
                </p>
              </div>

              <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-5">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-stone-100 text-base mb-2">Doble Combustión Ecológica</h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Los gases procedentes de la madera se reinyectan y queman en una segunda cámara, alcanzando un rendimiento superior al 80% con emisiones mínimas conforme a EcoDesign 2022.
                </p>
              </div>

              <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-5">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-stone-100 text-base mb-2">Inercia Térmica de Hierro Fundido</h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Los componentes de hierro fundido macizo y revestimiento de vermiculita acumulan el calor para liberarlo de forma suave y uniforme en toda la vivienda.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION COMBUSTIBLES ASSOCIÉS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-wider">
                <Truck className="w-4 h-4" />
                <span>Pide Tu Leña Seca Junto con Tu Estufa</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-stone-100">
                Troncos de 33 cm y 50 cm Secados bajo Techo (&lt; 20% H1)
              </h3>
              <p className="text-xs sm:text-sm text-stone-400">
                Alimenta tu nuevo equipo con nuestros estéreos de roble, carpe y haya garantizados listos para usar, logrando un tiro perfecto sin ensuciar el cristal.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/bois-de-chauffage"
                className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md"
              >
                Ver nuestra leña en troncos
              </Link>
              <Link
                href="/granules-de-bois"
                className="bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 font-bold px-4 py-3 rounded-xl text-xs sm:text-sm transition-all"
              >
                Pellets Din+
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
