import { getPublicSupabase } from "@/lib/supabase/public"
import type { Product } from "@/lib/supabase/database.types"

/**
 * Catálogo de referencia local completo.
 * Contiene los productos iniciales del aserradero así como la gama de Carbón Vegetal
 * prensado hexagonal (calidad restaurante con orificio central) y carbón artesanal.
 */
export const LOCAL_PRODUCTS: Product[] = [
  // ===================== POÊLES À BOIS & GRANULÉS (CHAUFFAGE & CUISSON) =====================
  {
    id: "f2b3c4d5-2001-4000-8000-000000000001",
    slug: "poele-a-bois-avec-four-integre-gourmet-9kw",
    name: "Estufa de Leña con Horno Integrado Gourmet 9 kW",
    short_description: "Doble uso calefacción y cocina a la leña • Horno acristalado con termómetro • 9 kW",
    description:
      "Estufa de leña mixta que combina un hogar de calefacción de alto rendimiento con doble combustión y un amplio horno superior acristalado con termómetro integrado. Cuerpo de acero refractario grueso y hogar revestido de vermiculita para una acumulación térmica óptima. Cocine asados, panes y pizzas a la leña mientras calienta hasta 120 m² de forma autónoma y ecológica. Conforme con EcoDesign 2022 y máxima eficiencia energética.",
    category: "poeles",
    species: ["Acero refractario", "Hierro fundido", "Vermiculita"],
    humidity_rate: null,
    wood_length_cm: 33,
    packaging: "palette",
    volume_stere: null,
    weight_kg: 145.0,
    unit_price_cents: 129000,
    stock_quantity: 12,
    image_url: "/images/products/poele-a-bois-avec-four-gourmet.jpg",
    badge: "Horno y Calefacción",
    is_active: true,
    created_at: "2026-11-10T19:00:00.000Z",
  },
  {
    id: "f2b3c4d5-2002-4000-8000-000000000002",
    slug: "poele-cuisiniere-grand-four-panoramique-11kw",
    name: "Estufa Cocina de Leña Gran Horno Panorámico 11 kW",
    short_description: "Gran hogar troncos 50 cm • Horno panorámico inox • Potencia 11 kW",
    description:
      "Aparato robusto de gran capacidad en acero grueso y hierro fundido. Equipado con una amplia cámara de combustión apta para troncos de 50 cm y un gran horno superior panorámico con bandeja y rejilla extraíble. Ofrece una autonomía de calefacción prolongada y un calor suave por convección y radiación para estancias de 100 a 150 m². Sistema de cristal limpio y control preciso de aire primario y secundario.",
    category: "poeles",
    species: ["Acero de gran espesor", "Hierro fundido macizo"],
    humidity_rate: null,
    wood_length_cm: 50,
    packaging: "palette",
    volume_stere: null,
    weight_kg: 175.0,
    unit_price_cents: 159000,
    stock_quantity: 8,
    image_url: "/images/products/poele-a-bois-four-panoramique.png",
    badge: "Gran Hogar 50 cm",
    is_active: true,
    created_at: "2026-11-10T19:00:00.000Z",
  },
  {
    id: "f2b3c4d5-2003-4000-8000-000000000003",
    slug: "poele-a-bois-fonte-scandinave-epure-7kw",
    name: "Estufa de Leña Escandinava de Hierro Fundido Épure 7 kW - Cristal Limpio",
    short_description: "100% Hierro fundido artesanal • Inercia térmica duradera • Troncos 33 cm",
    description:
      "Diseño escandinavo depurado que combina elegancia contemporánea y tradición en hierro fundido macizo. Diseñada para liberar calor por radiación suave varias horas después de apagarse el fuego. Sistema de aire terciario que garantiza una postcombustión total de los gases y un rendimiento superior al 82%. Ideal para viviendas modernas bien aisladas o reformas cuidadas de hasta 90 m².",
    category: "poeles",
    species: ["100% Hierro fundido"],
    humidity_rate: null,
    wood_length_cm: 33,
    packaging: "palette",
    volume_stere: null,
    weight_kg: 118.0,
    unit_price_cents: 89000,
    stock_quantity: 15,
    image_url: "/images/products/poele-a-bois-scandinave-fonte.jpg",
    badge: "Rendimiento 82%",
    is_active: true,
    created_at: "2026-11-10T19:00:00.000Z",
  },
  {
    id: "f2b3c4d5-2004-4000-8000-000000000004",
    slug: "poele-a-bois-fonte-traditionnel-grand-foyer-14kw",
    name: "Estufa de Leña Tradicional de Hierro Fundido Macizo 14 kW (Troncos 50 cm)",
    short_description: "Gran potencia 14 kW • Carga frontal y lateral • Calienta hasta 180 m²",
    description:
      "La estufa rústica auténtica por excelencia, forjada en hierro fundido pesado de primera fusión. Su gran potencia de 14 kW permite calentar sin esfuerzo grandes espacios abiertos o casas rurales con poco aislamiento. Equipada con una práctica puerta lateral para recargar troncos grandes de 50 cm sin riesgo de salida de humos.",
    category: "poeles",
    species: ["Hierro fundido de primera fusión"],
    humidity_rate: null,
    wood_length_cm: 50,
    packaging: "palette",
    volume_stere: null,
    weight_kg: 160.0,
    unit_price_cents: 119000,
    stock_quantity: 10,
    image_url: "/images/products/poele-a-bois-fonte-traditionnel.jpg",
    badge: "Gran Volumen 180 m²",
    is_active: true,
    created_at: "2026-11-10T19:00:00.000Z",
  },
  {
    id: "f2b3c4d5-2005-4000-8000-000000000005",
    slug: "poele-a-granules-etanche-connecte-wifi-9kw",
    name: "Estufa de Pellets Estanca Conectada WiFi Silencio 9 kW",
    short_description: "Rendimiento 91,5% • Programable desde móvil • Depósito 15 kg (1 saco Din+)",
    description:
      "Estufa de pellets de nueva generación ultrasilenciosa con modo de convección natural sin ventilador forzado. Cámara de combustión hermética estanca certificada, compatible con casas pasivas y de bajo consumo. Módulo WiFi incluido para controlar el encendido, la temperatura y los horarios directamente desde su aplicación móvil iOS o Android. Autonomía continua de hasta 24 h con un saco de pellets Din+.",
    category: "poeles",
    species: ["Acero termolacado", "Brasero de fundición"],
    humidity_rate: null,
    wood_length_cm: null,
    packaging: "palette",
    volume_stere: null,
    weight_kg: 105.0,
    unit_price_cents: 179000,
    stock_quantity: 7,
    image_url: "/images/products/poele-a-granules-connecte.jpg",
    badge: "Autonomía 24h y WiFi",
    is_active: true,
    created_at: "2026-11-10T19:00:00.000Z",
  },

  // ===================== CARBÓN VEGETAL Y BRIQUETAS HEXAGONALES =====================
  {
    id: "e1a2b3c4-1001-4000-8000-000000000001",
    slug: "charbon-de-bois-hexagonal-extrude-sac-10kg",
    name: "Carbón Vegetal Hexagonal Extrusionado Pro - Caja / Saco 10 kg",
    short_description: "Briquetas hexagonales extrusionadas con orificio central • 5h+ de brasas • Cero humo",
    description:
      "Briquetas de carbón vegetal puro extrusionado a alta presión con orificio central (efecto chimenea). Diseñado para profesionales de la hostelería (Yakitori, Kamado, parrillas cerradas) y amantes de la barbacoa exigentes. Porcentaje de carbono fijo excepcional (> 85%), sin chispas, encendido homogéneo y combustión de larga duración de 5 h sin humo. Residuo de ceniza inferior al 4%.",
    category: "charbon_bois",
    species: ["Encina / Roble", "Frondosas duras", "Serrín densificado"],
    humidity_rate: 4.0,
    wood_length_cm: 15,
    packaging: "sac",
    volume_stere: null,
    weight_kg: 10.0,
    unit_price_cents: 2490,
    stock_quantity: 120,
    image_url: "/images/products/charbon-hexagonal-extrude.png",
    badge: "Calidad Resto 5h+",
    is_active: true,
    created_at: "2026-11-10T10:00:00.000Z",
  },
  {
    id: "e1a2b3c4-1002-4000-8000-000000000002",
    slug: "pack-duo-20kg-charbon-hexagonal-haute-performance",
    name: "Pack Dúo 20 kg - Carbón Hexagonal Alto Rendimiento (2 x 10 kg)",
    short_description: "Pack de 2 sacos de 10 kg (20 kg) • Ahorro de 5 € • Cero chispas",
    description:
      "Pack ahorro de 2 sacos de 10 kg (20 kg en total) de carbón vegetal prensado hexagonal de calidad restaurante. Ideal para toda la temporada de barbacoas o para equipar su barbacoa cerámica (Big Green Egg, Kamado Joe) y horno de brasa. Temperatura de cocción estable (> 350 °C) y brasas vivas constantes durante 5 a 6 horas.",
    category: "charbon_bois",
    species: ["Encina / Roble", "Frondosas duras"],
    humidity_rate: 4.0,
    wood_length_cm: 15,
    packaging: "sac",
    volume_stere: null,
    weight_kg: 20.0,
    unit_price_cents: 4490,
    stock_quantity: 85,
    image_url: "/images/products/charbon-hexagonal-pack-duo-20kg.jpg",
    badge: "Pack Dúo Ahorro",
    is_active: true,
    created_at: "2026-11-10T10:00:00.000Z",
  },
  {
    id: "e1a2b3c4-1003-4000-8000-000000000003",
    slug: "demi-palette-charbon-hexagonal-restauration-500kg",
    name: "Medio Palet Carbón Hexagonal Hostelería - 500 kg (50 Sacos)",
    short_description: "Medio palet de 50 sacos de 10 kg • Ideal asadores, restaurantes y catering",
    description:
      "Medio palet de 50 sacos de 10 kg (500 kg netos) de carbón vegetal prensado hexagonal profesional. Diseñado para uso intensivo en cocina profesional: asadores, brasas, parrillas a la leña. Entregado sobre palet protegido con descarga mediante transpaleta todoterreno frente a su establecimiento.",
    category: "charbon_bois",
    species: ["Encina / Roble", "Frondosas duras"],
    humidity_rate: 4.0,
    wood_length_cm: 15,
    packaging: "palette",
    volume_stere: null,
    weight_kg: 500.0,
    unit_price_cents: 84900,
    stock_quantity: 20,
    image_url: "/images/products/charbon-hexagonal-demi-palette.jpg",
    badge: "Tarifa Pro Decreciente",
    is_active: true,
    created_at: "2026-11-10T10:00:00.000Z",
  },
  {
    id: "e1a2b3c4-1004-4000-8000-000000000004",
    slug: "palette-pro-charbon-hexagonal-extrude-1000kg",
    name: "Palet Pro Carbón Hexagonal Extrusionado - 1.000 kg (100 Sacos de 10 kg)",
    short_description: "Palet completo 1 Tonelada (100 sacos de 10 kg) • Tarifa mayorista directa de fábrica",
    description:
      "Palet completo de 100 sacos de 10 kg (1 Tonelada neta) de carbón vegetal hexagonal de alta densidad calidad hostelería. Ofrece un rendimiento calorífico excepcional que permite reducir el consumo de carbón cerca de un 40% respecto al carbón convencional. Descarga con carretilla elevadora directamente en su almacén o garaje.",
    category: "charbon_bois",
    species: ["Encina / Roble", "Frondosas duras"],
    humidity_rate: 4.0,
    wood_length_cm: 15,
    packaging: "palette",
    volume_stere: null,
    weight_kg: 1000.0,
    unit_price_cents: 149000,
    stock_quantity: 15,
    image_url: "/images/products/charbon-hexagonal-palette-1tonne.jpg",
    badge: "Especial Hostelería",
    is_active: true,
    created_at: "2026-11-10T10:00:00.000Z",
  },
  {
    id: "e1a2b3c4-1005-4000-8000-000000000005",
    slug: "charbon-de-bois-artisanal-chene-charme-sac-50l",
    name: "Carbón Vegetal Artesanal de Encina y Carpe - Saco 50 Litros (10 kg)",
    short_description: "Saco kraft 50 L • Trozos grandes calibrados 40-120 mm • Cero polvo",
    description:
      "Carbón vegetal tradicional procedente de bosques gestionados de forma sostenible. Trozos grandes puros y seleccionados de encina y carpe macizos, carbonizados al estilo tradicional en horno cerrado. Encendido ultrarrápido sin aditivos químicos y brasas vivas aromáticas para 3 a 4 horas de parrillada.",
    category: "charbon_bois",
    species: ["Encina / Roble", "Carpe", "Haya"],
    humidity_rate: 5.0,
    wood_length_cm: 10,
    packaging: "sac",
    volume_stere: null,
    weight_kg: 10.0,
    unit_price_cents: 2190,
    stock_quantity: 90,
    image_url: "/images/products/charbon-bois-artisanal.jpg",
    badge: "Artesanal",
    is_active: true,
    created_at: "2026-11-10T10:00:00.000Z",
  },

  // ===================== LEÑA EN TRONCOS =====================
  {
    id: "3b727f40-a1d0-4b46-8101-0c673f9e4805",
    slug: "chene-charme-33cm-palette-3-steres",
    name: "Roble y Carpe Seco - 33 cm (3 Estéreos)",
    short_description: "Palet de 3 estéreos cortado en 33 cm, secado natural bajo cubierta.",
    description:
      "Mezcla de madera dura premium (Roble, Carpe, Haya). Ideal para estufas e inserts modernos. Humedad certificada inferior al 20% para un poder calorífico máximo y mínima suciedad en el tiro.",
    category: "bois_buches",
    species: ["Roble", "Carpe", "Haya"],
    humidity_rate: 18.0,
    wood_length_cm: 33,
    packaging: "palette",
    volume_stere: 3.0,
    weight_kg: 1350.0,
    unit_price_cents: 38900,
    stock_quantity: 45,
    image_url: "/images/products/chene-charme-33cm.jpg",
    badge: "Lista para quemar",
    is_active: true,
    created_at: "2026-10-30T13:39:42.510266+00:00",
  },
  {
    id: "720997eb-acb5-4706-b623-2b352ba3d937",
    slug: "chene-hetre-50cm-palette-4-steres",
    name: "Frondosas Duras - 50 cm (4 Estéreos)",
    short_description: "Palet de 4 estéreos cortado en 50 cm para grandes chimeneas y hogares abiertos.",
    description:
      "Especies de madera dura seleccionadas (Roble, Haya, Fresno). Secado superior que garantiza una llama viva y brasas de muy larga duración.",
    category: "bois_buches",
    species: ["Roble", "Haya", "Fresno"],
    humidity_rate: 17.5,
    wood_length_cm: 50,
    packaging: "palette",
    volume_stere: 4.0,
    weight_kg: 1800.0,
    unit_price_cents: 46900,
    stock_quantity: 30,
    image_url: "/images/products/chene-hetre-50cm.jpg",
    badge: "Mayor autonomía",
    is_active: true,
    created_at: "2026-10-30T13:39:42.510266+00:00",
  },
  {
    id: "b06d7cc9-e5c5-4fb3-bbe9-99f6d149623a",
    slug: "bois-de-chauffage-25cm-palette-2-steres",
    name: "Roble y Carpe Extra Seco - 25 cm (Palet 2 Estéreos apilados)",
    short_description: "Palet de 2 estéreos apilados en 25 cm - Lista para usar en estufas pequeñas",
    description:
      "Palet de 2 estéreos de madera dura de aserradero (roble, carpe, haya) cortados en 25 cm, ideal para estufas estrechas e inserts pequeños. Astillado fino, secado bajo cubierta con humedad garantizada inferior al 18%.",
    category: "bois_buches",
    species: ["Roble", "Carpe", "Haya"],
    humidity_rate: 17.0,
    wood_length_cm: 25,
    packaging: "palette",
    volume_stere: 2.0,
    weight_kg: 900.0,
    unit_price_cents: 31900,
    stock_quantity: 50,
    image_url: "/images/products/chene-charme-33cm.jpg",
    badge: "Especial Estufas 25 cm",
    is_active: true,
    created_at: "2026-11-03T09:00:32.858311+00:00",
  },

  // ===================== BRIQUETAS DE MADERA PRENSADA =====================
  {
    id: "d9cb071a-ffac-457e-9524-40f490b9f12b",
    slug: "buches-compressees-nuit-pack-96-packs",
    name: "Briquetas Prensadas Alta Densidad (Pack Noche Larga Duración)",
    short_description: "Palet de 96 paquetes de briquetas densificadas de corteza pura para brasa continua hasta 8 h.",
    description:
      "Perfecto para mantener el calor de su hogar durante la noche o en sus ausencias. 100% natural, sin colas ni aditivos.",
    category: "buches_compressees",
    species: ["Roble", "Haya"],
    humidity_rate: 9.0,
    wood_length_cm: 28,
    packaging: "palette",
    volume_stere: null,
    weight_kg: 960.0,
    unit_price_cents: 39900,
    stock_quantity: 25,
    image_url: "/images/products/buches-compressees.jpg",
    badge: "Calor continuo 8h",
    is_active: true,
    created_at: "2026-10-30T13:39:42.510266+00:00",
  },
  {
    id: "8e5c63b4-d6e4-437f-82aa-9164ceec280a",
    slug: "buches-compressees-jour-palette-96-packs",
    name: "Briquetas Cilíndricas de Día (Palet 96 paquetes)",
    short_description: "Palet 96 paquetes (960 kg) - Calor vivo inmediato 100% frondosas duras",
    description:
      "Palet de 96 paquetes de 6 briquetas densificadas cilíndricas de día (960 kg). Elaboradas con 100% serrín de roble y haya prensado sin colas ni aglutinantes. Calor vivo y rápida subida de temperatura.",
    category: "buches_compressees",
    species: ["Roble", "Haya"],
    humidity_rate: 8.5,
    wood_length_cm: 30,
    packaging: "palette",
    volume_stere: 3.5,
    weight_kg: 960.0,
    unit_price_cents: 38900,
    stock_quantity: 50,
    image_url: "/images/products/buches-compressees.jpg",
    badge: "Calor Vivo",
    is_active: true,
    created_at: "2026-11-03T09:00:32.858311+00:00",
  },
  {
    id: "f906cf06-e13a-4485-a976-9a44c2b78afc",
    slug: "paves-bois-compresse-100-chene-palette",
    name: "Adoquines de Madera Prensada 100% Roble Puro (Palet 96 paquetes)",
    short_description: "Palet 96 paquetes (960 kg) - 100% roble puro alta densidad",
    description:
      "Palet de 96 paquetes de adoquines densificados rectangulares 100% roble macizo (960 kg). Formato cúbico muy estable que no rueda en el hogar. Alta inercia térmica y combustión prolongada.",
    category: "buches_compressees",
    species: ["Roble"],
    humidity_rate: 8.0,
    wood_length_cm: 25,
    packaging: "palette",
    volume_stere: 3.8,
    weight_kg: 960.0,
    unit_price_cents: 40900,
    stock_quantity: 50,
    image_url: "/images/products/buches-compressees.jpg",
    badge: "100% Roble Puro",
    is_active: true,
    created_at: "2026-11-03T09:00:32.858311+00:00",
  },

  // ===================== PELLETS DE MADERA =====================
  {
    id: "a3d92967-853f-4b32-afc9-a1e13bac0b3f",
    slug: "pellets-granules-din-plus-palette-66-sacs",
    name: "Pellets de Madera Din+ / EnPlus A1 (Palet 66 sacos)",
    short_description: "Palet de 66 sacos de 15 kg (990 kg) 100% coníferas, alto rendimiento energético.",
    description:
      "Pellets de madera de ultra alta densidad, sin aditivos químicos ni aglutinantes. Bajo porcentaje de cenizas (< 0,5%) para cuidar su estufa y espaciar las limpiezas.",
    category: "granules_pellets",
    species: ["Coníferas"],
    humidity_rate: 8.0,
    wood_length_cm: null,
    packaging: "sac",
    volume_stere: null,
    weight_kg: 990.0,
    unit_price_cents: 42900,
    stock_quantity: 60,
    image_url: "/images/products/pellets-din-plus.jpg",
    badge: "Din+ Certificado",
    is_active: true,
    created_at: "2026-10-30T13:39:42.510266+00:00",
  },
  {
    id: "460206c1-6c6a-4a81-b6df-d78ec062ba28",
    slug: "granules-vrac-camion-souffleur-tonne",
    name: "Pellets de Madera Premium a Granel (Camión Cisterna por tonelada)",
    short_description: "Por tonelada (mín. 2 toneladas) - Entrega directa en silo con camión cisterna",
    description:
      "Entrega de pellets de madera de calidad superior Din+ a granel mediante camión cisterna equipado con pesaje a bordo y aspirador de polvo de alta presión. Ideal para silos de caldera automática.",
    category: "granules_pellets",
    species: ["Coníferas"],
    humidity_rate: 7.5,
    wood_length_cm: null,
    packaging: "vrac",
    volume_stere: null,
    weight_kg: 1000.0,
    unit_price_cents: 37900,
    stock_quantity: 50,
    image_url: "/images/products/pellets-din-plus.jpg",
    badge: "Entrega en Silo",
    is_active: true,
    created_at: "2026-11-03T09:00:32.858311+00:00",
  },

  // ===================== ENCENDIDO Y ASTILLAS =====================
  {
    id: "c95e7ad3-0f06-4cef-8907-ec700a3592aa",
    slug: "filets-buchettes-allumage-ecologique-10-filets",
    name: "Mallas de Madera de Encendido Seca (Lote de 10 Mallas de 40 L)",
    short_description: "Astillas finas ultrasecas para un encendido instantáneo y sin humo.",
    description:
      "Madera blanda secada en secadero (< 12% humedad). Imprescindible para encender el fuego con el método Top-Down, económico y ecológico.",
    category: "allumage",
    species: ["Frondosas blandas", "Coníferas"],
    humidity_rate: 11.0,
    wood_length_cm: 20,
    packaging: "filet",
    volume_stere: null,
    weight_kg: 60.0,
    unit_price_cents: 4900,
    stock_quantity: 80,
    image_url: "/images/products/bois-allumage.jpg",
    badge: "Encendido Exprés",
    is_active: true,
    created_at: "2026-10-30T13:39:42.510266+00:00",
  },
  {
    id: "6d548195-d537-45df-add6-a3f565a2536e",
    slug: "allume-feu-naturel-laine-bois-carton-300",
    name: "Pastillas de Encendido Ecológicas de Lana de Madera (Caja 300 uds.)",
    short_description: "Caja de 300 pastillas de encendido - 100% natural sin olor",
    description:
      "Caja de 300 rollos de encendido naturales en lana de madera trenzada y cera vegetal pura. Encendido instantáneo sin olor químico ni humo negro, ideal para el método de encendido invertido Top-Down.",
    category: "allumage",
    species: ["Coníferas", "Cera vegetal"],
    humidity_rate: null,
    wood_length_cm: null,
    packaging: "sac",
    volume_stere: null,
    weight_kg: 6.0,
    unit_price_cents: 2900,
    stock_quantity: 50,
    image_url: "/images/products/bois-allumage.jpg",
    badge: "100% Naturel",
    is_active: true,
    created_at: "2026-11-03T09:00:32.858311+00:00",
  },
]

/**
 * Récupère tous les produits actifs directement depuis Supabase.
 * Respecte strictement le statut `is_active` géré depuis le tableau de bord admin,
 * avec repli sur le catalogue local uniquement si la base est inaccessible/vide.
 */
export async function getAllProducts(): Promise<Product[]> {
  try {
    const supabase = getPublicSupabase()
    const { data: dbProducts, error } = await supabase.from("products").select("*")

    if (!error && dbProducts && dbProducts.length > 0) {
      return dbProducts
        .filter((p) => p.is_active)
        .sort((a, b) => b.unit_price_cents - a.unit_price_cents)
    }
  } catch (error) {
    console.warn("Could not fetch products from Supabase, using local catalog fallback:", error)
  }

  return [...LOCAL_PRODUCTS]
    .filter((p) => p.is_active)
    .sort((a, b) => b.unit_price_cents - a.unit_price_cents)
}

/**
 * Récupère un produit actif par son slug
 */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const supabase = getPublicSupabase()
    const { data: dbProduct, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .single()

    if (!error && dbProduct) {
      return dbProduct.is_active ? dbProduct : null
    }
  } catch (error) {
    console.warn(`Product slug ${slug} not in Supabase, checking local catalog:`, error)
  }

  return LOCAL_PRODUCTS.find((p) => p.slug === slug && p.is_active) || null
}

/**
 * Récupère un produit par son ID
 */
export async function getProductById(id: string): Promise<Product | null> {
  try {
    const supabase = getPublicSupabase()
    const { data: dbProduct } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single()

    if (dbProduct) {
      return dbProduct
    }
  } catch (error) {
    console.warn(`Product ID ${id} not in Supabase, checking local catalog:`, error)
  }

  return LOCAL_PRODUCTS.find((p) => p.id === id) || null
}

/**
 * Récupère les slugs de tous les produits pour generateStaticParams
 */
export async function getAllProductSlugs(): Promise<{ slug: string }[]> {
  const products = await getAllProducts()
  return products.map((p) => ({ slug: p.slug }))
}

/**
 * Récupère les produits similaires / complémentaires
 */
export async function getRelatedProducts(slug: string, limit = 3): Promise<Product[]> {
  const all = await getAllProducts()
  const current = all.find((p) => p.slug === slug)
  
  if (!current) {
    return all.slice(0, limit)
  }

  // Priorité aux produits de la même catégorie
  const sameCategory = all.filter((p) => p.slug !== slug && p.category === current.category)
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit)
  }

  // Compléter avec d'autres produits
  const others = all.filter((p) => p.slug !== slug && p.category !== current.category)
  return [...sameCategory, ...others].slice(0, limit)
}
