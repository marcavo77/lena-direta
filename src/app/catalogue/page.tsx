import { getAllProducts } from "@/lib/products"
import { CatalogBrowser } from "@/components/shop/CatalogBrowser"
import { DeliveryChecker } from "@/components/shop/DeliveryChecker"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Trees, ShieldCheck, Truck, ChevronRight } from "lucide-react"
import Link from "next/link"

// Rendu dynamique temps réel pour refléter immédiatement toute mise à jour catalogue
export const dynamic = "force-dynamic"

export const metadata = {
  title: "Catálogo de Leña, Pellets y Carbón | LeñaDirecta",
  description:
    "Descubre nuestro catálogo completo: leña seca (<20% H1), carbón vegetal hexagonal calidad restaurante 5h+, pellets Din+ y briquetas densificadas. Precios directos de productor con entrega en carretilla todoterreno.",
}

export default async function CataloguePage() {
  const productList = await getAllProducts()

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans">
      <Header />

      <main className="flex-1">
        {/* En-tête du catalogue & Fil d'Ariane */}
        <section className="bg-stone-900 border-b border-stone-800 py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-stone-400 mb-4 font-medium">
              <Link href="/" className="hover:text-amber-400">
                Inicio
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
              <span className="text-stone-200">Catálogo de Combustibles</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-500 font-extrabold mb-2">
                  <Trees className="w-4 h-4" />
                  <span>Explotación y Secado Natural</span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-stone-100 tracking-tight">
                  Catálogo de Leña y Pellets
                </h1>
                <p className="text-xs sm:text-sm text-stone-400 mt-2 max-w-xl leading-relaxed">
                  Troncos de roble y carpe partidos y secados bajo techo (&lt; 20% humedad garantizada), pellets 100% coníferas Din+ y briquetas densificadas. Palés retractilados entregados con carretilla elevadora todoterreno.
                </p>
              </div>

              {/* Rassurance rapide */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 text-xs text-stone-300 bg-stone-950 border border-stone-800 p-3.5 rounded-xl">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Norma NF Leña H1</span>
                </div>
                <span className="hidden sm:inline text-stone-700">•</span>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Descarga en garaje / leñera</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Corps du Catalogue avec Filtres Interactifs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <CatalogBrowser initialProducts={productList} />
        </section>

        {/* Section Éligibilité de livraison en bas de page */}
        <section className="bg-stone-900 border-t border-stone-800 py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <DeliveryChecker />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
