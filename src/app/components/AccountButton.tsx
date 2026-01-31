import { faUser } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'

export function AccountButton () {
  return (
    <>
      <div className='relative'>
        <Link href='/account' className='home-button absolute -top-4 -left-4'>
          <FontAwesomeIcon icon={faUser} />
        </Link>
      </div>
    </>
  )
}
