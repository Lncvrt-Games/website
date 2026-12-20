import { faDiscord } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router'

export function DiscordButton ({ href }: { href?: string }) {
  return (
    <>
      <div className='relative'>
        <Link
          draggable={false}
          to={href ?? '/discord'}
          className='top-button absolute -top-4 -right-4'
        >
          <FontAwesomeIcon icon={faDiscord} />
        </Link>
      </div>
    </>
  )
}
