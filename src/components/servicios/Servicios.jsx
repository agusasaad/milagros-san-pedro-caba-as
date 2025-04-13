'use client'
import Arrow from '@/assets/icon/Arrow'
import styles from './Servicios.module.css'
import Image from 'next/image'
import { cabanas } from '@/utils/InfoCabanas'
import Person from '@/assets/icon/Person'
import { useRef } from 'react'

const Servicios = () => {
  const scrollRef = useRef(null)

  const handleScroll = (direction) => {
    const container = scrollRef.current
    if (!container) return

    const scrollAmount = container.offsetWidth
    container.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section className={styles.container} id='servicios'>
      <div className={styles.content}>
        <div className={styles.title}>
          <h2>Cabañas a tu Medida</h2>
          <div className={styles.buttons}>
            <button onClick={() => handleScroll('left')}>
              <Arrow width='30px' height='30px' />
            </button>
            <button onClick={() => handleScroll('right')}>
              <Arrow isRight='true' width='30px' height='30px' />
            </button>
          </div>
        </div>

        <div className={styles.cabañas_container} ref={scrollRef}>
          {cabanas.map((item, idx) => (
            <div key={idx} className={styles.servicio}>
              <div className={styles.overlay}>
                <div className={styles.info}>
                  <div className={styles.title_capacidad}>
                    <h4>{item.nombre}</h4>
                    <span>
                      <Person width='18px' height='18px' />
                      {item.capacidad}
                    </span>
                  </div>
                  <p>{item.descripcion}</p>
                </div>
              </div>
              <Image
                src={item.imagen}
                width={700}
                height={700}
                alt={item.nombre}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Servicios
