"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Shield, Sparkles, RefreshCw, Cpu, Layers } from "lucide-react";

export type MaterialPreset = "copper" | "aluminum" | "steel" | "polymer" | "glass";

interface MaterialConfig {
  name: string;
  label: string;
  color: number;
  roughness: number;
  metalness: number;
  transmission?: number;
  ior?: number;
  description: string;
  chemicalAssay: string;
}

const MATERIAL_PRESETS: Record<MaterialPreset, MaterialConfig> = {
  copper: {
    name: "Copper Millberry",
    label: "Refined Copper",
    color: 0xc86d51,
    roughness: 0.22,
    metalness: 0.96,
    description: "99.98% pure electrolytic copper crystal lattice",
    chemicalAssay: "Cu 99.98% | Fe 0.002% | O2 < 10 ppm",
  },
  aluminum: {
    name: "Aluminium 6063",
    label: "Aerospace Aluminium",
    color: 0xd8dce3,
    roughness: 0.32,
    metalness: 0.92,
    description: "Post-industrial extrusion matrix, cold-rolled",
    chemicalAssay: "Al 98.9% | Mg 0.52% | Si 0.45%",
  },
  steel: {
    name: "Cold Stainless 316",
    label: "Austenitic Steel",
    color: 0x5e6a77,
    roughness: 0.18,
    metalness: 0.88,
    description: "Marine-grade chromium-nickel secondary alloy",
    chemicalAssay: "Fe 68% | Cr 18% | Ni 12% | Mo 2.5%",
  },
  polymer: {
    name: "rPET Flake Matrix",
    label: "Recycled Polymer",
    color: 0x00e5b9,
    roughness: 0.45,
    metalness: 0.1,
    description: "Optical sort IV 0.76 dl/g bottle-to-bottle pellet",
    chemicalAssay: "C10H8O4 (Polyethylene Terephthalate)",
  },
  glass: {
    name: "Flint Cullet Silica",
    label: "Fused Technical Glass",
    color: 0x98b8c2,
    roughness: 0.12,
    metalness: 0.15,
    description: "Low-iron furnace cullet with refractive clarity",
    chemicalAssay: "SiO2 72.5% | Na2O 13.8% | CaO 9.2%",
  },
};

export const MaterialMonolithCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeMaterial, setActiveMaterial] = useState<MaterialPreset>("copper");
  const [isWebGLSupported, setIsWebGLSupported] = useState<boolean>(true);
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.004);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setIsWebGLSupported(false);
        return;
      }
    } catch {
      setIsWebGLSupported(false);
      return;
    }

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    scene.background = null;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 550;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    container.appendChild(renderer.domElement);

    // Studio Lighting for Materials
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x90b0d0, 1.2);
    fillLight.position.set(-4, -2, -3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xc86d51, 3.5, 10);
    rimLight.position.set(0, -3, 3);
    scene.add(rimLight);

    // Create the R³ Sculptural Monolith
    // A segmented, bevelled cube with orbital material satellites representing the 3 Rs
    const group = new THREE.Group();

    // Primary Core: Rounded Chamfer Cube
    const cubeGeo = new THREE.BoxGeometry(2.1, 2.1, 2.1, 4, 4, 4);
    const initialConfig = MATERIAL_PRESETS[activeMaterial];

    const mainMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(initialConfig.color),
      roughness: initialConfig.roughness,
      metalness: initialConfig.metalness,
      wireframe: false,
    });

    const cubeMesh = new THREE.Mesh(cubeGeo, mainMaterial);
    group.add(cubeMesh);

    // Wireframe Lattice Cage (Demonstrating structural purity & material grading)
    const wireGeo = new THREE.BoxGeometry(2.35, 2.35, 2.35);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // Three Circular Ring Satellites (Reduce · Reuse · Recycle)
    const ringGeo = new THREE.TorusGeometry(1.9, 0.025, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x98a2b3,
      metalness: 0.9,
      roughness: 0.2,
    });

    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 3;
    group.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI / 4;
    group.add(ring2);

    const ring3 = new THREE.Mesh(ringGeo, ringMat);
    ring3.rotation.z = Math.PI / 6;
    group.add(ring3);

    scene.add(group);

    // Subtle pointer interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotationY = mouseX * 0.45;
      targetRotationX = -mouseY * 0.35;
    };

    window.addEventListener("pointermove", onPointerMove);

    // Render Loop with Delta Timing
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      // Continuous slow rotation
      group.rotation.y += delta * 0.35;
      group.rotation.x += delta * 0.15;

      // Smooth dampening towards pointer position
      group.rotation.y += (targetRotationY - (group.rotation.y % (Math.PI * 2))) * 0.04;
      group.rotation.x += (targetRotationX - (group.rotation.x % (Math.PI * 2))) * 0.04;

      // Rotate circular rings independently
      ring1.rotation.z += delta * 0.4;
      ring2.rotation.x += delta * 0.3;
      ring3.rotation.y += delta * 0.25;

      renderer.render(scene, camera);
    };

    animate();

    // Responsive Resize Listener
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener("resize", handleResize);

    // Save references to update material dynamically
    (container as any).__threeUpdateMaterial = (presetKey: MaterialPreset) => {
      const conf = MATERIAL_PRESETS[presetKey];
      mainMaterial.color.setHex(conf.color);
      mainMaterial.roughness = conf.roughness;
      mainMaterial.metalness = conf.metalness;
      rimLight.color.setHex(conf.color);
    };

    // Cleanup WebGL resources on unmount
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      cubeGeo.dispose();
      wireGeo.dispose();
      ringGeo.dispose();
      mainMaterial.dispose();
      wireMat.dispose();
      ringMat.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleSelectMaterial = (key: MaterialPreset) => {
    setActiveMaterial(key);
    if (containerRef.current && (containerRef.current as any).__threeUpdateMaterial) {
      (containerRef.current as any).__threeUpdateMaterial(key);
    }
  };

  const currentPreset = MATERIAL_PRESETS[activeMaterial];

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center select-none">
      {/* 3D WebGL Canvas Viewport */}
      {isWebGLSupported ? (
        <div
          ref={containerRef}
          className="relative w-full h-[460px] md:h-[540px] flex items-center justify-center cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        />
      ) : (
        /* High-Craft Fallback for Non-WebGL Devices */
        <div className="w-full h-[460px] flex flex-col items-center justify-center border border-white/10 bg-obsidian-900/60 p-8 text-center rounded-lg">
          <div className="w-28 h-28 border-2 border-copper-500/80 rounded-lg flex items-center justify-center mb-6 bg-obsidian-850 shadow-2xl">
            <span className="font-mono text-5xl font-black text-white">R³</span>
          </div>
          <span className="font-mono text-xs text-copper-400 uppercase tracking-widest mb-1">
            Circular Monolith
          </span>
          <h3 className="text-xl font-bold text-white mb-2">{currentPreset.name}</h3>
          <p className="text-sm text-white/60 max-w-sm">{currentPreset.description}</p>
        </div>
      )}

      {/* Floating HUD: Material Spec & Switcher */}
      <div className="relative z-10 w-full max-w-xl px-4 mt-2">
        {/* Technical Material Badge */}
        <div className="flex items-center justify-between p-3.5 mb-3 bg-obsidian-900/90 border border-white/10 backdrop-blur-md rounded-md shadow-2xl">
          <div className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full border border-white/30 shrink-0 shadow-sm"
              style={{
                backgroundColor: `#${currentPreset.color.toString(16).padStart(6, "0")}`,
              }}
            />
            <div className="flex flex-col">
              <span className="font-mono text-xs font-semibold text-white tracking-tight">
                {currentPreset.name}
              </span>
              <span className="font-mono text-[11px] text-white/50 tracking-wide">
                {currentPreset.chemicalAssay}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-copper-400 bg-copper-500/10 border border-copper-500/20 px-2 py-0.5 rounded">
            <Shield className="w-3 h-3" />
            <span>LAB ASSAYED</span>
          </div>
        </div>

        {/* Material Preset Selector Switcher */}
        <div className="grid grid-cols-5 gap-1.5 p-1.5 bg-obsidian-950/80 border border-white/10 rounded-md">
          {(Object.keys(MATERIAL_PRESETS) as MaterialPreset[]).map((key) => {
            const item = MATERIAL_PRESETS[key];
            const isActive = activeMaterial === key;
            return (
              <button
                key={key}
                onClick={() => handleSelectMaterial(key)}
                className={`flex flex-col items-center py-2 px-1 rounded transition-all text-center ${
                  isActive
                    ? "bg-white/15 border border-white/20 text-white shadow-sm"
                    : "text-white/40 hover:text-white hover:bg-white/5"
                }`}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full mb-1"
                  style={{
                    backgroundColor: `#${item.color.toString(16).padStart(6, "0")}`,
                  }}
                />
                <span className="font-mono text-[10px] font-medium tracking-tight truncate w-full">
                  {item.label.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
