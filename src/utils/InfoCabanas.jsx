import FaBed from '@/assets/icon/FaBed'
import LuCar from '@/assets/icon/LuCar'
import LuChair from '@/assets/icon/LuChair'
import LuCoffe from '@/assets/icon/LuCoffe'
import LuDog from '@/assets/icon/LuDog'
import LuFlame from '@/assets/icon/LuFlame'
import LuGamePad from '@/assets/icon/LuGamePad'
import LuMountain from '@/assets/icon/LuMountain'
import LuSnowflake from '@/assets/icon/LuSnowflake'
import LuTreePine from '@/assets/icon/LuTreePine'
import LuTv from '@/assets/icon/LuTv'
import LuUtensils from '@/assets/icon/LuUtensils'
import LuWaves from '@/assets/icon/LuWaves'
import cabana_1 from '@/assets/image/cabanas/cabana_1.webp'
import cabana_2 from '@/assets/image/cabanas/cabana_2.webp'
import cabana_3 from '@/assets/image/cabanas/cabana_3.webp'
import cabana_4 from '@/assets/image/cabanas/cabana_4.webp'

import image_campo_1 from '@/assets/image/diadecampo/IMG-20250206-WA0113.jpg'
import image_campo_2 from '@/assets/image/diadecampo/IMG-20250206-WA0060.jpg'
import image_campo_3 from '@/assets/image/diadecampo/IMG-20250206-WA0064.jpg'

export const cabanas = [
  {
    imagen: cabana_1,
    nombre: 'Cabaña El Refugio',
    descripcion: 'Ideal para escapadas románticas o viajes en solitario.',
    capacidad: '2 personas',
  },
  {
    imagen: cabana_2,
    nombre: 'Cabaña La Armonía',
    descripcion: 'Perfecta para parejas con un niño o pequeños grupos.',
    capacidad: '3 personas',
  },
  {
    imagen: cabana_3,
    nombre: 'Cabaña Monte Azul',
    descripcion:
      'Amplias y cómodas, pensadas para familias o grupos de amigos.',
    capacidad: '4 a 5 personas',
  },
  {
    imagen: cabana_4,
    nombre: 'Cabaña Raíces',
    descripcion:
      'Ubicada en planta baja, sin escaleras, ideal para personas mayores o con movilidad reducida.',
    capacidad: '2 a 4 personas',
  },
]

export const serviciosGenerales = [
  {
    icon: <FaBed color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Ropa de cama y toallas',
  },
  {
    icon: <LuUtensils color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Cocina equipada',
  },
  {
    icon: <LuSnowflake color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Aire acondicionado',
  },
  {
    icon: <LuTv color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Tv Led, DirecTV y música',
  },
  {
    icon: <LuCar color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Cochera',
  },
  {
    icon: <LuMountain color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Deck con vista',
  },
  {
    icon: <LuChair color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Reposeras',
  },
  {
    icon: <LuWaves color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Piscina',
  },
  {
    icon: <LuTreePine color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Campo natural (6 ha)',
  },
  {
    icon: <LuFlame color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Quincho con asador',
  },
  {
    icon: <LuCoffe color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Desayuno seco',
  },
  {
    icon: <LuGamePad color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Juegos y metegol',
  },
  {
    icon: <LuDog color='var(--bg-icon)' width='18px' height='18px' />,
    label: 'Pet Friendly',
  },
]

export const actividadesEspeciales = [
  {
    id: 'diadecampo',
    titulo: 'Día de Campo',
    subtitulo: 'Disfrutá de un día inolvidable en la naturaleza',
    descripcion:
      'Accedé a todas nuestras instalaciones sin hospedarte incluyendo quincho con asador, pileta, canchas deportivas, estacionamiento, juegos y un espacio gastronómico para compartir en familia o con amigos.',
    imagen: image_campo_1,
  },
  {
    id: 'egresados',
    titulo: 'Egresados',
    subtitulo: 'Tu festejo, al aire libre',
    descripcion:
      'Celebrá el cierre de una etapa rodeado de naturaleza. Viví un día único con acceso completo a nuestras instalaciones: pileta, quincho, canchas, espacio gastronómico y mucho más para compartir con tus compañeros.',
    imagen: image_campo_2,
  },
  {
    id: 'retiro',
    titulo: 'Retiros',
    subtitulo: 'Desconectá para reconectar',
    descripcion:
      'Viví una experiencia única en plena naturaleza. Disfrutá de un día de calma y bienestar con acceso completo a nuestras instalaciones: quincho, pileta, canchas, espacios verdes y mucho más, ideal para retiros espirituales, grupales o de bienestar.',
    imagen: image_campo_3,
  },
]
