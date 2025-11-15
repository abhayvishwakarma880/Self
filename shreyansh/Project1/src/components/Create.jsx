import React, { useContext, useState } from "react";
import { ProductContext } from "../utils/Context";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Create() {
  const navigate = useNavigate()
  const [products, setProducts] = useContext(ProductContext);
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const addProductHandler = (e) => {
    e.preventDefault();
    if (
      title.trim().length < 5 ||
      image.trim().length < 5 ||
      category.trim().length < 5 ||
      price.trim().length < 1 ||
      description.trim().length < 5
    ) {
      alert("Each and every field must have 4 charecters..");
      return;
    }
    const product = {
      id: nanoid(),
      title,
      image,
      category,
      price,
      description,
    };
    setProducts([...products, product]);
    localStorage.setItem("products", JSON.stringify([...products, product]))
    toast.success("Product Added successfully!")
    navigate("/")
  };
  return (
    <>
      <form
        onSubmit={addProductHandler}
        className="flex flex-col items-center p-[5%] w-screen h-screen"
      >
        <h1 className="mb-5 w-1/2 text-3xl ">Add new product</h1>

        <input
          type="url"
          placeholder="Image Link"
          className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
          onChange={(e) => setImage(e.target.value)}
          value={image}
        />

        <input
          type="text"
          id="title"
          placeholder="title"
          className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />

        <div className="w-1/2 flex justify-between">
          <input
            type="text"
            placeholder="Category"
            className="text-1xl bg-zinc-100 rounded p-3 w-[48%] mb-3"
            onChange={(e) => setCategory(e.target.value)}
            value={category}
          />

          <input
            type="number"
            id="title"
            placeholder="Price"
            className="text-1xl bg-zinc-100 rounded p-3 w-[48%] mb-3"
            onChange={(e) => setPrice(e.target.value)}
            value={price}
          />
        </div>

        <textarea
          className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
          rows={6}
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          placeholder="Enter Product Description"
        ></textarea>
        <div className="w-1/2">
          <button className=" py-2 px-6 border rounded border-blue-200 text-blue-300">
            Add new product
          </button>
        </div>
      </form>
    </>
  );
}

export default Create;
