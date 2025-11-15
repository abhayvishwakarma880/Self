import React from 'react'

const Props = ({chacha,color}) => {
  return (
    <div>
      <button className={`px-2 py-2 ${color} text-zinc-100 rounded m-2 text-xs`}>{chacha}</button>
    </div>
  )
}

export default Props
// Props use hote hai apke components ko reusable bnane ke liye , consider kro aapke pas ek button hai and aapko alag alag jagah dalna hai app me , to aap ek button component bnaye and uska data hard coded karne ke jagah parent component se send kr de aur child compnent pr use kr le 