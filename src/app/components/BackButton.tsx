import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'

export function BackButton ({ href }: { href: string }) {
  return (
    <>
      <div className='relative'>
        <Link href={href} className='top-button absolute -top-4 -left-4'>
          <FontAwesomeIcon icon={faArrowLeft} />
        </Link>
      </div>
    </>
  )
}
