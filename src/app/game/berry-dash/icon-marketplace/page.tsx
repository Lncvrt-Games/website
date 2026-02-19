'use client'

import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { BackButton } from '@/components/BackButton'
import { ReloadButton } from '@/components/ReloadButton'
import { UploadButton } from '@/components/UploadButton'
import Image from 'next/image'

interface MarketplaceIcon {
  username: string
  userId: number
  data: string
  hash: string
  id: string
  price: number
  buyable: boolean
  name: string
}

export default function BerryDashIconMarketplace () {
  const [response, setResponse] = useState<MarketplaceIcon[] | null | -1>(null)
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  async function Refresh () {
    try {
      const request = await axios.get('/api/berrydash/icon-marketplace')
      setResponse(request.data.success ? request.data.data : -1)
    } catch {
      setResponse(-1)
    }
  }

  useEffect(() => {
    document.title = 'Lncvrt Games - Berry Dash Icon Marketplace'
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
    <div className='box text-center'>
      <BackButton href='/game/berry-dash' refLink={backButtonRef} />
      <UploadButton href='/game/berry-dash/icon-marketplace/upload' />
      <ReloadButton
        action={() => {
          setResponse(null)
          Refresh()
        }}
      />
      <p className='px-20 -mt-2 mb-4 text-2xl'>Berry Dash Icon Marketplace</p>
      <p>A browser for the in game icon marketplace!</p>
      <div className='sub-box mt-2 -mx-4 -mb-4 flex flex-row flex-wrap justify-center gap-2 max-w-[95vw]'>
        {response == null || response == -1 ? (
          <p className='text-2xl'>
            {response != -1 ? 'Loading...' : 'Failed to get marketplace icons'}
          </p>
        ) : (
          response.map(icon => (
            <div className='sub-box2' key={icon.id}>
              <div className='bg-(--col8) rounded-md w-fit h-fit p-2 mx-auto'>
                <Image
                  src={
                    '/api/berrydash/icon-marketplace/icon?id=' +
                    icon.id +
                    '&raw=true'
                  }
                  width={96}
                  height={96}
                  draggable={false}
                  alt=''
                  className='pointer-events-none'
                />
              </div>
              <p>Bird Name: {icon.name}</p>
              <p>Price: {icon.price.toLocaleString('en-US')}</p>
              <p>Designer Name: {icon.username}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
