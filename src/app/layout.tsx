'use client'

import { Lexend } from 'next/font/google'
import './globals.css'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

const lexend = Lexend({
  subsets: ['latin']
})

function Layout ({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const params = useSearchParams()

  return (
    <body className={(params.get('theme') ?? 'blue') + '-theme'}>
      {children}
    </body>
  )
}

export default function RootLayout ({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' className={lexend.className}>
      <head>
        <link
          rel='icon'
          type='image/png'
          href='https://cdn.lncvrt.xyz/pfp-round.png'
        />
      </head>
      <Suspense
        fallback={
          <body className='blue-theme'>
            <p className='px-8 -mt-2 -mb-2 text-center'>Loading...</p>
          </body>
        }
      >
        <Layout>{children}</Layout>
      </Suspense>
    </html>
  )
}
