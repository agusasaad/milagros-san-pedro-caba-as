import styles from './Cabanas.module.css'
import Image from 'next/image'

import img01 from '@/assets/image/carrucel/01.webp'
import img02 from '@/assets/image/carrucel/02.webp'
import img03 from '@/assets/image/carrucel/03.webp'
import img04 from '@/assets/image/carrucel/04.webp'
import img05 from '@/assets/image/carrucel/05.webp'
import img06 from '@/assets/image/carrucel/06.webp'
import img07 from '@/assets/image/carrucel/07.webp'
import img08 from '@/assets/image/carrucel/08.webp'
import img09 from '@/assets/image/carrucel/09.webp'
import img10 from '@/assets/image/carrucel/10.webp'
import img11 from '@/assets/image/carrucel/11.webp'
import img12 from '@/assets/image/carrucel/12.webp'
import img13 from '@/assets/image/carrucel/13.webp'
import img14 from '@/assets/image/carrucel/14.webp'
import img15 from '@/assets/image/carrucel/15.webp'
import img16 from '@/assets/image/carrucel/16.webp'
import img17 from '@/assets/image/carrucel/17.webp'
import img19 from '@/assets/image/carrucel/19.webp'

const Cabanas = () => {
  const array = [
    img01,
    img15,
    img04,
    img16,
    img17,
    img02,
    img19,
    img03,
    img05,
    img06,
    img07,
    img08,
    img09,
    img10,
    img11,
    img12,
    img13,
    img14,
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
              <Image
                key={idx}
                src={item}
                width={400}
                height={400}
                alt={`Cabaña ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Cabanas
