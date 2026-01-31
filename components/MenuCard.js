import React from 'react';

function MenuCard({ item }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 ease-in-out">
      <img src={item.image} alt={item.name} className="w-full h-48 object-cover rounded-t-lg" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
        <p className="text-gray-600 text-sm mt-2">{item.description}</p>
        <p className="text-indigo-600 font-bold mt-2">${item.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default MenuCard;