"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2, Loader2, Send } from "lucide-react"
import { notifyTransferSent } from "@/app/actions/order"

interface NotifyPaymentButtonProps {
  orderId: string
  orderNumber: string
  paymentStatus?: string | null
  compact?: boolean
  onNotified?: () => void
}

export function NotifyPaymentButton({
  orderId,
  orderNumber,
  paymentStatus: initialStatus,
  compact = false,
  onNotified,
}: NotifyPaymentButtonProps) {
  const router = useRouter()
  const [status, setStatus] = useState<string | null>(initialStatus || "pending")
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState("")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setStatus(initialStatus || "pending")
  }, [initialStatus])

  const isNotified = status === "transfer_notified"
  const isPaid = status === "paid"

  if (isPaid) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-lg">
        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        <span>Pago validado por el aserradero</span>
      </span>
    )
  }

  if (isNotified) {
    return (
      <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3.5 py-2 rounded-lg">
        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
        <span>Transferencia notificada • Pendiente de validación del aserradero</span>
      </div>
    )
  }

  const handleNotify = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await notifyTransferSent(orderId, reference)
      if (res.success) {
        setStatus("transfer_notified")
        onNotified?.()
        router.refresh()
      } else {
        setError(res.error || "Se ha producido un error")
      }
    } catch {
      setError("Error de conexión con el servidor")
    } finally {
      setLoading(false)
    }
  }

  if (compact) {
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
        <button
          type="button"
          onClick={handleNotify}
          disabled={loading}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-950 bg-amber-500 hover:bg-amber-400 px-3.5 py-1.5 rounded-lg transition-all shadow-sm active:scale-95 disabled:opacity-50 min-h-[36px]"
        >
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5" />
          )}
          <span>Notificar mi transferencia realizada</span>
        </button>
        {error && <span className="text-[11px] text-rose-400">{error}</span>}
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-stone-900 border-2 border-amber-500/40 space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
          <Send className="w-4 h-4" />
        </div>
        <div>
          <h4 className="font-bold text-stone-100 text-sm">
            ¿Ya ha realizado su transferencia bancaria?
          </h4>
          <p className="text-xs text-stone-400 leading-relaxed mt-0.5">
            Notifíquelo en un clic a nuestra administración para que verifiquemos su transferencia y pasemos sus palés a preparación prioritaria.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
        <input
          type="text"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          placeholder={`Ref. o titular emisor (ej.: ${orderNumber})`}
          className="bg-stone-950 border border-stone-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-stone-200 placeholder:text-stone-600 outline-none flex-1 min-h-[42px]"
        />
        <button
          type="button"
          onClick={handleNotify}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs px-5 py-2.5 rounded-lg transition-all min-h-[42px] uppercase tracking-wider shrink-0 active:scale-95 disabled:opacity-50 shadow-sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Enviando...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
              <span>Ya he realizado mi transferencia bancaria</span>
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 p-2.5 rounded-lg">
          {error}
        </div>
      )}
    </div>
  )
}
