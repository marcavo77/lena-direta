import Link from "next/link"
import { notFound } from "next/navigation"
import {
  CheckCircle2,
  Package,
  Truck,
  Phone,
  Calendar,
  MapPin,
  Clock,
  Printer,
  ArrowRight,
  ShieldCheck,
  Building2,
  FileText,
} from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { formatPrice } from "@/lib/utils"
import { OrderConfirmationRealtime } from "@/components/checkout/OrderConfirmationRealtime"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"

export const dynamic = "force-dynamic"

interface ConfirmationPageProps {
  params: Promise<{ orderId: string }>
}

export default async function OrderConfirmationPage({ params }: ConfirmationPageProps) {
  const { orderId } = await params
  const supabase = await createClient()

  // Appel de la fonction Postgres RPC sécurisée
  const { data: orderList, error } = await supabase.rpc("get_order_by_id", {
    p_order_id: orderId,
  })

  if (error || !orderList || orderList.length === 0) {
    notFound()
  }

  const order = orderList[0]
  const shipping = order.shipping_address as {
    street?: string
    postal_code?: string
    city?: string
    delivery_notes?: string
    fulfillment_method?: string
    payment_method?: string
    preferred_week?: string
    preferred_time_slot?: string
  }

  const items = (order.items as Array<{
    name: string
    quantity: number
    unit_price_cents: number
    total_cents: number
    wood_species?: string
    log_length_cm?: number
    packaging?: string
  }>) || []

  return (
    <div className="bg-[#121110] min-h-screen text-stone-100 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* En-tête de Succès */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-10 text-center mb-8">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Pedido Registrado con Éxito
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-100 mt-1">
            ¡Gracias por su pedido, {order.customer_name}!
          </h1>
          <p className="text-xs sm:text-sm text-stone-400 mt-2 max-w-xl mx-auto leading-relaxed">
            Se ha enviado un correo electrónico de confirmación con el resumen a{" "}
            <span className="text-stone-200 font-semibold">{order.customer_email}</span>. Sus palés se están asignando en el aserradero.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 bg-stone-900 border border-stone-800 px-5 py-2.5 rounded-xl text-xs sm:text-sm">
            <span className="text-stone-400">Referencia del Pedido:</span>
            <span className="font-mono font-black text-amber-400 text-sm sm:text-base">
              {order.order_number}
            </span>
          </div>
        </div>

        {/* Statut Live + Coordonnées Bancaires (RIB) & Signalement Virement */}
        <OrderConfirmationRealtime
          orderId={order.id}
          orderNumber={order.order_number}
          initialStatus={order.status}
          initialPaymentStatus={order.payment_status}
          totalFormatted={formatPrice(order.total_cents)}
          depositFormatted={formatPrice(Math.round(order.total_cents * 0.3))}
          paymentMethod={shipping.payment_method || "transfer"}
          customerPhone={order.customer_phone}
        />

        {/* Protocole des Prochaines Étapes Logistiques (Inspiré de Brazeco & Simplyfeu) */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-stone-800">
            <h2 className="text-base sm:text-lg font-bold text-stone-100 flex items-center gap-2">
              <Truck className="w-5 h-5 text-amber-500" />
              <span>Próximos pasos de su entrega</span>
            </h2>
            <span className="text-xs text-amber-400 font-semibold">Seguimiento del aserradero</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800/80 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">
                1
              </div>
              <div className="font-bold text-stone-200">Preparación</div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Sus palés de leña se acondicionan bajo nave ventilada en el aserradero.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800/80 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">
                2
              </div>
              <div className="font-bold text-stone-200">Control de Humedad</div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Medición con higrómetro de puntas antes de la carga (&lt; 20% garantizado).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800/80 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">
                3
              </div>
              <div className="font-bold text-stone-200">Cita Telefónica</div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                El transportista le llamará al <span className="text-stone-200">{order.customer_phone}</span> para concertar la franja horaria.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800/80 space-y-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">
                4
              </div>
              <div className="font-bold text-stone-200">Descarga Segura</div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Camión rígido de 19T con plataforma elevadora y carretilla todoterreno hasta su garaje.
              </p>
            </div>
          </div>
        </div>

        {/* Détails de la Commande & Récapitulatif Articles */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 space-y-6 mb-8">
          <h2 className="text-base sm:text-lg font-bold text-stone-100 flex items-center gap-2 pb-4 border-b border-stone-800">
            <Package className="w-5 h-5 text-amber-500" />
            <span>Artículos pedidos</span>
          </h2>

          <div className="divide-y divide-stone-800">
            {items.map((it, idx) => (
              <div key={idx} className="py-3.5 flex items-center justify-between text-xs sm:text-sm">
                <div>
                  <div className="font-bold text-stone-200">{it.name}</div>
                  <div className="text-stone-400 text-xs mt-0.5">
                    Cantidad: {it.quantity} {it.packaging ? `• ${it.packaging}` : ""}
                  </div>
                </div>
                <div className="font-bold text-amber-400 text-sm sm:text-base">
                  {formatPrice(it.total_cents)}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-stone-800 space-y-2 text-xs">
            <div className="flex justify-between text-stone-400">
              <span>Subtotal de artículos</span>
              <span className="text-stone-200 font-semibold">{formatPrice(order.subtotal_cents)}</span>
            </div>
            <div className="flex justify-between text-stone-400">
              <span>Gastos de envío</span>
              <span className="text-stone-200 font-semibold">
                {order.delivery_fee_cents > 0 ? formatPrice(order.delivery_fee_cents) : "Gratis / Incluidos"}
              </span>
            </div>
            <div className="flex justify-between text-base sm:text-lg font-black text-stone-100 pt-3 border-t border-stone-800">
              <span>Total del Pedido (IVA incl.)</span>
              <span className="text-amber-400">{formatPrice(order.total_cents)}</span>
            </div>
          </div>
        </div>

        {/* Coordonnées & Lieu de Dépose */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-xs">
          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-5 space-y-2">
            <div className="font-bold text-stone-200 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-500" />
              <span>Dirección de entrega</span>
            </div>
            <p className="text-stone-300">
              {shipping.street}
              <br />
              {shipping.postal_code} {shipping.city}
            </p>
            {shipping.delivery_notes && (
              <div className="pt-2 text-[11px] text-stone-400 border-t border-stone-800">
                <span className="font-bold text-stone-300">Notas de acceso: </span>
                {shipping.delivery_notes}
              </div>
            )}
          </div>

          <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-5 space-y-2">
            <div className="font-bold text-stone-200 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-500" />
              <span>Condiciones acordadas</span>
            </div>
            <p className="text-stone-300">
              Periodo: {shipping.preferred_week || "La próxima semana"}
              <br />
              Franja horaria:{" "}
              {shipping.preferred_time_slot === "morning"
                ? "Mañana (8:00 - 13:00)"
                : shipping.preferred_time_slot === "afternoon"
                ? "Tarde (13:00 - 18:00)"
                : "Todo el día"}
            </p>
            <div className="pt-2 text-[11px] text-stone-400 border-t border-stone-800">
              Pago: {shipping.payment_method === "deposit" ? "Anticipo 30% + Saldo en entrega" : shipping.payment_method === "transfer" ? "Transferencia bancaria SEPA" : "Tarjeta bancaria segura"}
            </div>
          </div>
        </div>

        {/* Actions & Assistance */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-800">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all min-h-[44px]"
          >
            <span>Volver al inicio de LeñaDirecta</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="https://wa.me/34633522345"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600/10 border border-emerald-500/30 hover:border-emerald-500 text-emerald-400 font-bold px-5 py-3.5 rounded-xl text-xs transition-colors min-h-[44px]"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp Clientes: +34 633 52 23 45</span>
          </a>
        </div>
      </div>
    </div>
  )
}
