import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Cards from "./pages/Cards"
import Collections from "./pages/Collections"
import CollectionDetail from "./pages/CollectionDetail"

export default function App() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cards" element={<Cards />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/collections/:collectionId" element={<CollectionDetail />} />
      {/* Protected cards page will go here later */}
    </Routes>
  );
}
