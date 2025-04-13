import HomePage from '@/components/homePage/HomePage'
import styles from './page.module.css'
import Cabañas from '@/components/cabañas/Cabañas'
import Servicios from '@/components/servicios/Servicios'

export default function Home() {
  return (
    <main className={styles.main}>
      <HomePage />
      <Cabañas />
      <Servicios />
    </main>
  )
}
