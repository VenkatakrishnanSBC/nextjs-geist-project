export const menus = [
  {
    id: 'menu-1',
    restaurantId: 'rest-1',
    categories: [
      {
        id: 'cat-1',
        name: 'Antipasti',
        items: [
          { id: 'item-1', name: 'Bruschetta', price: 7.5, description: 'Grilled bread topped with fresh tomato, garlic, and basil.' },
          { id: 'item-2', name: 'Caprese Salad', price: 9, description: 'Fresh mozzarella, tomatoes, basil, and balsamic glaze.' }
        ]
      },
      {
        id: 'cat-2',
        name: 'Pasta',
        items: [
          { id: 'item-3', name: 'Spaghetti Carbonara', price: 14, description: 'Creamy sauce with pancetta, egg, parmesan, and black pepper.' },
          { id: 'item-4', name: 'Penne Arrabbiata', price: 12, description: 'Spicy tomato sauce with garlic and chili.' }
        ]
      }
    ]
  },
  {
    id: 'menu-2',
    restaurantId: 'rest-2',
    categories: [
      {
        id: 'cat-3',
        name: 'Appetizers',
        items: [
          { id: 'item-5', name: 'Spring Rolls', price: 6, description: 'Crispy rolls with vegetables served with sweet chili sauce.' },
          { id: 'item-6', name: 'Dumplings', price: 8, description: 'Steamed pork dumplings with soy dipping sauce.' }
        ]
      },
      {
        id: 'cat-4',
        name: 'Mains',
        items: [
          { id: 'item-7', name: 'Kung Pao Chicken', price: 13, description: 'Spicy stir-fry with peanuts, vegetables, and chili peppers.' },
          { id: 'item-8', name: 'Beef Chow Fun', price: 12.5, description: 'Wide rice noodles stir-fried with beef and vegetables.' }
        ]
      }
    ]
  },
  {
    id: 'menu-3',
    restaurantId: 'rest-3',
    categories: [
      {
        id: 'cat-5',
        name: 'Starters',
        items: [
          { id: 'item-9', name: 'Samosas', price: 5.5, description: 'Crispy pastries filled with spiced potatoes and peas.' },
          { id: 'item-10', name: 'Paneer Tikka', price: 9.5, description: 'Marinated paneer cubes grilled with onions and peppers.' }
        ]
      },
      {
        id: 'cat-6',
        name: 'Curries',
        items: [
          { id: 'item-11', name: 'Butter Chicken', price: 15, description: 'Rich tomato-based curry with tender chicken pieces.' },
          { id: 'item-12', name: 'Chana Masala', price: 11, description: 'Spiced chickpea curry simmered with tomatoes and herbs.' }
        ]
      }
    ]
  }
]
