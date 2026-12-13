"use client"

import { useState } from "react"
import {
  Truck,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ShieldAlert,
  ArrowRight,
  Maximize2,
  Trees,
  Compass,
} from "lucide-react"
import type { AccessDiagnosticData } from "@/lib/store/cart"

interface AccessDiagnosticProps {
  value: AccessDiagnosticData | null
  onChange: (data: AccessDiagnosticData) => void
}

export function AccessDiagnostic({ value, onChange }: AccessDiagnosticProps) {
  const [data, setData] = useState<AccessDiagnosticData>(
    value || {
      truckAccess: "ok",
      groundType: "asphalt",
      heightClearance: "ok",
      turnaroundArea: "yes",
      slope: "flat",
      deliveryEngin: "standard_19t",
      confirmed: false,
    }
  )

  const update = (patch: Partial<AccessDiagnosticData>) => {
    const updated = { ...data, ...patch }
    // Auto-calcul de l'engin requis
    if (updated.groundType === "gravel" || updated.groundType === "lawn") {
      updated.deliveryEngin = "all_terrain_forklift"
    } else if (updated.truckAccess === "narrow" || updated.truckAccess === "tight") {
      updated.deliveryEngin = "tailgate_truck"
    } else {
      updated.deliveryEngin = "standard_19t"
    }

    setData(updated)
    onChange(updated)
  }

  // Diagnostic automatique
  const isOptimal =
    data.truckAccess === "ok" &&
    data.heightClearance === "ok" &&
    data.turnaroundArea === "yes" &&
    (data.groundType === "asphalt" || data.groundType === "concrete") &&
    data.slope === "flat"

  const needsAllTerrain =
    data.groundType === "gravel" || data.groundType === "lawn" || data.slope === "moderate"

  const isNarrowStreet = data.truckAccess === "narrow" || data.truckAccess === "tight"

  return (
    <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-5 sm:p-7 space-y-6">
      {/* En-tête avec explication de l'engin */}
      <div>
        <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-wider mb-1">
          <Truck className="w-4 h-4" />
          <span>Diagnóstico de Accesibilidad Logística</span>
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-stone-100">
          Verificación de acceso para camión rígido de 19 Toneladas
        </h3>
        <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
          Nuestros palés de leña y pellets pesan hasta 1.200 kg. La entrega se realiza con camión rígido de 19 toneladas (dimensiones: 10 m de largo, 2,50 m de ancho, 3,80 m de alto). Responda a estos 5 puntos para garantizar una descarga sin contratiempos.
        </p>
      </div>

      {/* Questionnaire en 5 points */}
      <div className="space-y-5">
        {/* Q1: Largeur de voie */}
        <div>
          <label className="block text-xs font-bold text-stone-200 mb-2">
            1. Anchura de la calle o del camino de acceso
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => update({ truckAccess: "ok" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.truckAccess === "ok"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Más de 3,00 m</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Acceso fluido para camión 19T</div>
            </button>

            <button
              type="button"
              onClick={() => update({ truckAccess: "narrow" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.truckAccess === "narrow"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Entre 2,50 m y 3,00 m</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Paso estrecho pero transitable</div>
            </button>

            <button
              type="button"
              onClick={() => update({ truckAccess: "tight" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.truckAccess === "tight"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Menos de 2,50 m</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Requiere camión ligero</div>
            </button>
          </div>
        </div>

        {/* Q2: Hauteur libre */}
        <div>
          <label className="block text-xs font-bold text-stone-200 mb-2">
            2. Altura libre bajo cables, porches y ramas
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => update({ heightClearance: "ok" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.heightClearance === "ok"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Despejada (&gt; 3,80 m)</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Sin cables ni ramas bajas</div>
            </button>

            <button
              type="button"
              onClick={() => update({ heightClearance: "low" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.heightClearance === "low"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Obstáculo bajo (&lt; 3,80 m)</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Porche, cables telefónicos o árboles</div>
            </button>
          </div>
        </div>

        {/* Q3: Aire de retournement */}
        <div>
          <label className="block text-xs font-bold text-stone-200 mb-2">
            3. Posibilidad de giro o calle con salida
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => update({ turnaroundArea: "yes" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.turnaroundArea === "yes"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Calle con salida o rotonda</div>
              <div className="text-[11px] text-stone-400 mt-0.5">El camión puede salir hacia delante</div>
            </button>

            <button
              type="button"
              onClick={() => update({ turnaroundArea: "no" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.turnaroundArea === "no"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Calle sin salida ni zona de giro</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Marcha atrás de más de 50 metros</div>
            </button>
          </div>
        </div>

        {/* Q4: Type de sol au point de dépose */}
        <div>
          <label className="block text-xs font-bold text-stone-200 mb-2">
            4. Tipo de firme en el punto de descarga del palé
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => update({ groundType: "asphalt" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.groundType === "asphalt"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Asfalto / Alquitrán</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Superficie lisa y dura</div>
            </button>

            <button
              type="button"
              onClick={() => update({ groundType: "concrete" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.groundType === "concrete"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Hormigón / Adoquines</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Suelo rígido adecuado</div>
            </button>

            <button
              type="button"
              onClick={() => update({ groundType: "gravel" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.groundType === "gravel"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Grava compactada</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Requiere carretilla todoterreno</div>
            </button>

            <button
              type="button"
              onClick={() => update({ groundType: "lawn" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.groundType === "lawn"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Césped / Tierra</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Transpaleta estándar excluida</div>
            </button>
          </div>
        </div>

        {/* Q5: Pente du terrain */}
        <div>
          <label className="block text-xs font-bold text-stone-200 mb-2">
            5. Pendiente del terreno de acceso y del punto de descarga
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => update({ slope: "flat" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.slope === "flat"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Llano (&lt; 5%)</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Condición ideal</div>
            </button>

            <button
              type="button"
              onClick={() => update({ slope: "moderate" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.slope === "moderate"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Pendiente moderada (5 a 12%)</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Requiere frenado reforzado</div>
            </button>

            <button
              type="button"
              onClick={() => update({ slope: "steep" })}
              className={`p-3 rounded-xl border text-left text-xs transition-all ${
                data.slope === "steep"
                  ? "border-amber-500 bg-amber-500/10 text-stone-100 font-bold"
                  : "border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700"
              }`}
            >
              <div className="font-bold text-stone-100">Pendiente pronunciada (&gt; 12%)</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Descarga al pie de la cuesta</div>
            </button>
          </div>
        </div>
      </div>

      {/* Résultat du Diagnostic Automatique */}
      <div className="p-4 rounded-xl border border-stone-800 bg-stone-900/80 space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-stone-400">
          Resultado del análisis logístico
        </div>

        {isOptimal ? (
          <div className="flex items-start gap-2.5 text-xs text-stone-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-emerald-400">Acceso Óptimo Validado: </span>
              Su dirección es perfectamente accesible para nuestro camión rígido de 19 toneladas con plataforma elevadora. Descarga rápida y sin contratiempos en su entrada o delante de su garaje.
            </div>
          </div>
        ) : needsAllTerrain ? (
          <div className="flex items-start gap-2.5 text-xs text-stone-200">
            <Truck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-400">Carretilla Todoterreno Asignada: </span>
              Debido al tipo de firme (grava/césped) o a la pendiente, asignamos un camión equipado con carretilla elevadora todoterreno de ruedas motrices (tipo Manitou/Moffett) para desplazarse sin atascarse.
            </div>
          </div>
        ) : isNarrowStreet ? (
          <div className="flex items-start gap-2.5 text-xs text-stone-200">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-400">Calle estrecha indicada: </span>
              Se transmitirá el aviso al conductor-repartidor. Si es necesario, se programará un vehículo rígido compacto (12T) al concertar la cita.
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-2.5 text-xs text-stone-200">
            <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-400">Acceso especial: </span>
              El conductor le llamará 24 h antes para ajustar el protocolo de descarga según las limitaciones indicadas.
            </div>
          </div>
        )}
      </div>

      {/* Engagement du Client (Case à cocher obligatoire) */}
      <div className="pt-2">
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={data.confirmed}
            onChange={(e) => update({ confirmed: e.target.checked })}
            className="w-5 h-5 mt-0.5 rounded bg-stone-900 border-stone-700 text-amber-500 focus:ring-amber-500 shrink-0 cursor-pointer"
          />
          <span className="text-xs text-stone-300 leading-relaxed group-hover:text-stone-100 transition-colors">
            Declaro bajo mi responsabilidad la exactitud de estos datos de accesibilidad. He verificado que el camión de 19 toneladas puede acceder sin peligro hasta la dirección indicada.
          </span>
        </label>
      </div>
    </div>
  )
}
