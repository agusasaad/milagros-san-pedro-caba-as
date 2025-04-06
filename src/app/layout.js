import { Inter, Lustria } from 'next/font/google'
import './globals.css'

const inter = Inter({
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
      <body className={`${inter.variable} ${lustria.variable}`}>
        {children}
      </body>
    </html>
  )
}
