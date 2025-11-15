import React from 'react'

function Marquee({imagesUrl}) {
  return (
    <div className="flex w-full py-8 gap-10 whitespace-nowrap overflow-hidden">
      {imagesUrl.map(url=> <img src={url} className='h-6 shrink-0' /> )}
      {imagesUrl.map(url=> <img src={url} className='h-6 shrink-0' /> )}
    </div>
  )
}

export default Marquee
