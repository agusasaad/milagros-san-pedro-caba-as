'use client'
import Image from 'next/image'
import styles from './page.module.css'
import imageCampo from '@/assets/image/diadecampo/WhatsApp Image 2025-04-15 at 12.27.19.jpeg'
import image_01 from '@/assets/image/carrucel_egresaditos/imagen_01.jpeg'
import image_02 from '@/assets/image/carrucel_egresaditos/imagen_02.jpeg'
import image_03 from '@/assets/image/carrucel_egresaditos/imagen_03.jpeg'
import image_04 from '@/assets/image/carrucel_egresaditos/imagen_04.jpeg'
import image_05 from '@/assets/image/carrucel_egresaditos/imagen_05.jpeg'
import image_06 from '@/assets/image/carrucel_egresaditos/imagen_06.jpeg'
import image_07 from '@/assets/image/carrucel_egresaditos/imagen_07.jpeg'
import image_08 from '@/assets/image/carrucel_egresaditos/imagen_08.jpeg'
import image_09 from '@/assets/image/carrucel_egresaditos/imagen_09.jpeg'
import image_10 from '@/assets/image/carrucel_egresaditos/imagen_10.jpeg'
import image_11 from '@/assets/image/carrucel_egresaditos/imagen_11.jpeg'
import image_12 from '@/assets/image/carrucel_egresaditos/imagen_12.jpeg'
import image_13 from '@/assets/image/carrucel_egresaditos/imagen_14.jpeg'
import image_14 from '@/assets/image/carrucel_egresaditos/imagen_15.jpeg'
import Contact from '@/components/contact/Contact'
import dynamic from 'next/dynamic'
const DynamicMap = dynamic(() => import('@/components/map/Map'), { ssr: false })

const array = [
  { src: image_01, alt: 'Imagen 1 - Egresaditos' },
  { src: image_02, alt: 'Imagen 2 - Egresaditos' },
  { src: image_03, alt: 'Imagen 3 - Egresaditos' },
  { src: image_04, alt: 'Imagen 4 - Egresaditos' },
  { src: image_05, alt: 'Imagen 5 - Egresaditos' },
  { src: image_06, alt: 'Imagen 6 - Egresaditos' },
  { src: image_07, alt: 'Imagen 7 - Egresaditos' },
  { src: image_08, alt: 'Imagen 8 - Egresaditos' },
  { src: image_09, alt: 'Imagen 9 - Egresaditos' },
  { src: image_10, alt: 'Imagen 10 - Egresaditos' },
  { src: image_11, alt: 'Imagen 11 - Egresaditos' },
  { src: image_12, alt: 'Imagen 12 - Egresaditos' },
  { src: image_13, alt: 'Imagen 14 - Egresaditos' },
  { src: image_14, alt: 'Imagen 15 - Egresaditos' },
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
            ellos: juegos, pileta,jacuzzi, deporte, buena comida y mucha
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
