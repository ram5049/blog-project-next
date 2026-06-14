"use client";
import { useRouter } from "next/navigation";
import { useState, ChangeEvent } from "react";

function LoginComponent() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formData: formData,
        }),
      });

      const response = await res.json();

      setStatus(response.message);

      console.log("Response message ", response.message);
      console.log("Response status ", res.status);

      if (res.status === 200) {
        router.push("/home");
      }
    } catch (error) {
      console.error("Request failed:", error);
      setStatus("Error: " + (error as Error).message);
    }
  }

  return (
    <div className="space-y-5">
      <p className="text-red-700">{status}</p>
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
          onChange={handleChange}
        />
      </div>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center">
          <input
            type="checkbox"
            className="w-4 h-4 border border-gray-300 rounded cursor-pointer"
          />
          <span className="ml-2 text-gray-600">Remember me</span>
        </label>
        <a href="#" className="text-gray-900 hover:underline font-medium">
          Forgot password?
        </a>
      </div>
      <button
        onClick={handleSubmit}
        className="w-full px-4 py-2.5 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors mt-6"
      >
        Sign In
      </button>
    </div>
  );
}

export default LoginComponent;
