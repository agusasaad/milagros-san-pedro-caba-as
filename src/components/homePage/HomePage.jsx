'use client'
import styles from './HomePage.module.css'
import { useEffect, useRef } from 'react'
import { animationHome } from '@/animations/Gsap'
import Mountain from '@/assets/icon/Mountain'

const HomePage = () => {
  const subtitle = useRef(null)
  const title = useRef(null)

  useEffect(() => {
    animationHome(subtitle.current, title.current)
  }, [])

  return (
    <div className={styles.container_home_page}>
      <div className={styles.content}>
        <i ref={subtitle}>
          <Mountain width='80px' height='80px' className={styles.icon} />
        </i>
        <h1 ref={title}>
          Cabañas Rodeadas de Verde, Paz y Tranquilad.
          <br /> Una Experiencia única en San Pedro.
        </h1>
      </div>
    </div>
  )
}

export default HomePage
