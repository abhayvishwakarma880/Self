import React, { useContext, useEffect, useState } from "react";
import Nav from "./Nav";
import { Link, useLocation } from "react-router-dom";
import { ProductContext } from "../utils/Context";
import Loading from "./Loading";
import axios from "../utils/axios";

function Home() {
  const [products] = useContext(ProductContext);
  const { search } = useLocation();
  const category = decodeURIComponent(search.split("=")[1]);

  const [filterProducts, setFilterProducts] = useState(null);
  // let filterProducts = products;

  const getProductsCategory = async () => {
    try {
      const { data } = await axios.get(`/products/category/${category}`);
      setFilterProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  // useEffect(() => {
  //   if (!filterProducts || category == "undefined") setFilterProducts(products);
  //   if (category != "undefined") {
  //     getProductsCategory();
  //   };
  // }, [category, products]);

  
  // not api 
  useEffect(() => {
    if (!filterProducts || category == "undefined") setFilterProducts(products);
    if (category != "undefined") {
      // getProductsCategory();
      setFilterProducts(products.filter(p => p.category == category ))
    };
  }, [category, products]);

  // console.log(filterProducts)
  return products ? (
    <>
      <Nav />
      <div className=" w-[80%] p-5 pt-[5%] flex flex-wrap overflow-x-hidden overflow-y-auto">
        {filterProducts &&
          filterProducts.map((p, i) => (
            <Link
              key={i}
              to={`/details/${p.id}`}
              className="mr-3 mb-3 card p-5 shadow rounded w-[18%] h-[33vh] flex-col flex justify-center items-center"
            >
              <div
                className="hover:scale-110 mb-3 w-full h-[80%] bg-contain bg-no-repeat bg-center"
                style={{
                  backgroundImage: `url(${p.image})`,
                }}
              ></div>
              <h1 className="hover:text-blue-300 text-xs">{p.title}</h1>
            </Link>
          ))}
      </div>
    </>
  ) : (
    <Loading />
  );
}

export default Home;
