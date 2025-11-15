// get and post data from API 
import React, { useState } from "react";
import axios from "axios";

const Api = () => {

  const [products, setProducts] = useState([])
  // get data 
  const getData = () => {
  const api = "https://fakestoreapi.com/products";
  axios.get(api).then((products) => {
      console.log(products);
      setProducts(products.data)
    }).catch((err) => console.log(err));
  }

  // post data 
  const addData = () => {
  const api = "https://fakestoreapi.com/products";
  axios.post(api, {
    
"id": 0,
"title": "string",
"price": 0.1,
"description": "string",
"category": "string",
"image": "http://example.com"
  }).then((res) => {
      console.log(res);
    }).catch((err) => console.log(err));
  }


  return (
    <div className="pt-[5%] p-[3%]">
      <button onClick={getData} className="px-2 py-3 bg-blue-400 text-white rounded text-xs">Call Product API</button> <br /><br />
      <button onClick={addData} className="px-2 py-3 bg-red-400 text-white rounded text-xs">Add Product API</button> <br /><br />
      <hr className="my-10" />
      <ul>
        {products.length > 0 ? products.map( (p) => <li className=" p-5 bg-red-400 rounded mb-3">{p.title}</li>) : <h1>Loading...</h1>}
        
      </ul>
    </div>
  )
};

export default Api;

// is tareeke se hme kisi button ke click pe data get hoga 
// agr hm chahte hai ki automatic bina kisi click pe data mile to uske liye hme useEffect ka use krna pdega 