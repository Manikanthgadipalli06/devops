import { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    alert(`Account created for ${form.username}`);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Username</label>

          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full p-2 border rounded-xl focus:outline-none focus:ring focus:border-blue-300"
            required
          />

        </div>

        <div className="mb-4">

          <label className="block mb-1 font-medium">Email</label>

          <input
            type="email"
            name="email"

            value={form.email}

            onChange={handleChange}

            className="w-full p-2 border rounded-xl focus:outline-none focus:ring focus:border-blue-300"

            required

          />

        </div>

        <div className="mb-4">

          <label className="block mb-1 font-medium">Password</label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-2 border rounded-xl focus:outline-none focus:ring focus:border-blue-300"
            required
          />

        </div>

        <div className="mb-4">

          <label className="block mb-1 font-medium">Confirm Password</label>

          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full p-2 border rounded-xl focus:outline-none focus:ring focus:border-blue-300"
            required
          />

        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-xl hover:bg-green-600"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
