import { Link } from 'react-router'
import { DiscordButton } from '~/components/DiscordButton'
import { AccountButton } from '~/components/AccountButton'
import type { Route } from './+types/_index'

export function meta ({}: Route.MetaArgs) {
  return [
    { title: 'Lncvrt Games - Home' },
    {
      name: 'description',
      content: 'A collection of games made by Lncvrt and others'
    }
  ]
}

export default function Home () {
  return (
    <div className='box'>
      <AccountButton />
      <DiscordButton />
      <p className='text-center text-4xl'>Lncvrt Games</p>
      <p className='text-center text-[18px] mb-4'>
        A collection of games made by Lncvrt and others
      </p>
      <p className='text-center text-xl mt-2'>Main Games</p>
      <div className='games-grid'>
        <Link draggable={false} to='/game/berry-dash'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Berry Dash</span>
        </Link>
        <Link draggable={false} to='/game/triangles'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/triangles.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Triangles</span>
        </Link>
        <Link draggable={false} to='/game/geometry-rays'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/geometry-rays.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Geometry Rays</span>
        </Link>
        <Link draggable={false} to='/game/geometry-rays-lncvrt-edition'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/geometry-rays-lncvrt-edition.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Geometry Rays: Lncvrt Edition</span>
        </Link>
      </div>
      <p className='text-center text-xl mt-2'>Berry Dash Spinoffs</p>
      <div className='games-grid'>
        <Link draggable={false} to='/game/berry-dash-lite'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-lite.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Berry Dash Lite</span>
        </Link>
        <Link draggable={false} to='/game/berry-dash-with-guns'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-with-guns.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Berry Dash with Guns</span>
        </Link>
        <Link draggable={false} to='/game/berry-dash-custom'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-custom.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Berry Dash Custom</span>
        </Link>
        <Link draggable={false} to='/game/berry-dash-godot-remake'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-godot-remake.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Berry Dash Godot Remake</span>
        </Link>
        <Link draggable={false} to='/game/berry-dash-with-guns-custom'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-with-guns-custom.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Berry Dash with Guns Custom</span>
        </Link>
        <Link draggable={false} to='/game/berry-dash-ultimate'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/berry-dash-ultimate.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>Berry Dash Ultimate</span>
        </Link>
      </div>
      <p className='text-center text-xl mt-2'>Katch Studios</p>
      <div className='games-grid'>
        <Link draggable={false} to='/game/katchfoundry'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadPath=icons/katchfoundry.png'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>KatchFoundry</span>
        </Link>
      </div>
      <p className='text-center text-xl mt-2'>GDPS&apos;s</p>
      <div className='games-grid'>
        <Link draggable={false} to='/game/xps'>
          <img
            src={
              'https://games.lncvrt.xyz/api/launcher/download?redirect=1&downloadId=983'
            }
            width={64}
            height={64}
            alt=''
          />
          <span>XPS</span>
        </Link>
      </div>
      <p className='text-2xl mt-4 mb-1 text-center'>
        Looking for launcher downloads?
      </p>
      <div className='downloads'>
        <Link draggable={false} to='/download'>
          Download for Windows, macOS, or Linux
        </Link>
      </div>
    </div>
  )
}
