'use client'
import styles from './Map.module.css'

const Map = () => {
  return (
    <div className={styles.container} id='map'>
      <div className={styles.content_map}>
        <iframe
          title='map-estacia-don-manuel'
          width='100%'
          height='100%'
          style={{ border: 0 }}
          loading='lazy'
          allowFullScreen
          referrerPolicy='no-referrer-when-downgrade'
          src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3317.847184353968!2d-59.712721099999996!3d-33.7387675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b975eb413fd58f%3A0xbab5dfd05b73fbb2!2sMilagros%20de%20San%20Pedro!5e0!3m2!1ses!2sar!4v1744736867454!5m2!1ses!2sar'
        ></iframe>
      </div>
    </div>
  )
}

export default Map
