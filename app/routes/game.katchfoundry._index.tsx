import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { Link } from 'react-router'
import { useEffect, useRef } from 'react'
import { HomeButton } from '~/components/HomeButton'
import { DiscordButton } from '~/components/DiscordButton'

export default function BerryDashLiteGameInfo () {
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    document.title = 'Lncvrt Games - KatchFoundry'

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
      <p className='text-4xl'>KatchFoundry</p>
      <p>
        KatchFoundry is a survival sandbox, you can play in sandbox mode and
        build with the only limit being YOU! You can also try the survival mode,
        and start with nothing while you work your way up from flint all the way
        to iron! Fight tooth and nail against monsters, explore your world until
        you&apos;ve built your utopia!
      </p>
      <p className='text-2xl mt-4 mb-1'>Screenshots</p>
      <Swiper
        modules={[Keyboard, Navigation]}
        navigation
        keyboard={{ enabled: true }}
        className='screenshots-gallery mx-auto max-w-240 w-[calc(100vw-64px)]'
      >
        {[1, 2, 3, 4].map(num => (
          <SwiperSlide key={num} className='h-135!'>
            <img
              src={`https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=screenshots/katchfoundry/${num}.png`}
              alt={`KatchFoundry screenshot ${num}`}
              style={{
                height: '540px',
                width: 'auto',
                maxWidth: 'none',
                display: 'inline-block'
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <p className='text-2xl mt-4 mb-1'>Game Links</p>
      <div className='downloads'>
        <Link draggable={false} to='https://foundry.free.nf/' target='_blank'>
          Official website
        </Link>
        <Link
          draggable={false}
          to='https://discord.gg/jGcdHPssB9'
          target='_blank'
        >
          Official discord
        </Link>
        <Link
          draggable={false}
          to='https://www.youtube.com/@KatchStudios'
          target='_blank'
        >
          KatchStudios YouTube
        </Link>
        <Link
          draggable={false}
          to='https://discord.gg/B3xeuPK3Cq'
          target='_blank'
        >
          KatchStudios Discord
        </Link>
      </div>
      <p className='text-2xl mt-4 mb-1'>Download</p>
      <div className='downloads'>
        <Link draggable={false} to='/download'>
          Windows
        </Link>
      </div>
    </div>
  )
}
