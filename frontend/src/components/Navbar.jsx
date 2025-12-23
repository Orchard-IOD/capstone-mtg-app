import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

// navbar component that exists on all pages
export default function Navbar() {
  const { user, logout } = useContext(AuthContext); // get user & logout from context
  const navigate = useNavigate();

  // handle user logout
  const handleLogout = () => {
    logout();
    toast.info("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>

      {/* always visible link */}
      <Link to="/search" style={{ marginRight: "1rem" }}>
        Search
      </Link>

      {/* only show Card Vault if user is logged in */}
      {user && (
        <Link to="/card-vault" style={{ marginRight: "1rem" }}>
          Card Vault
        </Link>
      )}
      
      {/* only show Collections if user is logged in */}
      {user && (
        <Link to="/collections-page" style={{ marginRight: "1rem" }}>
          Collections
        </Link>
      )}

      {/* show logout button if logged in, otherwise login link */}
      {user ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}
