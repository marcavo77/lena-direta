import Link from "next/link"
import {
  Truck,
  ShieldCheck,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Phone,
  Maximize2,
  ArrowRight,
  HelpCircle,
  Warehouse,
} from "lucide-react"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"

export const metadata = {
  title: "Entrega de Leña y Condiciones de Acceso | LeñaDirecta",
  description:
    "Descubre el protocolo completo de entrega de LeñaDirecta en camión rígido de 19 toneladas con carretilla todoterreno embarcada. Dimensiones, requisitos de acceso y descarga en garaje.",
}

export default function DeliveryAndAccessPage() {
  return (
    <div className="bg-[#121110] min-h-screen text-stone-100 py-10 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Fil d'Ariane */}
        <nav className="flex items-center gap-2 text-xs text-stone-400 mb-6 font-medium">
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-stone-200">Entrega y Condiciones de Acceso</span>
        </nav>

        {/* Hero Section Solide & Artisanal */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Truck className="w-4 h-4" />
            <span>Logística Especializada de Aserradero</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-100 tracking-tight">
            Entrega y Protocolo de Accesibilidad
          </h1>
          <p className="text-sm sm:text-base text-stone-300 mt-3 max-w-3xl leading-relaxed">
            La entrega de leña partida o pellets en palé (hasta 1,2 toneladas por palé) requiere un equipamiento adaptado. En LeñaDirecta garantizamos una logística transparente con cita previa telefónica y carretilla todoterreno para dejar tus palés exactamente donde los necesitas.
          </p>
        </div>

        {/* 1. Le Camion Porteur 19 Tonnes */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-black">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-100">
                1. Dimensiones de nuestro vehículo de reparto estándar
              </h2>
              <p className="text-xs text-stone-400">
                Camión rígido pesado de 19 Toneladas (MMA) con plataforma elevadora
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 space-y-1">
              <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Longitud</div>
              <div className="text-2xl font-black text-amber-400">10,00 m</div>
              <p className="text-xs text-stone-400">Requiere una vía despejada para maniobrar</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 space-y-1">
              <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Anchura</div>
              <div className="text-2xl font-black text-amber-400">2,50 m</div>
              <p className="text-xs text-stone-400">Prever al menos 3,00 m con los retrovisores</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 space-y-1">
              <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Altura libre</div>
              <div className="text-2xl font-black text-amber-400">3,80 m</div>
              <p className="text-xs text-stone-400">Atención a ramas bajas y cables aéreos</p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/80 border border-stone-800 space-y-1">
              <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Peso en carga</div>
              <div className="text-2xl font-black text-amber-400">19 000 kg</div>
              <p className="text-xs text-stone-400">Prohibido en puentes frágiles o caminos privados blandos</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-stone-300 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-400">Calle sin salida: </span>
              Si tu vivienda se encuentra en una calle sin salida que no permite al camión dar la vuelta, el conductor no podrá circular marcha atrás más de 50 metros por evidentes motivos de seguridad. Indícalo en tu pedido.
            </div>
          </div>
        </div>

        {/* 2. L'Engin de Déchargement : Chariot Embarqué Tout-Terrain */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-stone-950 flex items-center justify-center font-black">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-100">
                2. Carretilla todoterreno embarcada (Moffett / Manitou)
              </h2>
              <p className="text-xs text-stone-400">
                La ventaja LeñaDirecta: descarga directa en tu patio, delante del garaje o en la leñera
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-300">
            <div className="space-y-3">
              <h3 className="font-bold text-stone-100 text-sm">
                ¿Por qué la carretilla todoterreno marca la diferencia?
              </h3>
              <p className="leading-relaxed text-stone-400">
                La mayoría de los transportistas convencionales solo cuentan con una transpaleta manual de ruedas pequeñas y duras. Este equipo se queda atascado con la menor piedra, no rueda sobre grava y no puede subir bordillos.
              </p>
              <p className="leading-relaxed text-stone-400">
                En LeñaDirecta, nuestros camiones están equipados con una carretilla elevadora todoterreno acoplada en la parte trasera. Gracias a sus ruedas anchas motrices, supera grava, hierba firme y pendientes moderadas para dejar el palé lo más cerca posible de tu almacén.
              </p>
            </div>

            <div className="space-y-3 bg-stone-900/60 p-5 rounded-xl border border-stone-800">
              <h4 className="font-bold text-stone-200 text-xs uppercase tracking-wider">
                Requisitos para el paso de la carretilla todoterreno:
              </h4>
              <ul className="space-y-2 text-stone-400 text-xs">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Anchura mínima de puerta o portón: <strong>2,30 m</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Altura libre mínima bajo porche: <strong>2,50 m</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Suelo firme (hormigón, asfalto, grava compactada)</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Terreno embarrado o césped blando: descarga en el límite de la propiedad para proteger tu parcela</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Déroulement Chronologique d'une Livraison */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-black">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-100">
                3. Los 4 pasos de tu entrega LeñaDirecta
              </h2>
              <p className="text-xs text-stone-400">
                Desde la preparación bajo cubierta hasta la firma del albarán
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div className="p-5 rounded-xl bg-stone-900/70 border border-stone-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-sm">
                1
              </div>
              <h3 className="font-bold text-stone-100 text-sm">Validación y Asignación</h3>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Tu pedido se revisa y se asigna a nuestro aserradero. Los palés se flejan y etiquetan con tu referencia.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-stone-900/70 border border-stone-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-sm">
                2
              </div>
              <h3 className="font-bold text-stone-100 text-sm">Llamada de Cita Previa</h3>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                En 24 a 48h laborables, nuestro transportista regional te llama por teléfono para fijar el día y la franja horaria.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-stone-900/70 border border-stone-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-sm">
                3
              </div>
              <h3 className="font-bold text-stone-100 text-sm">Aviso de Llegada (SMS)</h3>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                El día acordado, el conductor te envía un SMS aproximadamente 1 hora antes de su llegada para confirmar su ruta.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-stone-900/70 border border-stone-800 space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-sm">
                4
              </div>
              <h3 className="font-bold text-stone-100 text-sm">Descarga y Control</h3>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Descarga cuidadosa con carretilla elevadora. Compruebas el estado de los palés y firmas el albarán digital.
              </p>
            </div>
          </div>
        </div>

        {/* 4. Foire Aux Questions Spéciale Logistique */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-8 space-y-6">
          <h2 className="text-xl font-bold text-stone-100 flex items-center gap-2 pb-4 border-b border-stone-800">
            <HelpCircle className="w-5 h-5 text-amber-500" />
            <span>Preguntas frecuentes sobre la entrega</span>
          </h2>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-1.5">
              <h3 className="font-bold text-stone-200 text-sm">
                ¿Puede el conductor colocar los troncos dentro de mi leñera o garaje?
              </h3>
              <p className="text-stone-400 leading-relaxed">
                No. El conductor deposita el palé completo en el suelo en el punto accesible para su carretilla elevadora. El desapilado manual de los troncos corresponde al cliente.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-1.5">
              <h3 className="font-bold text-stone-200 text-sm">
                ¿Qué ocurre si no puedo estar presente en la entrega?
              </h3>
              <p className="text-stone-400 leading-relaxed">
                Se recomienda encarecidamente la presencia de un adulto. Si no puedes estar, puedes autorizar a un vecino o enviarnos una autorización escrita permitiendo la descarga en tu acceso despejado.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-1.5">
              <h3 className="font-bold text-stone-200 text-sm">
                ¿Cuál es el protocolo en caso de lluvia el día de la entrega?
              </h3>
              <p className="text-stone-400 leading-relaxed">
                Nuestros palés están cubiertos con film plástico protector en la parte superior. Una lluvia pasajera no afecta al grado de humedad interno de la madera dura H1. Si hay condiciones meteorológicas extremas (nieve intensa, hielo), la ruta se aplaza sin coste adicional para garantizar la seguridad.
              </p>
            </div>
          </div>
        </div>

        {/* Bannière Finale vers le Catalogue */}
        <div className="bg-stone-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-100">
              ¿Listo para pedir tu leña secada bajo techo?
            </h2>
            <p className="text-xs text-stone-400 mt-1 max-w-xl">
              Elige tu especie (roble, carpe, haya), la longitud (33 o 50 cm) o tus pellets certificados Din+.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              href="/catalogue"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all min-h-[44px]"
            >
              <span>Ver el catálogo de leña</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="https://wa.me/34633522345"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600/10 border border-emerald-500/30 hover:border-emerald-500 text-emerald-400 font-bold px-5 py-3.5 rounded-xl text-xs transition-colors min-h-[44px]"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp : +34 633 52 23 45</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
