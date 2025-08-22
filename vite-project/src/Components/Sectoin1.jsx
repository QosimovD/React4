import React from "react";
import Earth from "../assets/earth.png";
import Button from "./button";

const Sectoin1 = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-10 py-12 md:py-16 gap-10">
      <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900">
          Learn <br className="hidden md:block" />
          Any Foreign <br className="hidden md:block" />
          Language
        </h1>
        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
          With our teachers who write a program{" "}
          <br className="hidden md:block" />
          for each student, you will be able to make
          <br className="hidden md:block" />
          your first sketch after the first lesson.
        </p>
        <Button className="px-8 py-3 w-70 bg-[#263238] text-white rounded-md">
          Get started
        </Button>
      </div>

      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src={Earth}
          alt="Earth"
          className="w-64 md:w-[400px] lg:w-[500px]"
        />
      </div>
    </div>
  );
};

export default Sectoin1;
