"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface User {
  authenticated: boolean;
  user: {
    name: string;
    email: string;
  };
}

function UserAvatarComponent() {
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/logout", {
        method: "POST",
      });

      const resData = await response.json();
      console.log(resData);

      if (response.ok) {
        setIsOpen(false); // Close dropdown menu
        setUserData(null); // Instantly wipe global state to swap navbar view
      }
    } catch (error) {
      console.error("Logout request failed:", error);
    }
  };

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("http://localhost:3000/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUserData(data);
        }
      } catch (err) {
        console.error("Auth check failed", err);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();

    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  console.log(userData);

  if (loading) return <nav className="p-4"></nav>;

  return (
    /* FIX 1: Added 'relative' so the absolute dropdown positioning anchors to this container */
    <div className="auth relative flex items-center gap-3" ref={dropdownRef}>
      {!userData?.authenticated ? (
        <>
          <Link
            className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            href="/login"
          >
            Login
          </Link>
          <span className="text-gray-300">|</span>
          <Link
            className="px-5 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer"
            href="/register"
          >
            Register
          </Link>
        </>
      ) : (
        <>
          {/* FIX 2: Added onClick to toggle layout view state on the interactive elements */}
          <div
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 rounded-lg text-white max-w-fit cursor-pointer select-none"
          >
            {/* Text block with user name on a new line */}
            <div className="flex flex-col text-sm font-medium leading-tight">
              <span className="text-slate-400">Hello,</span>
              <span className="text-black font-bold">
                {userData.user?.name}
              </span>
            </div>

            {/* Default Fake SVG Avatar */}
            <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center border border-slate-500 overflow-hidden shrink-0 transition-transform active:scale-95">
              <svg
                className="w-6 h-6 text-slate-300"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>

          {isOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-md shadow-lg py-1 border border-slate-200 z-50">
              <Link
                href="/profile"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Profile
              </Link>

              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Dashboard
              </Link>

              <Link
                href="/settings"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Settings
              </Link>

              <hr className="border-slate-200 my-1" />

              <button
                onClick={handleLogout} // FIX 3: Bound your handler function to clear the session context
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default UserAvatarComponent;
