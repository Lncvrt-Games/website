'use client'

import { HomeButton } from '@/components/HomeButton'
import { DiscordButton } from '@/components/DiscordButton'
import { getCookie, unsetCookie } from '@/util/cookie'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AccountPage () {
  const [loading, setLoading] = useState<boolean>(true)
  const router = useRouter()
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    document.title = 'Lncvrt Games - Account'

    const token = getCookie('accountToken', '-1')
    if (token === '-1') {
      router.push('/account/login')
    } else setTimeout(() => setLoading(false), 0)

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        backButtonRef.current?.click()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [router])

  return (
    <div className='box'>
      <HomeButton refLink={backButtonRef} />
      <DiscordButton />
      <p className={`px-8 -my-2 text-center`}>
        {loading ? 'Loading...' : 'Account'}
      </p>
      {!loading && (
        <>
          <p className='mt-6'>
            Logged in as: {getCookie('accountUsername', 'N/A')}
          </p>
          <div className='flex justify-center flex-col gap-2 mt-4 text-center'>
            <Link
              href='/account/change-username'
              draggable={false}
              className='button'
            >
              Change username
            </Link>
            <Link
              href='/account/change-password'
              draggable={false}
              className='button'
            >
              Change password
            </Link>
            <Link href='/account/login' draggable={false} className='button'>
              Refresh login
            </Link>
            <button
              onClick={() => {
                unsetCookie('accountToken')
                unsetCookie('accountUsername')
                unsetCookie('accountId')
                router.push('/account/login')
              }}
              draggable={false}
            >
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  )
}
