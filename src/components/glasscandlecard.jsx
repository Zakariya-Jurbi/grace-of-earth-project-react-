import React from "react";

function GlassCandleCard({ data }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg flex flex-col items-center text-center overflow-hidden hover:scale-105 transition-transform cursor-pointer">
      <img
        src={data.img}
        alt={data.name}
        className="w-full h-60 object-cover rounded-t-2xl"
      />
      <div className="p-4 flex flex-col items-center">
        <h3 className="text-lg font-semibold text-gray-800">{data.name}</h3>
        <p className="text-gray-500 text-sm mt-1">{data.desc}</p>
        <p className="mt-2 font-bold text-gray-900">{data.price}</p>
      </div>
    </div>
  );
}

export default GlassCandleCard;
