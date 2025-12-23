import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import AuthForm from "./components/AuthForm";
import SearchCards from "./components/SearchCards";
import CollectionsPage from "./components/collections/CollectionsPage";
import CollectionDetail from "./components/collections/CollectionDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import CardVault from "./components/CardVault"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* home */}
          <Route path="/" element={<Navigate to="/search" replace />} />

          {/* public */}
          <Route path="/login" element={<AuthForm type="login" />} />
          <Route path="/register" element={<AuthForm type="register" />} />
          <Route path="/search" element={<SearchCards />} />
          <Route path="/card-vault" element={<CardVault />} />
          {/* protected  */}
          <Route
            path="/collections-page"
            element={
              <ProtectedRoute>
                <CollectionsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/collections/:id"
            element={
              <ProtectedRoute>
                <CollectionDetail />
              </ProtectedRoute>
            }
          />
        </Routes>
        <ToastContainer position="top-right" autoClose={3000} />
      </BrowserRouter>
    </AuthProvider>
  );
}
