import { faHome } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'

export function HomeButton () {
  return (
    <>
      <div className='relative'>
        <Link href='/' className='home-button absolute -top-4 -left-4'>
          <FontAwesomeIcon icon={faHome} />
        </Link>
      </div>
    </>
  )
}
