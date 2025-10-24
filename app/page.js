"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", description: "" });
  const [editId, setEditId] = useState(null);

  // Fetch all items
  const loadItems = async () => {
    const res = await fetch("/api/items");
    const data = await res.json();
    if (data.success) setItems(data.data);
  };

  useEffect(() => {
    loadItems();
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editId ? "PUT" : "POST";
    const url = editId ? `/api/items/${editId}` : "/api/items";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ name: "", price: "", description: "" });
    setEditId(null);
    loadItems();
  };

  // Delete item
  const handleDelete = async (id) => {
    await fetch(`/api/items/${id}`, { method: "DELETE" });
    loadItems();
  };

  // Edit item
  const handleEdit = (item) => {
    setForm(item);
    setEditId(item._id);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🧾 Item Manager</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      {items.map((item) => (
        <div key={item._id} style={{ marginBottom: 10 }}>
          <b>{item.name}</b> - ₹{item.price} <br />
          <small>{item.description}</small> <br />
          <button onClick={() => handleEdit(item)}>Edit</button>
          <button onClick={() => handleDelete(item._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
