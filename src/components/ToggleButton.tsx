"use client";

import { MdDarkMode, MdLightMode } from "react-icons/md";
import React, { useEffect, useState } from "react";

const ToggleButton = () => {
  // Default to dark mode (matches the default design). The stored preference
  // is read in an effect after hydration to avoid server/client mismatches.
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    setIsDark(stored === null ? true : stored === "dark");
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prevTheme) => !prevTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <MdLightMode className="w-5 h-5 text-accent" />
      ) : (
        <MdDarkMode className="w-5 h-5 text-muted" />
      )}
    </button>
  );
};

export default ToggleButton;
