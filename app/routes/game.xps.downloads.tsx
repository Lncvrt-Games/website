import { Link } from 'react-router'
import { useEffect, useRef } from 'react'
import { DiscordButton } from '~/components/DiscordButton'
import { BackButton } from '~/components/BackButton'

export default function XPSGameDownloads () {
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    document.title = "Lncvrt Games - Xytriza's GDPS Downloads"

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
      <BackButton href='/game/xps' refLink={backButtonRef} />
      <DiscordButton href='https://discord.gg/9Yg7NX2HtG' />
      <p className='px-10 -my-2 mb-4 text-3xl'>Xytriza&apos;s GDPS Downloads</p>
      <div className='downloads lg:max-w-[60vw] md:max-w-[80vw] flex-col'>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-2.2-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 2.2
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-2.1-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 2.1
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-2.0-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 2.0
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.9-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.9
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.8-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.8
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.7-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.7
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.6-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.6
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.5-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.5
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.4-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.4
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.3-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.3
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.2-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.2
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.1-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.1
        </Link>
        <Link
          draggable={false}
          to='https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=xps/XPS-1.0-1.0.0-android.apk'
          target='_blank'
        >
          Android: XPS 1.0
        </Link>
        <Link draggable={false} to='/download'>
          Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  )
}
