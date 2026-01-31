'use client'

import { BackButton } from '@/app/components/BackButton'
import { ReloadButton } from '@/app/components/ReloadButton'
import axios from 'axios'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function BerryDashSplash () {
  const [response, setResponse] = useState<string | null | -1>(null)

  async function Refresh () {
    try {
      const request = await axios.get('/api/berrydash/splash-text')
      setResponse(request.data)
    } catch {
      setResponse(-1)
    }
  }

  useEffect(() => {
    document.title = 'Lncvrt Games - Berry Dash Splash Texts'
    Refresh()
  }, [])

  return (
    <div className='box'>
      <BackButton href='/game/berry-dash' />
      <ReloadButton
        action={() => {
          setResponse(null)
          Refresh()
        }}
      />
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
