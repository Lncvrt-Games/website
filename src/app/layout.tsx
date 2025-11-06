import { Lexend } from 'next/font/google'
import './globals.css'

const lexend = Lexend({
  subsets: ['latin']
})

export default function RootLayout ({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <head>
        <link
          rel='stylesheet'
          href='https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=home,search'
        />
        <link
          rel='icon'
          type='image/png'
          href='https://cdn.lncvrt.xyz/pfp-round.png'
        />
      </head>
      <body className={lexend.className}>{children}</body>
    </html>
  )
}
