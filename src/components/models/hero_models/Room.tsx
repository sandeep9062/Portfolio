"use client";

import { useMemo, useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { EffectComposer, SelectiveBloom } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import type { ThreeElements } from "@react-three/fiber";

const ROOM_COLORS = {
  dark: {
    curtain: "#d90429",
    table: "#582f0e",
    radiator: "#fff",
    comp: "#fff",
    pillow: "#8338ec",
    chair: "#000",
  },
  light: {
    curtain: "#d90429",
    table: "#582f0e",
    radiator: "#64748b",
    comp: "#64748b",
    pillow: "#8338ec",
    chair: "#475569",
  },
};

export function Room({ theme, ...rest }: ThreeElements["group"] & { theme: "dark" | "light" }) {
  const { nodes: rawNodes, materials } = useGLTF("/models/optimized-room.glb");
  const nodes = rawNodes as Record<string, THREE.Mesh>;
  const screensRef = useRef<THREE.Mesh | null>(null);
  const matcapTexture = useTexture("/images/textures/3d-room-matcap-texture.png");

  const c = ROOM_COLORS[theme];

  const curtainMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: c.curtain }),
    [c.curtain]
  );
  const tableMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: c.table }),
    [c.table]
  );
  const radiatorMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: c.radiator }),
    [c.radiator]
  );
  const compMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: c.comp }),
    [c.comp]
  );
  const pillowMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: c.pillow }),
    [c.pillow]
  );
  const chairMaterial = useMemo(
    () => new THREE.MeshPhongMaterial({ color: c.chair }),
    [c.chair]
  );

  const bodyMaterial = new THREE.MeshPhongMaterial({
    map: matcapTexture,
  });

  return (
    <group {...rest} dispose={null}>
      <EffectComposer>
        <SelectiveBloom
          selection={screensRef}
          intensity={1.5}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          blendFunction={BlendFunction.ADD}
        />
      </EffectComposer>
      <mesh
        geometry={nodes._________6_blinn1_0.geometry}
        material={curtainMaterial}
      />
      <mesh geometry={nodes.body1_blinn1_0.geometry} material={bodyMaterial} />
      <mesh geometry={nodes.cabin_blinn1_0.geometry} material={tableMaterial} />
      <mesh
        geometry={nodes.chair_body_blinn1_0.geometry}
        material={chairMaterial}
      />
      <mesh geometry={nodes.comp_blinn1_0.geometry} material={compMaterial} />
      <mesh
        ref={screensRef}
        geometry={nodes.emis_lambert1_0.geometry}
        material={materials.lambert1}
      />
      <mesh
        geometry={nodes.handls_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.keyboard_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.kovrik_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.lamp_bl_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.lamp_white_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.miuse_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.monitor2_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.monitor3_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.pCylinder5_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.pillows_blinn1_0.geometry}
        material={pillowMaterial}
      />
      <mesh
        geometry={nodes.polySurface53_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.radiator_blinn1_0.geometry}
        material={radiatorMaterial}
      />
      <mesh
        geometry={nodes.radiator_blinn1_0001.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.railing_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.red_bttns_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.red_vac_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.stylus_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh geometry={nodes.table_blinn1_0.geometry} material={tableMaterial} />
      <mesh
        geometry={nodes.tablet_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.triangle_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.vac_black_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.vacuum1_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.vacuumgrey_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.vires_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.window_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.window4_phong1_0.geometry}
        material={materials.phong1}
      />
    </group>
  );
}

useGLTF.preload("/models/optimized-room.glb");