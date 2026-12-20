import { faUser } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router'

export function AccountButton () {
  return (
    <>
      <div className='relative'>
        <Link
          draggable={false}
          to='/account'
          className='top-button absolute -top-4 -left-4'
        >
          <FontAwesomeIcon icon={faUser} />
        </Link>
      </div>
    </>
  )
}
