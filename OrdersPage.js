
import { useEffect, useState } from "react";

export default function OrdersPage(){
  const [orders,setOrders]=useState([]);
  useEffect(()=>{
    fetch(`${process.env.REACT_APP_API_URL}/api/orders`)
      .then(r=>r.json()).then(setOrders);
  },[]);

  return (
    <div>
      <h2>Orders</h2>
      {orders.map(o=>(
        <div key={o._id}>
          {o.orderNumber} - {o.status}
        </div>
      ))}
    </div>
  );
}
