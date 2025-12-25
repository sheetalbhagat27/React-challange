import React from "react";
import { NavLink } from "react-router";
import Product from "../pages/Product";

const Navbar = () => {
  return (
    <div className="h-screen w-64 bg-[#050814] text-gray-200 flex flex-col justify-between border-r border-white/5">
      {/* Top brand + user info */}
      <div>
        {/* Brand */}
        <div className="px-6 py-5 border-b border-white/5">
          <h1 className="text-xl font-semibold">Ecom</h1>
        </div>

        {/* Logged in box */}
        <div className="m-4 px-4 py-3 rounded-lg bg-white/5 text-xs">
          <p className="text-gray-400 mb-1">Logged in as:</p>
          <p className="font-medium text-sm">gg@gmail.com</p>
        </div>

        {/* Nav links */}
        <nav className="mt-4 space-y-1 px-2 text-sm">
          {/* Home */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              `w-full block text-left px-4 py-2 rounded-lg transition-colors ${
                isActive ? "bg-white/10" : "hover:bg-white/10"
              }`
            }
            end
          >
            Home
          </NavLink>

          {/* Products */}
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `w-full block text-left px-4 py-2 rounded-lg transition-colors ${
                isActive ? "bg-white/10" : "hover:bg-white/10"
              }`
            }
          >
            Products
          </NavLink>

          {/* Users */}
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `w-full block text-left px-4 py-2 rounded-lg transition-colors ${
                isActive ? "bg-white/10" : "hover:bg-white/10"
              }`
            }
          >
            Users 
          </NavLink>
        </nav>
      </div>

      {/* Bottom logout */}
      <div className="px-4 pb-6">
        <button className="w-full bg-white text-black text-sm font-medium py-2.5 rounded-md hover:bg-gray-200 transition-colors">
          Logout
        </button>
        <p className="mt-3 text-[11px] text-gray-500 text-center">
          © Ecom App
        </p>
      </div>
    </div>
  );
};

export default Navbar;
