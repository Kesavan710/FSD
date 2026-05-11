import { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:5000/products";

export default function App() {
  const [products, setProducts] = useState([]);
  const [name, setName]   = useState("");
  const [price, setPrice] = useState("");

  // Fetch all products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res  = await fetch(API);
    const data = await res.json();
    setProducts(data);
  };

  // Add new product
  const addProduct = async () => {
    if (!name || !price) return;
    await fetch(API, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ name, price: Number(price) }),
    });
    setName("");
    setPrice("");
    fetchProducts(); // refresh list
  };

  // Delete product
  const deleteProduct = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  return (
    <div className="container">
      <h1>Product List</h1>

      {/* Add Form */}
      <div className="form">
        <input
          placeholder="Product name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
        <button onClick={addProduct}>Add Product</button>
      </div>

      {/* Product List */}
      {products.map(p => (
        <div className="card" key={p._id}>
          <span><b>{p.name}</b> — ₹{p.price}</span>
          <button onClick={() => deleteProduct(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}