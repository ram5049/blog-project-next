"use client";

import { useRouter } from "next/navigation";
import { useState, ChangeEvent } from "react";

/*import connectDB from "@/src/lib/dbConnect";
import { redirect } from "next/navigation";
import User from "@/src/modals/Users.js";
import bcrypt from "bcryptjs";*/

function RegisterComponent() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Dynamically update the specific object key using the input's name attribute
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  console.log(formData);

  async function handleSubmit() {
    try {
      const res = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formData: formData,
        }),
      });

      const response = await res.json();
      console.log(response.message);
      console.log(res.status);
      setStatus(response.message);
      if (res.status === 201) {
        router.push("/login");
      }
    } catch (error) {
      console.error("Request failed:", error);
    }
  }

  return (
    <div className="space-y-5">
      <p className="text-red-700">{status}</p>
      <div className="space-y-2">
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-900"
        >
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 bg-white transition-colors"
          placeholder="John Doe"
          required
          onChange={handleChange}
        />
      </div>
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-900"
        >
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 bg-white transition-colors"
          placeholder="you@example.com"
          required
          onChange={handleChange}
        />
      </div>
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-900"
        >
          Password
        </label>
        <input
          type="password"
          name="password"
          id="password"
          className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 bg-white transition-colors"
          placeholder="••••••••"
          required
          onChange={handleChange}
        />
      </div>
      <div className="space-y-2">
        <label
          htmlFor="confirm-password"
          className="block text-sm font-medium text-gray-900"
        >
          Confirm Password
        </label>
        <input
          type="password"
          name="confirmPassword"
          id="confirm-password"
          className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 bg-white transition-colors"
          placeholder="••••••••"
          required
          onChange={handleChange}
        />
      </div>
      <label className="flex items-start text-sm">
        <input
          type="checkbox"
          name="terms"
          className="w-4 h-4 border border-gray-300 rounded cursor-pointer mt-0.5"
          required
        />
        <span className="ml-2 text-gray-600">
          I agree to the{" "}
          <a href="#" className="text-gray-900 font-medium hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-gray-900 font-medium hover:underline">
            Privacy Policy
          </a>
        </span>
      </label>
      <button
        onClick={handleSubmit}
        className="w-full px-4 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors mt-6"
      >
        Register
      </button>
    </div>
  );
}

export default RegisterComponent;
