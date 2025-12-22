// frontend/src/components/Navbar.jsx
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.info("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <Link to="/search" style={{ marginRight: "1rem" }}>
        Search
      </Link>

      {user && (
        <Link to="/card-vault" style={{ marginRight: "1rem" }}>
          Card Vault
        </Link>
      )}
      
      {user && (
        <Link to="/collections-page" style={{ marginRight: "1rem" }}>
          Collections
        </Link>
      )}

      {user ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}
