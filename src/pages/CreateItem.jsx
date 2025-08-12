import React, { useState, useRef, useEffect } from "react";
import { createChecklistItem } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";

export default function CreateItem() {
  const { id } = useParams();
  const [itemName, setItemName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!itemName.trim()) {
      alert("Nama item tidak boleh kosong");
      return;
    }
    try {
      setLoading(true);
      await createChecklistItem(id, itemName.trim());
      navigate(`/checklist/${id}`);
    } catch (err) {
      console.error(err);
      alert("Gagal membuat item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Create Item</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow w-full sm:w-1/2"
      >
        <input
          ref={inputRef}
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          placeholder="Item name"
          className="w-full border p-2 rounded mb-3"
        />
        <button
          type="submit"
          className={`px-4 py-2 rounded text-white ${
            loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
          }`}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Item"}
        </button>
      </form>
    </div>
  );
}
