"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import {
  ShieldCheck,
  Truck,
  MapPin,
  Calendar,
  CreditCard,
  Building2,
  Lock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Clock,
  Phone,
  User,
  Mail,
  ChevronRight,
  Warehouse,
  Eye,
  EyeOff,
  UserCheck,
} from "lucide-react"
import { useCartStore } from "@/lib/store/cart"
import { formatPrice } from "@/lib/utils"
import { AccessDiagnostic } from "@/components/checkout/AccessDiagnostic"
import { createOrder } from "@/app/actions/order"
import { useIsAdmin } from "@/lib/hooks/useIsAdmin"
import { createClient } from "@/lib/supabase/client"

export default function CheckoutTunnelPage() {
  const router = useRouter()
  const { isAdmin } = useIsAdmin()
  const {
    items,
    getItemCount,
    getSubtotalCents,
    getVolumeDiscountCents,
    getDriveDiscountCents,
    getEffectiveDeliveryFeeCents,
    getTotalCents,
    fulfillmentMethod,
    setFulfillmentMethod,
    promoCode,
    promoDiscountCents,
    postalCode: initialPostalCode,
    departmentName,
    accessDiagnostic,
    setAccessDiagnostic,
    clearCart,
  } = useCartStore()

  // Étape courante (1: Coordonnées, 2: Accessibilité, 3: Modalités, 4: Paiement)
  const [step, setStep] = useState<number>(1)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Champs de formulaire
  const [customerName, setCustomerName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [streetAddress, setStreetAddress] = useState("")
  const [postalCode, setPostalCode] = useState(initialPostalCode || "")
  const [city, setCity] = useState("")
  const [deliveryNotes, setDeliveryNotes] = useState("")

  // Étape 3 : Modalités
  const [preferredWeek, setPreferredWeek] = useState("La próxima semana (3 a 5 días laborables)")
  const [preferredTimeSlot, setPreferredTimeSlot] = useState<"morning" | "afternoon" | "flexible">(
    "flexible"
  )

  // Étape 4 : Paiement - Virement Bancaire (RIB) par défaut selon modèle bois & scierie
  const [paymentMethod, setPaymentMethod] = useState<"card" | "deposit" | "transfer">("transfer")
  const [cgvAccepted, setCgvAccepted] = useState(false)

  // État utilisateur connecté & authentification
  const [currentUser, setCurrentUser] = useState<{ id: string; email: string; fullName: string } | null>(null)
  const [checkingAuth, setCheckingAuth] = useState(true)

  // Champs de création / connexion de compte imposés à l'étape 4 pour les visiteurs
  const [accountPassword, setAccountPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isExistingAccount, setIsExistingAccount] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const count = getItemCount()
  const subtotal = getSubtotalCents()
  const volumeDiscount = getVolumeDiscountCents()
  const driveDiscount = getDriveDiscountCents()
  const deliveryFee = getEffectiveDeliveryFeeCents()
  const total = getTotalCents()

  // Redirection si panier vide (après hydratation client)
  const [isHydrated, setIsHydrated] = useState(false)
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  // Détection de l'utilisateur connecté
  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setCurrentUser({
          id: user.id,
          email: user.email || "",
          fullName: (user.user_metadata?.full_name as string) || "",
        })
        setCustomerName((prev) => prev || (user.user_metadata?.full_name as string) || "")
        setCustomerEmail((prev) => prev || user.email || "")
        setCustomerPhone((prev) => prev || (user.user_metadata?.phone as string) || "")
      }
      setCheckingAuth(false)
    })
  }, [])

  // Si l'utilisateur est déjà connecté, l'étape 4 (création de compte) est ignorée automatiquement
  useEffect(() => {
    if (currentUser && step === 4) {
      setStep(5)
    }
  }, [currentUser, step])

  // Restauration du brouillon local
  useEffect(() => {
    try {
      const draft = localStorage.getItem("lenadireta_tunnel_draft")
      if (draft) {
        const parsed = JSON.parse(draft)
        if (parsed.customerName) setCustomerName((p) => p || parsed.customerName)
        if (parsed.customerEmail) setCustomerEmail((p) => p || parsed.customerEmail)
        if (parsed.customerPhone) setCustomerPhone((p) => p || parsed.customerPhone)
        if (parsed.streetAddress) setStreetAddress((p) => p || parsed.streetAddress)
        if (parsed.postalCode) setPostalCode((p) => p || parsed.postalCode)
        if (parsed.city) setCity((p) => p || parsed.city)
        if (parsed.deliveryNotes) setDeliveryNotes((p) => p || parsed.deliveryNotes)
      }
    } catch {}
  }, [])

  // Sauvegarde automatique du brouillon
  useEffect(() => {
    if (!isHydrated) return
    try {
      localStorage.setItem(
        "lenadireta_tunnel_draft",
        JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          streetAddress,
          postalCode,
          city,
          deliveryNotes,
        })
      )
    } catch {}
  }, [customerName, customerEmail, customerPhone, streetAddress, postalCode, city, deliveryNotes, isHydrated])

  if (isAdmin) {
    return (
      <div className="bg-[#121110] min-h-screen text-stone-100 flex items-center justify-center p-4">
        <div className="bg-[#1c1917] border border-amber-500/30 rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-500">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-stone-100">
            Modo Administrador Activo
          </h2>
          <p className="text-xs text-stone-400 leading-relaxed">
            No se pueden realizar pedidos con una cuenta de administrador. Acceda a su panel para gestionar el catálogo, los clientes y las entregas.
          </p>
          <div className="pt-2">
            <Link
              href="/admin"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs px-5 py-3 rounded-xl transition-all uppercase tracking-wider w-full shadow-md min-h-[44px]"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Acceder al Panel de Administración</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (isHydrated && items.length === 0) {
    return (
      <div className="bg-[#121110] min-h-screen text-stone-100 flex items-center justify-center p-4">
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center mx-auto mb-4 text-amber-500">
            <Truck className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-bold text-stone-100">Su carrito está vacío</h1>
          <p className="text-xs text-stone-400 mt-2 mb-6">
            Seleccione sus palés de leña o pellets para iniciar su pedido.
          </p>
          <Link
            href="/catalogue"
            className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 px-4 rounded-xl text-sm transition-all"
          >
            Explorar el catálogo
          </Link>
        </div>
      </div>
    )
  }

  // Validation d'étape avant de passer à la suivante
  const handleNextStep = () => {
    setErrorMessage(null)

    if (step === 1) {
      if (!customerName.trim()) {
        setErrorMessage("Por favor, indique su nombre completo.")
        return
      }
      if (!customerEmail.trim() || !customerEmail.includes("@")) {
        setErrorMessage("Por favor, indique una dirección de correo electrónico válida.")
        return
      }
      if (!customerPhone.trim() || customerPhone.length < 9) {
        setErrorMessage("El teléfono móvil es imprescindible para concertar la cita con el transportista.")
        return
      }
      if (fulfillmentMethod === "delivery") {
        if (!streetAddress.trim()) {
          setErrorMessage("Por favor, indique la dirección exacta de entrega.")
          return
        }
        if (!postalCode.trim() || postalCode.length < 4) {
          setErrorMessage("Por favor, indique el código postal.")
          return
        }
        if (!city.trim()) {
          setErrorMessage("Por favor, indique la localidad.")
          return
        }
      }
      // Si Drive sélectionné, on peut sauter l'étape 2 (diagnostic camion)
      if (fulfillmentMethod === "drive") {
        setStep(3)
        window.scrollTo({ top: 0, behavior: "smooth" })
        return
      }
      setStep(2)
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    if (step === 2) {
      if (!accessDiagnostic?.confirmed) {
        setErrorMessage("Por favor, valide el compromiso de accesibilidad para el camión antes de continuar.")
        return
      }
      setStep(3)
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    if (step === 3) {
      if (currentUser) {
        setStep(5)
      } else {
        setStep(4)
      }
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    if (step === 4) {
      if (!currentUser) {
        if (!accountPassword || accountPassword.length < 6) {
          setErrorMessage("Por favor, defina una contraseña (al menos 6 caracteres) para crear su cuenta de cliente.")
          return
        }
        if (!isExistingAccount && accountPassword !== confirmPassword) {
          setErrorMessage("Las dos contraseñas introducidas no coinciden. Por favor, revíselas.")
          return
        }
      }
      setStep(5)
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
  }

  // Soumission finale de la commande (Étape 5)
  const handleFinalOrder = async () => {
    setErrorMessage(null)

    // Vérification de sécurité du compte si non connecté
    if (!currentUser) {
      if (!accountPassword || accountPassword.length < 6) {
        setErrorMessage("Por favor, defina una contraseña en el paso Cuenta de Cliente antes de finalizar.")
        setStep(4)
        return
      }
      if (!isExistingAccount && accountPassword !== confirmPassword) {
        setErrorMessage("Las dos contraseñas introducidas no coinciden.")
        setStep(4)
        return
      }
    }

    if (!cgvAccepted) {
      setErrorMessage("Por favor, acepte las Condiciones Generales de Venta para finalizar.")
      return
    }

    setSubmitting(true)

    try {
      const res = await createOrder({
        customerName,
        customerEmail,
        customerPhone,
        streetAddress: fulfillmentMethod === "drive" ? "Recogida en Almacén LeñaDirecta - Carretera de Vilanova a l'Arboç, Km. 2" : streetAddress,
        postalCode: fulfillmentMethod === "drive" ? "08800" : postalCode,
        city: fulfillmentMethod === "drive" ? "Vilanova i la Geltrú" : city,
        deliveryNotes,
        fulfillmentMethod,
        preferredWeek,
        preferredTimeSlot,
        paymentMethod,
        promoCode,
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
        accessDiagnostic: fulfillmentMethod === "delivery" ? accessDiagnostic : null,
        accountPassword: !currentUser ? accountPassword : null,
        isExistingAccount,
      })

      if (res.success && res.orderId) {
        clearCart()
        try {
          localStorage.removeItem("lenadireta_tunnel_draft")
        } catch {}
        router.push(`/confirmation/${res.orderId}`)
      } else {
        setErrorMessage(res.error || "Se ha producido un error al registrar el pedido.")
        setSubmitting(false)
      }
    } catch {
      setErrorMessage("Error técnico. Por favor, contacte con nuestro departamento comercial por WhatsApp en el +34 633 52 23 45.")
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-[#121110] min-h-screen text-stone-100 py-6 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* En-tête Sécurisé & Retour Panier */}
        <div className="flex items-center justify-between pb-6 border-b border-stone-800 mb-8">
          <Link
            href="/panier"
            className="inline-flex items-center gap-2 text-xs font-bold text-stone-400 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al carrito</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-stone-400">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>Proceso 100% Seguro SSL 256-bit</span>
          </div>
        </div>

        {/* Indicateur d'Étapes Mobile-First (4 étapes si connecté, 5 étapes si visiteur) */}
        <div className="mb-8">
          {currentUser ? (
            <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
              {/* Étape 1 */}
              <button
                type="button"
                onClick={() => step > 1 && setStep(1)}
                className={`p-2 sm:p-3 rounded-xl border text-xs transition-all ${
                  step === 1
                    ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
                    : step > 1
                    ? "border-emerald-500/40 bg-stone-900 text-stone-300"
                    : "border-stone-800 bg-stone-950/40 text-stone-600"
                }`}
              >
                <div className="text-[10px] uppercase font-bold tracking-wider mb-0.5">Paso 1</div>
                <div className="truncate">Datos</div>
              </button>

              {/* Étape 2 (Accessible seulement si livraison) */}
              <button
                type="button"
                disabled={fulfillmentMethod === "drive" || step < 2}
                onClick={() => step > 2 && setStep(2)}
                className={`p-2 sm:p-3 rounded-xl border text-xs transition-all ${
                  fulfillmentMethod === "drive"
                    ? "border-stone-800/40 bg-stone-950/20 text-stone-600 line-through"
                    : step === 2
                    ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
                    : step > 2
                    ? "border-emerald-500/40 bg-stone-900 text-stone-300"
                    : "border-stone-800 bg-stone-950/40 text-stone-600"
                }`}
              >
                <div className="text-[10px] uppercase font-bold tracking-wider mb-0.5">Paso 2</div>
                <div className="truncate">{fulfillmentMethod === "drive" ? "Almacén (Exento)" : "Acceso 19T"}</div>
              </button>

              {/* Étape 3 */}
              <button
                type="button"
                onClick={() => step > 3 && setStep(3)}
                disabled={step < 3}
                className={`p-2 sm:p-3 rounded-xl border text-xs transition-all ${
                  step === 3
                    ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
                    : step > 3
                    ? "border-emerald-500/40 bg-stone-900 text-stone-300"
                    : "border-stone-800 bg-stone-950/40 text-stone-600"
                }`}
              >
                <div className="text-[10px] uppercase font-bold tracking-wider mb-0.5">Paso 3</div>
                <div className="truncate">Franja</div>
              </button>

              {/* Étape 4 (Règlement direct pour client connecté) */}
              <button
                type="button"
                disabled={step < 3}
                onClick={() => setStep(5)}
                className={`p-2 sm:p-3 rounded-xl border text-xs transition-all ${
                  step === 5
                    ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
                    : "border-stone-800 bg-stone-950/40 text-stone-600"
                }`}
              >
                <div className="text-[10px] uppercase font-bold tracking-wider mb-0.5">Paso 4</div>
                <div className="truncate">Pago</div>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-5 gap-1.5 sm:gap-3 text-center">
              {/* Étape 1 */}
              <button
                type="button"
                onClick={() => step > 1 && setStep(1)}
                className={`p-1.5 sm:p-3 rounded-xl border text-xs transition-all ${
                  step === 1
                    ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
                    : step > 1
                    ? "border-emerald-500/40 bg-stone-900 text-stone-300"
                    : "border-stone-800 bg-stone-950/40 text-stone-600"
                }`}
              >
                <div className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider mb-0.5">Paso 1</div>
                <div className="truncate text-[11px] sm:text-xs">Datos</div>
              </button>

              {/* Étape 2 (Accessible seulement si livraison) */}
              <button
                type="button"
                disabled={fulfillmentMethod === "drive" || step < 2}
                onClick={() => step > 2 && setStep(2)}
                className={`p-1.5 sm:p-3 rounded-xl border text-xs transition-all ${
                  fulfillmentMethod === "drive"
                    ? "border-stone-800/40 bg-stone-950/20 text-stone-600 line-through"
                    : step === 2
                    ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
                    : step > 2
                    ? "border-emerald-500/40 bg-stone-900 text-stone-300"
                    : "border-stone-800 bg-stone-950/40 text-stone-600"
                }`}
              >
                <div className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider mb-0.5">Paso 2</div>
                <div className="truncate text-[11px] sm:text-xs">{fulfillmentMethod === "drive" ? "Almacén" : "Acceso 19T"}</div>
              </button>

              {/* Étape 3 */}
              <button
                type="button"
                onClick={() => step > 3 && setStep(3)}
                disabled={step < 3}
                className={`p-1.5 sm:p-3 rounded-xl border text-xs transition-all ${
                  step === 3
                    ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
                    : step > 3
                    ? "border-emerald-500/40 bg-stone-900 text-stone-300"
                    : "border-stone-800 bg-stone-950/40 text-stone-600"
                }`}
              >
                <div className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider mb-0.5">Paso 3</div>
                <div className="truncate text-[11px] sm:text-xs">Franja</div>
              </button>

              {/* Étape 4 : Compte Client */}
              <button
                type="button"
                onClick={() => step > 4 && setStep(4)}
                disabled={step < 4}
                className={`p-1.5 sm:p-3 rounded-xl border text-xs transition-all ${
                  step === 4
                    ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
                    : step > 4
                    ? "border-emerald-500/40 bg-stone-900 text-stone-300"
                    : "border-stone-800 bg-stone-950/40 text-stone-600"
                }`}
              >
                <div className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider mb-0.5">Paso 4</div>
                <div className="truncate text-[11px] sm:text-xs">Cuenta</div>
              </button>

              {/* Étape 5 : Règlement */}
              <button
                type="button"
                disabled={step < 5}
                className={`p-1.5 sm:p-3 rounded-xl border text-xs transition-all ${
                  step === 5
                    ? "border-amber-500 bg-amber-500/10 text-amber-400 font-bold"
                    : "border-stone-800 bg-stone-950/40 text-stone-600"
                }`}
              >
                <div className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider mb-0.5">Paso 5</div>
                <div className="truncate text-[11px] sm:text-xs">Pago</div>
              </button>
            </div>
          )}
        </div>

        {/* Message d'Erreur Global */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="font-medium">{errorMessage}</div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Formulaires d'Étapes (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* ===================== ÉTAPE 1 : COORDONNÉES ===================== */}
            {step === 1 && (
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-5 sm:p-7 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-stone-100 flex items-center gap-2">
                    <User className="w-5 h-5 text-amber-500" />
                    <span>Sus datos de facturación y contacto</span>
                  </h2>
                  <p className="text-xs text-stone-400 mt-1">
                    El teléfono móvil es imprescindible: el transportista le llamará para concertar la cita de entrega.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-1.5">
                      Nombre y Apellidos *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Carlos García"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-amber-500 min-h-[44px]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1.5">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="carlos.garcia@ejemplo.es"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-amber-500 min-h-[44px]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-300 mb-1.5">
                        Teléfono Móvil (Cita repartidor) *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="612 34 56 78"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-amber-500 min-h-[44px]"
                      />
                    </div>
                  </div>

                  {/* Section Adresse (si livraison à domicile) */}
                  {fulfillmentMethod === "delivery" ? (
                    <div className="pt-4 border-t border-stone-800 space-y-4">
                      <h3 className="text-sm font-bold text-stone-200 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-amber-500" />
                        <span>Dirección de entrega del combustible</span>
                      </h3>

                      <div>
                        <label className="block text-xs font-bold text-stone-300 mb-1.5">
                          Calle, número / vía de acceso *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Calle de los Robles, 14"
                          value={streetAddress}
                          onChange={(e) => setStreetAddress(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-amber-500 min-h-[44px]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1.5">
                            Código Postal *
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={5}
                            required
                            placeholder="08800"
                            value={postalCode}
                            onChange={(e) => setPostalCode(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 font-mono focus:outline-none focus:border-amber-500 min-h-[44px]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1.5">
                            Localidad *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Vilanova i la Geltrú"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-700 rounded-xl px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-amber-500 min-h-[44px]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-300 mb-1.5">
                          Instrucciones específicas para el portal / telefonillo (opcional)
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Código del portal, presencia de perros, puerta lateral a la izquierda..."
                          value={deliveryNotes}
                          onChange={(e) => setDeliveryNotes(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl p-3 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="pt-4 border-t border-stone-800 p-4 rounded-xl bg-stone-900/60 border border-stone-800 text-xs text-stone-300">
                      <div className="font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                        <Warehouse className="w-4 h-4" /> Modalidad Recogida en Almacén
                      </div>
                      Sus palés estarán disponibles en 24 horas laborables en el Almacén Central LeñaDirecta (Carretera de Vilanova a l&apos;Arboç, Km. 2, 08800 Vilanova i la Geltrú, Barcelona, España). Acuda con su confirmación y un vehículo adecuado.
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-4 px-6 rounded-xl transition-all min-h-[48px]"
                >
                  <span>Continuar hacia {fulfillmentMethod === "drive" ? "la franja de recogida" : "el diagnóstico de acceso"}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* ===================== ÉTAPE 2 : DIAGNOSTIC D'ACCÈS ===================== */}
            {step === 2 && (
              <div className="space-y-6">
                <AccessDiagnostic
                  value={accessDiagnostic}
                  onChange={(d) => setAccessDiagnostic(d)}
                />

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-stone-900 border border-stone-800 text-stone-300 font-bold py-3.5 px-5 rounded-xl text-xs hover:border-stone-700 transition-colors min-h-[44px]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Modificar mis datos</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 px-6 rounded-xl transition-all min-h-[44px]"
                  >
                    <span>Validar acceso y elegir franja</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* ===================== ÉTAPE 3 : CRÉNEAU & MODALITÉS ===================== */}
            {step === 3 && (
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-5 sm:p-7 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-stone-100 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-amber-500" />
                    <span>Franja y Condiciones de Cita</span>
                  </h2>
                  <p className="text-xs text-stone-400 mt-1">
                    Indique su disponibilidad preferente. Nuestro transportista confirmará la franja exacta mediante llamada directa.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-2">
                      Periodo de entrega deseado
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        "La próxima semana (3 a 5 días laborables)",
                        "Dentro de 2 semanas",
                        "Pedido diferido (Más de 3 semanas)",
                      ].map((week) => (
                        <button
                          key={week}
                          type="button"
                          onClick={() => setPreferredWeek(week)}
                          className={`p-3 rounded-xl border text-left text-xs transition-all ${
                            preferredWeek === week
                              ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                              : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
                          }`}
                        >
                          <div className="font-bold text-stone-100">{week}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-300 mb-2">
                      Franja horaria preferida
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPreferredTimeSlot("morning")}
                        className={`p-3 rounded-xl border text-left text-xs transition-all ${
                          preferredTimeSlot === "morning"
                            ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                            : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
                        }`}
                      >
                        <div className="font-bold text-stone-100">Mañana (8:00 - 13:00)</div>
                        <div className="text-[11px] text-stone-400 mt-0.5">Primer turno de ruta</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreferredTimeSlot("afternoon")}
                        className={`p-3 rounded-xl border text-left text-xs transition-all ${
                          preferredTimeSlot === "afternoon"
                            ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                            : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
                        }`}
                      >
                        <div className="font-bold text-stone-100">Tarde (13:00 - 18:00)</div>
                        <div className="text-[11px] text-stone-400 mt-0.5">Segundo turno</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreferredTimeSlot("flexible")}
                        className={`p-3 rounded-xl border text-left text-xs transition-all ${
                          preferredTimeSlot === "flexible"
                            ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                            : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
                        }`}
                      >
                        <div className="font-bold text-stone-100">Todo el día</div>
                        <div className="text-[11px] text-stone-400 mt-0.5">Entrega prioritaria más rápida</div>
                      </button>
                    </div>
                  </div>

                  {/* Rappel du protocole de livraison */}
                  <div className="p-4 bg-stone-900 border border-stone-800 rounded-xl text-xs text-stone-300 space-y-2">
                    <div className="font-bold text-amber-400 flex items-center gap-1.5">
                      <Clock className="w-4 h-4" /> Protocolo de entrega segura:
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-stone-400 text-[11px]">
                      <li>El transportista le llamará con 24 a 48 h de antelación para fijar la hora de llegada.</li>
                      <li>Presencia obligatoria de un adulto para firmar el albarán de conformidad.</li>
                      <li>Descarga lo más cerca posible de su zona de almacenamiento según la accesibilidad de la carretilla todoterreno.</li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(fulfillmentMethod === "drive" ? 1 : 2)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-stone-900 border border-stone-800 text-stone-300 font-bold py-3.5 px-5 rounded-xl text-xs hover:border-stone-700 transition-colors min-h-[44px]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Volver</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 px-6 rounded-xl transition-all min-h-[44px]"
                  >
                    <span>{currentUser ? "Pasar a la forma de pago" : "Continuar hacia mi cuenta de cliente"}</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* ===================== ÉTAPE 4 : CRÉATION / CONNEXION COMPTE (VISITEURS UNIQUEMENT) ===================== */}
            {step === 4 && !currentUser && (
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-5 sm:p-7 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-stone-100 flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-amber-500" />
                    <span>Su Cuenta de Cliente LeñaDirecta</span>
                  </h2>
                  <p className="text-xs text-stone-400 mt-1">
                    Su cuenta es indispensable para validar el pedido, hacer seguimiento del envío de sus palés y consultar sus facturas.
                  </p>
                </div>

                {!checkingAuth && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#121110] border-2 border-amber-500/60 space-y-4 shadow-lg shadow-amber-500/5">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500 text-stone-950 text-[10px] uppercase font-black tracking-wider mb-1">
                          Paso Obligatorio
                        </div>
                        <h3 className="text-base font-bold text-stone-100">
                          {isExistingAccount
                            ? "Iniciar sesión en su Cuenta de Cliente"
                            : "Creación de su Cuenta de Cliente para validar"}
                        </h3>
                        <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                          {isExistingAccount
                            ? "Su cuenta ya existe. Introduzca su contraseña para vincular su pedido y acceder al seguimiento en directo."
                            : "¡Sus datos ya están guardados! Elija simplemente su contraseña para activar su área de cliente segura, seguir el envío de su pedido y validarlo."}
                        </p>
                      </div>
                    </div>

                    {/* Rappel des données client déjà collectées */}
                    <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-stone-500 text-[11px] block">Titular del pedido:</span>
                        <span className="text-stone-200 font-semibold truncate block mt-0.5">
                          {customerName || "Cliente"}
                        </span>
                      </div>
                      <div>
                        <span className="text-stone-500 text-[11px] block">Correo de acceso:</span>
                        <span className="text-amber-400 font-mono font-semibold truncate block mt-0.5">
                          {customerEmail || "No indicado"}
                        </span>
                      </div>
                    </div>

                    {/* Formulaire mot de passe */}
                    {!isExistingAccount ? (
                      <div className="space-y-3 pt-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-stone-300 mb-1">
                              Defina su contraseña *
                            </label>
                            <div className="relative">
                              <input
                                type={showPassword ? "text" : "password"}
                                required
                                minLength={6}
                                value={accountPassword}
                                onChange={(e) => setAccountPassword(e.target.value)}
                                placeholder="Al menos 6 caracteres"
                                className="w-full bg-[#1c1917] border border-stone-700 rounded-xl px-3.5 py-3 pr-10 text-xs text-stone-100 focus:outline-none focus:border-amber-500 min-h-[44px]"
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200 p-1"
                                aria-label="Mostrar u ocultar la contraseña"
                              >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-stone-300 mb-1">
                              Confirme la contraseña *
                            </label>
                            <div className="relative">
                              <input
                                type={showConfirmPassword ? "text" : "password"}
                                required
                                minLength={6}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Repita la contraseña"
                                className={`w-full bg-[#1c1917] border rounded-xl px-3.5 py-3 pr-10 text-xs text-stone-100 focus:outline-none min-h-[44px] ${
                                  confirmPassword && confirmPassword !== accountPassword
                                    ? "border-rose-500 focus:border-rose-500"
                                    : "border-stone-700 focus:border-amber-500"
                                }`}
                              />
                              <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200 p-1"
                                aria-label="Mostrar u ocultar la confirmación de contraseña"
                              >
                                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>
                        </div>

                        {confirmPassword && confirmPassword !== accountPassword && (
                          <div className="text-[11px] text-rose-400 font-medium">
                            Las dos contraseñas no coinciden.
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-stone-800">
                          <span className="text-[11px] text-stone-400">
                            Su cuenta se creará y activará automáticamente al confirmar.
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setIsExistingAccount(true)
                              setErrorMessage(null)
                            }}
                            className="text-xs text-amber-400 hover:text-amber-300 font-bold underline underline-offset-2 shrink-0 text-left sm:text-right"
                          >
                            ¿Ya tiene cuenta? Iniciar sesión
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 pt-1">
                        <div>
                          <label className="block text-xs font-bold text-stone-300 mb-1">
                            Contraseña de su cuenta de cliente *
                          </label>
                          <div className="relative">
                            <input
                              type={showPassword ? "text" : "password"}
                              required
                              value={accountPassword}
                              onChange={(e) => setAccountPassword(e.target.value)}
                              placeholder="Introduzca su contraseña habitual"
                              className="w-full bg-[#1c1917] border border-stone-700 rounded-xl px-3.5 py-3 pr-10 text-xs text-stone-100 focus:outline-none focus:border-amber-500 min-h-[44px]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-200 p-1"
                              aria-label="Mostrar u ocultar la contraseña"
                            >
                              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-stone-800">
                          <Link
                            href="/connexion"
                            target="_blank"
                            className="text-[11px] text-stone-400 hover:text-stone-300 underline"
                          >
                            ¿Olvidó su contraseña?
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setIsExistingAccount(false)
                              setErrorMessage(null)
                            }}
                            className="text-xs text-amber-400 hover:text-amber-300 font-bold underline underline-offset-2 shrink-0 text-left sm:text-right"
                          >
                            ¿Nuevo cliente? Crear mi cuenta
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Boutons de navigation Étape 4 */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-stone-900 border border-stone-800 text-stone-300 font-bold py-3.5 px-5 rounded-xl text-xs hover:border-stone-700 transition-colors min-h-[44px]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Volver a la franja</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 px-6 rounded-xl transition-all min-h-[44px]"
                  >
                    <span>Continuar hacia la forma de pago</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* ===================== ÉTAPE 5 : MODE DE RÈGLEMENT & CONFIRMATION ===================== */}
            {step === 5 && (
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-5 sm:p-7 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-stone-100 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-amber-500" />
                    <span>Forma de pago segura</span>
                  </h2>
                  <p className="text-xs text-stone-400 mt-1">
                    Elija su método de pago. Todas las operaciones están cifradas y protegidas mediante 3D-Secure.
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Option 1 : Virement Bancaire (RIB) - Recommandé par la Scierie */}
                  <label
                    onClick={() => setPaymentMethod("transfer")}
                    className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === "transfer"
                        ? "border-amber-500 bg-amber-500/10"
                        : "border-stone-800 bg-stone-900/60 hover:border-stone-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "transfer"}
                          onChange={() => setPaymentMethod("transfer")}
                          className="w-4 h-4 text-amber-500 focus:ring-amber-500 bg-stone-900 border-stone-700"
                        />
                        <div>
                          <div className="font-bold text-sm text-stone-100 flex items-center gap-2">
                            <span>Transferencia Bancaria (IBAN)</span>
                            <span className="text-[10px] uppercase font-black bg-amber-500 text-stone-950 px-2 py-0.5 rounded">
                              Recomendado • Sin Comisiones
                            </span>
                          </div>
                          <div className="text-xs text-stone-400 mt-0.5">
                            Pago directo por transferencia bancaria SEPA (Banco BBVA). Datos bancarios facilitados en la confirmación con referencia única.
                          </div>
                        </div>
                      </div>
                      <Building2 className="w-5 h-5 text-amber-500 hidden sm:block shrink-0" />
                    </div>

                    {paymentMethod === "transfer" && (
                      <div className="mt-3.5 pt-3 border-t border-amber-500/20 text-xs text-stone-300 grid grid-cols-1 sm:grid-cols-3 gap-2 bg-stone-950/60 p-3 rounded-lg font-mono">
                        <div>
                          <span className="text-[10px] uppercase text-stone-500 font-sans block">Titular</span>
                          <span className="font-bold text-stone-200">MARIA MADALENA ALVES VIEIRA DA COSTA</span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase text-stone-500 font-sans block">Banco • SWIFT</span>
                          <span className="text-stone-300">Banco BBVA • BBVAESMM</span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase text-stone-500 font-sans block">Inicio IBAN</span>
                          <span className="text-amber-400 font-bold">ES46 0182 0303 ...</span>
                        </div>
                      </div>
                    )}
                  </label>

                  {/* Option 2 : Virement avec Acompte 30% */}
                  <label
                    onClick={() => setPaymentMethod("deposit")}
                    className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === "deposit"
                        ? "border-amber-500 bg-amber-500/10"
                        : "border-stone-800 bg-stone-900/60 hover:border-stone-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "deposit"}
                          onChange={() => setPaymentMethod("deposit")}
                          className="w-4 h-4 text-amber-500 focus:ring-amber-500 bg-stone-900 border-stone-700"
                        />
                        <div>
                          <div className="font-bold text-sm text-stone-100 flex items-center gap-2">
                            <span>Anticipo 30% por transferencia + Saldo en entrega</span>
                            <span className="text-[10px] uppercase font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded">
                              Opción Cómoda
                            </span>
                          </div>
                          <div className="text-xs text-stone-400 mt-0.5">
                            Anticipo de {formatPrice(Math.round(total * 0.3))} por transferencia para reservar los estéreos, saldo de {formatPrice(Math.round(total * 0.7))} en la descarga.
                          </div>
                        </div>
                      </div>
                    </div>
                  </label>

                  {/* Option 3 : Carte Bancaire */}
                  <label
                    onClick={() => setPaymentMethod("card")}
                    className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === "card"
                        ? "border-amber-500 bg-amber-500/10"
                        : "border-stone-800 bg-stone-900/60 hover:border-stone-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "card"}
                          onChange={() => setPaymentMethod("card")}
                          className="w-4 h-4 text-amber-500 focus:ring-amber-500 bg-stone-900 border-stone-700"
                        />
                        <div>
                          <div className="font-bold text-sm text-stone-100">
                            Tarjeta Bancaria (Visa, Mastercard)
                          </div>
                          <div className="text-xs text-stone-400 mt-0.5">
                            Pago inmediato 100% seguro mediante pasarela bancaria 3D-Secure
                          </div>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-2 text-stone-400 text-xs font-semibold">
                        <span>TARJETA</span> • <span>VISA</span> • <span>MASTERCARD</span>
                      </div>
                    </div>
                  </label>
                </div>

                {/* Rappel du compte client associé */}
                {currentUser ? (
                  <div className="p-3.5 rounded-xl bg-stone-900/80 border border-emerald-900/30 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-stone-300">
                        Conectado como <strong className="text-emerald-400 font-mono font-medium">{currentUser.email}</strong> • Pedido vinculado a su área de cliente
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-xl bg-stone-900/80 border border-stone-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-stone-300">
                        Cuenta de cliente asociada: <strong className="text-amber-400 font-mono font-medium">{customerEmail || "No indicado"}</strong>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="text-stone-400 hover:text-amber-400 underline text-[11px] shrink-0"
                    >
                      Modificar cuenta
                    </button>
                  </div>
                )}

                {/* Acceptation CGV */}
                <div className="pt-3 border-t border-stone-800">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={cgvAccepted}
                      onChange={(e) => setCgvAccepted(e.target.checked)}
                      className="w-5 h-5 mt-0.5 rounded bg-stone-900 border-stone-700 text-amber-500 focus:ring-amber-500 shrink-0 cursor-pointer"
                    />
                    <span className="text-xs text-stone-300 leading-relaxed group-hover:text-stone-100 transition-colors">
                      Acepto sin reservas las Condiciones Generales de Venta (CGV), las condiciones de entrega en camión rígido de 19T y confirmo ser mayor de edad.
                    </span>
                  </label>
                </div>

                {/* Bouton Final de Confirmation */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(currentUser ? 3 : 4)}
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-stone-900 border border-stone-800 text-stone-300 font-bold py-4 px-5 rounded-xl text-xs hover:border-stone-700 transition-colors min-h-[48px]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{currentUser ? "Volver (Franja)" : "Volver (Cuenta de cliente)"}</span>
                  </button>

                  <button
                    type="button"
                    disabled={submitting || !cgvAccepted}
                    onClick={handleFinalOrder}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-stone-950 font-black py-4 px-6 rounded-xl transition-all min-h-[48px] text-base shadow-lg shadow-amber-500/10"
                  >
                    {submitting ? (
                      <span>Validando y registrando pedido...</span>
                    ) : (
                      <>
                        <Lock className="w-5 h-5" />
                        <span>Confirmar mi pedido ({formatPrice(total)})</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Récapitulatif Panier Fixe à Droite (4 cols) */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-800">
                <h3 className="font-bold text-sm text-stone-100">Su Selección ({count})</h3>
                <span className="text-xs text-amber-500 font-bold">
                  {fulfillmentMethod === "drive" ? "Recogida en Almacén" : "Entrega"}
                </span>
              </div>

              {/* Liste miniature */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3 items-center">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-stone-900 border border-stone-800">
                      <Image
                        src={item.product.image_url}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 text-xs">
                      <div className="font-semibold text-stone-200 truncate">{item.product.name}</div>
                      <div className="text-stone-400 text-[11px]">Cant.: {item.quantity}</div>
                    </div>
                    <div className="font-bold text-xs text-amber-400">
                      {formatPrice(item.product.unit_price_cents * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Lignes de calcul */}
              <div className="pt-3 border-t border-stone-800 space-y-2 text-xs">
                <div className="flex justify-between text-stone-300">
                  <span>Subtotal de artículos</span>
                  <span className="font-bold text-stone-100">{formatPrice(subtotal)}</span>
                </div>

                {volumeDiscount > 0 && (
                  <div className="flex justify-between text-amber-400 font-bold">
                    <span>Descuento por volumen</span>
                    <span>-{formatPrice(volumeDiscount)}</span>
                  </div>
                )}

                {driveDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>Ahorro Recogida en Almacén</span>
                    <span>-{formatPrice(driveDiscount)}</span>
                  </div>
                )}

                {promoDiscountCents > 0 && (
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>Código {promoCode}</span>
                    <span>-{formatPrice(promoDiscountCents)}</span>
                  </div>
                )}

                <div className="flex justify-between text-stone-300">
                  <span>Gastos de transporte</span>
                  <span className="font-bold text-stone-100">
                    {fulfillmentMethod === "drive"
                      ? "Gratis (Almacén)"
                      : deliveryFee > 0
                      ? formatPrice(deliveryFee)
                      : "Gratis"}
                  </span>
                </div>

                <div className="pt-2 border-t border-stone-800 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-stone-100">Total (IVA incl.)</span>
                  <span className="text-xl font-black text-amber-400">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Engagements de confiance */}
              <div className="pt-3 border-t border-stone-800 text-[11px] text-stone-400 space-y-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Leña H1 certificada &lt; 20% de humedad</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Camión rígido con carretilla elevadora</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Cita telefónica previa</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
