import React, { useEffect } from "react";
import Navbar from "../components/navbar";
import LotionCard from "../components/lotioncard"; 
import bg from "../assets/lotiongroup.jpg"; 

import l1 from "../assets/lotionstrawberry.jpg";
import l2 from "../assets/lotionlavender.jpg";
import l3 from "../assets/lotiongrape.jpg";
import l4 from "../assets/lotionpapaya.jpg";
import l5 from "../assets/lotionvanilla.jpg";
import l6 from "../assets/lotionblackmusk.jpg";
import l7 from "../assets/bluelotion.jpg";

function LotionPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

const lotions = [
  { id: 1, name: "Strawberry", price: "$7", desc: "Juicy strawberry aroma with silky smooth hydration.", img: l1 },
  { id: 2, name: "Lavender", price: "$7", desc: "Calming lavender scent to soothe and nourish your skin.", img: l2 },
  { id: 3, name: "Grape", price: "$7", desc: "Fresh grape fragrance with rich moisturizing care.", img: l3 },
  { id: 4, name: "Papaya", price: "$7", desc: "Exotic papaya essence for soft, glowing skin.", img: l4 },
  { id: 5, name: "Vanilla", price: "$7", desc: "Warm vanilla scent for creamy, comforting hydration.", img: l5 },
  { id: 6, name: "Black Musk", price: "$7", desc: "Deep, elegant musk to leave skin luxuriously smooth.", img: l6 },
  { id: 7, name: "Blueberry", price: "$7", desc: "Sweet blueberry aroma with rich moisturizing care.", img: l7 },
];


  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="relative w-full h-screen flex items-center justify-center">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(8px)",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative text-white text-5xl sm:text-6xl font-bold drop-shadow-lg">
          Lotions
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {lotions.map((item) => (
          <LotionCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
}

export default LotionPage;
