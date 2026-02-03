'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { BackButton } from '@/app/components/BackButton'
import { ReloadButton } from '@/app/components/ReloadButton'
import { UploadButton } from '@/app/components/UploadButton'
import { CustomIconEntry } from '../chatroom/page'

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
  const [customIconCache, setCustomIconCache] = useState<CustomIconEntry[]>([])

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
    Refresh()
  }, [])

  useEffect(() => {
    if (response == null || response == -1) return
    const all = customIconCache.map(icon => icon.id)
    const allFromMessages = Array.from(
      new Set(response.filter(icon => icon.id != null).map(icon => icon.id))
    )
    const notInAllIds = allFromMessages
      .filter(id => !all.includes(id))
      .map(id => `"${id}"`)
      .join(',')

    if (notInAllIds.length != 0) {
      ;(async () => {
        const result = await axios.get(
          `/api/berrydash/icon-marketplace/icon?ids=[${notInAllIds}]`
        )
        if (result.data.success) {
          const add: CustomIconEntry[] = []
          for (const item of result.data.data) {
            add.push({
              data: item.data,
              id: item.id
            })
          }
          setCustomIconCache(prev => [
            ...prev,
            ...result.data.data.map((item: CustomIconEntry) => ({
              data: item.data,
              id: item.id
            }))
          ])
        }
      })()
    }
  }, [response])

  return (
    <div className='box text-center'>
      <BackButton href='/game/berry-dash' />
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
            <div className='sub-box2'>
              <div className='bg-(--col8) rounded-md w-fit h-fit p-2 mx-auto'>
                <img
                  src={
                    customIconCache.find(i => i.id === icon.id)
                      ? 'data:image/png;base64,' +
                        customIconCache.find(i => i.id === icon.id)?.data
                      : 'https://games-r2.lncvrt.xyz/game-assets/berrydash/other/loading.png'
                  }
                  width={96}
                  height={96}
                  draggable={false}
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
