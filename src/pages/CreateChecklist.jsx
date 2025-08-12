import React, { useState } from "react";
import { createChecklist } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function CreateChecklist() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createChecklist(name);
      navigate('/checklists');
    } catch (err) {
      console.error(err);
      alert('Gagal membuat checklist');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Create Checklist</h1>
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow w-full sm:w-1/2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Checklist name" className="w-full border p-2 rounded mb-3" />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Create</button>
      </form>
    </div>
  );
}