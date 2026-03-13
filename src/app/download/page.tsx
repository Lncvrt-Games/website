'use client'

import Link from 'next/link'
import { HomeButton } from '../../components/HomeButton'
import { DiscordButton } from '../../components/DiscordButton'
import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { UAParser } from 'ua-parser-js'

export default function DownloadPage () {
  const [platform, setPlatform] = useState<string>('')
  const [version, setVersion] = useState<string | number | null>(null)
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    document.title = 'Lncvrt Games - Download'
    ;(async () => {
      try {
        const result = await axios.get('/api/launcher/loader/latest')
        setVersion(result.data)
      } catch {
        setVersion(-1)
      }
    })()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        backButtonRef.current?.click()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const parser = new UAParser(navigator.userAgent)
    const { os } = parser.getResult()

    queueMicrotask(() => {
      switch (os.name) {
        case 'Windows':
          setPlatform('windows')
          break
        case 'macOS':
          setPlatform('macos')
          break
        case 'Linux':
          setPlatform('linux')
          break
        case 'iOS':
          setPlatform('ios')
          break
        case 'Android':
          setPlatform('android')
          break
      }
    })
  }, [])

  return (
    <div className='box'>
      <HomeButton refLink={backButtonRef} />
      <DiscordButton />
      <p className='text-center text-4xl'>Downloads</p>
      <p className='text-center text-[18px] mb-2'>
        The official downloads for Lncvrt Games Launcher
      </p>
      <div className='flex justify-center'>
        <select
          value={platform}
          onChange={e => setPlatform(e.target.value)}
          className=''
        >
          <option value=''>Select platform</option>
          <option value='windows'>Windows</option>
          <option value='macos'>macOS</option>
          <option value='linux'>Linux</option>
          <option value='android'>Android</option>
          <option value='ios'>iOS</option>
        </select>
      </div>
      {(platform == 'windows' || platform == 'macos' || platform == 'linux') &&
        (version === null || version === -1 ? (
          <p className='mt-2 text-center'>
            {version === null ? 'Loading' : 'Failed to get latest version'}
          </p>
        ) : (
          <div className='downloads'>
            {platform == 'windows' && (
              <>
                <Link
                  href={`https://archive.org/download/lncvrt-games/lncvrt-games-launcher/Lncvrt-Games-Launcher-${version}-win-x64.msi`}
                  draggable={false}
                >
                  Windows 64-bit (x64)
                </Link>
                <Link
                  href={`https://archive.org/download/lncvrt-games/lncvrt-games-launcher/Lncvrt-Games-Launcher-${version}-win-arm64.msi`}
                  draggable={false}
                >
                  Windows ARM 64-bit
                </Link>
              </>
            )}
            {platform == 'macos' && (
              <>
                <Link
                  href={`https://archive.org/download/lncvrt-games/lncvrt-games-launcher/Lncvrt-Games-Launcher-${version}-macos-arm64.dmg`}
                  draggable={false}
                >
                  macOS Apple Silicon (M1, M2, etc.)
                </Link>
                <Link
                  href={`https://archive.org/download/lncvrt-games/lncvrt-games-launcher/Lncvrt-Games-Launcher-${version}-macos-x64.dmg`}
                  draggable={false}
                >
                  macOS Intel (x64)
                </Link>
              </>
            )}
            {platform == 'linux' && (
              <>
                <Link
                  href={`https://archive.org/download/lncvrt-games/lncvrt-games-launcher/Lncvrt-Games-Launcher-${version}-linux.deb`}
                  draggable={false}
                >
                  Linux Debian/Ubuntu (.deb)
                </Link>
                <Link
                  href={`https://archive.org/download/lncvrt-games/lncvrt-games-launcher/Lncvrt-Games-Launcher-${version}-linux.rpm`}
                  draggable={false}
                >
                  Linux Fedora/REHL (.rpm)
                </Link>
                <Link
                  href={`https://aur.archlinux.org/packages/lncvrt-games-launcher`}
                  draggable={false}
                >
                  Arch Linux (AUR)
                </Link>
              </>
            )}
          </div>
        ))}
      {!(
        platform == 'windows' ||
        platform == 'macos' ||
        platform == 'linux'
      ) && (
        <p className='mt-2 text-center'>
          Mobile releases can be found at the bottom of a games page here{' '}
          <Link href='/'>here</Link>.
        </p>
      )}
    </div>
  )
}
