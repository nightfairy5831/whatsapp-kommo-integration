"use client";

import React from "react";
import { SearchIcon, BellIcon, MenuIcon } from "./Icons";

interface DashboardHeaderProps {
  title: string;
  onMenuToggle: () => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  title,
  onMenuToggle,
}) => {
  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-30">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Left side */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 -ml-2 rounded-lg text-navy-300 hover:text-navy-500 hover:bg-gray-100 transition-colors"
            onClick={onMenuToggle}
            aria-label="Toggle sidebar"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          {/* Page title */}
          <h1 className="text-lg sm:text-xl font-semibold text-navy-500">
            {title}
          </h1>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search bar */}
          <div className="hidden sm:flex items-center bg-gray-50 rounded-lg border border-gray-200 px-3 py-2 focus-within:ring-2 focus-within:ring-whatsapp/30 focus-within:border-whatsapp transition-all">
            <SearchIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent border-none outline-none text-sm text-navy-500 placeholder-gray-400 ml-2 w-40 lg:w-56"
            />
          </div>

          {/* Mobile search button */}
          <button
            type="button"
            className="sm:hidden p-2 rounded-lg text-navy-300 hover:text-navy-500 hover:bg-gray-100 transition-colors"
            aria-label="Search"
          >
            <SearchIcon className="w-5 h-5" />
          </button>

          {/* Notification bell */}
          <button
            type="button"
            className="relative p-2 rounded-lg text-navy-300 hover:text-navy-500 hover:bg-gray-100 transition-colors"
            aria-label="Notifications"
          >
            <BellIcon className="w-5 h-5" />
            {/* Red dot badge */}
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
          </button>

          {/* User avatar */}
          <button
            type="button"
            className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="User menu"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-whatsapp to-whatsapp-dark flex items-center justify-center">
              <span className="text-white text-xs font-bold">WH</span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
