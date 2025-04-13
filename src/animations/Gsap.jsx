import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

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
      // boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
      ease: 'none',
    },
    0
  ).to(
    buttonRef.current,
    {
      border: '1px solid rgb(190, 190, 190)',
      color: 'black',
      ease: 'none',
    },
    0
  )
}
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
