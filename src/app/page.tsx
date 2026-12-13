import { getAllProducts } from "@/lib/products"
import { ProductCard } from "@/components/shop/ProductCard"
import { StereCalculator } from "@/components/shop/StereCalculator"
import { DeliveryChecker } from "@/components/shop/DeliveryChecker"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { HomeStickyBar } from "@/components/mobile/HomeStickyBar"
import { HeroCarousel } from "@/components/home/HeroCarousel"
import Image from "next/image"
import Link from "next/link"
import {
  Flame,
  ShieldCheck,
  Truck,
  Star,
  CheckCircle2,
  PhoneCall,
  Clock,
  Award,
  ChevronRight,
  Ruler,
  Trees,
  Warehouse,
  ArrowRight,
  Sparkles,
} from "lucide-react"

// Rendu dynamique temps réel pour refléter immédiatement toute mise à jour catalogue
export const dynamic = "force-dynamic"

export default async function HomePage() {
  // Récupération de tous les combustibles actifs (y compris la gamme Charbon de Bois)
  const productList = await getAllProducts()

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 font-sans">
      <Header />

      <main className="flex-1">
        {/* ================= HERO SECTION INSPIRÉE DE BRAZECO (Captures 1 & 3) ================= */}
        <section className="pt-4 pb-12 sm:pt-6 sm:pb-16 bg-[#121110] border-b border-stone-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            {/* 1. Grand Carrousel Auto avec Texte Réel Traduisible (Bois, Pellets, Charbon) */}
            <HeroCarousel />

            {/* 2. Titre d'accroche Spécialiste */}
            <div className="text-center max-w-3xl mx-auto pt-2">
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-stone-100 tracking-tight">
                LeñaDirecta, especialistas en leña de calefacción
              </h2>
              <p className="mt-2.5 text-xs sm:text-base text-stone-400 font-medium">
                Nuestros combustibles 100% naturales para una energía renovable, un alto poder calorífico y un secado certificado.
              </p>
            </div>

            {/* 3. Les 6 Cartes Catégories Clés */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
              {/* Carte 1 : Bois de chauffage */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-between hover:border-amber-500/50 transition-all group">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-900 border border-stone-800 mb-3 sm:mb-4">
                  <Image
                    src="/images/products/chene-charme-33cm.jpg"
                    alt="Leña de calefacción"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-stone-950/80 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                    &lt; 20% H1
                  </div>
                </div>
                <Link
                  href="/bois-de-chauffage"
                  className="w-full text-center bg-[#ea580c] hover:bg-[#c2410c] active:scale-95 text-white font-bold py-2.5 sm:py-3 px-2 rounded-full text-xs tracking-wide transition-colors shadow-sm min-h-[44px] flex items-center justify-center"
                >
                  Leña
                </Link>
              </div>

              {/* Carte 2 : Bois compressé */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-between hover:border-amber-500/50 transition-all group">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-900 border border-stone-800 mb-3 sm:mb-4">
                  <Image
                    src="/images/products/buches-compressees.jpg"
                    alt="Leña comprimida"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-stone-950/80 border border-amber-500/30 text-amber-400 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                    100% Roble
                  </div>
                </div>
                <Link
                  href="/bois-compresse"
                  className="w-full text-center bg-[#ea580c] hover:bg-[#c2410c] active:scale-95 text-white font-bold py-2.5 sm:py-3 px-2 rounded-full text-xs tracking-wide transition-colors shadow-sm min-h-[44px] flex items-center justify-center"
                >
                  Leña comprimida
                </Link>
              </div>

              {/* Carte 3 : Granulés de bois */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-between hover:border-amber-500/50 transition-all group">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-900 border border-stone-800 mb-3 sm:mb-4">
                  <Image
                    src="/images/products/pellets-din-plus.jpg"
                    alt="Pellets de madera"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-stone-950/80 border border-amber-500/30 text-amber-400 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                    Din+ / EnPlus
                  </div>
                </div>
                <Link
                  href="/granules-de-bois"
                  className="w-full text-center bg-[#ea580c] hover:bg-[#c2410c] active:scale-95 text-white font-bold py-2.5 sm:py-3 px-2 rounded-full text-xs tracking-wide transition-colors shadow-sm min-h-[44px] flex items-center justify-center"
                >
                  Pellets de madera
                </Link>
              </div>

              {/* Carte 4 : Charbon de bois hexagonal & artisanal */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-between hover:border-amber-500/50 transition-all group">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-900 border border-stone-800 mb-3 sm:mb-4">
                  <Image
                    src="/images/products/charbon-hexagonal-extrude.png"
                    alt="Carbón vegetal hexagonal de hostelería"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-stone-950/80 border border-amber-500/30 text-amber-400 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                    Brasa 5h+
                  </div>
                </div>
                <Link
                  href="/charbon-de-bois"
                  className="w-full text-center bg-[#ea580c] hover:bg-[#c2410c] active:scale-95 text-white font-bold py-2.5 sm:py-3 px-2 rounded-full text-xs tracking-wide transition-colors shadow-sm min-h-[44px] flex items-center justify-center"
                >
                  Carbón vegetal
                </Link>
              </div>

              {/* Carte 5 : Poêles à bois & Fours */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-between hover:border-amber-500/50 transition-all group">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-900 border border-stone-800 mb-3 sm:mb-4">
                  <Image
                    src="/images/products/poele-a-bois-avec-four-gourmet.jpg"
                    alt="Estufas de leña con horno de cocción y pellets"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-stone-950/80 border border-amber-500/30 text-amber-400 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                    Con Horno
                  </div>
                </div>
                <Link
                  href="/poeles-a-bois"
                  className="w-full text-center bg-[#ea580c] hover:bg-[#c2410c] active:scale-95 text-white font-bold py-2.5 sm:py-3 px-2 rounded-full text-xs tracking-wide transition-colors shadow-sm min-h-[44px] flex items-center justify-center"
                >
                  Estufas de leña
                </Link>
              </div>

              {/* Carte 6 : Retrait Drive & Dépôts */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-between hover:border-amber-500/50 transition-all group">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-900 border border-stone-800 mb-3 sm:mb-4">
                  <Image
                    src="/images/livraison-camion.jpg"
                    alt="Nuestros almacenes drive de aserradero"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-amber-500 text-stone-950 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                    -40 € / palé
                  </div>
                </div>
                <Link
                  href="/nos-depots"
                  className="w-full text-center bg-[#ea580c] hover:bg-[#c2410c] active:scale-95 text-white font-bold py-2.5 sm:py-3 px-2 rounded-full text-xs tracking-wide transition-colors shadow-sm min-h-[44px] flex items-center justify-center"
                >
                  Nuestros 4 Almacenes
                </Link>
              </div>
            </div>

            {/* 4. Vérificateur d'éligibilité et de frais de livraison par code postal */}
            <div id="livraison" className="pt-4 max-w-3xl mx-auto">
              <DeliveryChecker />
            </div>
          </div>
        </section>

        {/* SECTION LES 4 ENGAGEMENTS D'EXCELLENCE */}
        <section className="py-12 bg-stone-900 border-b border-stone-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-stone-950 border border-stone-800 p-5 rounded-xl flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-stone-900 border border-stone-800 text-amber-500 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-100 text-xs sm:text-sm">Humedad &lt; 20% H1</h4>
                  <p className="text-xs text-stone-400 mt-0.5">Secado natural bajo cubierto 18-24 meses</p>
                </div>
              </div>

              <div className="bg-stone-950 border border-stone-800 p-5 rounded-xl flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-stone-900 border border-stone-800 text-amber-500 flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-100 text-xs sm:text-sm">Carretilla Todoterreno</h4>
                  <p className="text-xs text-stone-400 mt-0.5">Circula sobre grava, césped y caminos</p>
                </div>
              </div>

              <div className="bg-stone-950 border border-stone-800 p-5 rounded-xl flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-stone-900 border border-stone-800 text-amber-500 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-100 text-xs sm:text-sm">Franja Confirmada</h4>
                  <p className="text-xs text-stone-400 mt-0.5">Cita previa telefónica acordada</p>
                </div>
              </div>

              <div className="bg-stone-950 border border-stone-800 p-5 rounded-xl flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-stone-900 border border-stone-800 text-amber-500 flex items-center justify-center shrink-0">
                  <Ruler className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-100 text-xs sm:text-sm">Volumen Controlado</h4>
                  <p className="text-xs text-stone-400 mt-0.5">Medición certificada según norma NF</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION CATALOGUE PRINCIPAL */}
        <section id="catalogue" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-wider mb-2">
                <Flame className="w-4 h-4 fill-amber-500" />
                <span>Selección del Productor</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-100">
                Nuestros Combustibles Premium
              </h2>
              <p className="text-stone-400 text-xs sm:text-sm mt-1 max-w-xl">
                Envasados en palés estables o en sacos ventilados para garantizar una combustión sin humo y un rendimiento calorífico máximo.
              </p>
            </div>

            <Link
              href="/catalogue"
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors uppercase tracking-wider"
            >
              <span>Ver todo el catálogo</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {productList.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* SECTION CALCULATEUR DE STÈRES */}
        <section id="simulateur" className="py-16 bg-[#171514] border-t border-b border-stone-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-amber-500 font-bold text-xs uppercase tracking-wider">
                Herramienta de Estimación de Aserradero
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-100 mt-1">
                Calculadora de Necesidades en Estéreos
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-2">
                Ajusta tu superficie y tus hábitos para conocer el volumen exacto necesario para pasar el invierno con total tranquilidad.
              </p>
            </div>

            <StereCalculator />
          </div>
        </section>

        {/* SECTION LIVRAISON PROTOCOLE CAMION 19T */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-amber-500 font-bold text-xs uppercase tracking-wider">
                  Logística Controlada
                </span>
                <h3 className="text-xl sm:text-3xl font-bold text-stone-100 mt-1">
                  Protocolo de Entrega y Carretilla Todoterreno
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 mt-3 leading-relaxed">
                  A diferencia de los transportistas convencionales que dejan los palés de 1.200 kg en la acera, nuestros camiones rígidos de 19T están equipados con una carretilla elevadora todoterreno capaz de circular sobre grava y césped seco para depositar tu pedido directamente frente a tu garaje o bajo tu cobertizo.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-stone-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>Ancho de acceso requerido: al menos 2,80 m</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-stone-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>Pendiente máxima transitable: hasta el 12%</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-stone-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>Concertación de cita telefónica en 24h a 48h</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    href="/livraison-et-acces"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300"
                  >
                    <span>Consultar la guía completa de accesibilidad</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="relative aspect-video rounded-xl overflow-hidden border border-stone-800 bg-stone-900">
                <Image
                  src="/images/livraison-camion.jpg"
                  alt="Carretilla elevadora todoterreno transportando un palé de leña hasta el garaje"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION AVIS CLIENTS VÉRIFIÉS */}
        <section className="py-16 bg-[#141312] border-t border-b border-stone-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-amber-500 font-bold text-xs uppercase tracking-wider">
                Experiencias Reales
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-100 mt-1">
                Se calientan con LeñaDirecta
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Opiniones 100% auténticas recogidas tras la descarga y el control con higrómetro.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-stone-900 border border-stone-800 p-6 rounded-xl">
                <div className="flex text-amber-500 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-stone-300 leading-relaxed italic">
                  &ldquo;Roble bien partido y realmente seco. Comprobado con mi propio higrómetro en la entrega: ¡16% de humedad en el interior! El conductor metió los dos palés bajo mi porche gracias a su carretilla todoterreno. Perfecto.&rdquo;
                </p>
                <div className="mt-4 pt-3 border-t border-stone-800 flex justify-between items-center text-[11px]">
                  <span className="font-bold text-stone-200">Gerardo L. (Vilanova, Barcelona)</span>
                  <span className="text-stone-400">Pedido 3 estéreos 33cm</span>
                </div>
              </div>

              <div className="bg-stone-900 border border-stone-800 p-6 rounded-xl">
                <div className="flex text-amber-500 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-stone-300 leading-relaxed italic">
                  &ldquo;Pellets Din+ de altísima calidad. Muy poco polvo en el fondo de los sacos y casi nada de escoria en el quemador de mi estufa. Entrega puntual con cita telefónica el día anterior.&rdquo;
                </p>
                <div className="mt-4 pt-3 border-t border-stone-800 flex justify-between items-center text-[11px]">
                  <span className="font-bold text-stone-200">Clara M. (Sitges, Barcelona)</span>
                  <span className="text-stone-400">Palé 66 sacos Pellets</span>
                </div>
              </div>

              <div className="bg-stone-900 border border-stone-800 p-6 rounded-xl">
                <div className="flex text-amber-500 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-stone-300 leading-relaxed italic">
                  &ldquo;El simulador de estéreos me recomendó 6 estéreos para nuestra casa de piedra de 140 m². Tras un invierno riguroso, el cálculo fue exacto al milímetro. Lo recomendamos con los ojos cerrados.&rdquo;
                </p>
                <div className="mt-4 pt-3 border-t border-stone-800 flex justify-between items-center text-[11px]">
                  <span className="font-bold text-stone-200">Marcos y Sofía D. (Tarragona)</span>
                  <span className="text-stone-400">Maderas duras 50cm</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION FAQ MÉTIER */}
        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-amber-500 font-bold text-xs uppercase tracking-wider">
              Preguntas Frecuentes
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-100 mt-1">
              Todo lo que debes saber antes de pedir
            </h2>
          </div>

          <div className="space-y-4">
            <details className="group bg-stone-900 border border-stone-800 rounded-xl p-5 text-xs sm:text-sm cursor-pointer [&_summary::-webkit-details-marker]:hidden">
              <summary className="font-bold text-stone-100 flex justify-between items-center list-none">
                <span>¿Cómo medir el grado de humedad de la leña?</span>
                <span className="text-amber-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-stone-400 mt-3 text-xs leading-relaxed">
                El control se realiza partiendo un tronco por la mitad y aplicando las dos puntas de un higrómetro digital calibrado en el centro del corte recién hecho. Una leña H1 lista para usar debe marcar menos del 20%. Todos nuestros lotes se controlan antes de la carga.
              </p>
            </details>

            <details className="group bg-stone-900 border border-stone-800 rounded-xl p-5 text-xs sm:text-sm cursor-pointer [&_summary::-webkit-details-marker]:hidden">
              <summary className="font-bold text-stone-100 flex justify-between items-center list-none">
                <span>¿Qué significa la conversión de estéreo a m³?</span>
                <span className="text-amber-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-stone-400 mt-3 text-xs leading-relaxed">
                Un estéreo equivale a 1 m³ de troncos cortados a 1 metro. Cuando los troncos se cortan en 33 cm, los huecos entre las piezas disminuyen y el volumen aparente apilado pasa a ser de aproximadamente 0,7 m³. La masa de madera y el poder calorífico siguen siendo idénticos.
              </p>
            </details>

            <details className="group bg-stone-900 border border-stone-800 rounded-xl p-5 text-xs sm:text-sm cursor-pointer [&_summary::-webkit-details-marker]:hidden">
              <summary className="font-bold text-stone-100 flex justify-between items-center list-none">
                <span>¿Puedo elegir el día de mi entrega?</span>
                <span className="text-amber-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-stone-400 mt-3 text-xs leading-relaxed">
                Sí. Al realizar tu pedido o durante la llamada del transportista en 24-48h, acordarás una fecha de entrega y una franja de mañana o tarde según tu disponibilidad.
              </p>
            </details>
          </div>
        </section>
      </main>

      <Footer />

      {/* BARRE D'ACTION COLLANTE SUR MOBILE AVEC ANIMATION SMART-SCROLL */}
      <HomeStickyBar />
    </div>
  )
}
