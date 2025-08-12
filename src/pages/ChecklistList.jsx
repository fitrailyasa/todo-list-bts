import React, { useEffect, useState, useCallback } from "react";
import { getChecklists, deleteChecklist } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function ChecklistList() {
  const [checklists, setChecklists] = useState([]);
  const navigate = useNavigate();

  const fetchData = useCallback(async () => {
    try {
      const res = await getChecklists();
      const data = Array.isArray(res?.data?.data) ? res.data.data : [];
      setChecklists(data);
    } catch (err) {
      console.error(err);
      alert("Gagal ambil daftar checklist");
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin mau hapus checklist ini?")) return;
    try {
      await deleteChecklist(id);
      await fetchData();
    } catch (err) {
      console.error(err);
      alert("Gagal menghapus checklist");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Checklists</h1>
        <button
          className="bg-green-500 text-white px-3 py-1 rounded"
          onClick={() => navigate("/create-checklist")}
        >
          + New
        </button>
      </div>

      {checklists.length === 0 ? (
        <p className="text-gray-500">Belum ada checklist</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {checklists.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded shadow bg-blue-50"
            >
              <h2 className="font-semibold text-lg">{c.name}</h2>
              <div className="mt-3 flex gap-2">
                <button
                  className="px-2 py-1 bg-blue-500 text-white rounded"
                  onClick={() => navigate(`/checklist/${c.id}`)}
                >
                  Detail
                </button>
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() => handleDelete(c.id)}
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
