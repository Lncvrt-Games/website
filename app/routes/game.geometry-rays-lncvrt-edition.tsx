import { Link } from 'react-router'
import { useEffect, useRef } from 'react'
import { HomeButton } from '~/components/HomeButton'
import { DiscordButton } from '~/components/DiscordButton'

export default function GeometryRaysGameInfo () {
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    document.title = 'Lncvrt Games - Geometry Rays: Lncvrt Edition'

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
      <DiscordButton href='https://discord.gg/dpkT256hWm' />
      <p className='text-4xl'>Geometry Rays: Lncvrt Edition</p>
      <p>
        Geometry Rays: Lncvrt Edition is a custom client made in Unity meant to
        replicate Geometry Rays Fyre with my own additions and other features!
      </p>
      <p>
        GR: LE also supports iOS and Android! You can download the IPA or APK
        file below.
      </p>
      <p className='text-2xl mt-4 mb-1'>Stuff you can do in the browser</p>
      <div className='downloads'>
        <Link draggable={false} to='/game/geometry-rays/chatroom'>
          View the Chatroom!
        </Link>
      </div>
      <p className='text-2xl my-1'>Downloads</p>
      <div className='downloads'>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=geometry-rays-lncvrt-edition/Geometry-Rays-Lncvrt-Edition-1.0.0-beta4-android.apk'
          target='_blank'
        >
          Android
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=geometry-rays-lncvrt-edition/Geometry-Rays-Lncvrt-Edition-1.0.0-beta4-ios.ipa'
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
