import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-gradient-to-r from-gray-50 to-gray-100 shadow-lg w-full fixed top-0 left-0 z-50">
      <div className="max-w-none mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center">
            <span className="text-3xl font-bold text-gray-800">Alvin</span>
          </div>

          <div className="hidden md:flex space-x-10">
            <a
              href="#"
              className="text-gray-700 hover:text-gray-900 transition-colors duration-200 font-semibold text-lg"
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-gray-900 transition-colors duration-200 font-semibold text-lg"
            >
              Portfolio
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-gray-900 transition-colors duration-200 font-semibold text-lg"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center">
            <a
              href="#"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition-colors duration-200 text-lg"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
