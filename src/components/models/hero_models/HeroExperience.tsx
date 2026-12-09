"use client";

import { useEffect, useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMediaQuery } from "react-responsive";
import { Suspense } from "react";

import { useTheme } from "@/components/ThemeContext";
import { Room } from "./Room";
import HeroLights from "./HeroLights";
import Particles from "./Particles";

const AMBIENT_COLORS = {
  dark: "#1a1a40",
  light: "#4a4a4a",
};

const HeroExperience = () => {
  const { theme } = useTheme();
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  const [ambientColor, setAmbientColor] = useState(
    AMBIENT_COLORS[theme]
  );

  useEffect(() => {
    setAmbientColor(AMBIENT_COLORS[theme]);
  }, [theme]);

  return (
    <Canvas key={theme} camera={{ position: [0, 0, 15], fov: 45 }}>
      <ambientLight intensity={0.2} color={ambientColor} />
      <OrbitControls
        enablePan={false}
        enableZoom={!isTablet}
        maxDistance={20}
        minDistance={5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
      />

      <Suspense fallback={null}>
        <HeroLights theme={theme} />
        <Particles count={100} />
        <group
          scale={isMobile ? 0.7 : 1}
          position={[0, -3.5, 0]}
          rotation={[0, -Math.PI / 4, 0]}
        >
          <Room theme={theme} />
        </group>
      </Suspense>
    </Canvas>
  );
};

export default HeroExperience;