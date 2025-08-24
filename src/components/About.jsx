import React from 'react';

const About = () => {
  return (
    <section className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-6">About Us</h2>
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-6xl mx-auto">
        <img src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600" alt="About Us" className="rounded-lg w-full md:w-1/2" />
        <p className="text-gray-700 max-w-xl">
          Foodie is a family-owned restaurant dedicated to serving fresh, delicious meals.
          Our chefs use the finest ingredients to bring you a delightful culinary experience.
        </p>
      </div>
    </section>
  );
};

export default About;
