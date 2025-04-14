import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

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
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#cabañas',
      start: 'top top',
      end: 'top',
      scrub: 1,
    },
  })

  tl.to(
    '#header',
    {
      background: 'rgb(249, 253, 254)',
      boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
      ease: 'none',
    },
    0
  ).to(
    buttonRef.current,
    {
      border: '1px solid #b28964',
      color: 'rgb(139, 107, 48)',
      ease: 'none',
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

export const animationHome = (subtitle, title, text, button) => {
  gsap.fromTo(
    [subtitle, title, text, button],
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
      duration: 0.6,
    }
  )
}
