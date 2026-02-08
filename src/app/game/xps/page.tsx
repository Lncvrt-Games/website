'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { HomeButton } from '@/app/components/HomeButton'
import { DiscordButton } from '@/app/components/DiscordButton'

export default function BerryDashGameInfo () {
  useEffect(() => {
    document.title = "Lncvrt Games - Xytriza's GDPS"
  }, [])

  return (
    <div className='box text-center'>
      <HomeButton />
      <DiscordButton href='https://discord.gg/9Yg7NX2HtG' />
      <p className='text-4xl'>Xytriza&apos;s GDPS</p>
      <p>
        XPS (aka Xytriza&apos;s GDPS) is a GDPS that was made in 2023 and still
        running to this day, with only one reset in early 2024.
      </p>
      <p>
        XPS has a fun community, with almost 1,000 levels. You will find a wide
        variety of content here.
      </p>
      <p className='text-2xl my-1'>Downloads</p>
      <div className='downloads'>
        <Link href='/game/xps/downloads' draggable={false}>
          Android
        </Link>
        <Link href='/download' draggable={false}>
          Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  )
}
