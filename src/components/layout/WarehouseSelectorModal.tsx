"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { Warehouse, MapPin, Check, X, Truck, Clock, ArrowRight } from "lucide-react"
import { useCartStore } from "@/lib/store/cart"

export interface WarehouseOption {
  id: string
  name: string
  address: string
  hours: string
  distanceInfo: string
  isCentral?: boolean
}

export const WAREHOUSES: WarehouseOption[] = [
  {
    id: "nangis-77",
    name: "Almacén Central y Explotación",
    address: "Carretera de Vilanova a l'Arboç, Km. 2, 08800 Vilanova i la Geltrú, Barcelona, España",
    hours: "Lun - Sáb : 08:00 - 18:00",
    distanceInfo: "Stock directo de aserradero (Palés y Pellets)",
    isCentral: true,
  },
  {
    id: "melun-77",
    name: "Almacén Melun Sur (77)",
    address: "Zone Industrielle de Vaux-le-Pénil, 77000 Melun",
    hours: "Lun - Vie : 08:30 - 17:30",
    distanceInfo: "Acceso para remolques y furgonetas",
  },
  {
    id: "meaux-77",
    name: "Almacén Meaux Norte (77)",
    address: "Avenue des Sablons Bouillants, 77100 Meaux",
    hours: "Lun - Vie : 08:30 - 17:30",
    distanceInfo: "Carga con transpaleta",
  },
  {
    id: "evry-91",
    name: "Almacén Évry / Corbeil (91)",
    address: "Avenue des Roissy-Hauts, 91100 Corbeil-Essonnes",
    hours: "Lun - Vie : 08:00 - 17:00",
    distanceInfo: "Cerca de la N104",
  },
]

interface WarehouseSelectorModalProps {
  isOpen: boolean
  onClose: () => void
}

export function WarehouseSelectorModal({ isOpen, onClose }: WarehouseSelectorModalProps) {
  const { fulfillmentMethod, setFulfillmentMethod } = useCartStore()
  const [selectedWarehouseId, setSelectedWarehouseId] = useState<string>("nangis-77")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Verrouillage du scroll arrière-plan
  useEffect(() => {
    if (!isOpen) return

    const scrollY = window.scrollY
    const originalBodyOverflow = document.body.style.overflow
    const originalBodyPosition = document.body.style.position
    const originalBodyTop = document.body.style.top
    const originalBodyWidth = document.body.style.width
    const originalHtmlOverflow = document.documentElement.style.overflow

    document.body.style.overflow = "hidden"
    document.documentElement.style.overflow = "hidden"
    document.body.style.position = "fixed"
    document.body.style.top = `-${scrollY}px`
    document.body.style.width = "100%"

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = originalBodyOverflow
      document.documentElement.style.overflow = originalHtmlOverflow
      document.body.style.position = originalBodyPosition
      document.body.style.top = originalBodyTop
      document.body.style.width = originalBodyWidth
      window.scrollTo(0, scrollY)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen || !mounted) return null

  const handleSelect = (wId: string) => {
    setSelectedWarehouseId(wId)
    setFulfillmentMethod("drive")
    onClose()
  }

  const handleSwitchToDelivery = () => {
    setFulfillmentMethod("delivery")
    onClose()
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Elegir mi almacén de recogida"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onTouchMove={(e) => {
        if (e.target === e.currentTarget) e.preventDefault()
      }}
    >
      <div className="bg-[#1c1917] border border-stone-800 rounded-2xl max-w-lg w-full p-6 text-stone-100 shadow-2xl relative space-y-5">
        {/* En-tête */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center">
              <Warehouse className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-stone-100">
                Elegir mi almacén de recogida (Drive)
              </h3>
              <p className="text-xs text-stone-400">
                Ahorra 40 € por palé viniendo a cargar directamente
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-stone-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Liste des dépôts */}
        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
          {WAREHOUSES.map((w) => {
            const isSelected = selectedWarehouseId === w.id && fulfillmentMethod === "drive"
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => handleSelect(w.id)}
                className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex items-start justify-between gap-3 ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                    : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700 hover:bg-stone-900"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-100">{w.name}</span>
                    {w.isCentral && (
                      <span className="text-[10px] uppercase font-black bg-amber-500 text-stone-950 px-1.5 py-0.2 rounded">
                        Central
                      </span>
                    )}
                  </div>
                  <div className="text-stone-400 flex items-center gap-1.5 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                    <span>{w.address}</span>
                  </div>
                  <div className="text-stone-400 flex items-center gap-1.5 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                    <span>{w.hours}</span>
                  </div>
                </div>

                {isSelected ? (
                  <div className="w-6 h-6 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="text-stone-500 hover:text-stone-300 text-xs shrink-0 mt-1">
                    Elegir
                  </div>
                )}
              </button>
            )
          })}
        </div>

        {/* Option Alternative : Livraison à domicile */}
        <div className="pt-3 border-t border-stone-800 flex items-center justify-between text-xs">
          <span className="text-stone-400">¿Prefieres recibirlo en tu domicilio?</span>
          <button
            type="button"
            onClick={handleSwitchToDelivery}
            className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 transition-colors"
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Cambiar a envío con camión</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
