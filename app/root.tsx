import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useSearchParams
} from 'react-router'

import type { Route } from './+types/root'
import '@fontsource-variable/lexend'
import '@fontsource-variable/roboto'
import '~/styles/globals.css'
import { Suspense, useEffect, useState } from 'react'

export const links: Route.LinksFunction = () => [
  {
    rel: 'icon',
    type: 'image/png',
    href: 'https://cdn.lncvrt.xyz/pfp-round.png'
  }
]

function DocumentBody ({ children }: { children: React.ReactNode }) {
  const [params] = useSearchParams()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const isLauncher = mounted && Boolean(params.get('launcher'))
  const themeClass = ((mounted && params.get('theme')) || 'blue') + '-theme'

  return (
    <html
      lang='en'
      className={
        isLauncher
          ? 'robot-font text-white'
          : 'lexend-font text-[rgb(200,200,250)]'
      }
    >
      <head>
        <meta charSet='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <Meta />
        <Links />
      </head>
      <body className={themeClass}>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export function Layout ({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <html lang='en' className='lexend-font text-[rgb(200,200,250)]'>
          <head>
            <meta charSet='utf-8' />
            <meta
              name='viewport'
              content='width=device-width, initial-scale=1'
            />
            <Meta />
            <Links />
          </head>
          <body>
            <ScrollRestoration />
            <Scripts />
          </body>
        </html>
      }
    >
      <DocumentBody>{children}</DocumentBody>
    </Suspense>
  )
}

export default function App () {
  return <Outlet />
}

export function ErrorBoundary ({ error }: Route.ErrorBoundaryProps) {
  let message = 'Oops!'
  let details = 'An unexpected error occurred.'
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? '404' : 'Error'
    details =
      error.status === 404
        ? 'The requested page could not be found.'
        : error.statusText || details
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <main className='pt-16 p-4 container mx-auto'>
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className='w-full p-4 overflow-x-auto'>
          <code>{stack}</code>
        </pre>
      )}
    </main>
  )
}
