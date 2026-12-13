import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import Link from "next/link"
import {
  HelpCircle,
  Truck,
  Flame,
  Droplet,
  Trees,
  Warehouse,
  ChevronRight,
  ShieldCheck,
  Building2,
  Phone,
  Ruler,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"

export const metadata = {
  title: "Información Práctica, Guías y Preguntas Frecuentes | LeñaDirecta",
  description:
    "Todos nuestros consejos prácticos: almacenaje de la leña seca, encendido invertido Top-Down, acceso de camión 19T y formas de pago por transferencia bancaria.",
}

export default function InfosPratiquesPage() {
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
              <span className="text-stone-200">Información Práctica y Guías</span>
            </nav>
          </div>
        </div>

        {/* Hero Section Infos Pratiques */}
        <section className="bg-[#181615] border-b border-stone-800 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-4 h-4 text-amber-500" />
                <span>Centro de Recursos y Consejos de Taller</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-stone-100 tracking-tight leading-tight">
                Información Práctica y <span className="text-amber-500">Guías Técnicas</span>
              </h1>

              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Todo lo que necesitas saber para elegir bien tu combustible, preparar el acceso de nuestro camión rígido 19T, almacenar tu leña sin que coja humedad y abonar tu pedido con total seguridad.
              </p>
            </div>
          </div>
        </section>

        {/* 4 Accès Rapides vers les Guides */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/#simulateur"
              className="p-5 rounded-2xl bg-[#1c1917] border border-stone-800 hover:border-amber-500/40 transition-colors group space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center">
                <Ruler className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-100 group-hover:text-amber-400 transition-colors text-sm">
                Calculadora de Estéreos
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                Estima el volumen de leña necesario para tu invierno según tu superficie y aislamiento.
              </p>
            </Link>

            <Link
              href="/livraison-et-acces"
              className="p-5 rounded-2xl bg-[#1c1917] border border-stone-800 hover:border-amber-500/40 transition-colors group space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-100 group-hover:text-amber-400 transition-colors text-sm">
                Entrega y Acceso Camión 19T
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                Dimensiones de vía, descarga con carretilla todoterreno y cita previa telefónica.
              </p>
            </Link>

            <Link
              href="/guide-du-bois"
              className="p-5 rounded-2xl bg-[#1c1917] border border-stone-800 hover:border-amber-500/40 transition-colors group space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-100 group-hover:text-amber-400 transition-colors text-sm">
                Encendido Top-Down y Almacenaje
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                Método sin humo para cuidar el tiro, mantener el cristal limpio y ahorrar un 20% de leña.
              </p>
            </Link>

            <Link
              href="/nos-depots"
              className="p-5 rounded-2xl bg-[#1c1917] border border-stone-800 hover:border-amber-500/40 transition-colors group space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center">
                <Warehouse className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-stone-100 group-hover:text-amber-400 transition-colors text-sm">
                Nuestros 4 Almacenes Drive
              </h3>
              <p className="text-stone-400 text-xs leading-relaxed">
                Ven a recoger directamente tus palés con tu remolque y ahorra 40 € por palé.
              </p>
            </Link>
          </div>
        </section>

        {/* Section FAQ Métier Exhaustive */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
              Preguntas Frecuentes
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-100">
              Preguntas Frecuentes de Nuestros Clientes
            </h2>
            <p className="text-xs sm:text-sm text-stone-400">
              Encuentra todas las respuestas a las dudas logísticas, técnicas y de pago.
            </p>
          </div>

          <div className="space-y-4">
            {/* Q1 : Modalités de paiement */}
            <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-2">
              <h3 className="font-bold text-stone-100 text-base flex items-center gap-2">
                <Building2 className="w-4 h-4 text-amber-500 shrink-0" />
                <span>¿Cómo puedo pagar mi pedido de leña o pellets?</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                El método de pago preferente y más económico es la <strong>Transferencia Bancaria directa (IBAN / SEPA)</strong> a nuestra cuenta oficial de explotación. Al confirmar tu carrito, recibirás los datos completos (IBAN, BIC) así como tu referencia única de pedido (<code className="text-amber-400 bg-stone-900 px-1 py-0.5 rounded font-mono">LD-2026-XXXX</code>) para indicar en el concepto. También ofrecemos la opción de Señal del 30% por transferencia con el resto a la entrega, además del pago seguro con Tarjeta Bancaria.
              </p>
            </div>

            {/* Q2 : Date et RDV de livraison */}
            <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-2">
              <h3 className="font-bold text-stone-100 text-base flex items-center gap-2">
                <Truck className="w-4 h-4 text-amber-500 shrink-0" />
                <span>¿Cómo se concierta la cita para la entrega?</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                En cuanto tu pedido esté confirmado y preparado bajo cubierta, nuestro transportista se pondrá en contacto contigo por teléfono al menos 24 a 48 horas antes del envío. Acordaréis juntos el día exacto y la franja de media jornada (Mañana 8:00-13:00 o Tarde 13:00-18:00). El conductor volverá a llamarte 30 minutos antes de su llegada.
              </p>
            </div>

            {/* Q3 : Humidité et séchage */}
            <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-2">
              <h3 className="font-bold text-stone-100 text-base flex items-center gap-2">
                <Droplet className="w-4 h-4 text-sky-400 shrink-0" />
                <span>¿Cómo garantizáis que la leña está bien seca (&lt; 20% humedad)?</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Nuestra madera se parte tras la tala y se almacena bajo nuestras naves ventiladas durante 18 a 24 meses. Antes de cargar cada palé en el camión, nuestros operarios realizan un control en el corazón del tronco con un higrómetro profesional de puntas. Si un tronco supera el 20% de humedad, el lote no se envía.
              </p>
            </div>

            {/* Q4 : Chariot élévateur et passage délicat */}
            <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-2">
              <h3 className="font-bold text-stone-100 text-base flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>¿Puede la carretilla circular por un camino de grava o césped?</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Sí. A diferencia de las transpaletas manuales convencionales que se bloquean de inmediato con las piedras, nuestro equipo es una carretilla elevadora todoterreno motorizada con neumáticos anchos de baja presión. Atraviesa sin dificultad caminos de grava compactada, adoquines y terrenos de hierba firme para dejar el palé lo más cerca posible de tu zona de almacenaje.
              </p>
            </div>

            {/* Q5 : Consignes des palettes */}
            <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-2">
              <h3 className="font-bold text-stone-100 text-base flex items-center gap-2">
                <Warehouse className="w-4 h-4 text-amber-500 shrink-0" />
                <span>¿Los palés de madera tienen fianza? ¿Qué debo hacer con ellos?</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Los palés de madera utilizados para transportar nuestros troncos y sacos de pellets son palés perdidos sin fianza. Son de tu propiedad. Puedes conservarlos para aislar tu leña del suelo húmedo o cortarlos para usarlos como madera de encendido (madera natural sin tratar). En una entrega posterior, el conductor también puede retirarlos gratuitamente si lo solicitas.
              </p>
            </div>
          </div>
        </section>

        {/* Bannière de Contact */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
          <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <WhatsAppIcon className="w-4 h-4" />
                <span>¿Necesitas asesoramiento personalizado?</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-stone-100">
                Nuestros asesores forestales están a tu disposición
              </h3>
              <p className="text-xs text-stone-400">
                De lunes a sábado de 8:00 a 19:00 por WhatsApp en el <strong>+34 633 52 23 45</strong> o mediante formulario online.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shrink-0 min-h-[44px]"
            >
              <span>Contactar con el aserradero</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
