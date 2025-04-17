import { cabanas } from '@/utils/InfoCabanas'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import styles from './page.module.css'

import FaBed from '@/assets/icon/FaBed'
import Person from '@/assets/icon/Person'
import LuUtensils from '@/assets/icon/LuUtensils'
import LuSnowflake from '@/assets/icon/LuSnowflake'
import LuTv from '@/assets/icon/LuTv'
import LuCoffe from '@/assets/icon/LuCoffe'
import LuFlame from '@/assets/icon/LuFlame'
import Link from 'next/link'

export default async function CabanaPage({ params }) {
  const { id } = await params
  const cabana = cabanas.find((c) => c.ruta === id)

  if (!cabana) return notFound()

  const servicio_cabaña = [
    {
      icon: <FaBed color='var(--verde-oscuro)' width='24px' height='24px' />,
      label: 'Ropa de cama y toallas',
      descripcion:
        'Incluye sábanas, frazadas y toallas limpias para tu estadía.',
    },
    {
      icon: (
        <LuUtensils color='var(--verde-oscuro)' width='24px' height='24px' />
      ),
      label: 'Cocina equipada',
      descripcion: 'Heladera, horno, vajilla y utensilios para cocinar cómodo.',
    },
    {
      icon: (
        <LuSnowflake color='var(--verde-oscuro)' width='24px' height='24px' />
      ),
      label: 'Aire acondicionado',
      descripcion:
        'Climatización frío/calor para mantener la temperatura ideal.',
    },
    {
      icon: <LuTv color='var(--verde-oscuro)' width='24px' height='24px' />,
      label: 'Tv Led, DirecTV y música',
      descripcion: 'Entretenimiento para todos: TV, canales y sonido ambiente.',
    },
    {
      icon: <LuCoffe color='var(--verde-oscuro)' width='24px' height='24px' />,
      label: 'Desayuno seco',
      descripcion:
        'Incluye café, té, azúcar y algunas delicias para comenzar el día.',
    },
    {
      icon: <LuFlame color='var(--verde-oscuro)' width='24px' height='24px' />,
      label: 'Quincho con asador',
      descripcion:
        'Espacio compartido con parrilla para disfrutar al aire libre.',
    },
  ]

  return (
    <div className={styles.container}>
      <div
        className={styles.header}
        style={{ backgroundImage: `url(${cabana.imagen.src})` }}
      >
        <div className={styles.overlay}>
          <h1>{cabana.nombre}</h1>
        </div>
      </div>

      <div className={styles.container_all} id='container_all'>
        <section className={styles.content}>
          <div className={styles.detail_info}>
            <h2>Detalles de la cabaña</h2>
            <div className={styles.container_icon}>
              <div className={styles.icon}>
                <FaBed color='black' />
                <span>{cabana.camas}</span>
              </div>
              <div className={styles.icon}>
                <Person color='black' />
                <span>{cabana.capacidad}</span>
              </div>
            </div>
            <p>{cabana.descripcionLarga}</p>
            <Link
              href='https://wa.me/5491158718755?text=Hola%21%20Estoy%20interesado%2Fa%20en%20alquilar%20una%20caba%C3%B1a%2C%20%C2%BFpodr%C3%ADas%20darme%20m%C3%A1s%20informaci%C3%B3n%3F'
              target='_blank'
              rel='noopener noreferrer'
            >
              Reserva cabaña
            </Link>
          </div>

          <div className={styles.container_img}>
            <Image
              src={cabana.cabana_ruta}
              width={500}
              height={500}
              alt={'imagen'}
            />
          </div>
        </section>

        <section className={styles.servicos_container}>
          <h2>Servicios de la habitación</h2>
          <div className={styles.services}>
            {servicio_cabaña.map((item, idx) => (
              <div key={idx} className={styles.card}>
                <i>{item.icon}</i>
                <span>{item.label}</span>
                <p>{item.descripcion}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
