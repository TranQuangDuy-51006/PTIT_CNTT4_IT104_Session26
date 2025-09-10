import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [user] = useState({
    email: "admin@gmail.com",
    password: "1",
    role: "admin",
  });

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      formData.email === user.email &&
      formData.password === user.password &&
      formData.role === user.role
    ) {
      localStorage.setItem("login", "true");
      navigate("/account");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <br />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
        />
        <br />
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="">--Chọn quyền--</option>
          <option value="admin">admin</option>
          <option value="user">user</option>
        </select>
        <br />
        <button type="submit">Đăng nhập</button>
      </form>
    </div>
  );
}
