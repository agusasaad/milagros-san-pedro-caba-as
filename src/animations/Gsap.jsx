import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePathname } from 'next/navigation'

gsap.registerPlugin(ScrollTrigger)
//animacion de entrada para el navbar
export const animateInNavBar = (logo, items, button) => {
  if (window.innerWidth > 768) {
    gsap.fromTo(
      [logo, items, button],
      {
        x: 100,
        opacity: 0,
        visibility: 'hidden',
      },
      {
        x: 0,
        opacity: 1,
        visibility: 'visible',
        ease: 'power1',
        stagger: 0.1,
        duration: 0.6,
      }
    )
  }
}
//animacion de scroll para el navabar

export const animationNavBar = ({ buttonRef }) => {
  // Limpiar triggers anteriores
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: document.body, // Se aplica al scroll general
      start: 'top+=350',
      end: '+=1', // lo mantiene activo mientras se scrollea
      scrub: 1,
    },
  })

  tl.to(
    '#header',
    {
      background: 'rgb(253, 253, 253)',
      border: '1px solid rgba(24, 24, 24, 0.08)',
      ease: 'none',
    },
    0
  ).to(
    buttonRef.current,
    {
      border: '1px solid #e9edc9',
      background: '#e9edc9',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
      ease: 'none',
      color: 'black',
    },
    0
  )
}

//animacion para abrir el navbar en mobile
export const toggleMenuAnimation = (element, itemsRef, show) => {
  if (!element) return
  const display = show ? 'flex' : 'none'
  const menuAnimation = show
    ? {
        from: { height: 0, opacity: 0 },
        to: {
          height: '100dvh',
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
        },
      }
    : {
        to: {
          height: 0,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
          onComplete: () => {
            element.style.display = 'none'
          },
        },
      }

  if (show) element.style.display = display

  if (show) {
    gsap.fromTo(element, menuAnimation.from, menuAnimation.to)

    gsap.fromTo(
      itemsRef,
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.2,
      }
    )
  } else {
    gsap.to(element, menuAnimation.to)
  }
}

export const animationHome = (subtitle, title) => {
  if (window.innerWidth > 768) {
    gsap.fromTo(
      [subtitle, title],
      {
        x: 100,
        opacity: 0,
        visibility: 'hidden',
      },
      {
        x: 0,
        opacity: 1,
        visibility: 'visible',
        ease: 'power1',
        stagger: 0.1,
        duration: 0.9,
      }
    )
  } else {
    gsap.fromTo(
      [subtitle, title],
      {
        y: 100,
        opacity: 0,
        visibility: 'hidden',
      },
      {
        y: 0,
        opacity: 1,
        visibility: 'visible',
        ease: 'power1',
        stagger: 0.1,
        duration: 0.9,
      }
    )
  }
}
