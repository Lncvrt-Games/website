import { HomeButton } from '~/components/HomeButton'
import { DiscordButton } from '~/components/DiscordButton'
import { getCookie, unsetCookie } from '~/util/cookie'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'

export default function AccountPage () {
  const [loading, setLoading] = useState<boolean>(true)
  const navigate = useNavigate()
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    document.title = 'Lncvrt Games - Account'

    const token = getCookie('accountToken', '-1')
    if (token === '-1') {
      navigate('/account/login')
    } else setTimeout(() => setLoading(false), 0)

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        backButtonRef.current?.click()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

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
              draggable={false}
              to='/account/change-username'
              className='button'
            >
              Change username
            </Link>
            <Link
              draggable={false}
              to='/account/change-password'
              className='button'
            >
              Change password
            </Link>
            <Link draggable={false} to='/account/login' className='button'>
              Refresh login
            </Link>
            <button
              draggable={false}
              onClick={() => {
                unsetCookie('accountToken')
                unsetCookie('accountUsername')
                unsetCookie('accountId')
                navigate('/account/login')
              }}
            >
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  )
}
