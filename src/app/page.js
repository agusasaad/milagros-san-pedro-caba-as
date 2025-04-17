'use client'
import HomePage from '@/components/homePage/HomePage'
import styles from './page.module.css'
import Cabanas from '@/components/cabanas/Cabanas'
import Servicios from '@/components/servicios/Servicios'
import ActividadesEspeciales from '@/components/actividadesEspeciales/ActividadesEspeciales'
import Contact from '@/components/contact/Contact'
import dynamic from 'next/dynamic'

const DynamicMap = dynamic(() => import('@/components/map/Map'), {
  ssr: false,
})

export default function Home() {
  return (
    <main className={styles.main}>
      <HomePage />
      <Cabanas />
      <Servicios />
      <ActividadesEspeciales />
      <Contact showTitle={true} />
      <DynamicMap />
    </main>
  )
}
