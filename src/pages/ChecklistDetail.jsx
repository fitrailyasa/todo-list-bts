import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getChecklistItems,
  deleteChecklistItem,
  updateChecklistItemStatus,
} from "../api/api";

export default function ChecklistDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  const fetchItems = useCallback(async () => {
    try {
      const res = await getChecklistItems(id);
      const data = Array.isArray(res?.data?.data) ? res.data.data : [];
      setItems(data);
    } catch (err) {
      console.error(err);
      alert("Gagal ambil item checklist");
    }
  }, [id]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleDelete = async (itemId) => {
    if (!window.confirm("Yakin mau hapus item ini?")) return;
    try {
      await deleteChecklistItem(id, itemId);
      fetchItems();
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus item");
    }
  };

  const toggleStatus = async (item) => {
    try {
      await updateChecklistItemStatus(id, item.id);
      fetchItems();
    } catch (err) {
      console.error(err);
      alert("Gagal update status");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Checklist Detail</h1>
        <button
          className="bg-green-500 text-white px-3 py-1 rounded"
          onClick={() => navigate(`/checklist/${id}/create-item`)}
        >
          + Add Item
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-500">Belum ada item di checklist ini</p>
      ) : (
        <div className="space-y-3">
          {items.map((it) => (
            <div
              key={it.id}
              className="p-3 bg-white rounded shadow flex items-center"
            >
              <button
                className="text-xl mr-3"
                onClick={() => toggleStatus(it)}
                title={it.itemCompletionStatus ? "Uncheck" : "Check"}
              >
                {it.itemCompletionStatus ? "☑️" : "⬜"}
              </button>
              <div className="flex-1">
                <div
                  className={`font-semibold ${
                    it.itemCompletionStatus
                      ? "line-through text-gray-400"
                      : ""
                  }`}
                >
                  {it.itemName || it.name || "Untitled"}
                </div>
                <div className="text-sm text-gray-500">ID: {it.id}</div>
              </div>
              <div className="flex gap-2">
                <button
                  className="px-2 py-1 bg-yellow-500 text-white rounded"
                  onClick={() => navigate(`/checklist/${id}/item/${it.id}`)}
                >
                  Edit
                </button>
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() => handleDelete(it.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
