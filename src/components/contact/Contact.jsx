'use client'
import styles from './Contact.module.css'
import Link from 'next/link'
import { contactInfo } from '@/utils/InfoCabanas'
import Spinner from '../Spinner/Spinner'
import { useState } from 'react'
import Swal from 'sweetalert2'

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false)

  const items = [
    { name: 'Cabañas', redirect: '#cabañas' },
    { name: 'Dia de Campo', redirect: '#diadecampo' },
    { name: 'Egresaditos', redirect: '#egresados' },
    { name: 'Retiros', redirect: '#retiro' },
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    const formData = Object.fromEntries(new FormData(e.target))

    const message = `
      Nombre: ${formData.nombre}
      Correo: ${formData.email}
      Teléfono: ${formData.telefono}
      Fecha: ${formData.fecha || 'No especificada'}
      Servicio: ${formData.servicio}
      Consulta: ${formData.mensaje}
    `

    const body = {
      from: `"${formData.nombre}" <${formData.email}>`,
      to: 'milagrosdesanpedro01@gmail.com',
      subject: 'Nueva consulta desde la web',
      message,
    }

    try {
      const response = await fetch('/api/mailer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const result = await response.json()
      if (result.success) {
        Swal.fire({
          icon: 'success',
          title: '¡Consulta enviada!',
          text: 'Hemos recibido tu consulta correctamente.',
          confirmButtonText: 'Aceptar',
        }).then(() => {
          e.target.reset()
        })
      } else {
        console.error('Error al enviar el correo:', result.error)
        Swal.fire({
          icon: 'error',
          title: 'Error al enviar la consulta',
          text: 'Ocurrió un problema al enviar tu consulta. Por favor, intenta nuevamente.',
          confirmButtonText: 'Aceptar',
        }).then(() => {
          e.target.reset()
        })
      }
    } catch (error) {
      console.error('Error en la solicitud:', error)
      Swal.fire({
        icon: 'error',
        title: 'Error inesperado',
        text: 'Ocurrió un error en el sistema. Por favor, intenta más tarde.',
        confirmButtonText: 'Aceptar',
      }).then(() => {
        e.target.reset()
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className={styles.container} id='contact'>
      <div className={styles.content}>
        <div className={styles.info_text}>
          <h2>Contactanos</h2>
        </div>
        <div className={styles.form_and_data}>
          {/* formulario de contacto */}
          <form onSubmit={handleSubmit}>
            <div className={styles.title}>
              <h3>Envíanos un mensaje</h3>
              <p>
                Déjanos tu consulta y te responderemos lo antes posible, estamos
                aquí para ayudarte a resolver tus dudas.
              </p>
            </div>
            <div className={styles.form_group}>
              <label htmlFor='nombre'>
                Nombre Completo
                <input
                  type='text'
                  id='nombre'
                  name='nombre'
                  placeholder='Nombre completo'
                  required
                />
              </label>
              <label htmlFor='email'>
                Correo electrónico
                <input
                  type='email'
                  id='email'
                  name='email'
                  placeholder='ejemplo@gmail.com'
                  required
                />
              </label>
            </div>
            <div className={styles.form_group}>
              <label htmlFor='servicio'>
                Tipo de servicio
                <select id='servicio' name='servicio' required>
                  <option value=''>Selecciona un servicio</option>
                  {items.map((item, index) => (
                    <option key={index} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <label htmlFor='telefono'>
                Teléfono
                <input
                  type='tel'
                  id='telefono'
                  name='telefono'
                  placeholder='Ejemplo: 11 2345 6789'
                  required
                />
              </label>
            </div>
            <label htmlFor='mensaje'>
              Mensaje
              <textarea
                id='mensaje'
                name='mensaje'
                placeholder='Tu consulta aquí'
                required
              />
            </label>
            <div className={styles.container_button}>
              <button type='submit' disabled={isLoading}>
                {isLoading ? <Spinner /> : 'Enviar consulta'}
              </button>
            </div>
          </form>

          {/* línea de separación */}
          <div className={styles.line}></div>

          {/* información de contacto */}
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
