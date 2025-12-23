import { useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function AuthForm({ type }) {
  // access login function from AuthContext
  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  // form state
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // handle form submission
  const submit = async (e) => {
    e.preventDefault();

    try {
      // payload based on form type login - register
      const payload = type === "register"
        ? {userName, email, password}
        : {email, password};

        // send auth request to backend
      const res = await API.post(`/auth/${type}`, payload);

      // save user + token in global auth context
      login(res.data.user, res.data.token);

      // redirect user after successful auth
      navigate("/search")
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>{type === "login" ? "Login" : "Register"}</h2>

      {type === "register" && (
        <input
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Username"
          required
        />
      )}

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />

      <button type="submit">
        {type === "login" ? "Login" : "Register"}
      </button>

      {type === "login" ? (
        <p>
          No account? <Link to="/register">Register</Link>
        </p>
      ) : (
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      )}
    </form>
  );
}