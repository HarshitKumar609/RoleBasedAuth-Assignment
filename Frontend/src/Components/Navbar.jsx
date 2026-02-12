import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaCog,
  FaInfoCircle,
  FaSignOutAlt,
  FaBox,
} from "react-icons/fa";
import AuthContext from "../Context/AuthContext/AuthContext";

const navItems = {
  user: [
    { name: "Home", icon: <FaHome />, path: "/" },
    { name: "Add", icon: <FaBox />, path: "/add-product" },
    { name: "My Products", icon: <FaInfoCircle />, path: "/my-products" },
  ],
  admin: [
    { name: "Home", icon: <FaHome />, path: "/" },
    { name: "Pending", icon: <FaCog />, path: "/admin/pending-products" },
    {
      name: "Approved",
      icon: <FaInfoCircle />,
      path: "/admin/approved-products",
    },
  ],
};

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) return null;

  const items = navItems[user.role] || [];

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <nav className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-2xl bg-black px-4 py-3 shadow-2xl">
      {/* Nav Items */}
      <div className="flex items-center gap-2">
        {items.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200
              ${
                isActive
                  ? "bg-white text-black"
                  : "text-gray-400 hover:bg-neutral-800 hover:text-white"
              }`
            }
          >
            <span className="text-base">{item.icon}</span>
            <span className="hidden sm:block">{item.name}</span>
          </NavLink>
        ))}
      </div>

      {/* User section */}
      <div className="flex items-center gap-3 border-l border-neutral-700 pl-3">
        <span className="max-w-30 truncate text-xs text-gray-300">
          @{user.userName}
        </span>
        <button
          onClick={handleLogout}
          className="text-gray-300 transition hover:text-red-400"
          title="Logout"
        >
          <FaSignOutAlt />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
