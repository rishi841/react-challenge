import React, { useState } from "react";
import { Navigate, NavLink, Outlet } from "react-router-dom";

export const brands = ["Zudio", "Zara", "Louis Vuitton"];
export const categories = ["Mens", "Womens", "Kids"];
export const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₹1500", min: 0, max: 1500 },
  { label: "₹1500 - ₹5000", min: 1500, max: 5000 },
  { label: "Above ₹5000", min: 5000, max: Infinity },
];

const HomeLayout = () => {
  const handleLogOut=()=>{
    Navigate("/")
  }
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* Sidebar */}
      <aside className="flex flex-col bg-gray-900 w-60 p-6">
        <h1 className="text-xl font-semibold mb-10">Ecom</h1>
        <div className="mb-10 p-3 bg-gray-800 rounded-md">
          <p className="text-xs text-gray-400 mb-1">Logged in as:</p>
          <p className="text-sm font-medium">gg@gmail.com</p>
        </div>
        <nav className="flex flex-col gap-4 text-gray-300">
          <NavLink to="/home" className="hover:text-white" end>
            Home
          </NavLink>
          <NavLink to="/home/product" className="hover:text-white">
            Products
          </NavLink>
          <NavLink to={"/home/user"}>Users</NavLink>
        </nav>
        <div className="mt-auto">
          <button
             onClick={handleLogOut()}
           className="w-full py-2 bg-white text-black rounded-md font-semibold hover:bg-gray-300 transition">
            Logout
          </button>
          <p className="text-center text-gray-500 text-xs mt-4">© Ecom App</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {/* Filters */}
        <div className="flex gap-6 mb-8 bg-gray-800 p-4 rounded-md">
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="bg-transparent border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-white"
          >
            <option value="">All Brands</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-transparent border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-white"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={selectedPrice}
            onChange={(e) => setSelectedPrice(e.target.value)}
            className="bg-transparent border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-white"
          >
            {priceRanges.map(({ label }, i) => (
              <option key={i} value={label}>{label}</option>
            ))}
          </select>
        </div>

        {/* Outlet for nested routes */}
        <Outlet />
      </main>
    </div>
  );
};

export default HomeLayout;
