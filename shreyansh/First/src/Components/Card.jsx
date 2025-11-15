import React from "react";
import Size from "./Size.jpg";

const Card = () => {
  const data = [
    {
      image: { Size },
      name: "Abhay Vines",
      disc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, tempora veritatis quaerat quas error harum ratione .",
    },
    {
      image: { Size },
      name: "AJay Vines",
      disc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, tempora veritatis quaerat quas error harum ratione .",
    },
    {
      image: { Size },
      name: "Ankit Vines",
      disc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, tempora veritatis quaerat quas error harum ratione .",
    },
  ];
  return (
    <div className="w-full h-screen bg-zinc-200">
      {data.map((a, index) => (
        <div
          key={index}
          className=" w-52 bg-zinc-100 absolute left-1/2 top-1/2 -translate-x-[50%] -translate-y-[50%] rounded-md overflow-hidden"
        >
          <div className="w-full h-32 bg-zinc-300">
            <img className="w-full h-full object-cover" src={a.image} alt="" />
           </div>
          <div className="w-full px-3 py-4">
            <h2 className="font-semibold">{a.name}</h2>
            <p className="text-xs mt-5">{a.disc}</p>
            <button className="px-4 py-1 bg-blue-700 text-xs rounded text-zinc-100 mt-3">
              Know More
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
