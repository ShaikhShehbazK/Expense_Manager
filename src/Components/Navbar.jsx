import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaExchangeAlt,
  FaPlus,
  FaWallet,
  FaCog,
} from "react-icons/fa";

const Navbar = () => {
  const linkStyle = ({ isActive }) =>
    `flex flex-col items-center gap-0.5 py-1 text-xs transition-all duration-200 ${
      isActive
        ? "text-blue-600 dark:text-blue-400 font-semibold"
        : "text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400"
    }`;

  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-100 dark:border-gray-700 sticky top-0 z-40 transition-colors duration-200">
        <div className="max-w-2xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">Expense Manager</h1>
          <span className="text-sm text-gray-500 dark:text-gray-400 hidden sm:inline">
            Track Your Expenses
          </span>
        </div>
      </header>

      <nav className="fixed bottom-0 inset-x-0 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 shadow-lg z-50 transition-colors duration-200">
        <div className="max-w-2xl mx-auto px-4">
          <div className="relative grid grid-cols-5 items-center h-14">
            <NavLink to="/" end className={linkStyle}>
              <FaHome size={20} />
              <span>Home</span>
            </NavLink>

            <NavLink to="/transaction" className={linkStyle}>
              <FaExchangeAlt size={20} />
              <span>Transactions</span>
            </NavLink>

            <div aria-hidden="true" />

            <NavLink to="/budget" className={linkStyle}>
              <FaWallet size={20} />
              <span>Budget</span>
            </NavLink>

            <NavLink to="/setting" className={linkStyle}>
              <FaCog size={20} />
              <span>Settings</span>
            </NavLink>

            <NavLink
              to="/add-transaction"
              className={({ isActive }) =>
                `absolute left-1/2 -translate-x-1/2 -top-5 flex items-center justify-center w-14 h-14 rounded-full bg-blue-600 text-white shadow-sm border-4 border-white dark:border-gray-800 transition-transform duration-200 ${
                  isActive ? "scale-105" : "hover:scale-105"
                }`
              }
            >
              <FaPlus size={20} />
            </NavLink>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
