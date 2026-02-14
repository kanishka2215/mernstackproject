import { useState } from "react";
import axios from "axios";

export default function AdminRegister() {
  const [Username, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5006/api/admin/register", {
        Username,
        email,
        password,
      });
      alert("Admin registered successfully");
    } catch (err) {
      alert("Admin registration failed");
    }
  };

  return (
    <div className="container mt-5 col-md-5 card p-4">
      <h3 className="text-center mb-3">Admin Register</h3>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="UserName"
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn btn-dark w-100">Register</button>
      </form>
    </div>
  );
}
