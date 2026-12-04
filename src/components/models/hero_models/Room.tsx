"use client";

import { useEffect, useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { EffectComposer, SelectiveBloom } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import type { ThreeElements } from "@react-three/fiber";

function getThemeColor(varName: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  return (
    getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim() || fallback
  );
}

export function Room(props: ThreeElements["group"]) {
  const { nodes: rawNodes, materials } = useGLTF("/models/optimized-room.glb");
  // ObjectMap types every node as Object3D; this GLB's nodes are all meshes.
  const nodes = rawNodes as Record<string, THREE.Mesh>;
  const screensRef = useRef<THREE.Mesh | null>(null);
  const matcapTexture = useTexture("/images/textures/3d-room-matcap-texture.png");

  const curtainMatRef = useRef(
    new THREE.MeshPhongMaterial({ color: "#d90429" })
  );
  const tableMatRef = useRef(
    new THREE.MeshPhongMaterial({ color: "#582f0e" })
  );
  const radiatorMatRef = useRef(
    new THREE.MeshPhongMaterial({ color: "#fff" })
  );
  const compMatRef = useRef(
    new THREE.MeshStandardMaterial({ color: "#fff" })
  );
  const pillowMatRef = useRef(
    new THREE.MeshPhongMaterial({ color: "#8338ec" })
  );
  const chairMatRef = useRef(
    new THREE.MeshPhongMaterial({ color: "#000" })
  );

  const bodyMaterial = new THREE.MeshPhongMaterial({
    map: matcapTexture,
  });

  useEffect(() => {
    const updateThemeColors = () => {
      curtainMatRef.current.color.set(
        getThemeColor("--color-3d-curtain", "#d90429")
      );
      tableMatRef.current.color.set(
        getThemeColor("--color-3d-table", "#582f0e")
      );
      radiatorMatRef.current.color.set(
        getThemeColor("--color-3d-radiator", "#fff")
      );
      compMatRef.current.color.set(
        getThemeColor("--color-3d-comp", "#fff")
      );
      pillowMatRef.current.color.set(
        getThemeColor("--color-3d-pillow", "#8338ec")
      );
      chairMatRef.current.color.set(
        getThemeColor("--color-3d-chair", "#000")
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
    <group {...props} dispose={null}>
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
        material={curtainMatRef.current}
      />
      <mesh geometry={nodes.body1_blinn1_0.geometry} material={bodyMaterial} />
      <mesh geometry={nodes.cabin_blinn1_0.geometry} material={tableMatRef.current} />
      <mesh
        geometry={nodes.chair_body_blinn1_0.geometry}
        material={chairMatRef.current}
      />
      <mesh geometry={nodes.comp_blinn1_0.geometry} material={compMatRef.current} />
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
        material={pillowMatRef.current}
      />
      <mesh
        geometry={nodes.polySurface53_blinn1_0.geometry}
        material={materials.blinn1}
      />
      <mesh
        geometry={nodes.radiator_blinn1_0.geometry}
        material={radiatorMatRef.current}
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
      <mesh geometry={nodes.table_blinn1_0.geometry} material={tableMatRef.current} />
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