'use client'
import Link from 'next/link'
import styles from './NavBar.module.css'
import Hamburguer from '@/assets/icon/Hamburguer'
import { useEffect, useRef, useState } from 'react'
import {
  animateInNavBar,
  animationNavBar,
  toggleMenuAnimation,
} from '@/animations/Gsap'
import { useParams } from 'next/navigation'
import logo_nav from '@/assets/image/logo_nav 1.png'
import Image from 'next/image'

const NavBar = () => {
  const [showMenu, setShowMenu] = useState(false)
  const logoRef = useRef(null)
  const list = useRef(null)
  const itemsRef = useRef([])
  const buttonRef = useRef(null)
  const params = useParams()
  const items = [
    {
      name: 'Inicio',
      redirect: '/',
    },
    {
      name: 'Cabañas',
      redirect: params === '/' ? '#servicios' : '/#servicios',
    },
    {
      name: 'Dia de Pileta',
      redirect: params === '/' ? '#diadecampo' : '/#diadecampo',
    },
    {
      name: 'Egresaditos',
      redirect: params === '/' ? '#egresados' : '/#egresados',
    },
    {
      name: 'Retiros',
      redirect: params === '/' ? '#retiros' : '/#retiros',
    },
  ]

  useEffect(() => {
    animateInNavBar(logoRef.current, itemsRef.current, buttonRef.current)
    animationNavBar({ buttonRef })
  }, [])

  useEffect(() => {
    if (window.innerWidth > 1000) return
    toggleMenuAnimation(list.current, itemsRef.current, showMenu)
  }, [showMenu])

  return (
    <header className={styles.header} id='header'>
      <nav>
        <Link href={'/'} className={styles.logo} ref={logoRef}>
          <Image
            src={logo_nav}
            width={200}
            height={50}
            alt='logo_de_milagros'
          />
        </Link>
        <ul ref={list}>
          {items.map((item, index) => (
            <li
              key={index}
              ref={(el) => (itemsRef.current[index] = el)}
              onClick={() => setShowMenu(false)}
            >
              <Link href={item.redirect}>{item.name}</Link>
            </li>
          ))}
        </ul>
        <Link
          href={params === '/' ? '#contact' : '/#contact'}
          className={styles.button_contact}
          ref={buttonRef}
        >
          Contactanos
        </Link>
        <button
          aria-label='menu_hamburguesa'
          className={styles.Hamburguer}
          onClick={() => setShowMenu(!showMenu)}
        >
          <Hamburguer showMenu={showMenu} />
        </button>
      </nav>
    </header>
  )
}

export default NavBar
