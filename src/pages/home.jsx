import React from "react";
import Navbar from "../components/navbar";
import Products from "../components/Product";
import About from "./aboutus";
import ContactUs from "./contactus";
import Myfooter from "./footer";
import bg from "../assets/vannila.png";
import { Carousel } from "flowbite-react";
import img1 from "../assets/pic1.jpeg";
import img2 from "../assets/glasscandles.jpg";
import img3 from "../assets/papyascrub.png";
import img4 from "../assets/grapescrub.png";

function Home() {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      <Navbar />

      <section id="home" className="relative w-full min-h-screen flex items-center justify-center">
        <div
          className="absolute top-0 left-0 w-full h-full bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${bg})`, filter: "blur(8px)" }}
        />
        <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-12 pt-32 md:pt-0">
          <div className="flex-1 max-w-full md:max-w-[50%] mb-4 md:mb-0 md:mr-6 text-center md:text-left">
            <h1
              className="text-4xl md:text-7xl font-bold leading-tight text-white"
              style={{ textShadow: "2px 2px 8px rgba(0,0,0,0.7)" }}
            >
              <span className="block">Glow Starts</span>
              <span className="block mt-2">With Nature</span>
            </h1>
            <p
              className="text-white text-lg mt-4 md:mt-6 max-w-md mx-auto md:mx-0"
              style={{ textShadow: "1px 1px 6px rgba(0,0,0,0.6)" }}
            >
              Your Natural Beauty Begins Here. About Nature
            </p>
          </div>

          <div className="w-full md:w-[45%] h-64 md:h-80 mt-4 md:mt-0 rounded-xl overflow-hidden shadow-2xl">
            <Carousel slideInterval={2000}>
              <img src={img1} alt="slide" className="w-full h-full object-cover" />
              <img src={img2} alt="slide" className="w-full h-full object-cover" />
              <img src={img3} alt="slide" className="w-full h-full object-cover" />
              <img src={img4} alt="slide" className="w-full h-full object-cover" />
            </Carousel>
          </div>
        </div>
      </section>

      <section id="products" className="py-12 relative">
        <Products />
      </section>

      <section id="about-us" className="py-12 relative">
        <About />
      </section>

      <section id="contact" >
        <ContactUs />
      </section>

      <section id="footer">
        <Myfooter />
      </section>
    </div>
  );
}

export default Home;
