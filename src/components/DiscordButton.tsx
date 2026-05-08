import { faDiscord } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'

export function DiscordButton ({ href }: { href?: string }) {
  return (
    <>
      <div className='relative'>
        <Link
          href={href ?? '/discord'}
          className='top-button absolute -top-4 -right-4'
          draggable={false}
        >
          <FontAwesomeIcon icon={faDiscord} />
        </Link>
      </div>
    </>
  )
}
