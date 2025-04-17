'use client'
import styles from './Contact.module.css'
import Link from 'next/link'
import { contactInfo } from '@/utils/InfoCabanas'

const Contact = ({ showTitle }) => {
  const items = [
    {
      name: 'Cabañas',
      redirect: '#cabañas',
    },
    {
      name: 'Dia de Campo',
      redirect: '#diadecampo',
    },
    {
      name: 'Egresados',
      redirect: '#egresados',
    },
    {
      name: 'Retiro',
      redirect: '#retiro',
    },
  ]

  return (
    <section className={styles.container} id='contact'>
      <div className={styles.content}>
        <div className={styles.info_text}>
          <h2>Contactanos</h2>
        </div>
        <div className={styles.form_and_data}>
          {/* formulario de contacto */}
          <form>
            <div className={styles.title}>
              <h3>Envíanos un mensaje</h3>
              <p>
                Déjanos tu consulta y te responderemos lo antes posible, estamos
                aquí para ayudarte a resolver tus dudas.
              </p>
            </div>
            <div className={styles.form_group}>
              <label htmlFor='full_name'>
                Nombre Completo
                <input
                  type='text'
                  id='full_name'
                  name='full_name'
                  placeholder='Nombre completo'
                />
              </label>
              <label htmlFor='email'>
                Correo electronico
                <input
                  type='text'
                  id='email'
                  name='email'
                  placeholder='ejemplo@gmail.com'
                />
              </label>
            </div>
            <div className={styles.form_group}>
              <label htmlFor='full_name'>
                Tipo de servicio
                <select>
                  {items.map((item, index) => (
                    <option key={index} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <label htmlFor='telefono'>
                Telefono
                <input
                  type='number'
                  id='telefono'
                  name='telefono'
                  placeholder='Ejemplo: 11 2345 6789'
                />
              </label>
            </div>
            <label htmlFor='mensaje'>
              Mensaje
              <textarea
                id='mensaje'
                name='mensaje'
                placeholder='Tu consulta aquí'
              />
            </label>
            <div className={styles.container_button}>
              <button type='submith'>Enviar consulta</button>
            </div>
          </form>
          {/* linea de separacion */}
          <div className={styles.line}></div>
          {/* infomacion de contacto */}
          <div className={styles.info_contact}>
            {contactInfo.map((info, index) => (
              <div key={index} className={styles.card}>
                <i
                  style={{ background: info.color_icon }}
                  className={styles.icon_mobile}
                >
                  {info.icon}
                </i>
                <h4>{info.title}</h4>
                <p>{info.text}</p>
                <Link
                  href={info.link}
                  className={styles.icon_text}
                  target='_blank'
                  aria-label={info.phone || info.location || info.email}
                >
                  <i style={{ background: info.color_icon }}>{info.icon}</i>
                  <span>{info.phone || info.location || info.email}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
