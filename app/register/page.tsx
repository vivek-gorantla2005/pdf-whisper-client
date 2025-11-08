"use client";
import React, { useState } from "react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    // You can now call Clerk or your backend API here
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-black text-white">
      <div className="md:w-1/2 w-full h-64 md:h-screen">
        <img
          src="register.jpg"
          alt="Register Illustration"
          className="object-cover w-full h-full"
        />
      </div>

      {/* Right Section: Form */}
      <div className="md:w-1/2 w-full flex items-center justify-center p-8">
        <div className="max-w-md w-full space-y-6">
          <h2 className="text-3xl font-bold mb-4 text-center">Create Account</h2>
          <form onSubmit={()=>handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all p-3 rounded-xl font-semibold"
            >
              Register
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-indigo-400 hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
