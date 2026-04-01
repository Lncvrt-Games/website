import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lncvrt Games - Home',
  description: 'A collection of games made by Lncvrt and others'
}

export default function Home () {
  return (
    <div className='box'>
      <p className='text-center text-4xl'>Lncvrt Games</p>
      <p className='text-center text-[18px] mb-4'>
        A collection of games made by Lncvrt and others
      </p>
      <div className='flex justify-center'>
        <Link href='/premium' draggable={false} className='button'>
          INTRODUCING LNCVRT GAMES PREMIUM!
        </Link>
      </div>
      <p className='text-center text-xl mt-2'>Main Games</p>
      <div className='games-grid'>
        <Link href='/game/berry-dash' draggable={false}>
          <Image
            src={'https://games-r2.lncvrt.xyz/icons/berry-dash.png'}
            width={64}
            height={64}
            draggable={false}
            alt=''
          />
          <span>Berry Dash</span>
        </Link>
        <Link href='/game/triangles' draggable={false}>
          <Image
            src={'https://games-r2.lncvrt.xyz/icons/triangles.png'}
            width={64}
            height={64}
            draggable={false}
            alt=''
          />
          <span>Triangles</span>
        </Link>
      </div>
      <p className='text-center text-xl mt-2'>Spinoffs</p>
      <div className='games-grid'>
        <Link href='/game/berry-dash-lite' draggable={false}>
          <Image
            src={'https://games-r2.lncvrt.xyz/icons/berry-dash-lite.png'}
            width={64}
            height={64}
            draggable={false}
            alt=''
          />
          <span>Berry Dash Lite</span>
        </Link>
        <Link href='/game/berry-dash-with-guns' draggable={false}>
          <Image
            src={'https://games-r2.lncvrt.xyz/icons/berry-dash-with-guns.png'}
            width={64}
            height={64}
            draggable={false}
            alt=''
          />
          <span>Berry Dash with Guns</span>
        </Link>
      </div>
      <p className='text-center text-xl mt-2'>GDPS&apos;s</p>
      <div className='games-grid'>
        <Link href='/game/xps' draggable={false}>
          <Image
            src={'https://cdn.lncvrt.xyz/xps/square.png'}
            width={64}
            height={64}
            draggable={false}
            alt=''
          />
          <span>XPS</span>
        </Link>
      </div>
      <p className='text-center text-xl mt-2'>
        Non-official but Verified games
      </p>
      <div className='games-grid'>
        <Link href='/game/berry-dash-custom' draggable={false}>
          <Image
            src={'https://games-r2.lncvrt.xyz/icons/berry-dash-custom.png'}
            width={64}
            height={64}
            draggable={false}
            alt=''
          />
          <span>Berry Dash Custom</span>
        </Link>
        <Link href='/game/berry-dash-godot-remake' draggable={false}>
          <Image
            src={
              'https://games-r2.lncvrt.xyz/icons/berry-dash-godot-remake.png'
            }
            width={64}
            height={64}
            draggable={false}
            alt=''
          />
          <span>Berry Dash Godot Remake</span>
        </Link>
        <Link href='/game/berry-dash-with-guns-custom' draggable={false}>
          <Image
            src={
              'https://games-r2.lncvrt.xyz/icons/berry-dash-with-guns-custom.png'
            }
            width={64}
            height={64}
            draggable={false}
            alt=''
          />
          <span>Berry Dash with Guns Custom</span>
        </Link>
        <Link href='/game/berry-dash-ultimate' draggable={false}>
          <Image
            src={'https://games-r2.lncvrt.xyz/icons/berry-dash-ultimate.png'}
            width={64}
            height={64}
            draggable={false}
            alt=''
          />
          <span>Berry Dash Ultimate</span>
        </Link>
      </div>
      <p className='text-2xl mt-4 mb-1 text-center'>
        Looking for launcher downloads?
      </p>
      <div className='downloads'>
        <Link href='/premium' draggable={false}>
          You need premium for that, buy here!
        </Link>
      </div>
    </div>
  )
}
