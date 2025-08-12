import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChecklistList from "./pages/ChecklistList";
import ChecklistDetail from "./pages/ChecklistDetail";
import CreateChecklist from "./pages/CreateChecklist";
import CreateItem from "./pages/CreateItem";
import EditItem from "./pages/EditItem";
import ItemDetail from "./pages/ItemDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checklists" element={<ChecklistList />} />
        <Route path="/create-checklist" element={<CreateChecklist />} />
        <Route path="/checklist/:id" element={<ChecklistDetail />} />
        <Route path="/checklist/:id/create-item" element={<CreateItem />} />
        <Route path="/checklist/:id/item/:itemId" element={<EditItem />} />
        <Route path="/checklist/:id/item/:itemId" element={<ItemDetail />} />
      </Routes>
    </Router>
  );
}
