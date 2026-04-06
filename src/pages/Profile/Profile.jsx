import React from 'react'
import coverImage from '../../assets/welcome-word-blue-circles-white-93627727.webp'
import profileImage from '../../assets/user-profile-icon-circle_1256048-12499.avif'

export default function Profile() {
  return (
    <>
      <section className='page '>
        <div className=' relative '>
          <img src={coverImage} alt="cover" className='w-full h-[35vh]  object-cover object-center' />
          <img src={profileImage} alt='profile' className='w-[200px] h-[200px] object-cover object-center rounded-full absolute left-[50%]  translate-x-[-50%] bottom-[-50%] ' />
        </div>
      </section>
    </>
  )
}
