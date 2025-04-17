import styles from './ActividadesEspeciales.module.css'
import { actividadesEspeciales } from '@/utils/InfoCabanas'
import Image from 'next/image'
import Link from 'next/link'
import image_campo_1 from '@/assets/image/actividades_especiales_card/01.webp'

const ActividadesEspeciales = () => {
  return (
    <section className={styles.container}>
      <div id='diadecampo' className={styles.content}>
        <div className={styles.info_title}>
          <h2>Día de Campo</h2>
          <h3>Disfrutá de un día inolvidable en la naturaleza</h3>
          <p>
            Accedé a todas nuestras instalaciones sin hospedarte incluyendo
            quincho con asador, pileta, canchas deportivas, estacionamiento,
            juegos y un espacio gastronómico para compartir en familia o con
            amigos.
          </p>
          <Link href={'/'} target='_blank' rel='noopener noreferrer'>
            Más info
          </Link>
        </div>
        <div className={styles.container_images}>
          <Image
            className={styles.image_static}
            src={image_campo_1}
            width={500}
            height={500}
            alt={'Dia de campo'}
          />
        </div>
      </div>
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
