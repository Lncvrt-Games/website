import { DiscordButton } from '~/components/DiscordButton'
import { HomeButton } from '~/components/HomeButton'
import { Link } from 'react-router'
import { useEffect } from 'react'

export default function Home () {
  useEffect(() => {
    document.title = 'Lncvrt Games - Not found'
  }, [])

  return (
    <div className='box'>
      <HomeButton />
      <DiscordButton />
      <p className='px-8 -my-2 text-center text-xl'>Lncvrt Games</p>
      <p className='mt-6'>This page doesn&apos;t exist, sorry!</p>
      <div className='downloads -mb-3'>
        <button onClick={() => window.history.back()}>Go back</button>
        <Link to='/'>Go home</Link>
      </div>
    </div>
  )
}
