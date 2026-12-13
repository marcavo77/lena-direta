"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/lib/store/cart"
import { formatPrice } from "@/lib/utils"
import type { Product } from "@/lib/supabase/database.types"
import { useIsAdmin } from "@/lib/hooks/useIsAdmin"
import {
  ShoppingCart,
  Check,
  Truck,
  Warehouse,
  ShieldCheck,
  Plus,
  Minus,
  Sparkles,
  PhoneCall,
  Clock,
  ArrowRight,
} from "lucide-react"

interface ProductPurchaseBoxProps {
  product: Product
}

export function ProductPurchaseBox({ product }: ProductPurchaseBoxProps) {
  const router = useRouter()
  const { isAdmin } = useIsAdmin()
  const [quantity, setQuantity] = useState<number>(1)
  const [deliveryMode, setDeliveryMode] = useState<"delivery" | "drive">("delivery")
  const [added, setAdded] = useState<boolean>(false)

  const addItem = useCartStore((s) => s.addItem)

  // Remise dégressive selon la quantité (comme Brazeco et Simplyfeu)
  const discountPerUnit = quantity >= 3 ? 2000 : quantity === 2 ? 1250 : 0 // en cents
  const driveDiscountPerUnit = deliveryMode === "drive" ? 4000 : 0 // -40€/palette en retrait dépôt

  const effectiveUnitCents = product.unit_price_cents - discountPerUnit - driveDiscountPerUnit
  const totalCents = effectiveUnitCents * quantity

  const pricePerStere =
    product.volume_stere && product.volume_stere > 0
      ? Math.round(effectiveUnitCents / product.volume_stere)
      : null

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  const handleDirectCheckout = () => {
    addItem(product, quantity)
    router.push("/tunnel")
  }

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-7 shadow-lg">
      {/* Selector Modo de Entrega vs Recogida en Almacén */}
      <div className="mb-6">
        <label className="text-xs font-bold text-stone-300 uppercase tracking-wider block mb-2.5">
          Modo de recepción deseado
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setDeliveryMode("delivery")}
            className={`p-3 rounded-lg border text-xs sm:text-sm font-bold transition-colors min-h-[48px] flex items-center justify-center gap-2 text-left ${
              deliveryMode === "delivery"
                ? "bg-amber-500 text-stone-950 border-amber-500"
                : "bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700"
            }`}
          >
            <Truck className="w-4 h-4 shrink-0" />
            <span>Entrega con Transpaleta</span>
          </button>

          <button
            type="button"
            onClick={() => setDeliveryMode("drive")}
            className={`p-3 rounded-lg border text-xs sm:text-sm font-bold transition-colors min-h-[48px] flex items-center justify-center gap-2 text-left ${
              deliveryMode === "drive"
                ? "bg-amber-500 text-stone-950 border-amber-500"
                : "bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700"
            }`}
          >
            <Warehouse className="w-4 h-4 shrink-0" />
            <span>Recogida Almacén (-40€)</span>
          </button>
        </div>
      </div>

      {/* Bloque Precio y Descuentos por Volumen */}
      <div className="bg-stone-950 border border-stone-800 rounded-xl p-4 mb-6">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <div className="text-xs text-stone-400 font-semibold uppercase tracking-wider">
              {deliveryMode === "delivery" ? "Precio IVA incl. con entrega a domicilio" : "Precio IVA incl. recogida en almacén"}
            </div>
            <div className="text-3xl sm:text-4xl font-black text-amber-500 tracking-tight mt-1">
              {formatPrice(effectiveUnitCents)}
            </div>
            {pricePerStere && (
              <div className="text-xs text-stone-400 mt-0.5">
                es decir <span className="text-stone-200 font-bold">{formatPrice(pricePerStere)}</span> / estéreo
              </div>
            )}
          </div>

          <div className="text-right">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2.5 py-1 rounded">
              En stock
            </span>
            <div className="text-[11px] text-stone-400 mt-1">Envío en 48-72h</div>
          </div>
        </div>

        {/* Tabla de descuentos por volumen */}
        <div className="mt-4 pt-3.5 border-t border-stone-800 text-xs">
          <div className="font-bold text-stone-300 mb-1.5">Tarifas decrecientes en el pedido:</div>
          <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
            <div
              className={`p-1.5 rounded border ${
                quantity === 1
                  ? "bg-stone-900 border-amber-500 text-amber-300 font-bold"
                  : "bg-stone-900/60 border-stone-800 text-stone-400"
              }`}
            >
              1 palet: Tarifa normal
            </div>
            <div
              className={`p-1.5 rounded border ${
                quantity === 2
                  ? "bg-stone-900 border-amber-500 text-amber-300 font-bold"
                  : "bg-stone-900/60 border-stone-800 text-stone-400"
              }`}
            >
              2 palets: <strong className="text-emerald-400">-25 €</strong>
            </div>
            <div
              className={`p-1.5 rounded border ${
                quantity >= 3
                  ? "bg-stone-900 border-amber-500 text-amber-300 font-bold"
                  : "bg-stone-900/60 border-stone-800 text-stone-400"
              }`}
            >
              3+ palets: <strong className="text-emerald-400">-60 €</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Selector de Cantidad y Botón Carrito */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="text-xs font-bold text-stone-300">Cantidad:</div>
          <div className="flex items-center border border-stone-700 rounded-lg bg-stone-950">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-10 h-10 flex items-center justify-center text-stone-300 hover:text-white"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-black text-sm text-stone-100">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-10 h-10 flex items-center justify-center text-stone-300 hover:text-white"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="text-xs text-stone-400 ml-auto">
            Total: <strong className="text-stone-100 font-black">{formatPrice(totalCents)}</strong>
          </div>
        </div>

        {/* Acciones: Añadir al carrito + Pedido directo O Modo Administrador */}
        {isAdmin ? (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center space-y-3">
            <div className="flex items-center justify-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Perfil Administrador Aserradero</span>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              Ha iniciado sesión con la cuenta de administración. Los pedidos y la adición al carrito están desactivados para este perfil.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs px-5 py-3 rounded-lg uppercase tracking-wider transition-all min-h-[46px] w-full shadow-md"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Editar este producto en el Panel Admin</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className={`min-h-[52px] rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all active:scale-98 border ${
                added
                  ? "bg-emerald-600 text-white border-emerald-500 shadow-md"
                  : "bg-stone-800 hover:bg-stone-700 text-stone-100 border-stone-700"
              }`}
            >
              {added ? (
                <>
                  <Check className="w-5 h-5 stroke-[2.5]" />
                  <span>¡Añadido al carrito!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5 text-amber-400" />
                  <span>Añadir al carrito</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDirectCheckout}
              className="min-h-[52px] rounded-xl font-black text-sm sm:text-base flex items-center justify-center gap-2 transition-all active:scale-98 bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-md"
            >
              <ArrowRight className="w-5 h-5 stroke-[2.5]" />
              <span>Pedido directo</span>
            </button>
          </div>
        )}

        {/* Garantías bajo el botón */}
        <div className="pt-2 flex flex-col gap-2 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Pago seguro con tarjeta bancaria 3D Secure o transferencia</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Cita telefónica concertada antes de cualquier entrega</span>
          </div>
        </div>
      </div>
    </div>
  )
}
