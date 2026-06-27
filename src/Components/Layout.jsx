import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-200">
      <Navbar />

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-5 pb-28">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
