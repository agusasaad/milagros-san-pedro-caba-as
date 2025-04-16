'use client'
import styles from './Footer.module.css'
import Link from 'next/link'
import Clock from '@/assets/icon/Clock'
import { usePathname } from 'next/navigation'
import Email from '@/assets/icon/Email'
import Location from '@/assets/icon/Location'
import Facebook from '@/assets/icon/Facebook'
import TikTok from '@/assets/icon/TikTok'
import Mobile from '@/assets/icon/Mobile'
import Instagram from '@/assets/icon/Instagram'

const Footer = () => {
  const params = usePathname()

  return (
    <footer className={styles.container}>
      <div className={styles.full_content}>
        <div className={styles.content_list}>
          <div className={styles.list}>
            <h5>Información</h5>
            <ul>
              <Link href='https://wa.me/5491158718755' target='_blank'>
                <li>
                  <Mobile color='white' width='15px' height='15px' />
                  +54 9 1158 71-8755
                </li>
              </Link>
              <Link
                href='mailto:milagrosdesanpedro01@gmail.com'
                target='_blank'
              >
                <li>
                  <Email color='white' width='15px' height='15px' />
                  milagrosdesanpedro01@gmail.com
                </li>
              </Link>
              <Link
                href='https://maps.app.goo.gl/mVki9DknJVvKF6do9'
                target='_blank'
              >
                <li>
                  <Location color='white' width='15px' height='15px' />
                  San Pedro, Buenos Aires
                </li>
              </Link>
              <li>
                <Clock color='white' width='15px' height='15px' />
                <p>Lun a Dom las 24hs del dia</p>
              </li>
            </ul>
          </div>
          <div className={styles.navigation}>
            <h5>Navegación</h5>
            <ul>
              <Link href={params === '/' ? '#home' : '/#home'}>
                <li>Inicio</li>
              </Link>
              <Link href={params === '/' ? '#servicios' : '/#servicios'}>
                <li>Cabañas</li>
              </Link>
              <Link href={params === '/' ? '#diadecampo' : '/#diadecampo'}>
                <li>Dia de campo</li>
              </Link>
              <Link href={params === '/' ? '#egresados' : '/#egresados'}>
                <li>Egresaditos</li>
              </Link>
              <Link href={params === '/' ? '#retiro' : '/#retiro'}>
                <li>Retiro</li>
              </Link>
            </ul>
          </div>
          <div className={styles.social}>
            <h5>Redes Sociales</h5>
            <div className={styles.social_list}>
              <Link
                href='https://www.instagram.com/zebra.eventos/?igsh=MXQ0NzZmcjE5ZnEzYw%3D%3D#'
                target='_blank'
              >
                <span>
                  <Instagram color='white' width='20px' height='20px' />
                </span>
              </Link>
              <Link
                href='https://www.tiktok.com/@zebra.eventos?_t=ZM-8ulQaZe1nXh&_r=1'
                target='_blank'
              >
                <span>
                  <TikTok color='white' width='20px' height='20px' />
                </span>
              </Link>
              <Link
                href='https://www.facebook.com/zebralagoeventos?rdid=S9lRCOtKa2oYpVb1&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F16GeEaqq5S%2F#'
                target='_blank'
              >
                <span>
                  <Facebook color='white' width='20px' height='20px' />
                </span>
              </Link>
            </div>
          </div>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.copyright}>
          <p>
            © 2021, Todos los derechos reservados Cabañas Milagros, San Pedro.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
