import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import { RefObject } from 'react'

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
          href={href}
          className='top-button absolute -top-4 -left-4'
          ref={refLink}
          draggable={false}
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </Link>
      )}
      {onClick && (
        <button
          onClick={onClick}
          className='top-button absolute -top-4 -left-4'
          ref={refButton}
          draggable={false}
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
      )}
    </div>
  )
}
