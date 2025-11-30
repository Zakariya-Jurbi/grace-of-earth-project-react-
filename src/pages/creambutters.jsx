import React, { useEffect } from "react";
import Navbar from "../components/navbar.jsx";
import CreamButterCard from "../components/creamcard.jsx"; 
import bg from "../assets/buttercream.jpg"; 
import cb1 from "../assets/milkhoney.jpg";
import cb2 from "../assets/avoca.jpg";
import cb3 from "../assets/cocoa.jpg";
import cb4 from "../assets/coconut.jpg";

function CreamButterPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

const creams = [
  { id: 1, name: "Milk and Honey", price: "$6", desc: "Experience the rich indulgence of Milk and Honey – a moisturizing shea butter cream that pampers your skin with natural softness and glow.", img: cb1 },
  { id: 2, name: "Avocado", price: "$6", desc: "Avocado cream brings the power of rich cocoa butter to deeply nourish and revitalize your skin, leaving it silky smooth and radiant.", img: cb2 },
  { id: 3, name: "Cocoa", price: "$6", desc: "Cocoa cream combines smooth mango butter with natural hydration to refresh and rejuvenate your skin for a healthy glow.", img: cb3 },
  { id: 4, name: "Coconut", price: "$6", desc: "Coconut cream delivers nourishing almond butter care, restoring moisture and leaving your skin soft, supple, and refreshed.", img: cb4 },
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
          Cream Butters
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {creams.map((item) => (
          <CreamButterCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
}

export default CreamButterPage;
