// src/components/Footer.jsx
import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

const branches = [
  { name: "Le Mall-Dbaye" },
  { name: "Abc mall-Ashrafieh" },
  { name: "Abc mall-Verdun" },
  { name: "Centro Mall-Jnah" },
  { name: "Gemayze" },
  { name: "City Center-Hazzmieh" },
];

function Footer() {
  return (
    <footer className="bg-gray-900 text-white m-0 p-0">
      <div className="container mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row md:justify-between space-y-10 md:space-y-0">

        {/* Logo / About */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-4">Grace Of Earth</h3>
          <p className="text-gray-300">
            Your Natural Beauty Begins Here. Embrace nature in every product we create.
          </p>
        </div>

        {/* Branch Locations */}
        <div className="flex-1">
          <h4 className="text-xl font-bold mb-4">Our Branches</h4>
          <div className="flex flex-col gap-3">
            {branches.map((branch) => (
              <div key={branch.name} className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-pink-500" />
                <span>{branch.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Subscribe / Newsletter */}
        <div className="flex-1">
          <h4 className="text-xl font-bold mb-4">Subscribe</h4>
          <p className="text-gray-300 mb-4">Get updates on our latest products and offers.</p>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Your email"
              required
              className="px-4 py-2 rounded-md border border-gray-700 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <button
              type="submit"
              className="px-6 py-2 rounded-md bg-pink-500 hover:bg-pink-600 transition font-semibold text-white"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 text-sm m-0 p-0">
        &copy; {new Date().getFullYear()} Glow With Nature. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
