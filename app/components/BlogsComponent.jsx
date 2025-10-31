import React from 'react'

function BlogsComponent({heading, date, name, description}) {
  return (
    <div className='flex flex-col mx-10 lg:mx-0'>
      <h1 className='lg:text-4xl text-3xl font-semibold mt-4'>{heading}</h1>
      <div className='flex items-center gap-5 lg:text-2xl text-lg mt-4'>
      <h2>{date}</h2>
      <h1>|</h1>
      <h2 className='text-gray-400'>{name}</h2>
      </div>
      <p className='mt-4 max-w-[682px]'>{description}</p>
    </div>
  )
}

export default BlogsComponent
