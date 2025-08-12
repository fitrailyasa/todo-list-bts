import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getChecklistItemById, renameChecklistItem } from "../api/api";

export default function EditItem() {
  const { id, itemId } = useParams();
  const [itemName, setItemName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await getChecklistItemById(id, itemId);
        const name = res?.data?.data?.itemName || res?.data?.data?.name || "";
        setItemName(name);
        if (inputRef.current) inputRef.current.focus();
      } catch (err) {
        console.error(err);
        alert("Gagal memuat data item");
      }
    };
    fetchItem();
  }, [id, itemId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!itemName.trim()) {
      alert("Nama item tidak boleh kosong");
      return;
    }
    try {
      setLoading(true);
      await renameChecklistItem(id, itemId, itemName.trim());
      navigate(`/checklist/${id}`);
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan perubahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Item</h1>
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
          disabled={loading}
          className={`px-4 py-2 rounded text-white ${
            loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
