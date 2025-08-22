import React from "react";
import Business from "../assets/Business.png";

const Section2 = () => {
  return (
    <section className="px-6 py-16 bg-white max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 text-gray-800">
          About Us
        </h2>
        <p className="text-gray-600 mb-10 leading-relaxed text-base sm:text-lg">
          The model offers a framework for discussing problems related to the
          user's experience, as well as possible ways and means of solving them.
          Application development begins at the top level (strategy), where the
          future software product is described quite abstractly from the point
          of view of the expectations of both users and the customer.
        </p>
        <div className="flex justify-center lg:justify-start gap-8 sm:gap-16">
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-4xl font-bold text-gray-900 hover:scale-110 transition-transform">
              800
            </h3>
            <p className="text-gray-500">Pupils</p>
          </div>
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-4xl font-bold text-gray-900 hover:scale-110 transition-transform">
              18
            </h3>
            <p className="text-gray-500">Teachers</p>
          </div>
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-4xl font-bold text-gray-900 hover:scale-110 transition-transform">
              6
            </h3>
            <p className="text-gray-500">Foreign Languages</p>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex justify-center">
        <img
          src={Business}
          alt="About us"
          className="w-full max-w-sm sm:max-w-md lg:max-w-lg h-auto"
        />
      </div>
    </section>
  );
};

export default Section2;
