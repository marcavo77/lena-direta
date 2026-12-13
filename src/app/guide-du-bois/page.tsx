import Link from "next/link"
import {
  Flame,
  Scale,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Thermometer,
  Layers,
} from "lucide-react"

export const metadata = {
  title: "Guía Experta de la Leña y Encendido Top-Down | LeñaDirecta",
  description:
    "Domina el arte de la calefacción con leña: método de encendido invertido Top-Down, tabla de conversión estéreo a m³, guía de especies y trucos para reconocer una madera seca.",
}

export default function WoodGuidePage() {
  return (
    <div className="bg-[#121110] min-h-screen text-stone-100 py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Fil d'Ariane */}
        <nav className="flex items-center gap-2 text-xs text-stone-400 mb-6 font-medium">
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-stone-200">Guía de la leña</span>
        </nav>

        {/* Hero Section */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <BookOpen className="w-4 h-4" />
            <span>Consejos Prácticos de Aserradero</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-100 tracking-tight">
            La Guía Experta de la Leña de Calefacción
          </h1>
          <p className="text-sm sm:text-base text-stone-300 mt-4 leading-relaxed max-w-3xl">
            Sacar el máximo rendimiento de tu estufa o insert no depende solo de la leña: el método de encendido, el grado de humedad y la comprensión de los estéreos son fundamentales. Aquí tienes los consejos técnicos de nuestros profesionales forestales.
          </p>
        </div>

        {/* Chapitre 1 : Méthode Top-Down */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-10 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-black">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-100">
                1. El Método de Encendido Invertido (Top-Down)
              </h2>
              <p className="text-xs text-stone-400">
                Menos humo, cero suciedad en el conducto y un 20% de ahorro en combustible
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-300 leading-relaxed">
            <div className="space-y-3">
              <p>
                El error más habitual consiste en encender el fuego desde abajo (papel de periódico bajo troncos grandes). Este método ahoga la llama, genera humos densos y produce hollín que ensucia el conducto de la chimenea.
              </p>
              <p>
                El encendido <strong>invertido desde arriba (Top-Down)</strong> funciona como una vela: el fuego arde progresivamente desde la parte superior hacia la base. Los gases de combustión liberados por los troncos inferiores atraviesan el lecho de brasas superiores y se consumen de inmediato.
              </p>
            </div>

            <div className="bg-stone-900/80 p-5 rounded-xl border border-stone-800 space-y-3">
              <h3 className="font-bold text-stone-100 text-xs uppercase tracking-wider text-amber-400">
                Cómo montar un fuego Top-Down en 4 pasos:
              </h3>
              <ol className="space-y-2 text-stone-400 text-xs">
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-stone-950 font-bold flex items-center justify-center shrink-0 text-[11px]">1</span>
                  <span><strong>En la base:</strong> Coloca 2 troncos grandes partidos de roble o carpe, separados por 2 cm.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-stone-950 font-bold flex items-center justify-center shrink-0 text-[11px]">2</span>
                  <span><strong>Nivel intermedio:</strong> Coloca 2 o 3 troncos más finos cruzados en perpendicular.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-stone-950 font-bold flex items-center justify-center shrink-0 text-[11px]">3</span>
                  <span><strong>En la cima:</strong> Apila leña fina seca de encendido (astillas o coníferas).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-stone-950 font-bold flex items-center justify-center shrink-0 text-[11px]">4</span>
                  <span><strong>Encendido:</strong> Pon un encendedor de lana de madera arriba del todo y préndelo. Deja la entrada de aire abierta al 100%.</span>
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Chapitre 2 : Comprendre le Stère et le m³ */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-10 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-black">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-100">
                2. ¿Por qué 1 Estéreo cortado a 33 cm ya no ocupa 1 m³?
              </h2>
              <p className="text-xs text-stone-400">
                Entender el coeficiente oficial de apilado de la norma NF de Leña
              </p>
            </div>
          </div>

          <p className="text-xs text-stone-300 leading-relaxed">
            Es la pregunta número 1 de quienes empiezan a usar leña: <em>«He pedido 3 estéreos cortados a 33 cm, pero una vez apilados solo ocupan 2,1 m³, ¿ha habido un error?»</em>
          </p>

          <p className="text-xs text-stone-400 leading-relaxed">
            La respuesta es <strong>no, la cuenta es exacta</strong>. Por definición histórica, 1 estéreo corresponde a una pila de 1 m de lado formada por troncos de 1 metro de longitud (es decir, 1 m³ con grandes huecos de aire entre las piezas).
            Cuando esos mismos troncos se cortan a 33 cm o 50 cm, las piezas encajan mucho más juntas entre sí, rellenando los espacios vacíos. La cantidad de madera sigue siendo exactamente la misma, pero el volumen aparente disminuye.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-stone-800 rounded-xl overflow-hidden">
              <thead className="bg-stone-900 text-stone-200 font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="p-3 border-b border-stone-800">Longitud del tronco</th>
                  <th className="p-3 border-b border-stone-800">Coeficiente NF</th>
                  <th className="p-3 border-b border-stone-800">Volumen apilado equivalente (1 estéreo)</th>
                  <th className="p-3 border-b border-stone-800">Ejemplo para 3 estéreos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800 text-stone-300">
                <tr className="bg-stone-950/40">
                  <td className="p-3 font-semibold text-stone-100">Troncos de 100 cm</td>
                  <td className="p-3 font-mono">1,00</td>
                  <td className="p-3 font-bold text-amber-400">1,00 m³</td>
                  <td className="p-3">3,00 m³</td>
                </tr>
                <tr className="bg-stone-950/40">
                  <td className="p-3 font-semibold text-stone-100">Troncos de 50 cm</td>
                  <td className="p-3 font-mono">0,80</td>
                  <td className="p-3 font-bold text-amber-400">0,80 m³</td>
                  <td className="p-3">2,40 m³</td>
                </tr>
                <tr className="bg-stone-950/40">
                  <td className="p-3 font-semibold text-stone-100">Troncos de 33 cm</td>
                  <td className="p-3 font-mono">0,70</td>
                  <td className="p-3 font-bold text-amber-400">0,70 m³</td>
                  <td className="p-3 font-bold text-emerald-400">2,10 m³</td>
                </tr>
                <tr className="bg-stone-950/40">
                  <td className="p-3 font-semibold text-stone-100">Troncos de 25 cm</td>
                  <td className="p-3 font-mono">0,60</td>
                  <td className="p-3 font-bold text-amber-400">0,60 m³</td>
                  <td className="p-3">1,80 m³</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Chapitre 3 : Comment reconnaître un bois sec */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-10 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-black">
              <Thermometer className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-100">
                3. Las 3 pruebas para comprobar que la leña está seca (&lt; 20% H1)
              </h2>
              <p className="text-xs text-stone-400">
                Nunca quemes madera verde: perderías el 50% de las calorías y dañarías tu equipo
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
              <div className="font-bold text-amber-400 text-sm">La Prueba Visual</div>
              <p className="text-stone-400 leading-relaxed">
                Una madera seca presenta grietas radiales bien definidas en los extremos cortados. La corteza se desprende con facilidad al presionar con los dedos.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
              <div className="font-bold text-amber-400 text-sm">La Prueba Acústica</div>
              <p className="text-stone-400 leading-relaxed">
                Golpea dos troncos entre sí. Si el sonido es seco y cristalino, la leña está lista. Un sonido apagado y sordo indica presencia de agua interna.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
              <div className="font-bold text-amber-400 text-sm">El Higrómetro de Puntas</div>
              <p className="text-stone-400 leading-relaxed">
                Es la prueba oficial. Parte un tronco por la mitad y clava las dos puntas en el centro del corte reciente. El porcentaje debe marcar obligatoriamente menos del 20%.
              </p>
            </div>
          </div>
        </div>

        {/* Chapitre 4 : Guide des Essences Nobles */}
        <div className="bg-[#1c1917] border border-stone-800 rounded-2xl p-6 sm:p-8 mb-12 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-stone-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-black">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-100">
                4. Guía comparativa de especies de frondosas duras
              </h2>
              <p className="text-xs text-stone-400">
                Roble, Carpe, Haya y Fresno: el cuarteto rey de nuestros aserraderos
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-300">
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-stone-100 text-sm">El Roble (Quercus)</h3>
                <span className="text-amber-400 font-bold text-[11px]">Brasa Muy Duradera</span>
              </div>
              <p className="text-stone-400 leading-relaxed">
                El rey de los bosques. Madera muy pesada, de combustión lenta y regular. Sus brasas intensas mantienen el calor durante horas. Perfecta para inserts y noches de invierno.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-stone-100 text-sm">El Carpe (Carpinus)</h3>
                <span className="text-amber-400 font-bold text-[11px]">Máximo Rendimiento</span>
              </div>
              <p className="text-stone-400 leading-relaxed">
                La leña con mayor poder calorífico de nuestras regiones. Produce una llama viva, clara y muy cálida, sin proyectar chispas.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-stone-100 text-sm">El Haya (Fagus)</h3>
                <span className="text-amber-400 font-bold text-[11px]">Llama Cálida y Regular</span>
              </div>
              <p className="text-stone-400 leading-relaxed">
                Se enciende con facilidad y arde con una llama magnífica y constante. Desprende un aroma agradable muy apreciado y genera pocas cenizas residuales.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-stone-100 text-sm">El Fresno (Fraxinus)</h3>
                <span className="text-amber-400 font-bold text-[11px]">Combustión Suave</span>
              </div>
              <p className="text-stone-400 leading-relaxed">
                Excelente madera partida fácil de manejar, que ofrece un arranque rápido y un lecho de brasas denso sin ensuciar el cristal de la estufa.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Vers Catalogue */}
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8 text-center space-y-4">
          <h2 className="text-xl font-bold text-stone-100">
            ¿Necesitas pedir tu leña seca lista para usar?
          </h2>
          <p className="text-xs text-stone-400 max-w-lg mx-auto leading-relaxed">
            Todos nuestros palés de roble, carpe y haya están garantizados con menos del 20% de humedad. Entrega con carretilla todoterreno directamente en tu domicilio.
          </p>
          <div className="pt-2">
            <Link
              href="/catalogue"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all min-h-[44px]"
            >
              <span>Acceder al catálogo de leña</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
