import Link from "next/link"
import { Flame, ShieldCheck, Truck, Clock, Award, Mail } from "lucide-react"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"

export function Footer() {
  return (
    <footer className="bg-stone-950 border-t border-stone-800 text-stone-400 text-sm mt-20">
      {/* 4 Piliers de Réassurance */}
      <div className="border-b border-stone-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-semibold text-stone-200 text-xs sm:text-sm">Calidad H1 Certificada</h5>
              <p className="text-[11px] text-stone-400">Humedad &lt; 20% controlada</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-semibold text-stone-200 text-xs sm:text-sm">Entrega Precisa</h5>
              <p className="text-[11px] text-stone-400">Carretilla todoterreno hasta tu garaje</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-semibold text-stone-200 text-xs sm:text-sm">Franja Acordada</h5>
              <p className="text-[11px] text-stone-400">Cita previa telefónica</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 border border-amber-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-semibold text-stone-200 text-xs sm:text-sm">Pago por Transferencia</h5>
              <p className="text-[11px] text-stone-400">Pago seguro por Transferencia Bancaria (SEPA)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center">
              <Flame className="w-4 h-4 text-stone-950 fill-stone-950" />
            </div>
            <span className="font-bold text-lg">
              <span className="text-black dark:text-stone-100 logo-lena">Leña</span>
              <span className="text-amber-500">Directa</span>
            </span>
          </div>
          <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
            Explotación forestal y comercio de leña de maderas duras (Roble, Carpe, Haya), pellets de madera certificados Din+ y briquetas densificadas. Entrega directa en tu garaje con camión todoterreno.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <a
              href="https://wa.me/34633522345"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-stone-300 hover:text-emerald-400 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Atención por WhatsApp y pedidos: <strong>+34 633 52 23 45</strong></span>
            </a>
            <a
              href="mailto:contact@lena-directa.company"
              className="inline-flex items-center gap-2 text-xs text-stone-300 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Email profesional: <strong>contact@lena-directa.company</strong></span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
          <div>
            <h6 className="font-semibold text-stone-200 uppercase tracking-wider mb-3">Combustibles</h6>
            <ul className="space-y-2">
              <li><Link href="/bois-de-chauffage" className="hover:text-amber-400 transition-colors">Leña (25, 33, 50 cm)</Link></li>
              <li><Link href="/bois-compresse" className="hover:text-amber-400 transition-colors">Briquetas Comprimidas Día y Noche</Link></li>
              <li><Link href="/granules-de-bois" className="hover:text-amber-400 transition-colors">Pellets de Madera Din+ / EnPlus</Link></li>
              <li><Link href="/catalogue" className="hover:text-amber-400 transition-colors">Toda la Tienda</Link></li>
            </ul>
          </div>

          <div>
            <h6 className="font-semibold text-stone-200 uppercase tracking-wider mb-3">Servicios y Herramientas</h6>
            <ul className="space-y-2">
              <li><Link href="/nos-depots" className="hover:text-amber-400 transition-colors">Nuestros 4 Almacenes Drive (-40€)</Link></li>
              <li><Link href="/infos-pratiques" className="hover:text-amber-400 transition-colors">Información Práctica y FAQ</Link></li>
              <li><Link href="/#simulateur" className="hover:text-amber-400 transition-colors">Calculadora de estéreos</Link></li>
              <li><Link href="/livraison-et-acces" className="hover:text-amber-400 transition-colors">Condiciones de acceso 19T</Link></li>
              <li><Link href="/panier" className="hover:text-amber-400 transition-colors">Mi Carrito</Link></li>
            </ul>
          </div>

          <div>
            <h6 className="font-semibold text-stone-200 uppercase tracking-wider mb-3">La Empresa</h6>
            <ul className="space-y-2">
              <li><Link href="/qui-sommes-nous" className="hover:text-amber-400 transition-colors">Explotación y Aserradero</Link></li>
              <li><Link href="/contact" className="hover:text-amber-400 transition-colors">Contacto y Presupuestos</Link></li>
              <li><Link href="/connexion" className="hover:text-amber-400 transition-colors">Área de Cliente / Acceso</Link></li>
              <li><Link href="/guide-du-bois" className="hover:text-amber-400 transition-colors">Guía de Encendido Top-Down</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800 py-6 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} LeñaDirecta Explotación. Todos los derechos reservados. Leña y biocombustibles de calidad.
      </div>
    </footer>
  )
}
