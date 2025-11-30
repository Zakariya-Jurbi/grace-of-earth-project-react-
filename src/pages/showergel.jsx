import React, { useEffect } from "react";
import Navbar from "../components/navbar";
import ShowerGelCard from "../components/showergelcard";
import bg from "../assets/showergel.jpg"; 
import sg1 from "../assets/shvanilla.jpg";
import sg2 from "../assets/shwhitemusk.jpg";
import sg3 from "../assets/mango.jpg";
import sg4 from "../assets/shgrape.jpg";
import sg5 from "../assets/shpapya.jpg";
import sg6 from "../assets/shstarwbery.jpg";
import sg7 from "../assets/cocovan.jpg";
import sg8 from "../assets/shblack.jpg";


function ShowerGelPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

 const showerGels = [
  { id: 1, name: "Pink Vanilla", price: "$5", desc: "Sweet and creamy vanilla with a soft rosy touch.", img: sg1 },
  { id: 2, name: "White Musk", price: "$5", desc: "Clean, airy musk for a refreshing glow.", img: sg2 },
  { id: 3, name: "Mango", price: "$5", desc: "Tropical mango with a juicy, uplifting aroma.", img: sg3 },
  { id: 4, name: "Grape", price: "$5", desc: "Fresh grape scent with a hint of sweetness.", img: sg4 },
  { id: 5, name: "Papaya", price: "$5", desc: "Exotic papaya for a bright and fruity shower experience.", img: sg5 },
  { id: 6, name: "Strawberry", price: "$5", desc: "Juicy strawberry freshness to awaken your senses.", img: sg6 },
  { id: 7, name: "Coco Vanilla", price: "$5", desc: "Creamy coconut blended with soft vanilla warmth.", img: sg7 },
  { id: 8, name: "Black Musk", price: "$5", desc: "Deep, mysterious musk with a hint of sophistication.", img: sg8 },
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
          Shower Gel
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {showerGels.map((gel) => (
          <ShowerGelCard key={gel.id} data={gel} />
        ))}
      </div>
    </div>
  );
}

export default ShowerGelPage;
