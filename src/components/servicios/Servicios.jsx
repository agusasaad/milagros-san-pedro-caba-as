'use client'
import styles from './Servicios.module.css'
import Image from 'next/image'
import { cabanas, serviciosGenerales } from '@/utils/InfoCabanas'
import Person from '@/assets/icon/Person'
import Arrow from '@/assets/icon/Arrow'
import { useState } from 'react'
import Link from 'next/link'

const Servicios = () => {
  const [showServicios, setShowServicios] = useState(false)
  return (
    <section className={styles.container} id='servicios'>
      <div className={styles.content}>
        <div className={styles.title}>
          <h2>Cabañas a tu Medida</h2>
          <button onClick={() => setShowServicios(!showServicios)}>
            Todas las cabañas incluyen{' '}
            <Arrow width='16px' height='16px' color='black' />
          </button>

          {showServicios && (
            <div className={styles.serviciosGenarales}>
              <ul>
                {serviciosGenerales.map((servicio, index) => (
                  <li key={index}>
                    <i>{servicio.icon}</i> <span>{servicio.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className={styles.cabañas_container}>
          {cabanas.map((item, idx) => (
            <Link href={`/${item.ruta}`} key={idx} className={styles.servicio}>
              <div className={styles.overlay}>
                <div className={styles.info}>
                  <div className={styles.title_capacidad}>
                    <h4>{item.nombre}</h4>
                    <span>
                      {' '}
                      <Person width='18px' height='18px' />
                      {item.capacidad}
                    </span>
                  </div>
                  <p>{item.descripcionCorta}</p>
                </div>
              </div>
              <Image
                src={item.imagen}
                width={700}
                height={700}
                alt={item.nombre}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Servicios
