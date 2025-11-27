import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import OrderContext from './OrderContext';
import Menu from './Menu';
import OrderSummary from './OrderSummary';

export default function App() {
  const [orders, setOrders] = useState([]);
  // create a state called "orders", starting as empty array
  // setOrders is the function to update this array

  
     {/* 
        wrap everything inside OrderContext.Provider
        this allows any child component (Menu, OrderSummary) to access orders and setOrders
        via useContext(OrderContext)
      */}
  return (
    <OrderContext.Provider value={{ orders, setOrders }}>
      <div className="container mt-5"> {/* bootstrap container to center content + add top margin */}
        <h1 className="mb-4 text-center">Order App</h1>   {/* page heading with bottom margin + centered text */}
        <div className="row">
          <div className="col-md-6">
            <Menu />  {/* left side column (on medium screens and up) shows Menu component */}
          </div>
          <div className="col-md-6">
            <OrderSummary />   {/* right side column shows OrderSummary component */}
          </div>
        </div>
      </div>
    </OrderContext.Provider>
  );
}

//useState → store the current orders and update them
//OrderContext.Provider → share orders state to any child component so they can read or update it
//Menu → buttons to add dishes
//OrderSummary → show current orders
//Bootstrap container/row/col → make layout responsive + neat