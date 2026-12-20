import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router'
import type { RefObject } from 'react'

export function BackButton ({
  href,
  onClick,
  refLink,
  refButton
}: {
  href?: string
  onClick?: () => void
  refLink?: RefObject<HTMLAnchorElement | null>
  refButton?: RefObject<HTMLButtonElement | null>
}) {
  return (
    <div className='relative'>
      {href && (
        <Link
          draggable={false}
          to={href}
          className='top-button absolute -top-4 -left-4'
          ref={refLink}
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </Link>
      )}
      {onClick && (
        <button
          draggable={false}
          onClick={onClick}
          className='top-button absolute -top-4 -left-4'
          ref={refButton}
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
      )}
    </div>
  )
}
