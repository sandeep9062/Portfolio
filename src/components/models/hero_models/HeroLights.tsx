"use client";

import { useEffect, useState } from "react";

function getThemeColor(varName: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  return (
    getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim() || fallback
  );
}

const HeroLights = () => {
  const [primaryColor, setPrimaryColor] = useState(
    getThemeColor("--color-3d-light-primary", "#5eead4")
  );
  const [secondaryColor, setSecondaryColor] = useState(
    getThemeColor("--color-3d-light-secondary", "#fff")
  );

  useEffect(() => {
    const updateThemeColors = () => {
      setPrimaryColor(
        getThemeColor("--color-3d-light-primary", "#5eead4")
      );
      setSecondaryColor(
        getThemeColor("--color-3d-light-secondary", "#fff")
      );
    };

    updateThemeColors();

    const observer = new MutationObserver(updateThemeColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.5}
        color={primaryColor}
      />
      <directionalLight
        position={[-10, -10, -5]}
        intensity={0.2}
        color={secondaryColor}
      />
      <pointLight position={[0, 5, 0]} intensity={0.3} color={primaryColor} />
    </>
  );
};

export default HeroLights;