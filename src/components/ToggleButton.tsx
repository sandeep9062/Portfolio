"use client";

import { MdDarkMode, MdLightMode } from "react-icons/md";
import React from "react";
import { useTheme } from "@/components/ThemeContext";

const ToggleButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? (
        <MdLightMode className="w-5 h-5 text-accent" />
      ) : (
        <MdDarkMode className="w-5 h-5 text-muted" />
      )}
    </button>
  );
};

export default ToggleButton;
