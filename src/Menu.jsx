import React, { useContext } from 'react';
import OrderContext from './OrderContext';
import { Button, ButtonGroup } from 'react-bootstrap';

export default function Menu() {
  const { orders, setOrders } = useContext(OrderContext);
  // pull orders state + setOrders function from OrderContext
  // now we can read orders and add new dishes

  const dishes = ["Burger", "Pizza", "Salad"]; // define our menu dishes in an array

  function addToOrder(dish) { // when a dish is clicked, add it to the end of orders array
    setOrders([...orders, dish]); // [...orders, dish] creates a new array with existing items + new dish
  }

  return (
    <div>
      <h2>Menu</h2>
      <ButtonGroup vertical className="w-100">
        {dishes.map((dish, index) => (
          <Button 
            key={index} 
            variant="primary" 
            className="mb-2"
            onClick={() => addToOrder(dish)}
          >
            {dish}
          </Button>
        ))}
      </ButtonGroup>
    </div>
  );
}

// <ButtonGroup vertical> → stacks buttons vertically, full width.
//.mb-2 → adds margin-bottom so buttons aren’t stuck together.
//onClick={() => addToOrder(dish)} → adds that dish to orders when clicked.
//key={index} → React needs a unique key for list items.