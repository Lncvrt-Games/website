import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'

export function BackButton ({
  href,
  onClick
}: {
  href?: string
  onClick?: () => void
}) {
  return (
    <>
      <div className='relative'>
        {href && (
          <Link href={href} className='top-button absolute -top-4 -left-4'>
            <FontAwesomeIcon icon={faArrowLeft} />
          </Link>
        )}
        {onClick && (
          <button
            onClick={onClick}
            className='top-button absolute -top-4 -left-4'
          >
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>
        )}
      </div>
    </>
  )
}
