'use client'

import { BackButton } from '@/app/components/BackButton'
import { DiscordButton } from '@/app/components/DiscordButton'
import { useCallback, useEffect, useState } from 'react'
import { BirdColor } from '../chatroom/page'
import axios from 'axios'
import { GetIconForUser } from '@/util/bd'
import Image from 'next/image'

interface LeaderboardEntry {
  id: number
  username: string
  value: number
  icon: number
  overlay: number
  birdColor: BirdColor
  overlayColor: BirdColor
  customIcon: string | null
}

export default function BerryDashLeaderboards () {
  const [selected, setSelected] = useState<number>(-1)
  const [selectedBerryOption, setSelectedBerryOption] = useState<number>(0)
  const [gettingEntries, setGettingEntries] = useState<boolean>(false)
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])

  const Refresh = useCallback(async () => {
    setGettingEntries(true)
    try {
      const result = await axios.get(
        '/api/berrydash/leaderboard/' +
          (selected == 0
            ? 'score'
            : selected == 1
            ? 'berry?berry=' + selectedBerryOption
            : selected == 2
            ? 'coin'
            : selected == 3
            ? 'legacy'
            : 'total')
      )
      if (result.data.success) {
        setEntries(result.data.data)
      }
    } catch {
      setEntries([])
    }
    setGettingEntries(false)
  }, [selected, selectedBerryOption])

  useEffect(() => {
    document.title = 'Lncvrt Games - Berry Dash Leaderboards'
  }, [])

  useEffect(() => {
    if (selected != -1) setTimeout(() => Refresh(), 0)
  }, [selected, Refresh])

  return (
    <div className='box'>
      {selected == -1 ? (
        <BackButton href='/game/berry-dash' />
      ) : (
        <BackButton
          onClick={() => {
            if (gettingEntries) return
            setEntries([])
            setSelectedBerryOption(0)
            setSelected(-1)
          }}
        />
      )}
      <DiscordButton />
      <p className='px-20 mb-2 -mt-2 text-center text-2xl'>
        Berry Dash Leaderboards
      </p>
      {selected == -1 ? (
        <>
          <p className='text-center mt-4 text-xl'>Select a Leaderboard</p>
          <div className='flex flex-col gap-2 mt-4 items-center justify-center'>
            <button onClick={() => setSelected(0)}>Score Leaderboard</button>
            <button onClick={() => setSelected(1)}>Berry Leaderboard</button>
            <button onClick={() => setSelected(2)}>Coins Leaderboard</button>
            <button onClick={() => setSelected(3)} disabled={true}>
              Level Leaderboard
            </button>
            <button onClick={() => setSelected(4)} disabled={true}>
              Total XP Leaderboard
            </button>
            <button onClick={() => setSelected(5)}>Legacy Leaderboard</button>
            <button onClick={() => setSelected(4)}>
              Total Berries Leaderboard
            </button>
          </div>
        </>
      ) : (
        <>
          <div className='flex flex-col gap-2'>
            {entries.map((item, index) => {
              return (
                <div
                  key={item.id}
                  className='flex justify-between items-center'
                >
                  <div className='flex items-center gap-1'>
                    <Image
                      src={
                        !item.customIcon
                          ? `https://games-r2.lncvrt.xyz/game-assets/berrydash/icons/bird_${
                              item.icon == 1
                                ? GetIconForUser(item.id)
                                : item.icon
                            }.png`
                          : '/api/berrydash/icon-marketplace/icon?id=' +
                            item.customIcon +
                            '&raw=true'
                      }
                      className='pointer-events-none'
                      width={48}
                      height={48}
                      alt=''
                      unoptimized={true}
                    />
                    <p>
                      {item.username} (#{index + 1})
                    </p>
                  </div>
                  <p>
                    {selected == 1 || selected == 4
                      ? 'Berries'
                      : selected == 2
                      ? 'Coins'
                      : 'Score'}
                    : {item.value.toLocaleString('en-US')}
                  </p>
                </div>
              )
            })}
          </div>
          {selected == 1 && (
            <div className='flex justify-center'>
              <select
                value={selectedBerryOption}
                onChange={e => setSelectedBerryOption(Number(e.target.value))}
                className='-my-4 mt-2'
              >
                <option value='0'>Normal Berry</option>
                <option value='1'>Poison Berry</option>
                <option value='2'>Slow Berry</option>
                <option value='3'>Ultra Berry</option>
                <option value='4'>Speedy Berry</option>
                <option value='5'>Coin Berry</option>
                <option value='6'>Random Berry</option>
                <option value='7'>Anti Berry</option>
                <option value='8'>Golden Berry</option>
              </select>
            </div>
          )}
        </>
      )}
    </div>
  )
}
