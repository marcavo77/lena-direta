"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import {
  Flame,
  Phone,
  ShieldCheck,
  ChevronDown,
  Warehouse,
  User,
  LogOut,
  Star,
  Mail,
} from "lucide-react"
import { CartDrawer } from "@/components/mobile/CartDrawer"
import { MobileNavDrawer } from "@/components/mobile/MobileNavDrawer"
import { WarehouseSelectorModal } from "@/components/layout/WarehouseSelectorModal"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { LanguageSelector } from "@/components/layout/LanguageSelector"
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon"
import { useScrollDirection } from "@/lib/hooks/useScrollDirection"
import { createClient } from "@/lib/supabase/client"
import { useCartStore } from "@/lib/store/cart"

export function Header() {
  const isVisible = useScrollDirection()
  const [warehouseModalOpen, setWarehouseModalOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [user, setUser] = useState<{ email?: string; id?: string } | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const { fulfillmentMethod } = useCartStore()

  // Fermer les menus déroulants si la barre se masque au défilement
  useEffect(() => {
    if (!isVisible) {
      setActiveDropdown(null)
      setUserMenuOpen(false)
    }
  }, [isVisible])

  // Détection de session client Supabase
  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) {
        setUser({ email: data.user.email, id: data.user.id })
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({ email: session.user.email, id: session.user.id })
      } else {
        setUser(null)
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  // Fermeture des menus lors d'un clic en dehors
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    setUser(null)
    window.location.reload()
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-stone-950 border-b border-stone-800 shadow-md transition-transform duration-300 ease-in-out will-change-transform ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* ================= BARRE SUPÉRIEURE (Inspirée de Brazeco - Captures 1 & 2) ================= */}
        <div className="bg-stone-900 border-b border-stone-800 text-stone-300 text-xs py-2 px-4 sm:px-6">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
            {/* Gauche : Bouton Choisir mon entrepôt & Toggle Thème (Capture) */}
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button
                type="button"
                onClick={() => setWarehouseModalOpen(true)}
                className="inline-flex items-center gap-1 sm:gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black px-2 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] uppercase tracking-wider transition-all shadow-sm active:scale-95 min-h-[26px] sm:min-h-[32px] shrink-0"
              >
                <Warehouse className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="hidden sm:inline">
                  {fulfillmentMethod === "drive" ? "Almacén Drive Seleccionado" : "Elegir mi almacén"}
                </span>
                <span className="sm:hidden inline">
                  {fulfillmentMethod === "drive" ? "Drive Elegido" : "Mi almacén"}
                </span>
              </button>

              {/* Bouton Dark / Light Mode */}
              <ThemeToggle />

              {/* Bouton déroulant de Traduction Automatique (Capture - 10+ Langues) */}
              <LanguageSelector />

              {/* Avis Vérifiés au centre/gauche */}
              <div className="hidden md:flex items-center gap-1.5 text-stone-300 text-[11px] font-semibold border-l border-stone-800 pl-3">
                <span className="text-amber-400 flex items-center gap-0.5">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                  <Star className="w-3 h-3 fill-amber-400" />
                </span>
                <span className="font-bold text-stone-200">Opiniones Verificadas</span>
                <span className="text-stone-400">4.8 de 5 (1.420 opiniones)</span>
              </div>
            </div>

            {/* Droite : Contact & Assistance + WhatsApp + Espace Connexion */}
            <div className="flex items-center gap-4">
              <Link
                href="/contact"
                className="hidden md:flex items-center gap-1.5 text-stone-300 hover:text-amber-400 font-bold transition-colors"
                title="Página de Contacto y Asistencia"
              >
                <Mail className="w-3.5 h-3.5 text-amber-500" />
                <span>Contacto y Asistencia</span>
              </Link>

              <a
                href="https://wa.me/34633522345"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 text-stone-300 hover:text-emerald-400 font-bold transition-colors"
                title="Chatear por WhatsApp"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-500" />
                <span>+34 633 52 23 45</span>
              </a>

              {/* Bouton Se Connecter / Mon Espace (Flèche rouge de la capture 2) */}
              {user ? (
                <div
                  ref={userMenuRef}
                  className="relative"
                  onMouseEnter={() => {
                    if (typeof window !== "undefined" && window.innerWidth >= 640) {
                      setUserMenuOpen(true)
                    }
                  }}
                  onMouseLeave={() => {
                    if (typeof window !== "undefined" && window.innerWidth >= 640) {
                      setUserMenuOpen(false)
                    }
                  }}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setUserMenuOpen((prev) => !prev)
                    }}
                    aria-expanded={userMenuOpen}
                    aria-label="Menú de cuenta de usuario"
                    className="flex items-center gap-1.5 text-stone-200 hover:text-amber-400 text-xs font-bold transition-colors py-1 px-1.5 rounded-lg active:bg-stone-800/40 select-none cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="max-w-[95px] sm:max-w-[125px] truncate">{user.email?.split("@")[0]}</span>
                    <ChevronDown
                      className={`w-3 h-3 text-stone-400 transition-transform ${
                        userMenuOpen ? "rotate-180 text-amber-400" : ""
                      }`}
                    />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 top-full pt-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                      <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-2 w-52 sm:w-56 shadow-2xl space-y-1 text-xs">
                        <div className="px-3 py-2 text-[11px] text-stone-400 border-b border-stone-800 truncate">
                          <span className="block text-[9px] text-stone-500 uppercase tracking-wider font-extrabold">
                            {user.email === "admin@lena-directa.company" ? "Administrador Aserradero" : "Cuenta de Cliente"}
                          </span>
                          <span className="font-semibold text-stone-200 truncate block mt-0.5">
                            {user.email}
                          </span>
                        </div>

                        {user.email === "admin@lena-directa.company" ? (
                          <>
                            <Link
                              href="/admin"
                              prefetch={false}
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center justify-between px-3 py-2 text-amber-400 bg-amber-950/40 hover:bg-amber-900/40 rounded-lg font-bold border border-amber-800/60 transition-colors my-1 text-xs"
                            >
                              <span className="flex items-center gap-1.5">
                                <Flame className="w-3.5 h-3.5 text-amber-400" />
                                <span>Administración Aserradero</span>
                              </span>
                              <span className="text-[10px] bg-amber-500 text-stone-950 px-1.5 py-0.2 rounded font-black">Admin</span>
                            </Link>

                            <Link
                              href="/admin?tab=orders"
                              prefetch={false}
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center justify-between px-3 py-2 text-stone-200 hover:bg-stone-800 rounded-lg font-medium hover:text-amber-400 transition-colors"
                            >
                              <span>Pedidos y Transferencias</span>
                              <span className="text-amber-400 text-[11px]">→</span>
                            </Link>

                            <Link
                              href="/admin?tab=customers"
                              prefetch={false}
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center justify-between px-3 py-2 text-stone-200 hover:bg-stone-800 rounded-lg font-medium hover:text-amber-400 transition-colors"
                            >
                              <span>Clientes Registrados</span>
                              <span className="text-amber-400 text-[11px]">→</span>
                            </Link>

                            <Link
                              href="/admin?tab=messages"
                              prefetch={false}
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center justify-between px-3 py-2 text-stone-200 hover:bg-stone-800 rounded-lg font-medium hover:text-amber-400 transition-colors"
                            >
                              <span>Mensajes de Contacto</span>
                              <span className="text-amber-400 text-[11px]">→</span>
                            </Link>
                          </>
                        ) : (
                          <>
                            <Link
                              href="/mon-compte"
                              prefetch={true}
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center justify-between px-3 py-2.5 text-stone-200 hover:bg-stone-800 rounded-lg font-bold hover:text-amber-400 transition-colors"
                            >
                              <span>Mi Panel de Control</span>
                              <span className="text-amber-400 text-[11px]">→</span>
                            </Link>
                            <Link
                              href="/panier"
                              prefetch={true}
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center justify-between px-3 py-2.5 text-stone-300 hover:bg-stone-800 rounded-lg transition-colors"
                            >
                              <span>Mi Carrito</span>
                            </Link>
                          </>
                        )}
                        <div className="pt-1 border-t border-stone-800">
                          <button
                            type="button"
                            onClick={() => {
                              setUserMenuOpen(false)
                              handleSignOut()
                            }}
                            className="w-full text-left flex items-center gap-2 px-3 py-2 text-rose-400 hover:bg-stone-800 rounded-lg transition-colors font-medium"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Cerrar sesión</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/connexion"
                  prefetch={true}
                  className="flex items-center gap-1.5 text-stone-200 hover:text-amber-400 text-xs font-bold transition-colors py-1 px-2.5 rounded-lg border border-stone-800 hover:border-amber-500/40"
                >
                  <User className="w-3.5 h-3.5 text-amber-500" />
                  <span>Iniciar sesión</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* ================= BARRE DE NAVIGATION PRINCIPALE (Capture 1) ================= */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between gap-2 lg:gap-3 xl:gap-6">
          {/* Logo LeñaDirecta */}
          <Link href="/" prefetch={true} className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center shadow-sm">
              <Flame className="w-6 h-6 fill-stone-950" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight transition-colors">
                <span className="text-black dark:text-stone-100 logo-lena">Leña</span>
                <span className="text-amber-500">Directa</span>
              </span>
              <span className="block text-[10px] text-stone-500 dark:text-stone-400 uppercase tracking-widest font-bold">
                Explotación y Aserradero
              </span>
            </div>
          </Link>

          {/* Navlinks Desktop avec Menus Déroulants (Inspiré de Brazeco - Capture 1) */}
          <nav
            ref={navRef}
            className="hidden lg:flex items-center gap-2 xl:gap-3.5 2xl:gap-6 text-xs xl:text-[13px] 2xl:text-sm font-bold uppercase tracking-wide text-stone-300 whitespace-nowrap min-w-0"
          >
            {/* BOUTIQUE */}
            <Link
              href="/catalogue"
              prefetch={true}
              className="hover:text-amber-400 transition-colors py-2 whitespace-nowrap"
            >
              Tienda
            </Link>

            {/* BOIS COMPRESSÉ ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("bois-compresse")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/bois-compresse"
                prefetch={true}
                className="flex items-center gap-1 hover:text-amber-400 transition-colors py-2 whitespace-nowrap"
              >
                <span>Leña Comprimida</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              </Link>

              {activeDropdown === "bois-compresse" && (
                <div className="absolute left-0 top-full pt-1 w-64 z-50">
                  <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-2 shadow-2xl space-y-1 text-xs normal-case">
                    <Link
                      href="/bois-compresse"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Briquetas densificadas de día</div>
                      <div className="text-[11px] text-stone-400">Calor vivo inmediato</div>
                    </Link>
                    <Link
                      href="/bois-compresse"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Briquetas de noche larga duración</div>
                      <div className="text-[11px] text-stone-400">Brasa continua hasta 8 horas</div>
                    </Link>
                    <Link
                      href="/bois-compresse"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Bloques comprimidos 100% roble</div>
                      <div className="text-[11px] text-stone-400">Rendimiento térmico de aserradero</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* BOIS DE CHAUFFAGE ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("bois-chauffage")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/bois-de-chauffage"
                prefetch={true}
                className="flex items-center gap-1 hover:text-amber-400 transition-colors py-2 whitespace-nowrap"
              >
                <span>Leña</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              </Link>

              {activeDropdown === "bois-chauffage" && (
                <div className="absolute left-0 top-full pt-1 w-64 z-50">
                  <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-2 shadow-2xl space-y-1 text-xs normal-case">
                    <Link
                      href="/bois-de-chauffage"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Troncos de 33 cm</div>
                      <div className="text-[11px] text-stone-400">Palés de 2 a 4 estéreos apilados</div>
                    </Link>
                    <Link
                      href="/bois-de-chauffage"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Troncos de 50 cm</div>
                      <div className="text-[11px] text-stone-400">Para insertables y chimeneas abiertas</div>
                    </Link>
                    <Link
                      href="/bois-de-chauffage"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Leña H1 secada bajo cobertizo</div>
                      <div className="text-[11px] text-stone-400">&lt; 20% humedad garantizada de aserradero</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* GRANULÉS DE BOIS ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("granules")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/granules-de-bois"
                prefetch={true}
                className="flex items-center gap-1 hover:text-amber-400 transition-colors py-2 whitespace-nowrap"
              >
                <span>Pellets<span className="hidden 2xl:inline"> de Madera</span></span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              </Link>

              {activeDropdown === "granules" && (
                <div className="absolute left-0 top-full pt-1 w-64 z-50">
                  <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-2 shadow-2xl space-y-1 text-xs normal-case">
                    <Link
                      href="/granules-de-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Palé 66 sacos de 15 kg</div>
                      <div className="text-[11px] text-stone-400">Certificado Din+ / EnPlus A1 (990 kg)</div>
                    </Link>
                    <Link
                      href="/granules-de-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">100% Coníferas alto rendimiento</div>
                      <div className="text-[11px] text-stone-400">Baja tasa de cenizas (&lt; 0.5%)</div>
                    </Link>
                    <Link
                      href="/granules-de-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Entrega a granel con camión cisterna</div>
                      <div className="text-[11px] text-stone-400">Para silos de caldera</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* CHARBON DE BOIS ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("charbon")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/charbon-de-bois"
                prefetch={true}
                className="flex items-center gap-1 hover:text-amber-400 transition-colors py-2 whitespace-nowrap"
              >
                <span>Carbón<span className="hidden 2xl:inline"> Vegetal</span></span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              </Link>

              {activeDropdown === "charbon" && (
                <div className="absolute left-0 top-full pt-1 w-68 z-50">
                  <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-2 shadow-2xl space-y-1 text-xs normal-case">
                    <Link
                      href="/charbon-de-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Carbón Hexagonal Hostelería 10 kg</div>
                      <div className="text-[11px] text-stone-400">Orificio central efecto chimenea, 5h+ de brasa</div>
                    </Link>
                    <Link
                      href="/charbon-de-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Pack Dúo 20 kg (Ahorro)</div>
                      <div className="text-[11px] text-stone-400">Cero humo ni chispas para Kamado</div>
                    </Link>
                    <Link
                      href="/charbon-de-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Palé Pro 1 Tonelada / Medio palé</div>
                      <div className="text-[11px] text-stone-400">Tarifa mayorista directa para restaurantes</div>
                    </Link>
                    <Link
                      href="/charbon-de-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Carbón Artesanal 50L</div>
                      <div className="text-[11px] text-stone-400">Trozos gruesos de roble y carpe seleccionados</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* POÊLES À BOIS ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("poeles")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/poeles-a-bois"
                prefetch={true}
                className="flex items-center gap-1 hover:text-amber-400 transition-colors py-2 whitespace-nowrap"
              >
                <span>Estufas<span className="hidden 2xl:inline"> de Leña</span></span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              </Link>

              {activeDropdown === "poeles" && (
                <div className="absolute left-0 top-full pt-1 w-72 z-50">
                  <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-2 shadow-2xl space-y-1 text-xs normal-case">
                    <Link
                      href="/poeles-a-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Estufa con Horno de Cocción 9 kW</div>
                      <div className="text-[11px] text-stone-400">Calefacción + Horno acristalado superior (1.290 €)</div>
                    </Link>
                    <Link
                      href="/poeles-a-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Cocina de Leña Gran Horno 11 kW</div>
                      <div className="text-[11px] text-stone-400">Troncos 50 cm y horno inox panorámico</div>
                    </Link>
                    <Link
                      href="/poeles-a-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Estufa Escandinava Fundición 7 kW</div>
                      <div className="text-[11px] text-stone-400">Rendimiento 82% y gran inercia térmica</div>
                    </Link>
                    <Link
                      href="/poeles-a-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Estufa de Pellets Conectada WiFi 9 kW</div>
                      <div className="text-[11px] text-stone-400">Programable desde el móvil y silenciosa 24h</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* INFOS PRATIQUES ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("infos")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href="/infos-pratiques"
                prefetch={true}
                className="flex items-center gap-1 hover:text-amber-400 transition-colors py-2 whitespace-nowrap"
              >
                <span>Info<span className="hidden xl:inline"> Práctica</span></span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              </Link>

              {activeDropdown === "infos" && (
                <div className="absolute left-0 top-full pt-1 w-64 z-50">
                  <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-2 shadow-2xl space-y-1 text-xs normal-case">
                    <Link
                      href="/infos-pratiques"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Centro de ayuda y FAQ</div>
                      <div className="text-[11px] text-stone-400">Entrega, acceso y transferencia bancaria</div>
                    </Link>
                    <Link
                      href="/#simulateur"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Calculadora de estéreos</div>
                      <div className="text-[11px] text-stone-400">Estima tu consumo según la superficie</div>
                    </Link>
                    <Link
                      href="/livraison-et-acces"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Entrega y Acceso camión 19T</div>
                      <div className="text-[11px] text-stone-400">Dimensiones y carretilla todoterreno</div>
                    </Link>
                    <Link
                      href="/guide-du-bois"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Guía de encendido Top-Down</div>
                      <div className="text-[11px] text-stone-400">Método invertido sin humo</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* LEÑADIRECTA ▾ */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("lenadireta")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "lenadireta" ? null : "lenadireta"
                  )
                }
                className="flex items-center gap-1 hover:text-amber-400 transition-colors py-2 whitespace-nowrap"
              >
                <span>LeñaDirecta</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              </button>

              {activeDropdown === "lenadireta" && (
                <div className="absolute right-0 top-full pt-1 w-60 z-50">
                  <div className="bg-[#1c1917] border border-stone-800 rounded-xl p-2 shadow-2xl space-y-1 text-xs normal-case">
                    <Link
                      href="/qui-sommes-nous"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100">Explotación y Aserradero</div>
                      <div className="text-[11px] text-stone-400">Nuestra historia y valores</div>
                    </Link>
                    <Link
                      href="/nos-depots"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100 flex items-center justify-between">
                        <span>Nuestros 4 Almacenes Drive</span>
                        <span className="text-[10px] bg-amber-500 text-stone-950 font-bold px-1.5 py-0.2 rounded">
                          -40€
                        </span>
                      </div>
                      <div className="text-[11px] text-stone-400">Vilanova, Melun, Meaux, Évry</div>
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setActiveDropdown(null)}
                      className="block p-2.5 rounded-lg hover:bg-stone-800 hover:text-amber-400"
                    >
                      <div className="font-bold text-stone-100 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>Contacto y Asistencia</span>
                      </div>
                      <div className="text-[11px] text-stone-400">Enviar un email o hacer una consulta</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Côté Droit : Panier + Menu Hamburger Mobile (Toujours garanti visible, shrink-0) */}
          <div className="flex items-center gap-2.5 shrink-0 z-10 ml-auto lg:ml-0">
            <CartDrawer />

            {/* Menu Hamburger Mobile (Flèche rouge de la capture 3) */}
            <MobileNavDrawer onOpenWarehouseModal={() => setWarehouseModalOpen(true)} />
          </div>
        </div>
      </header>

      {/* Modal Sélecteur d'Entrepôt */}
      <WarehouseSelectorModal
        isOpen={warehouseModalOpen}
        onClose={() => setWarehouseModalOpen(false)}
      />
    </>
  )
}
