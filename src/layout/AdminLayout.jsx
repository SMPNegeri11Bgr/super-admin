import React, { useState } from "react";
import { FaBars, FaUser, FaCog, FaHome } from "react-icons/fa";

const AdminLayout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true); // state untuk collapse

  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <div
        className={`bg-gray-900 text-white p-5 transition-all duration-300
          ${isOpen ? "w-64" : "w-20"}`}
      >
        {/* Tombol Collapse */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white mb-6"
        >
          <FaBars size={24} />
        </button>

        {/* Menu */}
        <ul className="space-y-4">

          <li className="flex items-center gap-3 hover:text-blue-400 cursor-pointer">
            <FaHome size={20} />
            {isOpen && <span>Dashboard</span>}
          </li>

          <li className="flex items-center gap-3 hover:text-blue-400 cursor-pointer">
            <FaUser size={20} />
            {isOpen && <span>Data Pengguna</span>}
          </li>

          <li className="flex items-center gap-3 hover:text-blue-400 cursor-pointer">
            <FaCog size={20} />
            {isOpen && <span>Settings</span>}
          </li>

        </ul>
      </div>

      {/* KONTEN */}
      <div className="flex-1 p-10 bg-gray-100">
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;