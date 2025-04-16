import Image from 'next/image'
import styles from './page.module.css'
import imageCampo from '@/assets/image/diadecampo/WhatsApp Image 2025-04-15 at 12.27.19.jpeg'

const detalles = [
  '6 hectáreas de parque natural y seguro',
  'Pileta y jacuzzi',
  'Dos canchitas de fútbol, vóley y fútbol tenis',
  'Quincho techado para 250 personas',
  'Almuerzo completo: hamburguesa, papas y bebida',
  'Merienda: medialunas con chocolatada o jugo',
  'Baños adaptados e inclusivos',
]

export default function Egresaditos() {
  return (
    <section className={styles.egresaditos}>
      <div className={styles.imageContainer}>
        <Image src={imageCampo} alt='Egresaditos en San Pedro' />
        <div className={styles.overlay}>
          <h1>Egresaditos en San Pedro</h1>
          <h2>Una aventura mágica para cerrar el año</h2>
        </div>
      </div>

      <div className={styles.content}>
        <p>
          Convertí el cierre del jardín o la primaria en un día inolvidable. En
          nuestro campo de seis hectáreas rodeado de naturaleza, los más chicos
          disfrutan de una jornada completa pensada especialmente para ellos:
          juegos, pileta, deporte, buena comida y mucha diversión al aire libre.
        </p>

        <p>
          Organizamos un verdadero festejo de egreso donde cada detalle está
          cuidado. Desde la bienvenida, los egresaditos se sumergen en un
          entorno natural con propuestas lúdicas, deportivas y recreativas.
          Contamos con pileta, jacuzzi, canchas, espacios verdes para jugar y un
          gran quincho cubierto donde compartir el almuerzo y la merienda.
        </p>

        <ul className={styles.detalles}>
          {detalles.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        <p className={styles.ubicacion}>
          📍 Ruta 191 km 10.500 – San Pedro, Buenos Aires.
        </p>

        <button className={styles.button}>¡Quiero más info!</button>
      </div>
    </section>
  )
}
