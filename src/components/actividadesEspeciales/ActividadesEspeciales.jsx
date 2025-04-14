import styles from './ActividadesEspeciales.module.css'
import { actividadesEspeciales } from '@/utils/InfoCabanas'
import Image from 'next/image'
import Link from 'next/link'

const ActividadesEspeciales = () => {
  return (
    <section className={styles.container}>
      {actividadesEspeciales.map((activity, idx) => {
        const mensaje = encodeURIComponent(
          `¡Hola! Me interesa recibir más información sobre la actividad "${activity.titulo}".`
        )

        return (
          <div
            id={activity.id}
            className={styles.content}
            key={idx}
            style={
              idx === 1
                ? { flexDirection: 'row' }
                : { flexDirection: 'row-reverse' }
            }
          >
            <div className={styles.info_title}>
              <h2>{activity.titulo}</h2>
              <h3>{activity.subtitulo}</h3>
              <p>{activity.descripcion}</p>
              <Link
                href={`https://wa.me/5491158718755?text=${mensaje}`}
                target='_blank'
                rel='noopener noreferrer'
              >
                Más info
              </Link>
            </div>
            <div className={styles.container_images}>
              <Image
                className={styles.image_static}
                src={activity.imagen}
                width={500}
                height={500}
                alt={`imagen_${activity.titulo
                  .toLowerCase()
                  .replace(/\s+/g, '_')}`}
              />
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default ActividadesEspeciales
