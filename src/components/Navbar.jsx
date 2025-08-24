import React from 'react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 shadow-lg">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-3xl font-bold text-white">Foodie</h1>
        <ul className="flex space-x-6">
          <li className="text-white hover:text-yellow-300 cursor-pointer transition duration-300">Home</li>
          <li className="text-white hover:text-yellow-300 cursor-pointer transition duration-300">Menu</li>
          <li className="text-white hover:text-yellow-300 cursor-pointer transition duration-300">About</li>
          <li className="text-white hover:text-yellow-300 cursor-pointer transition duration-300">Contact</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
