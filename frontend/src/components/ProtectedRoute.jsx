import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

// wrapper component that protects routes requiring authentication
export default function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext); // get current user from auth context

  // if no user is logged in, redirect to login page
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ message: "Please login first" }} // message for login page
      />
    );
  }

  // if authenticated show protected content
  return children;
}
