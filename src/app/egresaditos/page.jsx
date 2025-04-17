'use client'
import Image from 'next/image'
import styles from './page.module.css'
import imageCampo from '@/assets/image/actividades_especiales_card/05.webp'
import Contact from '@/components/contact/Contact'
import dynamic from 'next/dynamic'

const DynamicMap = dynamic(() => import('@/components/map/Map'), { ssr: false })

// Import de imágenes enumeradas
import img01 from '@/assets/image/carrucel_egresaditos/01.webp'
import img02 from '@/assets/image/carrucel_egresaditos/02.webp'
import img03 from '@/assets/image/carrucel_egresaditos/03.webp'
import img04 from '@/assets/image/carrucel_egresaditos/04.webp'
import img05 from '@/assets/image/carrucel_egresaditos/05.webp'
import img06 from '@/assets/image/carrucel_egresaditos/06.webp'
import img07 from '@/assets/image/carrucel_egresaditos/07.webp'
import img08 from '@/assets/image/carrucel_egresaditos/08.webp'
import img09 from '@/assets/image/carrucel_egresaditos/09.webp'
import img10 from '@/assets/image/carrucel_egresaditos/10.webp'
import img11 from '@/assets/image/carrucel_egresaditos/11.webp'
import img12 from '@/assets/image/carrucel_egresaditos/12.webp'
import img13 from '@/assets/image/carrucel_egresaditos/13.webp'
import img14 from '@/assets/image/carrucel_egresaditos/14.webp'

const array = [
  { src: img01, alt: 'Imagen 1 - Egresaditos' },
  { src: img02, alt: 'Imagen 2 - Egresaditos' },
  { src: img03, alt: 'Imagen 3 - Egresaditos' },
  { src: img04, alt: 'Imagen 4 - Egresaditos' },
  { src: img05, alt: 'Imagen 5 - Egresaditos' },
  { src: img06, alt: 'Imagen 6 - Egresaditos' },
  { src: img07, alt: 'Imagen 7 - Egresaditos' },
  { src: img08, alt: 'Imagen 8 - Egresaditos' },
  { src: img09, alt: 'Imagen 9 - Egresaditos' },
  { src: img10, alt: 'Imagen 10 - Egresaditos' },
  { src: img11, alt: 'Imagen 11 - Egresaditos' },
  { src: img12, alt: 'Imagen 12 - Egresaditos' },
  { src: img13, alt: 'Imagen 13 - Egresaditos' },
  { src: img14, alt: 'Imagen 14 - Egresaditos' },
]

const detalles = [
  '🌳  6 hectáreas de parque natural y seguro',
  '⚽  Dos canchitas de fútbol, vóley y fútbol tenis',
  '🏠  Quincho techado para 250 personas',
  '🍔  Almuerzo completo: hamburguesa, papas y bebida',
  '🥐  Merienda: medialunas con chocolatada o jugo',
  '🚻  Baños adaptados ',
  '🏊‍♂️  Pileta y jacuzzi',
]

export default function Egresaditos() {
  return (
    <section className={styles.egresaditos}>
      <div className={styles.imageContainer}>
        <Image
          src={imageCampo}
          alt='Egresaditos en San Pedro'
          width={1000}
          height={300}
        />
        <div className={styles.overlay}>
          <h1>Egresaditos en San Pedro</h1>
          <h2>Una aventura mágica para cerrar el año</h2>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.info}>
          <p>
            Convertí el cierre del jardín o la primaria en un día inolvidable.
            En nuestro campo de seis hectáreas rodeado de naturaleza, los más
            chicos disfrutan de una jornada completa pensada especialmente para
            ellos: juegos, pileta, jacuzzi, deporte, buena comida y mucha
            diversión al aire libre.
          </p>

          <p>
            Organizamos un verdadero festejo de egreso donde cada detalle está
            cuidado. Desde la bienvenida, los egresaditos se sumergen en un
            entorno natural con propuestas lúdicas, deportivas y recreativas.
            Contamos con pileta, jacuzzi, canchas, espacios verdes para jugar y
            un gran quincho cubierto donde compartir el almuerzo y la merienda.
          </p>

          <div className={styles.carrucel_container}>
            <div className={styles.content_carrucel}>
              {array.map((item, idx) => (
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
            Todo esto está incluido para que el día sea completo, cómodo y lleno
            de momentos inolvidables. Pensamos cada detalle para que los chicos
            disfruten al máximo en un entorno seguro y divertido:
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
