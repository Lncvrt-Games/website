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
        const result = await axios.get('/api/launcher/latest')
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
                  href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-win-x64.msi`}
                  draggable={false}
                >
                  Windows 32-bit (x86)
                </Link>
                <Link
                  href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-win-x64.msi`}
                  draggable={false}
                >
                  Windows 64-bit (x64)
                </Link>
                <Link
                  href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-win-arm64.msi`}
                  draggable={false}
                >
                  Windows ARM 64-bit (arm64)
                </Link>
              </>
            )}
            {platform == 'macos' && (
              <>
                <Link
                  href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-macos-arm64.dmg`}
                  draggable={false}
                >
                  macOS Apple Silicon (M1, M2, etc.)
                </Link>
                <Link
                  href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-macos-x64.dmg`}
                  draggable={false}
                >
                  macOS Intel (x64)
                </Link>
              </>
            )}
            {platform == 'linux' && (
              <div className='flex flex-col gap-2 justify-center items-center'>
                <p>x64</p>
                <div className='flex flex-col gap-2'>
                  <Link
                    href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-x64.deb`}
                    draggable={false}
                  >
                    Linux Debian/Ubuntu (.deb)
                  </Link>
                  <Link
                    href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-x64.rpm`}
                    draggable={false}
                  >
                    Linux Fedora/REHL (.rpm)
                  </Link>
                </div>
                <p>ARM64</p>
                <div className='flex flex-col gap-2'>
                  <Link
                    href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-arm64.deb`}
                    draggable={false}
                  >
                    Linux Debian/Ubuntu (.deb)
                  </Link>
                  <Link
                    href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-arm64.rpm`}
                    draggable={false}
                  >
                    Linux Fedora/REHL (.rpm)
                  </Link>
                </div>
                <p>ARM32</p>
                <div className='flex flex-col gap-2'>
                  <Link
                    href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-arm32.deb`}
                    draggable={false}
                  >
                    Linux Debian/Ubuntu (.deb)
                  </Link>
                  <Link
                    href={`https://games-r2.lncvrt.xyz/lncvrt-games-launcher-new/Lncvrt-Games-Launcher-${version}-linux-arm32.rpm`}
                    draggable={false}
                  >
                    Linux Fedora/REHL (.rpm)
                  </Link>
                </div>
              </div>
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
