import HomePage from '@/components/homePage/HomePage'
import styles from './page.module.css'
import Cabanas from '@/components/cabanas/Cabanas'
import Servicios from '@/components/servicios/Servicios'
import ActividadesEspeciales from '@/components/actividadesEspeciales/ActividadesEspeciales'

export default function Home() {
  return (
    <main className={styles.main}>
      <HomePage />
      <Cabanas />
      <Servicios />
      <ActividadesEspeciales />
    </main>
  )
}
