import { faHome } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router'
import type { RefObject } from 'react'

export function HomeButton ({
  refLink
}: {
  refLink?: RefObject<HTMLAnchorElement | null>
}) {
  return (
    <>
      <div className='relative'>
        <Link
          draggable={false}
          to='/'
          className='top-button absolute -top-4 -left-4'
          ref={refLink}
        >
          <FontAwesomeIcon icon={faHome} />
        </Link>
      </div>
    </>
  )
}
