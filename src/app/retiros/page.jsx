'use client'
import Image from 'next/image'
import styles from './page.module.css'
import retiro_banner from '@/assets/image/fotos_retiros/WhatsApp Image 2025-04-15 at 12.25.51.jpeg'
import retiro_01 from '@/assets/image/fotos_retiros/WhatsApp Image 2025-04-15 at 12.25.51 (1).jpeg'
import retiro_02 from '@/assets/image/fotos_retiros/WhatsApp Image 2025-04-15 at 12.25.51 11.51.38 a. m..jpeg'
import Contact from '@/components/contact/Contact'
import dynamic from 'next/dynamic'

const DynamicMap = dynamic(() => import('@/components/map/Map'), { ssr: false })

const detalles = [
  '🧘‍♀️ Sesiones de yoga al aire libre',
  '🌿 Espacios de meditación rodeados de naturaleza',
  '🗣 Talleres de liderazgo y coaching grupal',
  '🍽 Alimentación saludable y natural',
  '🏡 Quincho techado para actividades en grupo',
  '🚿 Duchas y baños cómodos y adaptados',
  '🌳 6 hectáreas de parque natural para desconectar',
]

export default function Retiros() {
  return (
    <section className={styles.retiros}>
      <div className={styles.imageContainer}>
        <Image
          src={retiro_banner}
          alt='Retiros en San Pedro'
          width={500}
          height={300}
        />
        <div className={styles.overlay}>
          <h1>Retiros en San Pedro</h1>
          <h2>Desconectá para reconectar</h2>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.info}>
          <p>
            San Pedro es el lugar perfecto para retiros que buscan bienestar,
            introspección y conexión con uno mismo. Nuestro predio rodeado de
            naturaleza brinda el entorno ideal para actividades espirituales,
            físicas y grupales.
          </p>

          <p>
            Organizamos jornadas personalizadas para grupos de coaching,
            liderazgo consciente, meditación o yoga. Contamos con espacios
            amplios al aire libre, quincho techado para dinámicas de grupo, y
            zonas de descanso para momentos de pausa y reflexión.
          </p>
          <div className={styles.container_images}>
            <Image
              src={retiro_01}
              alt='Retiros en San Pedro'
              width={500}
              height={300}
            />
            <Image
              src={retiro_02}
              alt='Retiros en San Pedro'
              width={500}
              height={300}
            />
          </div>

          <p>
            Una experiencia completa, en armonía con la naturaleza, donde cada
            detalle está pensado para favorecer el bienestar físico, emocional y
            espiritual.
          </p>

          <p>
            Estas son algunas de las propuestas que podés vivir con tu grupo:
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
