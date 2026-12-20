import { BackButton } from '~/components/BackButton'
import { ReloadButton } from '~/components/ReloadButton'
import { UploadButton } from '~/components/UploadButton'
import axios from 'axios'
import { useEffect, useRef, useState } from 'react'

export default function BerryDashSplash () {
  const [response, setResponse] = useState<string | null | -1>(null)
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  async function Refresh () {
    try {
      const request = await axios.get(
        'https://games.lncvrt.xyz/api/berrydash/splash-text'
      )
      setResponse(request.data)
    } catch {
      setResponse(-1)
    }
  }

  useEffect(() => {
    document.title = 'Lncvrt Games - Berry Dash Splash Texts'
    setTimeout(() => Refresh(), 0)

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
      <BackButton href='/game/berry-dash' refLink={backButtonRef} />
      <UploadButton href='/game/berry-dash/splash/submit' />
      <ReloadButton
        action={() => {
          setResponse(null)
          Refresh()
        }}
      />
      <p className='px-20 mb-2 -mt-2 text-center text-2xl'>
        Berry Dash Splash Texts
      </p>
      <p className='sub-box -mx-4 -mb-4 mt-2 text-center text-sm whitespace-pre-line select-text'>
        {response == null
          ? 'Loading...'
          : response == -1
          ? 'Failed to get splash texts'
          : response}
      </p>
    </div>
  )
}
