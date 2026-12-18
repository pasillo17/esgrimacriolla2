export type SedeZone = 'amba' | 'bariloche';
export type SedeMapFilter = 'all' | SedeZone;

export interface SedeInfo {
  id: string;
  city: string;
  name: string;
  address: string;
  schedule: string;
  shortSchedule: string;
  instructor: string;
  image: string;
  mapUrl: string;
  instagramUrl: string;
  zone: SedeZone;
  isCentral?: boolean;
  coordsVerified: boolean;
  coords: {
    lat: number;
    lng: number;
  } | null;
}

export const OFFICIAL_INSTAGRAM_URL = 'https://www.instagram.com/esgrima_criolla/';
export const SEDES_LAST_UPDATED = 'Diciembre 2026';

export const SEDES_LIST: SedeInfo[] = [
  {
    id: 'central',
    city: 'Congreso, CABA',
    name: 'Sede Central',
    address: 'Montal Gym, Bartolomé Mitre 1851',
    schedule: 'Esgrima Criolla: Sáb 10:00 - 12:00hs · Bastón Bonafont: Sáb 12:00 - 13:00hs',
    shortSchedule: 'Sábados 10:00 a 13:00hs',
    instructor: 'Maestro Jorge Prina · Prof. Florentino Abad Troncoso',
    image: 'https://i.ytimg.com/vi/p_MVjDzK4v8/maxresdefault.jpg',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bartolome+Mitre+1851,+CABA',
    instagramUrl: OFFICIAL_INSTAGRAM_URL,
    zone: 'amba',
    isCentral: true,
    coordsVerified: true,
    // Verificado vía OpenStreetMap Nominatim: 1851, Bartolomé Mitre, Balvanera, CABA
    coords: { lat: -34.6079464, lng: -58.3928155 },
  },
  {
    id: 'la-plata',
    city: 'La Plata',
    name: 'Sede La Plata',
    address: 'Sindicato Gráfico, Calle 6 Nº 1174, La Plata',
    schedule: 'Jueves 19:00 - 20:30hs',
    shortSchedule: 'Jueves 19:00 - 20:30hs',
    instructor: 'Maestro Jorge Prina',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Palacio_Municipal_de_La_Plata_20..JPG/1280px-Palacio_Municipal_de_La_Plata_20..JPG',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sindicato+Grafico+Platense,+Calle+6+1174,+La+Plata',
    instagramUrl: OFFICIAL_INSTAGRAM_URL,
    zone: 'amba',
    coordsVerified: true,
    // Verificado vía OpenStreetMap Nominatim: Sindicato Gráfico Platense, Calle 6 Nº 1174, La Plata
    coords: { lat: -34.9171662, lng: -57.9440481 },
  },
  {
    id: 'zona-sur',
    city: 'Lanús',
    name: 'Sede Zona Sur',
    address: 'Gym ESN, Enrique Fernández 2066',
    schedule: 'Mar y Jue 8:30hs · Lun y Vie 19:00hs',
    shortSchedule: 'Mar y Jue 8:30hs · Lun y Vie 19:00hs',
    instructor: 'Inst. Augusto Miranda',
    image: 'https://www.lanus.gob.ar/storage/fichas/imagenes/whatsapp-image-2024-09-24-at-51236-pm-Dlg7w.jpeg',
    mapUrl: 'https://maps.app.goo.gl/vQTk5ugv5eXhjrMt9',
    instagramUrl: 'https://www.instagram.com/agus_esgrimacriolla/',
    zone: 'amba',
    coordsVerified: true,
    // Verificado vía OpenStreetMap Nominatim y enlace oficial: Enrique Fernández 2066, Lanús Oeste
    coords: { lat: -34.6910605, lng: -58.4072681 },
  },
  {
    id: 'belgrano',
    city: 'Belgrano, CABA',
    name: 'Sede Belgrano',
    address: 'Plaza Juan José Paso, Moldes 1300',
    schedule: 'Jueves 19:00 - 21:00hs',
    shortSchedule: 'Jueves 19:00 - 21:00hs',
    instructor: 'Inst. Eliseo Dulon',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/28/Plaza_Juan_Jos%C3%A9_Paso.jpg',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Plaza+Juan+Jose+Paso,+Moldes+1300,+CABA',
    instagramUrl: 'https://www.instagram.com/esgrima_criolla_belgrano/',
    zone: 'amba',
    coordsVerified: true,
    // Verificado vía OpenStreetMap Nominatim: Plaza Juan José Paso, Moldes 1300, CABA
    coords: { lat: -34.5700882, lng: -58.4533538 },
  },
  {
    id: 'caballito',
    city: 'Caballito, CABA',
    name: 'Sede Caballito',
    address: 'Parque Rivadavia, CABA',
    schedule: 'Miércoles 19:00 - 20:00hs',
    shortSchedule: 'Miércoles 19:00 - 20:00hs',
    instructor: 'Inst. Luisina Montero',
    image: 'https://turismo.buenosaires.gob.ar/sites/turismo/files/parque_rivadavia_1200_0.jpg',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Parque+Rivadavia,+CABA',
    instagramUrl: 'https://www.instagram.com/esgrimacriolla.caballito/',
    zone: 'amba',
    coordsVerified: true,
    // Verificado vía OpenStreetMap Nominatim: Parque Rivadavia, Caballito, CABA
    coords: { lat: -34.6178371, lng: -58.4334818 },
  },
  {
    id: 'poncho-y-acero',
    city: 'Bariloche',
    name: 'Poncho y Acero',
    address: 'Beschtedt y Moreno (Gimnasio de Bomberos)',
    schedule: 'Martes y Jueves 19:30hs',
    shortSchedule: 'Martes y Jueves 19:30hs',
    instructor: 'Inst. Walter Medel',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Catedral_desde_el_Lago_Nahuel_Huapi_-_panoramio.jpg/1280px-Catedral_desde_el_Lago_Nahuel_Huapi_-_panoramio.jpg',
    mapUrl: 'https://maps.app.goo.gl/PFrZZNDaiDeYAAc19',
    instagramUrl: 'https://www.instagram.com/p_oncho1980/',
    zone: 'bariloche',
    coordsVerified: true,
    // Verificado vía OpenStreetMap Nominatim y enlace oficial: Gimnasio Pedro Estremador, Beschtedt 279, Bariloche
    coords: { lat: -41.1348833, lng: -71.3029252 },
  },
  {
    id: 'la-marca',
    city: 'Bariloche',
    name: 'La Marca',
    address: 'Morales y Albarracín (Salón Bailarás)',
    schedule: 'Sábados 18:00hs',
    shortSchedule: 'Sábados 18:00hs',
    instructor: 'Inst. Ismael Devalle',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Catedral_desde_el_Lago_Nahuel_Huapi_-_panoramio.jpg/1280px-Catedral_desde_el_Lago_Nahuel_Huapi_-_panoramio.jpg',
    mapUrl: 'https://maps.app.goo.gl/wR2ccySjM5dXHowm7',
    instagramUrl: 'https://www.instagram.com/esgrimacriollabariloche/',
    zone: 'bariloche',
    coordsVerified: true,
    // Verificado vía enlace oficial del lugar: Salón Bailarás, Morales y Albarracín, Bariloche
    coords: { lat: -41.1388555, lng: -71.3106422 },
  },
];

export const SEDE_CENTRAL = SEDES_LIST[0];

export const buildSedeWhatsapp = (name: string, city: string): string => {
  const text = `Hola, quiero info de la sede ${city} (${name}) para reservar mi primera clase.`;
  return `https://api.whatsapp.com/send?phone=5492216246179&text=${encodeURIComponent(text)}`;
};
