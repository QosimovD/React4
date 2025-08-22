import React from "react";
import Britlex from "../assets/Britlex.png";
import Button from "./button";

const Nav = () => {
  return (
    <nav className="w-full px-10 py-4 bg-white ">
      <div className="flex items-center justify-between">
        <img src={Britlex} alt="Logo" className="h-10" />
        <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        className=" flex ml-15 h-15 lg:hidden">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
        />
      </svg>
        <div className="hidden lg:flex space-x-8 text-gray-700 ">
          <p>Home</p>
          <p>Skills</p>
          <p>About Us</p>
          <p>Pricing</p>
          <p>Contacts</p>
        </div>
        <Button className="lg:w-25 hidden md:block">Let’s Talk </Button>
      </div>
    </nav>
  );
};

export default Nav;
