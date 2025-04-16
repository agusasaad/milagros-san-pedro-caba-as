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
  title: 'Cabañas Milagros',
  description: 'Tu escape a la tranquilidad, comienza aquí',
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
