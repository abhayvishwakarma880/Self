import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { asyncgetproducts } from "../store/actions/ProductActions"
import Loader from "./Loader";

function Products() {
  const { products } = useSelector((state) => state.ProductReducer);
  // console.log(products);
  const dispatch = useDispatch()
  
  useEffect(() => {
    // dispatch(getproducts());
    dispatch(asyncgetproducts());
  }, [])
  return ( products ?
    <div className="m-auto max-w-[80vw] container p-10 mt-5 bg-red-100">
      <h1 className="text-2xl font-bold text-red-900">Product List</h1>
      <ul>
        { products && 
        products.map((product,index) => (
          <li key={index}>
            <h1>{product.title} <span onClick={() => deleteHandler(index)} className="text-red-500 font-black cursor-pointer">X</span></h1>
          </li>
        ))}
      </ul>
    </div>: <Loader />
  ) 
}

export default Products
