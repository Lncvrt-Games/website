'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import Link from 'next/link'
import { useEffect } from 'react'
import { HomeButton } from '@/app/components/HomeButton'
import { DiscordButton } from '@/app/components/DiscordButton'

export default function BerryDashWithGunsGameInfo () {
  useEffect(() => {
    document.title = 'Lncvrt Games - Berry Dash with Guns'
  }, [])

  return (
    <div className='box text-center'>
      <HomeButton />
      <DiscordButton />
      <p className='text-4xl'>Berry Dash with Guns</p>
      <p>
        Berry Dash with Guns is well, as the name implies berry dash but with
        guns added.
      </p>
      <p>
        The game does not contain any gore and is simply a pixel gun and pixel
        bullet.
      </p>
      <p className='text-2xl mt-4 mb-1'>Screenshots</p>
      <Swiper
        modules={[Keyboard, Navigation]}
        navigation
        keyboard={{ enabled: true }}
        className='screenshots-gallery mx-auto max-w-240 w-[calc(100vw-64px)]'
      >
        <SwiperSlide>
          <Image
            src={
              'https://cdn-r2.lncvrt.xyz/games/screenshots/berry-dash-with-guns/playing.png'
            }
            width={960}
            height={540}
            alt=''
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={
              'https://cdn-r2.lncvrt.xyz/games/screenshots/berry-dash-with-guns/stats.png'
            }
            width={960}
            height={540}
            alt=''
          />
        </SwiperSlide>
      </Swiper>
      <p className='text-2xl mt-4 mb-1'>Downloads</p>
      <div className='downloads'>
        <Link
          href='https://games-r2.lncvrt.xyz/berry-dash-with-guns/Berry-Dash-with-Guns-1.1-android.apk'
          draggable={false}
        >
          Android
        </Link>
        <Link
          href='https://games-r2.lncvrt.xyz/berry-dash-with-guns/Berry-Dash-with-Guns-1.1-ios.ipa'
          draggable={false}
        >
          iOS
        </Link>
        <Link href='/download' draggable={false}>
          Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  )
}
