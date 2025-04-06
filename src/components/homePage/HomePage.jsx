import styles from './HomePage.module.css'

const HomePage = () => {
  return (
    <div className={styles.container_home_page}>
      <div className={styles.content}>
        <h1>Tu escape a la tranquilidad, comienza aquí.</h1>
        <p>
          Cabañas Milagros en San Pedro, Argentina.
          <br /> Naturaleza, descanso y comodidad en un entorno único.
        </p>
      </div>
    </div>
  )
}

export default HomePage
