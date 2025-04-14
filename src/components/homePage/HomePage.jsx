'use client'
import Link from 'next/link'
import styles from './HomePage.module.css'
import ArrowLink from '@/assets/icon/ArrowLink'
import PetFriendly from '@/assets/icon/PetFriendly'
import { useEffect, useRef } from 'react'
import { animationHome } from '@/animations/Gsap'

const HomePage = () => {
  const subtitle = useRef(null)
  const title = useRef(null)
  const text = useRef(null)
  const button = useRef(null)

  useEffect(() => {
    animationHome(subtitle.current, title.current, text.current, button.current)
  }, [])

  return (
    <div className={styles.container_home_page}>
      <div className={styles.content}>
        <span ref={subtitle}>
          Somos Pet Friendly{' '}
          <PetFriendly width='15px' height='15px' color='white' />
        </span>
        <h1 ref={title}>Tu escape a la tranquilidad, comienza aquí.</h1>
        <p ref={text}>
          Cabañas Milagros en San Pedro, Argentina.
          <br /> Naturaleza, descanso y comodidad en un entorno único.
        </p>
        <Link
          href='https://wa.me/5491158718755?text=Hola%21%20Estoy%20interesado%2Fa%20en%20alquilar%20una%20caba%C3%B1a%2C%20%C2%BFpodr%C3%ADas%20darme%20m%C3%A1s%20informaci%C3%B3n%3F'
          target='_blank'
          rel='noopener noreferrer'
          ref={button}
        >
          Reserva tu lugar <ArrowLink width='16px' height='16px' />
        </Link>
      </div>
    </div>
  )
}

export default HomePage
