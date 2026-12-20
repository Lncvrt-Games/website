import { faUpload } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router'

export function UploadButton ({ href }: { href: string }) {
  return (
    <>
      <div className='relative'>
        <Link
          draggable={false}
          to={href}
          className='top-button absolute -top-4 right-8'
        >
          <FontAwesomeIcon icon={faUpload} />
        </Link>
      </div>
    </>
  )
}
