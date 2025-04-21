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
import cabana_ruta_00 from '@/assets/image/cabanas/cabana_ruta/03.webp'
import cabana_ruta_01 from '@/assets/image/cabanas/cabana_ruta/05.webp'
import cabana_ruta_02 from '@/assets/image/cabanas/cabana_ruta/06.webp'
import cabana_ruta_03 from '@/assets/image/cabanas/cabana_ruta/04.webp'

import image_campo_1 from '@/assets/image/actividades_especiales_card/01.webp'
import image_campo_2 from '@/assets/image/actividades_especiales_card/05.webp'
import image_campo_3 from '@/assets/image/actividades_especiales_card/04.webp'

import Email from '@/assets/icon/Email'
import Location from '@/assets/icon/Location'
import Phone from '@/assets/icon/Phone'

export const cabanas = [
  {
    ruta: 'cabana-el-refugio',
    imagen: cabana_1,
    cabana_ruta: cabana_ruta_00,
    nombre: 'Cabaña El Refugio',
    descripcionCorta:
      'Ubicada en planta baja, sin escaleras, ideal para personas mayores o con movilidad reducida.',
    descripcionLarga:
      'El Refugio es una cabaña de fácil acceso, sin escaleras ni desniveles. Ideal para personas con movilidad reducida, cuenta con una cama matrimonial y un comedor con vista al jardín, perfecta para una escapada tranquila.',
    capacidad: '2 personas',
    camas: '1 cama',
  },
  {
    ruta: 'cabana-la-armonia',
    imagen: cabana_2,
    cabana_ruta: cabana_ruta_01,
    nombre: 'Cabaña La Armonía',
    descripcionCorta: 'Perfecta para parejas con un niño o pequeños grupos.',
    descripcionLarga:
      'La Armonía es una cabaña diseñada para parejas o grupos pequeños. Cuenta con una habitación principal con cama matrimonial y una cama adicional, combinando comodidad y un ambiente hogareño.',
    capacidad: '3 personas',
    camas: '2 Camas',
  },
  {
    ruta: 'cabana-monte-azul',
    imagen: cabana_3,
    cabana_ruta: cabana_ruta_02,

    nombre: 'Cabaña Monte Azul',
    descripcionCorta:
      'Amplias y cómodas, pensadas para familias o grupos de amigos.',
    descripcionLarga:
      'Monte Azul es una cabaña espaciosa y cómoda, ideal para familias o grupos de amigos. Con dos habitaciones y una vista al monte, ofrece un ambiente rústico y natural para disfrutar de la tranquilidad del entorno.',
    capacidad: '4 personas',
    camas: '3 Camas',
  },
  {
    ruta: 'cabana-raices',
    imagen: cabana_4,
    cabana_ruta: cabana_ruta_03,
    nombre: 'Cabaña Raíces',
    descripcionCorta:
      'Amplia y cómoda, ideal para descansar y disfrutar en plena naturaleza.',
    descripcionLarga:
      'Raíces es la cabaña más espaciosa, perfecta para grupos grandes o familias. Con tres habitaciones y un ambiente cálido, invita a disfrutar de la naturaleza sin perder comodidad.',
    capacidad: '5 personas',
    camas: '4 Camas',
  },
]

export const serviciosGenerales = [
  {
    icon: <FaBed color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Ropa de cama y toallas',
  },
  {
    icon: <LuUtensils color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Cocina equipada',
  },
  {
    icon: (
      <LuSnowflake color='var(--verde-oscuro)' width='18px' height='18px' />
    ),
    label: 'Aire acondicionado',
  },
  {
    icon: <LuTv color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Tv Led, DirecTV y música',
  },
  {
    icon: <LuCar color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Cochera',
  },
  {
    icon: <LuMountain color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Deck con vista',
  },
  {
    icon: <LuChair color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Reposeras',
  },
  {
    icon: <LuWaves color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Piscina',
  },
  {
    icon: <LuTreePine color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Campo natural (6 ha)',
  },
  {
    icon: <LuFlame color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Quincho con asador',
  },
  {
    icon: <LuCoffe color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Desayuno seco',
  },
  {
    icon: <LuGamePad color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Juegos y metegol',
  },
  {
    icon: <LuDog color='var(--verde-oscuro)' width='18px' height='18px' />,
    label: 'Pet Friendly',
  },
]

export const actividadesEspeciales = [
  {
    id: 'diadecampo',
    titulo: 'Dia de Pileta',
    subtitulo: 'Jornada de 10:30 a 20 hs sin alojamiento',
    descripcion:
      'Accedé a todas nuestras instalaciones sin hospedarte incluyendo quincho con asador, pileta, canchas deportivas, estacionamiento, juegos y mucho más. Ideal para cumpleaños, despedidas, reuniones familiares o de amigos.',
    imagen: image_campo_1,
    link: 'diadepileta',
  },
  {
    id: 'egresados',
    titulo: 'Egresaditos',
    subtitulo: 'Tu festejo, al aire libre',
    descripcion:
      'Celebrá el cierre de una etapa rodeado de naturaleza. Viví un día único con acceso completo a nuestras instalaciones: pileta, quincho, canchas, espacio gastronómico y mucho más para compartir con tus compañeros.',
    imagen: image_campo_2,
    link: 'egresaditos',
  },
  {
    id: 'retiros',
    titulo: 'Retiros',
    subtitulo: 'Desconectá para reconectar',
    descripcion:
      'Viví una experiencia única en plena naturaleza. Disfrutá de un día de calma y bienestar con acceso completo a nuestras instalaciones: quincho, pileta, canchas, espacios verdes y mucho más, ideal para retiros espirituales, grupales o de bienestar.',
    imagen: image_campo_3,
    link: 'retiros',
  },
]

export const contactInfo = [
  {
    title: 'Comunicate con nosotros',
    text: 'Si tienes dudas o consultas, estamos disponibles para atenderte.',
    icon: <Phone width='11' height='11' />,
    phone: '+54 9 1158 71-8755',
    color_icon: 'var(--verde-oscuro)',
    link: 'https://wa.me/5491158718755',
  },
  {
    title: 'Visitá nuestras cabañas',
    text: 'Disfruta de la tranquilidad del campo en un entorno natural único.',
    icon: <Location width='11' height='11' />, // Puedes cambiarlo por otro ícono de ubicación
    location: 'San Pedro, Buenos Aires',
    color_icon: 'var(--verde-oscuro)',
    link: 'https://maps.app.goo.gl/rkHofAPPQdBKADNx7',
  },
  {
    title: 'Consultas por email',
    text: 'Envíanos un correo con tu consulta y te responderemos a la brevedad.',
    icon: <Email width='11' height='11' />, // Ícono de correo electrónico
    email: 'milagrosdesanpedro01@gmail.com',
    color_icon: 'var(--verde-oscuro)',
    link: 'mailto:milagrosdesanpedro01@gmail.com',
  },
]
