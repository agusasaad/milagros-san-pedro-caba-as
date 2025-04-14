import styles from './Cabanas.module.css'
import image_0001 from '@/assets/image/carrucel/IMG-20250206-WA0001.jpg'
import image_0002 from '@/assets/image/carrucel/IMG-20250206-WA0002.jpg'
import image_0003 from '@/assets/image/carrucel/IMG-20250206-WA0003.jpg'
import image_0004 from '@/assets/image/carrucel/IMG-20250206-WA0004.jpg'
import image_0005 from '@/assets/image/carrucel/IMG-20250206-WA0005.jpg'
import image_0006 from '@/assets/image/carrucel/IMG-20250206-WA0006.jpg'
import Image from 'next/image'

const Cabanas = () => {
  const array = [
    image_0001,
    image_0002,
    image_0003,
    image_0004,
    image_0005,
    image_0006,
  ]

  const copyArray = [...array, ...array]
  return (
    <section className={styles.container} id='cabañas'>
      <div className={styles.content}>
        <div className={styles.title}>
          <h2>Nuestras Cabañas</h2>
          <p>
            Descubrí el perfecto equilibrio entre confort y naturaleza en
            nuestras cabañas. Cada espacio está diseñado para brindarte una
            experiencia única, rodeado de paisajes increíbles y todas las
            comodidades que necesitás.
          </p>
        </div>
        <div className={styles.carrucel_container}>
          <div className={styles.content_carrucel}>
            {copyArray.map((item, idx) => (
              <Image key={idx} src={item} width={400} height={400} alt='item' />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Cabanas
