import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getChecklistItemById,
  renameChecklistItem,
  updateChecklistItemStatus,
  deleteChecklistItem,
} from "../api/api";

export default function ItemDetail() {
  const { checklistId, itemId } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [name, setName] = useState("");

  const fetchItem = async () => {
    try {
      const res = await getChecklistItemById(checklistId, itemId);
      const data = res?.data?.data || res?.data || null;
      setItem(data);
      setName(data?.itemName || data?.name || "");
    } catch (err) {
      console.error(err);
      alert("Gagal ambil item");
    }
  };

  const handleRename = async (e) => {
    e.preventDefault();
    try {
      await renameChecklistItem(checklistId, itemId, name);
      fetchItem();
    } catch (err) {
      console.error(err);
      alert("Gagal rename");
    }
  };

  const toggleDone = async () => {
    try {
      await updateChecklistItemStatus(checklistId, itemId, { done: !item.done });
      fetchItem();
    } catch (err) {
      console.error(err);
      alert("Gagal update status");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Yakin mau hapus item ini?")) {
      await deleteChecklistItem(checklistId, itemId);
      navigate(`/checklist/${checklistId}`);
    }
  };

  if (!item) return <div className="p-4">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Item Detail</h1>
      <div className="bg-white p-4 rounded shadow w-full sm:w-1/2">
        <div className="mb-3">ID: {item.id}</div>
        <div className="mb-3">Name: {item.itemName || item.name}</div>
        <div className="mb-3">Status: {item.done ? "Done" : "Open"}</div>

        <form onSubmit={handleRename} className="mb-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-2 rounded mb-2"
          />
          <button className="bg-yellow-500 text-white px-3 py-1 rounded">
            Rename
          </button>
        </form>

        <div className="flex gap-2">
          <button
            className="bg-blue-500 text-white px-3 py-1 rounded"
            onClick={toggleDone}
          >
            {item.done ? "Undo" : "Mark Done"}
          </button>
          <button
            className="bg-red-500 text-white px-3 py-1 rounded"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
