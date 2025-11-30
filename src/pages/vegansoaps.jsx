import React, { useEffect } from "react";
import Navbar from "../components/navbar.jsx";
import VeganSoapCard from "../components/vegansoapcard.jsx"; 
import bg from "../assets/vegansoap.jpg"; 

import s1 from "../assets/gar.jpg";
import s2 from "../assets/teatree.jpg";
import s3 from "../assets/alovera.jpg";
import s4 from "../assets/oat.jpg";
import s5 from "../assets/collagene.jpg";
import s6 from "../assets/honey.jpg";
import s7 from "../assets/charcoll.jpg";

function VeganSoapsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

 const soaps = [
  { id: 1, name: "Ghar", price: "$4", desc: "Traditional Arabic soap with a subtle, earthy fragrance.", img: s1 },
  { id: 2, name: "Tea Tree", price: "$4", desc: "Refreshing tea tree scent for a clean, purifying wash.", img: s2 },
  { id: 3, name: "Aloe Vera", price: "$4", desc: "Soothing aloe with a fresh, revitalizing touch.", img: s3 },
  { id: 4, name: "Oat", price: "$4", desc: "Soft oatmeal goodness for smooth, nourished skin.", img: s4 },
  { id: 5, name: "Collagen", price: "$6", desc: "Revitalizing collagen for youthful, glowing skin.", img: s5 },
  { id: 6, name: "Honey", price: "$4", desc: "Sweet honey aroma for naturally soft skin.", img: s6 },
  { id: 7, name: "Charcoal", price: "$4", desc: "Detoxifying charcoal to purify and refresh your skin.", img: s7 },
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
          Vegan Soaps
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {soaps.map((item) => (
          <VeganSoapCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
}

export default VeganSoapsPage;
