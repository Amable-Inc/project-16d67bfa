export interface Property {
  id: string;
  tipo: string;
  ubicacion: string;
  colonia: string;
  ciudad: string;
  precio: number;
  habitaciones: number;
  banos: number;
  metrosCuadrados: number;
  amenidades: string[];
  descripcion: string;
  disponible: boolean;
}

export const properties: Property[] = [
  {
    id: "1",
    tipo: "Departamento",
    ubicacion: "Polanco",
    colonia: "Polanco V Sección",
    ciudad: "Ciudad de México",
    precio: 8500000,
    habitaciones: 3,
    banos: 2,
    metrosCuadrados: 120,
    amenidades: ["Gimnasio", "Alberca", "Seguridad 24/7", "Estacionamiento", "Roof Garden"],
    descripcion: "Hermoso departamento en una de las zonas más exclusivas de la ciudad, con acabados de lujo y vista panorámica.",
    disponible: true
  },
  {
    id: "2",
    tipo: "Departamento",
    ubicacion: "Roma Norte",
    colonia: "Roma Norte",
    ciudad: "Ciudad de México",
    precio: 4500000,
    habitaciones: 2,
    banos: 1,
    metrosCuadrados: 85,
    amenidades: ["Terraza", "Pet Friendly", "Cerca del metro"],
    descripcion: "Departamento moderno en el corazón de la Roma, cerca de restaurantes y vida cultural.",
    disponible: true
  },
  {
    id: "3",
    tipo: "Departamento",
    ubicacion: "Santa Fe",
    colonia: "Santa Fe",
    ciudad: "Ciudad de México",
    precio: 6200000,
    habitaciones: 2,
    banos: 2,
    metrosCuadrados: 95,
    amenidades: ["Gimnasio", "Alberca", "Salón de eventos", "Estacionamiento techado"],
    descripcion: "Departamento contemporáneo en zona corporativa, ideal para profesionistas.",
    disponible: true
  },
  {
    id: "4",
    tipo: "Departamento",
    ubicacion: "Condesa",
    colonia: "Condesa",
    ciudad: "Ciudad de México",
    precio: 5800000,
    habitaciones: 2,
    banos: 1,
    metrosCuadrados: 90,
    amenidades: ["Balcón", "Pet Friendly", "Seguridad"],
    descripcion: "Departamento con estilo art decó en la tradicional Condesa, a pasos del Parque México.",
    disponible: true
  },
  {
    id: "5",
    tipo: "Departamento",
    ubicacion: "Monterrey Centro",
    colonia: "Centro",
    ciudad: "Monterrey",
    precio: 3200000,
    habitaciones: 2,
    banos: 1,
    metrosCuadrados: 75,
    amenidades: ["Estacionamiento", "Vigilancia"],
    descripcion: "Departamento funcional en el centro de Monterrey, cerca de todo.",
    disponible: true
  },
  {
    id: "6",
    tipo: "Departamento",
    ubicacion: "San Pedro Garza García",
    colonia: "Valle Oriente",
    ciudad: "Monterrey",
    precio: 7500000,
    habitaciones: 3,
    banos: 3,
    metrosCuadrados: 140,
    amenidades: ["Gimnasio", "Alberca", "Cancha de tenis", "Seguridad 24/7", "Salón de juegos"],
    descripcion: "Departamento de lujo en la zona más exclusiva de Monterrey.",
    disponible: true
  },
  {
    id: "7",
    tipo: "Departamento",
    ubicacion: "Guadalajara",
    colonia: "Providencia",
    ciudad: "Guadalajara",
    precio: 4800000,
    habitaciones: 3,
    banos: 2,
    metrosCuadrados: 110,
    amenidades: ["Gimnasio", "Alberca", "Estacionamiento", "Área de BBQ"],
    descripcion: "Amplio departamento familiar en Providencia, excelente ubicación.",
    disponible: true
  },
  {
    id: "8",
    tipo: "Departamento",
    ubicacion: "Playa del Carmen",
    colonia: "Centro",
    ciudad: "Playa del Carmen",
    precio: 5500000,
    habitaciones: 2,
    banos: 2,
    metrosCuadrados: 100,
    amenidades: ["Alberca infinity", "Playa privada", "Gimnasio", "Concierge"],
    descripcion: "Departamento frente al mar en el Caribe Mexicano, ideal para inversión o vacaciones.",
    disponible: true
  },
  {
    id: "9",
    tipo: "Departamento",
    ubicacion: "Coyoacán",
    colonia: "Del Carmen",
    ciudad: "Ciudad de México",
    precio: 3800000,
    habitaciones: 2,
    banos: 1,
    metrosCuadrados: 80,
    amenidades: ["Terraza", "Pet Friendly", "Estacionamiento"],
    descripcion: "Departamento acogedor en zona tranquila de Coyoacán, cerca del centro histórico.",
    disponible: true
  },
  {
    id: "10",
    tipo: "Departamento",
    ubicacion: "Interlomas",
    colonia: "Interlomas",
    ciudad: "Ciudad de México",
    precio: 9200000,
    habitaciones: 4,
    banos: 3,
    metrosCuadrados: 160,
    amenidades: ["Gimnasio", "Alberca", "Cancha de paddle", "Jardín", "Seguridad 24/7", "Elevador privado"],
    descripcion: "Penthouse exclusivo con acabados premium y vista al bosque.",
    disponible: true
  },
  {
    id: "11",
    tipo: "Departamento",
    ubicacion: "Juárez",
    colonia: "Juárez",
    ciudad: "Ciudad de México",
    precio: 3500000,
    habitaciones: 1,
    banos: 1,
    metrosCuadrados: 55,
    amenidades: ["Cerca del metro", "Seguridad"],
    descripcion: "Departamento tipo loft ideal para solteros o parejas jóvenes, excelente ubicación.",
    disponible: true
  },
  {
    id: "12",
    tipo: "Departamento",
    ubicacion: "Querétaro",
    colonia: "Juriquilla",
    ciudad: "Querétaro",
    precio: 4200000,
    habitaciones: 3,
    banos: 2,
    metrosCuadrados: 105,
    amenidades: ["Gimnasio", "Alberca", "Área infantil", "Estacionamiento techado"],
    descripcion: "Departamento moderno en desarrollo residencial con todas las amenidades.",
    disponible: true
  }
];
