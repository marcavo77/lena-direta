"use client"

import { useState } from "react"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import Link from "next/link"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Building2,
  ChevronRight,
  ShieldCheck,
  Truck,
  Flame,
} from "lucide-react"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"
import { submitContactMessageAction } from "@/app/actions/contact"

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const form = new FormData(e.currentTarget)
    const res = await submitContactMessageAction({
      fullName: (form.get("fullName") as string) || "",
      phone: (form.get("phone") as string) || "",
      email: (form.get("email") as string) || "",
      subject: (form.get("subject") as string) || "",
      message: (form.get("message") as string) || "",
    })

    setSubmitting(false)

    if (!res.success) {
      setError(res.error || "Se ha producido un error durante el envío.")
      return
    }

    setSuccess(true)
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
              <span className="text-stone-200">Contacto y Asistencia de Aserradero</span>
            </nav>
          </div>
        </div>

        {/* Hero Section Contact */}
        <section className="bg-[#181615] border-b border-stone-800 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Phone className="w-4 h-4 text-amber-500" />
                <span>Explotación Forestal y Servicio Logístico</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-stone-100 tracking-tight leading-tight">
                Contacta con Nuestro <span className="text-amber-500">Equipo Local</span>
              </h1>

              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                ¿Tienes alguna duda sobre la cubicación de tu leña, un paso estrecho para nuestro camión o los detalles de tu transferencia bancaria? Nuestros asesores en el aserradero te responden directamente sin pasar por ningún centro de llamadas externo.
              </p>
            </div>
          </div>
        </section>

        {/* Coordonnées & Formulaire */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Colonne Gauche : Formulaire de Contact (7 cols) */}
            <div className="lg:col-span-7 bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-stone-100">
                  Enviar un mensaje a la explotación
                </h2>
                <p className="text-xs text-stone-400 mt-1">
                  Respuesta garantizada en menos de 24h laborables por un especialista forestal.
                </p>
              </div>

              {success ? (
                <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm space-y-3 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <div className="font-bold text-base text-stone-100">
                    ¡Mensaje enviado con éxito!
                  </div>
                  <p className="text-stone-300 leading-relaxed max-w-md mx-auto">
                    Gracias por contactar con nosotros. Nuestro equipo en <strong className="text-amber-400">contact@lena-directa.company</strong> ha recibido tu consulta y te responderá en menos de 24h laborables.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-bold text-xs transition-colors min-h-[40px]"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-stone-300 block mb-1.5">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        placeholder="Ej: Juan García"
                        className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-stone-300 block mb-1.5">
                        Número de teléfono *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="Ej: +34 612 34 56 78"
                        className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-stone-300 block mb-1.5">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Ej: juan.garcia@email.es"
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-stone-300 block mb-1.5">
                      Asunto de tu consulta *
                    </label>
                    <select
                      name="subject"
                      required
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors"
                    >
                      <option value="conseil">Asesoramiento de cubicación / Elección de combustible</option>
                      <option value="livraison">Consulta sobre entrega y acceso de camión 19T</option>
                      <option value="virement">Información sobre pago por Transferencia Bancaria (IBAN)</option>
                      <option value="devis">Solicitud de presupuesto gran volumen (comunidad, profesional)</option>
                      <option value="autre">Otra consulta</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-stone-300 block mb-1.5">
                      Tu mensaje o detalles sobre el lugar de descarga *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      placeholder="Describe tu proyecto de calefacción, tu municipio o tus condiciones de acceso (camino, grava, pendiente)..."
                      className="w-full bg-stone-900 border border-stone-800 rounded-xl p-4 text-stone-100 text-xs focus:outline-none focus:border-amber-500 transition-colors leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-black py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 min-h-[46px] disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? "Enviando..." : "Enviar mi consulta"}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Colonne Droite : Coordonnées Directes & Infos Utiles (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* WhatsApp direct */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      Chat Directo por WhatsApp
                    </span>
                    <h3 className="font-bold text-base text-stone-100">
                      +34 633 52 23 45
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Atención instantánea sin esperas. Nuestros asesores responden a tus mensajes de <strong>lunes a sábado de 8:00 a 19:00</strong>.
                </p>
                <a
                  href="https://wa.me/34633522345"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Iniciar un chat por WhatsApp</span>
                </a>
              </div>

              {/* Siège & Scierie */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-3 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">
                      Explotación y Aserradero
                    </span>
                    <h3 className="font-bold text-base text-stone-100">
                      LeñaDirecta
                    </h3>
                  </div>
                </div>

                <div className="space-y-1 text-stone-300">
                  <p>Carretera de Vilanova a l&apos;Arboç, Km. 2</p>
                  <p>08800 Vilanova i la Geltrú, Barcelona, España</p>
                  <p className="text-stone-400 pt-1">
                    Explotación y Aserradero Forestal
                  </p>
                </div>
              </div>

              {/* Email Professionnel Direct */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-3 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">
                      Correo Oficial del Aserradero
                    </span>
                    <h3 className="font-bold text-base text-stone-100">
                      contact@lena-directa.company
                    </h3>
                  </div>
                </div>
                <p className="text-stone-400 leading-relaxed">
                  Para solicitudes de presupuesto personalizado, facturas o justificantes de transferencia.
                </p>
                <a
                  href="mailto:contact@lena-directa.company"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 hover:border-amber-500/40 text-amber-400 font-bold text-xs transition-colors min-h-[44px]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Escribir a contact@lena-directa.company</span>
                </a>
              </div>

              {/* RIB & Comptabilité */}
              <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 space-y-3 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500">
                      Departamento de Contabilidad y Transferencias
                    </span>
                    <h3 className="font-bold text-base text-stone-100">
                      Transferencias Bancarias SEPA
                    </h3>
                  </div>
                </div>

                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Para enviar cualquier justificante de transferencia, remite el resguardo bancario indicando tu número de pedido a{" "}
                  <a href="mailto:contact@lena-directa.company" className="text-amber-400 font-bold hover:underline">
                    contact@lena-directa.company
                  </a>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
