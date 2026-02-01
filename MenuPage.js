
import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";

export default function MenuPage(){
  const [q,setQ]=useState("");
  const debounced = useDebounce(q);
  const [items,setItems]=useState([]);

  useEffect(()=>{
    const url = debounced
      ? `${process.env.REACT_APP_API_URL}/api/menu/search?q=${debounced}`
      : `${process.env.REACT_APP_API_URL}/api/menu`;
    fetch(url).then(r=>r.json()).then(setItems);
  },[debounced]);

  return (
    <div>
      <h2>Menu</h2>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search..." />
      <ul>
        {items.map(i=>(
          <li key={i._id}>
            {i.name} - ${i.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
