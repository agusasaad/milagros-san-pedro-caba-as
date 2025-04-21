import { Poppins, Lustria } from 'next/font/google'
import './globals.css'
import NavBar from '@/components/navBar/NavBar'
import Footer from '@/components/Footer/Footer'

const poppins = Poppins({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})

const lustria = Lustria({
  variable: '--font-lustria',
  subsets: ['latin'],
  display: 'swap',
  weight: '400',
})

export const metadata = {
  metadataBase: new URL('https://www.cabanasmilagros.com.ar/'),
  title: 'Cabañas Milagros - Alojamiento Natural en San Pedro, Buenos Aires',
  description:
    'Disfrutá de la tranquilidad del campo en Cabañas Milagros, San Pedro. Cabañas totalmente equipadas, piscina, quincho, actividades especiales y naturaleza en estado puro.',
  keywords:
    'Cabañas en San Pedro, alojamiento en San Pedro, turismo rural Buenos Aires, Cabañas Milagros, escapadas en la naturaleza, pileta y quincho, retiros, egresaditos, día de campo, hospedaje familiar, descanso en el campo, vacaciones en San Pedro, alquiler de cabañas, hospedaje pet friendly',
  author: 'Cabañas Milagros',
  openGraph: {
    title: 'Cabañas Milagros - Alojamiento Natural en San Pedro',
    description:
      'Escapate a la naturaleza en Cabañas Milagros, San Pedro. Disfrutá de cabañas equipadas, actividades especiales y un entorno único en Buenos Aires.',
    images: 'https://www.cabanasmilagros.com.ar/og-image.webp', // Reemplazar con la real
    url: 'https://www.cabanasmilagros.com.ar/',
    type: 'website',
    site_name: 'Cabañas Milagros',
  },
  alternates: {
    canonical: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cabañas Milagros en San Pedro - Naturaleza y descanso',
    description:
      'Cabañas equipadas, pileta, quincho, campo y más. Disfrutá San Pedro como nunca antes en Cabañas Milagros.',
    images: 'https://www.cabanasmilagros.com.ar/og-image.webp', // Reemplazar con la real
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body className={`${poppins.className} ${lustria.variable}`}>
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
