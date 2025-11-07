'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import Link from 'next/link'
import { useEffect } from 'react'

export default function BerryDashGameInfo () {
  useEffect(() => {
    document.title = 'Lncvrt Games - Berry Dash with Guns'
  }, [])

  return (
    <div className='box text-center'>
      <div className='relative'>
        <Link href='/' className='home-button absolute -top-4 -left-4'>
          <span className='material-symbols-outlined'>home</span>
        </Link>
      </div>
      <p className='text-4xl'>Berry Dash with GUns</p>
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
        className='screenshots-gallery mx-auto max-w-[960px] w-[calc(100vw-64px)]'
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
          href='https://archive.org/download/berry-dash-archive/Berry-Dash-with-Guns-1.1-android.apk'
          draggable={false}
        >
          Android
        </Link>
        <Link
          href='https://archive.org/download/berry-dash-archive/Berry-Dash-with-Guns-1.1-ios.ipa'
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
