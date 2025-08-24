import React from 'react';

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center h-screen"
      style={{ backgroundImage: 'url(https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-center text-white py-32">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Foodie</h2>
        <p className="mb-6">Delicious meals delivered to your doorstep.</p>
        <button className="bg-white text-orange-500 px-6 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition">
  Order Now
</button>

      </div>
    </section>
  );
};

export default Hero;
