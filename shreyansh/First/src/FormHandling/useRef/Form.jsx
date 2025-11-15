// form handling => form pr website reload ho jati hai aur react ka main foucs ye hai ki web page reload nhi hona chahiye

import React, { useRef } from 'react'

const Form = () => {
  const name = useRef(null);
  const age = useRef(null);
  const handleSubmit = (event) =>{
    event.preventDefault()
    console.log(name.current.value,age.current.value)
  }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input ref={name} type="text" placeholder='Name' /> <br /><br />
        <input ref={age} type="text" placeholder='Age' /> <br /><br />
        <input type="submit" />
      </form>
    </div>
  )
}

export default Form

// to handle form this method
// useRef
// controlled components
// react hook form

// useRef => is tareeke me hm hr input ko select kr lete hai and unki value tb nikalte hai jb form submit hota hai 
// useRef ke through kisi bhi input ko select kr skte hai


// useRef(null) -> yha pr null kyu likha hota hai => useRef pahle chalta hai tb tk hamara DOM load nhi ho pata hai jiske wajah se hm pahle select nhi kr pate hai

// preventDefault() : isase page reload nhi hoga aur submit bhi nhi hoga iska mtlb ye hai ki Button ki jo type submit hai uski default behavior ko hta deta hai jaise ki page ko refresh krna etc.
// const handleSubmit = (event) =>{} : yha pr event me data aayega

// console.log(name.current,age.current) : agr hm current na lagaye to ek object milega jo 'current' ek atribute hota hai , 'current' lagane se hmko wh element mil jata hai jispe current lga hota hai

// console.log(name.current.value,age.current.value) : ab value lagane se us element ka value mil jata hai