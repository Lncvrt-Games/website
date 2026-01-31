import { faDiscord } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'

export function DiscordButton () {
  return (
    <>
      <div className='relative'>
        <Link href='/discord' className='home-button absolute -top-4 -right-4'>
          <FontAwesomeIcon icon={faDiscord} />
        </Link>
      </div>
    </>
  )
}
