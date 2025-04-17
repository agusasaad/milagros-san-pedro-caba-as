import styles from './ActividadesEspeciales.module.css'
import { actividadesEspeciales } from '@/utils/InfoCabanas'
import Image from 'next/image'
import Link from 'next/link'

const ActividadesEspeciales = () => {
  return (
    <section className={styles.container}>
      {actividadesEspeciales.map((activity, idx) => (
        <div id={`${activity.id}`} className={styles.content} key={idx}>
          <div className={styles.info_title}>
            <h2>{activity.titulo}</h2>
            <h3>{activity.subtitulo}</h3>
            <p>{activity.descripcion}</p>
            <Link href={`/${activity.link}`} rel='noopener noreferrer'>
              Más info
            </Link>
          </div>
          <div className={styles.container_images}>
            <Image
              className={styles.image_static}
              src={activity.imagen}
              width={500}
              height={500}
              alt={'imagen de la actividad especial'}
            />
          </div>
        </div>
      ))}
    </section>
  )
}

export default ActividadesEspeciales
