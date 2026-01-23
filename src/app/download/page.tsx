import Link from 'next/link'
import { Metadata } from 'next'
import { HomeButton } from '../components/HomeButton'
import { DiscordButton } from '../components/DiscordButton'

export const metadata: Metadata = {
  title: 'Lncvrt Games - Download'
}

export default function DownloadPage () {
  return (
    <div className='box'>
      <HomeButton />
      <DiscordButton />
      <p className='text-center text-4xl'>Downloads</p>
      <p className='text-center text-[18px] mb-2'>
        The official downloads for Lncvrt Games Launcher
      </p>
      <div className='downloads'>
        <Link
          href='https://games-r2.lncvrt.xyz/lncvrt-games-launcher/Lncvrt-Games-Launcher-1.0.3-win-x64.msi'
          draggable={false}
        >
          Windows (x64)
        </Link>
        <Link
          href='https://games-r2.lncvrt.xyz/lncvrt-games-launcher/Lncvrt-Games-Launcher-1.0.3-win-arm64.msi'
          draggable={false}
        >
          Windows (arm64)
        </Link>
        <Link
          href='https://games-r2.lncvrt.xyz/lncvrt-games-launcher/Lncvrt-Games-Launcher-1.0.3-macos-silicon.dmg'
          draggable={false}
        >
          macOS (apple silicon)
        </Link>
        <Link
          href='https://games-r2.lncvrt.xyz/lncvrt-games-launcher/Lncvrt-Games-Launcher-1.0.3-macos-intel.dmg'
          draggable={false}
        >
          macOS (intel)
        </Link>
        <Link
          href='https://games-r2.lncvrt.xyz/lncvrt-games-launcher/Lncvrt-Games-Launcher-1.0.3-linux.deb'
          draggable={false}
        >
          Linux (debian)
        </Link>
        <Link
          href='https://games-r2.lncvrt.xyz/lncvrt-games-launcher/Lncvrt-Games-Launcher-1.0.3-linux.rpm'
          draggable={false}
        >
          Linux (rehl/fedora)
        </Link>
        <Link
          href='https://games-r2.lncvrt.xyz/lncvrt-games-launcher/Lncvrt-Games-Launcher-1.0.3-linux.AppImage'
          draggable={false}
        >
          Linux (appimage/universal)
        </Link>
        <Link
          href='https://aur.archlinux.org/packages/lncvrt-games-launcher'
          draggable={false}
        >
          Linux (aur/archlinux)
        </Link>
      </div>
      <p className='mt-2 text-center'>
        Looking for mobile downloads? Select your game{' '}
        <Link href='/'>here</Link>
      </p>
    </div>
  )
}
