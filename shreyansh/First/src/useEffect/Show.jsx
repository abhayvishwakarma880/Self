import axios from 'axios'
import React, { useState } from 'react'

const Show = () => {
  const [products, setProducts] = useState([])
  const getdata = () => {
    const api = "https://fakestoreapi.com/products"
    axios.get(api).then((products)=>{
      // console.log(products)
      setProducts(products.data)
    }).catch((err)=>console.log(err))
  }
  return (
    <div>
      <button onClick={getdata} className='px-2 py-3 bg-blue-500 text-white text-xs rounded'>Get Data</button>
      <hr className='mt-10' />
      <ul>
        {products.length > 0 ? products.map((p, index)=> <li key={index} className='p-5 bg-red-400 rounded mb-3'>{p.title}</li> ): <h1>Loding...</h1>}
      </ul>
    </div>
  )
}

export default Show
