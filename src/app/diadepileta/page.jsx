'use client'
import Image from 'next/image'
import styles from './page.module.css'
import image_campo_1 from '@/assets/image/actividades_especiales_card/01.webp'
import Contact from '@/components/contact/Contact'
import dynamic from 'next/dynamic'

const DynamicMap = dynamic(() => import('@/components/map/Map'), { ssr: false })

const detalles = [
  '🏊‍♂️ Pileta y jacuzzi con vista al parque',
  '🌳 6 hectáreas de parque natural y seguro',
  '⚽ Canchas de fútbol, vóley y fútbol tenis',
  '🏡 Quincho techado para 250 personas',
  '🚻 Baños adaptados e inclusivos',
  '🚗 Estacionamiento propio',
  '🪑 Reposeras y mobiliario de descanso',
]

// Import de imágenes enumeradas
import img01 from '@/assets/image/carrucel_dia_de_pileta/01.webp'
import img02 from '@/assets/image/carrucel_dia_de_pileta/02.webp'
import img03 from '@/assets/image/carrucel_dia_de_pileta/03.webp'
import img04 from '@/assets/image/carrucel_dia_de_pileta/04.webp'
import img05 from '@/assets/image/carrucel_dia_de_pileta/05.webp'
import img06 from '@/assets/image/carrucel_dia_de_pileta/06.webp'
import img07 from '@/assets/image/carrucel_dia_de_pileta/07.webp'
import img08 from '@/assets/image/carrucel_dia_de_pileta/08.webp'
import img09 from '@/assets/image/carrucel_dia_de_pileta/09.webp'
import img10 from '@/assets/image/carrucel_dia_de_pileta/10.webp'
import img11 from '@/assets/image/carrucel_dia_de_pileta/11.webp'
import img12 from '@/assets/image/carrucel_dia_de_pileta/12.webp'
import img13 from '@/assets/image/carrucel_dia_de_pileta/13.webp'
import img14 from '@/assets/image/carrucel_dia_de_pileta/14.webp'

const array = [
  { src: img01, alt: 'Imagen 1 - dia de pileta' },
  { src: img02, alt: 'Imagen 2 - dia de pileta' },
  { src: img03, alt: 'Imagen 3 - dia de pileta' },
  { src: img04, alt: 'Imagen 4 - dia de pileta' },
  { src: img05, alt: 'Imagen 5 - dia de pileta' },
  { src: img06, alt: 'Imagen 6 - dia de pileta' },
  { src: img07, alt: 'Imagen 7 - dia de pileta' },
  { src: img08, alt: 'Imagen 8 - dia de pileta' },
  { src: img09, alt: 'Imagen 9 - dia de pileta' },
  { src: img10, alt: 'Imagen 10 - dia de pileta' },
  { src: img11, alt: 'Imagen 11 - dia de pileta' },
  { src: img12, alt: 'Imagen 12 - dia de pileta' },
  { src: img13, alt: 'Imagen 13 - dia de pileta' },
  { src: img14, alt: 'Imagen 14 - dia de pileta' },
]

const copyarray = [...array, ...array]

export default function DiadePileta() {
  return (
    <section className={styles.egresaditos}>
      <div className={styles.imageContainer}>
        <Image
          src={image_campo_1}
          alt='Día de pileta en San Pedro'
          width={1000}
          height={300}
        />
        <div className={styles.overlay}>
          <h1>Día de Pileta</h1>
          <h2>Jornada de 10:30 a 20 hs sin alojamiento</h2>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.info}>
          <p>
            Imaginá una jornada donde el tiempo se detiene, la naturaleza te
            abraza y la historia cobra vida en cada rincón. En Cabañas Milagros
            de San Pedro, un Día de Pileta es más que una escapada: es un viaje
            sensorial por un complejo de campo argentino. Desde la mañana hasta
            el atardecer, desconectate de la rutina y sumergite en un entorno
            donde la magia y la tradición se fusionan.
          </p>
          <div className={styles.carrucel_container}>
            <div className={styles.content_carrucel}>
              {copyarray.map((item, idx) => (
                <Image
                  key={idx}
                  src={item.src}
                  width={400}
                  height={400}
                  alt={item.alt}
                />
              ))}
            </div>
          </div>
          <p>
            Nuestro predio cuenta con todos los servicios necesarios para
            disfrutar sin preocupaciones. Desde amplios espacios verdes hasta
            zonas de descanso, todo está pensado para que vivas una experiencia
            completa y reconfortante, en un entorno natural y familiar.
          </p>

          <ul className={styles.detalles}>
            {detalles.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <Contact />
      <DynamicMap />
    </section>
  )
}
