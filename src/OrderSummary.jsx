import React, { useContext } from 'react';
import OrderContext from './OrderContext';
import { ListGroup } from 'react-bootstrap';

export default function OrderSummary() {
  const { orders } = useContext(OrderContext);
  // pull orders array from context, we only need to read it here

  return (
    <div>
      <h2>Order Summary</h2>
      {orders.length === 0 ? (
        <p className="text-muted">(no items yet)</p>  // if orders array is empty, show a simple hint
      ) : (
        <ListGroup numbered>
          {orders.map((dish, index) => (
            <ListGroup.Item key={index}>{dish}</ListGroup.Item>  // loop through orders and show each dish as a numbered list item
          ))}
        </ListGroup>
      )}
    </div>
  );
}

//orders.length === 0 ? ... : ... → ternary check, show message if no orders.
//<ListGroup numbered> → Bootstrap numbered list.
//.text-muted → light grey text for empty state.