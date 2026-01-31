'use client'

import { BackButton } from '@/app/components/BackButton'
import { DiscordButton } from '@/app/components/DiscordButton'
import axios from 'axios'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function BerryDashSplash () {
  const [response, setResponse] = useState<string | null | -1>(null)

  useEffect(() => {
    document.title = 'Lncvrt Games - Berry Dash Splash Texts'
    ;(async () => {
      try {
        const request = await axios.get('/api/berrydash/splash-text')
        setResponse(request.data)
      } catch {
        setResponse(-1)
      }
    })()
  }, [])

  return (
    <div className='box'>
      <BackButton href='/game/berry-dash' />
      <DiscordButton />
      <p className='px-8 mb-2 -mt-2 text-center text-2xl'>
        Berry Dash Splash Texts
      </p>
      <div className='flex justify-center'>
        <Link
          href='/game/berry-dash/splash/submit'
          draggable={false}
          className='button'
        >
          Want to submit a splash text?
        </Link>
      </div>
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
