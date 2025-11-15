import React from "react";

function Button({text="Hellow",func, color='bg-black text-white hover:bg-orange-600'}) {
  return (
    <div>
      <button
        onClick={func}
        className={`px-5 py-2 ${color} mt-2 font-semibold rounded-lg cursor-pointer `}
      >
        {text}
      </button>
    </div>
  );
}

export default Button;
