import 'swiper/css'
import 'swiper/css/navigation'
import { Link } from 'react-router'
import { useEffect, useRef } from 'react'
import { HomeButton } from '~/components/HomeButton'
import { DiscordButton } from '~/components/DiscordButton'

export default function BerryDashUltimateGameInfo () {
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    document.title = 'Lncvrt Games - Berry Dash Ultimate'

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
      <HomeButton refLink={backButtonRef} />
      <DiscordButton />
      <p className='text-4xl'>Berry Dash Ultimate</p>
      <p>
        Berry Dash Ultimate is a unofficial game made by BoNoise from scratch!
        It includes a lot of custom mechanics and more!
      </p>
      <p className='text-2xl mt-4 mb-1'>Downloads</p>
      <div className='downloads'>
        <Link
          draggable={false}
          to='https://github.com/Berry-Dash/bdu-source/releases/download/1.6.0/berry-dash-ultimate_android.apk'
          target='_blank'
        >
          Android
        </Link>
        <Link
          draggable={false}
          to='https://github.com/Berry-Dash/bdu-source/releases/download/1.6.0/berry-dash-ultimate_ios.ipa'
          target='_blank'
        >
          iOS
        </Link>
        <Link draggable={false} to='/download'>
          Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  )
}
