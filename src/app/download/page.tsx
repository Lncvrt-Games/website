'use client'

import Link from 'next/link'
import { HomeButton } from '../../components/HomeButton'
import { DiscordButton } from '../../components/DiscordButton'
import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { UAParser } from 'ua-parser-js'
import Dropdown from '@/components/Dropdown'

interface UpdateResponse {
  version: string
  notes: string
  pub_date: string
  platforms: Record<string, UpdatePlatform>
}

interface UpdatePlatform {
  signature: string
  url: string
}

export default function DownloadPage () {
  const [platform, setPlatform] = useState<string>('')
  const [versions, setVersions] = useState<UpdateResponse | null>(null)
  const backButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    document.title = 'Lncvrt Games - Download'
    ;(async () => {
      const result = await axios.get(
        'https://games.lncvrt.xyz/api/launcher/update'
      )
      setVersions(result.data)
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

  const downloadFromGithubAsset = async (url: string) => {
    const res = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' }
    })
    if (!res.ok) {
      throw new Error(`GitHub asset request failed: ${res.status}`)
    }

    const { browser_download_url } = await res.json()
    if (!browser_download_url) {
      throw new Error('Missing browser_download_url')
    }

    const link = document.createElement('a')
    link.href = browser_download_url
    link.rel = 'noopener'
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <div className='box'>
      <HomeButton refLink={backButtonRef} />
      <DiscordButton />
      <p className='text-center text-4xl'>Downloads</p>
      <p className='text-center text-[18px] mb-2'>
        The official downloads for Lncvrt Games Launcher
      </p>
      <div className='flex justify-center'>
        <Dropdown
          value={platform}
          options={[
            { label: 'Windows', value: 'windows' },
            { label: 'macOS', value: 'macos' },
            { label: 'Linux', value: 'linux' },
            { label: 'Android', value: 'android' },
            { label: 'iOS', value: 'ios' }
          ]}
          onChange={val => setPlatform(String(val))}
        />
      </div>
      {(platform == 'windows' || platform == 'macos' || platform == 'linux') &&
        (versions === null ? (
          <p className='mt-2 text-center'>Loading</p>
        ) : (
          <div className='downloads'>
            {platform == 'windows' && (
              <>
                <button
                  draggable={false}
                  onClick={() =>
                    downloadFromGithubAsset(
                      versions.platforms['windows-x86_64-msi']?.url
                    )
                  }
                >
                  Windows 64-bit (x64)
                </button>
                <button
                  draggable={false}
                  onClick={() =>
                    downloadFromGithubAsset(
                      versions.platforms['windows-aarch64-msi']?.url
                    )
                  }
                >
                  Windows ARM (arm64)
                </button>
              </>
            )}
            {platform == 'macos' && (
              <>
                <button
                  draggable={false}
                  onClick={() =>
                    downloadFromGithubAsset(
                      versions.platforms['darwin-aarch64-app']?.url
                    )
                  }
                >
                  macOS Apple Silicon (M1, M2, etc.)
                </button>
                <button
                  draggable={false}
                  onClick={() =>
                    downloadFromGithubAsset(
                      versions.platforms['darwin-x86_64-app']?.url
                    )
                  }
                >
                  macOS Intel (x64)
                </button>
              </>
            )}
            {platform == 'linux' && (
              <>
                <button
                  draggable={false}
                  onClick={() =>
                    downloadFromGithubAsset(
                      versions.platforms['linux-x86_64-deb']?.url
                    )
                  }
                >
                  Linux Debian-based (.deb, x64)
                </button>
                <button
                  draggable={false}
                  onClick={() =>
                    downloadFromGithubAsset(
                      versions.platforms['linux-aarch64-deb']?.url
                    )
                  }
                >
                  Linux Debian-based (.deb, arm64)
                </button>
                <button
                  draggable={false}
                  onClick={() =>
                    downloadFromGithubAsset(
                      versions.platforms['linux-x86_64-rpm']?.url
                    )
                  }
                >
                  Linux Redhat-based (.rpm, x64)
                </button>
                <button
                  draggable={false}
                  onClick={() =>
                    downloadFromGithubAsset(
                      versions.platforms['linux-aarch64-rpm']?.url
                    )
                  }
                >
                  Linux Redhat-based (.deb, arm64)
                </button>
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
          <Link draggable={false} href='/'>
            here
          </Link>
          .
        </p>
      )}
    </div>
  )
}
