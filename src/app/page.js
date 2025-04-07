import HomePage from '@/components/homePage/HomePage'
import styles from './page.module.css'
import SectionOne from '@/components/sectionOne/SectionOne'

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <HomePage />
        <SectionOne />
      </main>
    </div>
  )
}
