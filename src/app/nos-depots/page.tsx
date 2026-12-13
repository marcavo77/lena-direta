"use client"

import { useState } from "react"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import Link from "next/link"
import {
  Warehouse,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  Truck,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Sparkles,
} from "lucide-react"
import { useCartStore } from "@/lib/store/cart"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"

const DEPOTS = [
  {
    id: "depot-nangis",
    name: "Almacén Principal y Sede de Explotación",
    badge: "Explotación Forestal • Stock permanente",
    address: "Carretera de Vilanova a l'Arboç, Km. 2",
    city: "08800 Vilanova i la Geltrú, Barcelona, España",
    phone: "+34 633 52 23 45",
    hours: "Lun - Vie : 8:00 - 18:30 • Sáb : 8:00 - 16:00",
    description: "Sede de la explotación. Todos nuestros productos se almacenan bajo naves ventiladas. Báscula puente y carretillas de gran tonelaje.",
    access: "Acceso para camiones pesados, turismos y remolques sin restricción.",
  },
  {
    id: "depot-melun",
    name: "Almacén Melun - Sur de Seine-et-Marne (77)",
    badge: "Centro Logístico Regional",
    address: "14 Avenue des Artisans",
    city: "77000 Melun",
    phone: "+34 633 52 23 45",
    hours: "Lun - Vie : 8:30 - 18:00 • Sáb : 8:30 - 13:00",
    description: "Plataforma logística para el área de Melun y Fontainebleau. Carga rápida con carretilla elevadora.",
    access: "Cerca de N105 y A5. Acceso sencillo para remolques y furgonetas.",
  },
  {
    id: "depot-meaux",
    name: "Almacén Meaux - Norte de Seine-et-Marne (77)",
    badge: "Centro Logístico Regional",
    address: "ZI des Saules, Rue des Scieurs",
    city: "77100 Meaux",
    phone: "+34 633 52 23 45",
    hours: "Lun - Vie : 8:00 - 18:00 • Sáb : 8:00 - 12:30",
    description: "Almacén que da servicio a todo el norte 77, Oise y Val-d'Oise. Troncos de 33 cm, 50 cm y pellets Din+ en stock continuo.",
    access: "A 5 minutos de la RN3. Muelle de carga y carretillero disponible.",
  },
  {
    id: "depot-evry",
    name: "Almacén Évry / Corbeil - Essonne (91)",
    badge: "Plataforma Essonne",
    address: "Plateforme Logistique des Bois, Route de Melun",
    city: "91100 Corbeil-Essonnes",
    phone: "+34 633 52 23 45",
    hours: "Lun - Vie : 8:30 - 17:30 • Sáb cerrado",
    description: "Centro logístico dedicado a Essonne y el sur de la región. Carga directa en plataforma o en vehículo comercial.",
    access: "Salida inmediata desde la N104 / A6.",
  },
]

export default function NosDepotsPage() {
  const { setFulfillmentMethod, fulfillmentMethod } = useCartStore()
  const [selectedDepot, setSelectedDepot] = useState<string | null>("depot-nangis")
  const [confirmedMessage, setConfirmedMessage] = useState<string | null>(null)

  const handleSelectDepot = (depotId: string, depotName: string) => {
    setSelectedDepot(depotId)
    setFulfillmentMethod("drive")
    setConfirmedMessage(`Almacén « ${depotName} » seleccionado. Descuento de 40 € / palé activado.`)
    setTimeout(() => setConfirmedMessage(null), 4000)
  }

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
              <span className="text-stone-200">Nuestros Almacenes Drive</span>
            </nav>
          </div>
        </div>

        {/* Hero Section Nos Dépôts */}
        <section className="bg-[#181615] border-b border-stone-800 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Warehouse className="w-4 h-4 text-amber-500" />
                <span>Recogida Drive en Aserradero • Ahorro Inmediato</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-stone-100 tracking-tight leading-tight">
                Nuestros 4 Almacenes y <span className="text-amber-500">Recogida Drive</span>
              </h1>

              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Ven a recoger directamente tus estéreos de leña, briquetas comprimidas o palés de pellets en nuestros almacenes. Ahorras <strong>40 € por palé</strong> en tu pedido y nuestros operarios cargan todos tus palés con carretilla elevadora.
              </p>

              {/* Message de confirmation interactif */}
              {confirmedMessage && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{confirmedMessage}</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Grille des 4 Dépôts */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEPOTS.map((dep) => {
              const isSelected = selectedDepot === dep.id && fulfillmentMethod === "drive"
              return (
                <div
                  key={dep.id}
                  className={`bg-[#1c1917] border-2 rounded-2xl p-6 sm:p-7 space-y-5 transition-all flex flex-col justify-between ${
                    isSelected
                      ? "border-amber-500 bg-amber-500/5 shadow-lg shadow-amber-500/10"
                      : "border-stone-800 hover:border-stone-700"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider bg-stone-900 border border-stone-800 text-amber-400 px-2.5 py-1 rounded-md">
                          {dep.badge}
                        </span>
                        <h3 className="text-lg sm:text-xl font-black text-stone-100 mt-2">
                          {dep.name}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="inline-block bg-amber-500 text-stone-950 font-black text-xs px-2 py-0.5 rounded uppercase">
                          -40 € / palé
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-stone-300 leading-relaxed">
                      {dep.description}
                    </p>

                    <div className="space-y-2 text-xs pt-3 border-t border-stone-800/80">
                      <div className="flex items-center gap-2 text-stone-300">
                        <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>
                          {dep.address}, {dep.city}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-stone-300">
                        <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>{dep.hours}</span>
                      </div>

                      <a
                        href="https://wa.me/34633522345"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-stone-300 hover:text-emerald-400 transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>WhatsApp: {dep.phone}</span>
                      </a>
                    </div>

                    <div className="p-3 bg-stone-900/60 border border-stone-800/80 rounded-xl text-[11px] text-stone-400">
                      <strong className="text-stone-300">Acceso para vehículos: </strong>
                      {dep.access}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-800 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectDepot(dep.id, dep.name)}
                      className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all min-h-[44px] ${
                        isSelected
                          ? "bg-emerald-600 text-white"
                          : "bg-amber-500 hover:bg-amber-400 text-stone-950"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Almacén Drive Activo (-40 € / palé)</span>
                        </>
                      ) : (
                        <>
                          <Warehouse className="w-4 h-4" />
                          <span>Elegir este Almacén para mi pedido</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Comment fonctionne le Drive en 4 étapes */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="bg-[#181615] border border-stone-800 rounded-2xl p-6 sm:p-10 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
                Protocolo Sin Esfuerzo
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-100 mt-1">
                La Recogida Drive en 4 Sencillos Pasos
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">
                Sin carga manual por tu parte: nuestras máquinas colocan el palé directamente en tu vehículo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-5 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-sm">
                  1
                </div>
                <div className="font-bold text-stone-100">Pedido Online</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Elige tus productos marcando «Recogida Drive» para descontar al instante 40 € por palé.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-sm">
                  2
                </div>
                <div className="font-bold text-stone-100">Pago por Transferencia o Tarjeta</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Realiza tu transferencia con el número de referencia recibido en tu confirmación de pedido.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-sm">
                  3
                </div>
                <div className="font-bold text-stone-100">Puesta a Disposición</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Recibirás un SMS en cuanto tus palés estén flejados y listos en el muelle de carga.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-sm">
                  4
                </div>
                <div className="font-bold text-stone-100">Carga con Carretilla</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Acude con tu remolque o furgoneta: nuestro carretillero deposita el palé en solo 3 minutos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Boutique */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 text-center">
          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-8 max-w-2xl mx-auto space-y-4">
            <h3 className="text-xl font-black text-stone-100">
              ¿Listo para hacer tu pedido con recogida Drive?
            </h3>
            <p className="text-xs text-stone-400">
              Encuentra nuestros estéreos de roble de 25, 33 y 50 cm así como nuestros pellets Din+ disponibles de inmediato.
            </p>
            <div className="pt-2">
              <Link
                href="/catalogue"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all min-h-[44px]"
              >
                <span>Acceder a la tienda</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
