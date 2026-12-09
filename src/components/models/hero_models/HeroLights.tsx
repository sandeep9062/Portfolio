"use client";

import { useState } from "react";

const LIGHT_COLORS = {
  dark: {
    primary: "#5eead4",
    secondary: "#fff",
  },
  light: {
    primary: "#5eead4",
    secondary: "#1a1a2e",
  },
};

type HeroLightsProps = {
  theme: "dark" | "light";
};

const HeroLights = ({ theme }: HeroLightsProps) => {
  const [primaryColor, setPrimaryColor] = useState(
    LIGHT_COLORS[theme].primary
  );
  const [secondaryColor, setSecondaryColor] = useState(
    LIGHT_COLORS[theme].secondary
  );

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