import React from 'react';

const menuItems = [
  { name: "Burger", price: "$5", desc: "Juicy beef burger", img: "https://images.pexels.com/photos/1639567/pexels-photo-1639567.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Pizza", price: "$8", desc: "Cheesy pizza with toppings", img: "https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Pasta", price: "$6", desc: "Creamy Alfredo pasta", img: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Salad", price: "$4", desc: "Fresh mixed greens", img: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Steak", price: "$12", desc: "Grilled steak with herbs", img: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { name: "Sushi", price: "$10", desc: "Assorted sushi platter", img: "https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=600" },
];

const Menu = () => {
  return (
    <section className="py-20 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-12">Our Menu</h2>

      {/* Flex container with responsive wrapping */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow-md w-full max-w-xs hover:scale-105 transform transition duration-300"
          >
            <img
              src={item.img}
              alt={item.name}
              className="rounded-lg mb-3 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold mb-1">{item.name}</h3>
            <p className="text-gray-600 mb-2">{item.desc}</p>
            <span className="font-bold text-orange-500">{item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
