import { Turnstile } from '@marsidev/react-turnstile'
import axios from 'axios'
import { useEffect, useRef, useState } from 'react'
import { DiscordButton } from '~/components/DiscordButton'
import { HomeButton } from '~/components/HomeButton'

export default function CaptchaCodePage () {
  const [code, setCode] = useState<string | null>(null)
  const [result, setResult] = useState<number>(-1)
  const [resultMsg, setResultMsg] = useState<string | null>(null)
  const [showCopied, setShowCopied] = useState<boolean>(false)
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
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
      <p className='mb-4 px-8 -mt-2 text-center'>
        Verify you are human to get a code
      </p>
      {result == -1 && (
        <Turnstile
          siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ''}
          onSuccess={async token => {
            setResult(0)
            try {
              const result = await axios.post(
                'https://games.lncvrt.xyz/api/get-verify-code',
                {
                  token
                }
              )
              if (result.data.success) {
                setCode(result.data.data)
                setResult(2)
              } else {
                if (result.data.message) {
                  setResultMsg(result.data.message)
                } else {
                  setResult(3)
                }
              }
            } catch {
              setResult(3)
            }
          }}
          onError={() => setResult(1)}
          className='flex justify-center'
        />
      )}
      <p className='mt-2 -mb-2 text-center text-sm' hidden={result == -1}>
        {result == 0
          ? 'Getting verification code...'
          : result == 1
          ? 'Unable to verify captcha, please reload page.'
          : result == 2
          ? 'Here is your verification code. It will expire in 10 minutes or when used.'
          : resultMsg ??
            'Failed to get verification code. Please try again later.'}
      </p>
      {result == 2 && (
        <>
          <p
            className='bg-[rgb(64,64,88)] border border-[rgb(88,88,112)] hover:bg-[rgb(88,88,112)] hover:border-[rgb(112,112,136)] rounded-md px-2 py-1 mt-4 transition-colors text-center cursor-pointer'
            onClick={async () => {
              navigator.clipboard.writeText(code ?? '')
              if (showCopied) return
              setShowCopied(true)
              setTimeout(() => {
                setShowCopied(false)
              }, 3000)
            }}
          >
            {code ?? 'N/A'}
          </p>
          <p
            className='text-blue-500 text-center mt-2 -mb-4'
            hidden={!showCopied}
          >
            Copied to clipboard!
          </p>
        </>
      )}
    </div>
  )
}
