import React from 'react'

function Stripe({val}) {
  return (
    <div className='w-[16.66%] mt-19 px-4 py-5 border-t border-b border-r border-zinc-600 flex justify-between items-center'>
      <img src={val.url} alt="" className='h-5'/>
      <span className='font-semibold'>{val.number}</span>
    </div>
  )
}

export default Stripe
