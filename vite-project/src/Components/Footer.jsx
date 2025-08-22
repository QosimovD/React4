import React from "react";
import Britlex from "../assets/Britlex.png";
import Pecypc from "../assets/Ресурс.png";

const Footer = () => {
  return (
    <footer className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
          <img src={Pecypc} alt="Send message" className="w-64 h-auto" />
        </div>
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-600 mb-6 text-sm leading-relaxed">
            Discover your current English level by taking our free online English test.
            <br />
            Sign up to our newsletter for learning tips and free resources
          </p>
          <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-4">
            <input
              type="email"
              placeholder="Enter Your E-mail"
              className="w-full sm:flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none"
            />
            <button className="bg-gray-800 text-white px-6 py-2 rounded-md hover:bg-gray-900 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="border-t mt-8 py-6 px-4 flex flex-col sm:flex-row justify-between items-center text-gray-500 text-sm max-w-7xl mx-auto">
        <img src={Britlex} alt="Britlex logo" className="w-24 mb-2 sm:mb-0" />
        <p className="text-center sm:text-right">
          Terms and Conditions • Privacy Policy • Cookie Policy
        </p>
      </div>
    </footer>
  );
};

export default Footer;
