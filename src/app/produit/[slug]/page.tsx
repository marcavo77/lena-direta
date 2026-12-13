import { getProductBySlug, getRelatedProducts, getAllProductSlugs } from "@/lib/products"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Footer } from "@/components/layout/Footer"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { LanguageSelector } from "@/components/layout/LanguageSelector"
import { ProductPurchaseBox } from "@/components/shop/ProductPurchaseBox"
import { StickyProductBar } from "@/components/mobile/StickyProductBar"
import { DeliveryChecker } from "@/components/shop/DeliveryChecker"
import { ProductCard } from "@/components/shop/ProductCard"
import { formatPrice } from "@/lib/utils"
import {
  ChevronRight,
  ShieldCheck,
  Truck,
  Droplet,
  Trees,
  Award,
  Flame,
  CheckCircle2,
  Info,
  Ruler,
  HelpCircle,
  Sparkles,
} from "lucide-react"

// Rendu dynamique temps réel pour refléter immédiatement toute mise à jour produit
export const dynamic = "force-dynamic"

export async function generateStaticParams() {
  return await getAllProductSlugs()
}

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    return { title: "Producto no encontrado | LeñaDirecta" }
  }

  return {
    title: `${product.name} | LeñaDirecta`,
    description: product.short_description || "Leña de calefacción, pellets y carbón premium con entrega a domicilio.",
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params

  // 1. Fetch produit principal
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  // 2. Fetch produits recommandés / complémentaires
  const relatedProducts = await getRelatedProducts(slug, 3)

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans">
      <main className="flex-1 pb-20 sm:pb-12">
        {/* Fil d'Ariane & Bascule Thème (Sans Header pour focus achat direct) */}
        <div className="bg-stone-900 border-b border-stone-800 py-3 sm:py-3.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
            <nav className="flex items-center gap-2 text-xs text-stone-400 font-medium overflow-hidden">
              <Link href="/" className="hover:text-amber-400 transition-colors shrink-0">
                Inicio
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-stone-600 shrink-0" />
              <Link href="/catalogue" className="hover:text-amber-400 transition-colors shrink-0">
                Catálogo
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-stone-600 shrink-0" />
              <span className="text-stone-200 truncate">{product.name}</span>
            </nav>
            <div className="shrink-0 flex items-center gap-2">
              <ThemeToggle />
              <LanguageSelector />
            </div>
          </div>
        </div>

        {/* Section Principale Fiche Produit (2 colonnes) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Colonne Gauche : Photos & Badges de Qualité (7 colonnes) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-stone-900 border border-stone-800">
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />

                {product.badge && (
                  <div className="absolute top-4 left-4 bg-stone-950/90 border border-stone-700 text-stone-100 text-xs font-bold px-3 py-1.5 rounded-md uppercase tracking-wider backdrop-blur-sm shadow-md">
                    {product.badge}
                  </div>
                )}

                {product.humidity_rate && (
                  <div className="absolute bottom-4 left-4 bg-stone-950/90 border border-stone-700 text-stone-100 text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-2 shadow-lg backdrop-blur-sm">
                    <Droplet className="w-4 h-4 text-sky-400 fill-sky-400 shrink-0" />
                    <span className="text-stone-100 font-bold">
                      Humedad controlada: &lt; {product.humidity_rate}% H1
                    </span>
                  </div>
                )}
              </div>

              {/* 3 Garanties Sous la Photo */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-stone-900 border border-stone-800 rounded-xl p-3.5 text-center">
                  <Award className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
                  <div className="text-xs font-bold text-stone-200">
                    {product.category === "poeles" ? "EcoDesign 2022" : "Norma NF H1"}
                  </div>
                  <div className="text-[11px] text-stone-400 mt-0.5">
                    {product.category === "poeles" ? "Alta Eficiencia 7*" : "Lista para quemar"}
                  </div>
                </div>

                <div className="bg-stone-900 border border-stone-800 rounded-xl p-3.5 text-center">
                  <ShieldCheck className="w-5 h-5 text-emerald-500 mx-auto mb-1.5" />
                  <div className="text-xs font-bold text-stone-200">
                    {product.category === "poeles" ? "Garantía 5 Años" : "PEFC 100%"}
                  </div>
                  <div className="text-[11px] text-stone-400 mt-0.5">
                    {product.category === "poeles" ? "Fundición y Acero grueso" : "Bosques sostenibles"}
                  </div>
                </div>

                <div className="bg-stone-900 border border-stone-800 rounded-xl p-3.5 text-center">
                  <Truck className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
                  <div className="text-xs font-bold text-stone-200">
                    {product.category === "poeles" ? "Palet Embalado" : "Transpaleta Todoterreno"}
                  </div>
                  <div className="text-[11px] text-stone-400 mt-0.5">Entrega en garaje</div>
                </div>
              </div>
            </div>

            {/* Colonne Droite : Achat, Prix & Options (5 colonnes) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500 mb-2">
                  <Flame className="w-4 h-4 fill-amber-600 text-amber-600 dark:fill-amber-500 dark:text-amber-500 shrink-0" />
                  <span>
                    {product.category === "poeles"
                      ? "Calefacción Autónoma y Cocina Ecológica"
                      : "Combustible Garantizado Sin Humo y Ecológico"}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-stone-100 leading-snug">
                  {product.name}
                </h1>
                <p className="text-xs sm:text-sm text-stone-400 mt-3 leading-relaxed">
                  {product.description || product.short_description}
                </p>
              </div>

              {/* Module d'achat interactif avec calcul de remise */}
              <ProductPurchaseBox product={product} />

              {/* Vérification de code postal rapide intégrée */}
              <DeliveryChecker compact />
            </div>
          </div>
        </section>

        {/* SECTION FICHE TECHNIQUE COMPLÈTE & NORMES */}
        <section className="bg-stone-900 border-y border-stone-800 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-black text-stone-100">
                Ficha Técnica y Características
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Todos los datos certificados del producto procedentes de nuestro pliego de condiciones forestal
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tabla técnica */}
              <div className="bg-stone-950 border border-stone-800 rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 bg-stone-900 border-b border-stone-800 font-bold text-xs uppercase tracking-wider text-amber-500">
                  {product.category === "poeles" ? "Especificaciones Técnicas" : "Características Físicas"}
                </div>
                <div className="divide-y divide-stone-800 text-xs">
                  <div className="px-5 py-3 flex justify-between">
                    <span className="text-stone-400">Formato</span>
                    <span className="font-semibold text-stone-200 capitalize">
                      {product.category === "poeles" ? "Palet embalado seguro" : product.packaging}
                    </span>
                  </div>
                  {product.wood_length_cm && (
                    <div className="px-5 py-3 flex justify-between">
                      <span className="text-stone-400">
                        {product.category === "poeles" ? "Longitud máx. de los troncos" : "Longitud de los troncos"}
                      </span>
                      <span className="font-bold text-amber-400">
                        {product.wood_length_cm} cm {product.category !== "poeles" && "(± 2 cm)"}
                      </span>
                    </div>
                  )}
                  {product.volume_stere && (
                    <div className="px-5 py-3 flex justify-between">
                      <span className="text-stone-400">Volumen aparente en estéreos</span>
                      <span className="font-bold text-stone-100">{product.volume_stere} Estéreos</span>
                    </div>
                  )}
                  {product.weight_kg && (
                    <div className="px-5 py-3 flex justify-between">
                      <span className="text-stone-400">
                        {product.category === "poeles" ? "Peso neto del aparato" : "Peso orientativo"}
                      </span>
                      <span className="font-semibold text-stone-200">≈ {product.weight_kg} kg</span>
                    </div>
                  )}
                  {product.species && product.species.length > 0 && (
                    <div className="px-5 py-3 flex justify-between">
                      <span className="text-stone-400">
                        {product.category === "poeles" ? "Materiales y Hogar" : "Especies de madera"}
                      </span>
                      <span className="font-semibold text-stone-200">{product.species.join(", ")}</span>
                    </div>
                  )}
                  {product.humidity_rate && (
                    <div className="px-5 py-3 flex justify-between">
                      <span className="text-stone-400">Clase de humedad</span>
                      <span className="font-bold text-emerald-400">H1 (&lt; {product.humidity_rate}%) Secada</span>
                    </div>
                  )}
                  {product.category === "poeles" && (
                    <div className="px-5 py-3 flex justify-between">
                      <span className="text-stone-400">Normativas medioambientales</span>
                      <span className="font-bold text-emerald-400">EcoDesign 2022 / Alta Eficiencia 7*</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Rendimiento y Consejos de uso */}
              <div className="bg-stone-950 border border-stone-800 rounded-xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="px-5 py-3.5 bg-stone-900 border-b border-stone-800 font-bold text-xs uppercase tracking-wider text-amber-500">
                    {product.category === "poeles"
                      ? "Rendimiento y Consejos de Calefacción"
                      : "Rendimiento Energético y Eficiencia"}
                  </div>
                  <div className="p-5 space-y-4 text-xs text-stone-300 leading-relaxed">
                    {product.category === "poeles" ? (
                      <>
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <strong>Rendimiento Energético Superior (&gt; 80%):</strong> La doble combustión reinyecta aire precalentado para quemar los gases residuales, reduciendo el consumo de leña cerca de un 30%.
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <strong>Sistema Cristal Limpio y Estanco:</strong> Un flujo de aire continuo barre la cara interna del vidrio vitrocerámico para evitar depósitos de hollín y garantizar una visión nítida del fuego.
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <strong>Horno de Cocción Integrado (según modelo):</strong> El horno superior de acero inoxidable o esmaltado alcanza temperatura rápidamente con un control térmico preciso mediante termómetro para todas sus recetas a la leña.
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <strong>Poder Calorífico Inferior (PCI):</strong> Aporta aproximadamente <strong>2.000 kWh</strong> por estéreo de madera dura astillada seca, un rendimiento energético un 30% superior frente a la leña semiseca al 30% de humedad.
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <strong>Protección del Hogar y Cristal Limpio:</strong> Gracias al bajo porcentaje de humedad, la combustión es completa y apenas deposita hollín ni alquitrán en los conductos de humos.
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <strong>Método de Encendido Recomendado:</strong> Utilice el método de encendido superior (Top-Down): coloque los troncos grandes abajo y la madera fina de encendido con la pastilla arriba para reducir los humos a una cuarta parte.
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-5 border-t border-stone-800 bg-stone-900/50 text-xs text-stone-400 flex items-center gap-2">
                  <Info className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>
                    {product.category === "poeles"
                      ? "Se recomienda la instalación por un profesional cualificado para garantizar el máximo rendimiento y seguridad."
                      : "Almacenamiento recomendado: bajo cubierta ventilada o garaje, elevado del suelo sobre listones."}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN PRODUCTOS COMPLEMENTARIOS */}
        {relatedProducts && relatedProducts.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <div className="mb-8">
              <h3 className="text-xl sm:text-2xl font-black text-stone-100">
                Productos Complementarios Imprescindibles
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Complete su pedido para rentabilizar el envío y disfrutar de un fuego perfecto
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}

        {/* Barre d'action collante mobile sous le pouce */}
        <StickyProductBar product={product} />
      </main>

      <Footer />
    </div>
  )
}
