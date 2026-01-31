import React from 'react';
import MenuCard from '../components/MenuCard';

function Menu() {
  const menuItems = [
    {
      id: 1,
      name: 'Pasta Carbonara',
      description: 'Classic Italian pasta dish with eggs, cheese, pancetta, and black pepper.',
      price: 14.99,
      image: 'https://images.unsplash.com/photo-1607959199542-56a97058933c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90bzozfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 2,
      name: 'Grilled Salmon',
      description: 'Freshly grilled salmon fillet served with roasted vegetables and lemon butter sauce.',
      price: 19.99,
      image: 'https://images.unsplash.com/photo-1614533494608-d4d38811e159?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90bzozfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      id: 3,
      name: 'Vegetarian Pizza',
      description: 'Delicious pizza topped with fresh vegetables, mozzarella cheese, and tomato sauce.',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1544982575-13ba4637799a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90bzozfHx8fGVufDB8fHx8fA%3D%3D'
    }
  ];

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Menu</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Menu;