"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { Shield, Sparkles, Layers, RefreshCw, Eye, ArrowUpRight, Compass } from "lucide-react";

export type SpecimenId = "copper" | "aluminum" | "steel" | "polymer" | "glass" | "fibre";

export interface SpecimenData {
  id: SpecimenId;
  name: string;
  category: string;
  gradeCode: string;
  isriStandard: string;
  assaySummary: string;
  purity: number;
  carbonAbatement: string;
  description: string;
  benchmarkPrice: string;
  colorHex: string;
  meshPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export const SPECIMEN_ARCHIVE: Record<SpecimenId, SpecimenData> = {
  copper: {
    id: "copper",
    name: "Electrolytic Copper Bar",
    category: "Non-Ferrous Metals",
    gradeCode: "CU-ETP 99.98%",
    isriStandard: "ISRI Barley / Berry",
    assaySummary: "Cu 99.98% · Fe 0.002% · O₂ < 10 ppm",
    purity: 99.98,
    carbonAbatement: "4.8 MT CO₂/MT",
    description: "Electrolytically refined cathode billet with longitudinal grain alignment and high thermal conductivity.",
    benchmarkPrice: "$8,950 / MT",
    colorHex: "#D97253",
    meshPosition: [-1.4, 0.45, 0.25],
    cameraTarget: [-1.4, 0.45, 0.25],
  },
  aluminum: {
    id: "aluminum",
    name: "Aerospace Aluminium 6063",
    category: "Non-Ferrous Metals",
    gradeCode: "AL-6063-T6",
    isriStandard: "ISRI Taste Clean",
    assaySummary: "Al 98.9% · Mg 0.52% · Si 0.45%",
    purity: 98.9,
    carbonAbatement: "8.2 MT CO₂/MT",
    description: "Machined extrusion section with precision face-milled micro-grooves and high strength-to-weight ratio.",
    benchmarkPrice: "$2,250 / MT",
    colorHex: "#DEE2E8",
    meshPosition: [0, 0.85, -0.3],
    cameraTarget: [0, 0.85, -0.3],
  },
  steel: {
    id: "steel",
    name: "Austenitic Stainless 316",
    category: "Ferrous Metals",
    gradeCode: "AISI 316L / 1.4404",
    isriStandard: "ISRI 316 Solids",
    assaySummary: "Fe 68% · Cr 18% · Ni 12% · Mo 2.5%",
    purity: 98.5,
    carbonAbatement: "2.1 MT CO₂/MT",
    description: "Laser-cut cellular structural plate with corrosion-resistant molybdenum alloy matrix and anisotropic finish.",
    benchmarkPrice: "$1,650 / MT",
    colorHex: "#8A96A6",
    meshPosition: [1.4, 0.45, 0.25],
    cameraTarget: [1.4, 0.45, 0.25],
  },
  polymer: {
    id: "polymer",
    name: "Optical rPET Polymer",
    category: "Polymers & Resins",
    gradeCode: "IV 0.76 dl/g Flake",
    isriStandard: "ISRI Post-Consumer PET",
    assaySummary: "Intrinsic Viscosity 0.76 dl/g · PVC < 25 ppm",
    purity: 99.4,
    carbonAbatement: "1.7 MT CO₂/MT",
    description: "Hot-washed optical sort crystalline polymer block exhibiting volumetric refraction and post-consumer flow lines.",
    benchmarkPrice: "$1,120 / MT",
    colorHex: "#0FD3A6",
    meshPosition: [-1.2, -0.75, -0.2],
    cameraTarget: [-1.2, -0.75, -0.2],
  },
  glass: {
    id: "glass",
    name: "Low-Iron Float Glass Pane",
    category: "Glass Cullet",
    gradeCode: "Flint Silica Cullet",
    isriStandard: "ISRI Clean Container/Flat",
    assaySummary: "SiO₂ 72.5% · Na₂O 13.8% · Fe₂O₃ < 0.015%",
    purity: 99.2,
    carbonAbatement: "0.6 MT CO₂/MT",
    description: "High-transparency low-iron architectural glass specimen with polished beveled facets and internal refraction.",
    benchmarkPrice: "$145 / MT",
    colorHex: "#EFF6F8",
    meshPosition: [0, -0.85, 0.4],
    cameraTarget: [0, -0.85, 0.4],
  },
  fibre: {
    id: "fibre",
    name: "Compressed Kraft Cellulose",
    category: "Paper & Pulp",
    gradeCode: "OCC Grade 11",
    isriStandard: "ISRI Grade 11 Baled",
    assaySummary: "Cellulose 88% · Lignin 7% · Moisture 8.5%",
    purity: 98.0,
    carbonAbatement: "1.1 MT CO₂/MT",
    description: "High-density secondary fibre block showing calendered laminar compaction and organic tactile grain.",
    benchmarkPrice: "$175 / MT",
    colorHex: "#C4B498",
    meshPosition: [1.2, -0.75, -0.2],
    cameraTarget: [1.2, -0.75, -0.2],
  },
};

interface MaterialAtlasCanvasProps {
  activeView?: "overview" | SpecimenId;
  onSelectSpecimen?: (id: SpecimenId) => void;
  className?: string;
  scrollProgress?: number;
}

export const MaterialAtlasCanvas: React.FC<MaterialAtlasCanvasProps> = ({
  activeView = "overview",
  onSelectSpecimen,
  className = "",
  scrollProgress = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<SpecimenId>("copper");
  const [isWebGLSupported, setIsWebGLSupported] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<"assembly" | "inspection" | "exploded">("assembly");

  // Keep a mutable ref for callbacks from Three.js render loop
  const internalStateRef = useRef({
    targetFocus: new THREE.Vector3(0, 0, 0),
    cameraPos: new THREE.Vector3(0, 0, 5.8),
    targetCameraPos: new THREE.Vector3(0, 0, 5.8),
    explosionFactor: 0,
    targetExplosionFactor: 0,
    pointerX: 0,
    pointerY: 0,
    selectedId: "copper" as SpecimenId,
    mode: "assembly" as "assembly" | "inspection" | "exploded",
  });

  const handleSpecimenClick = useCallback(
    (id: SpecimenId) => {
      setSelectedId(id);
      internalStateRef.current.selectedId = id;
      onSelectSpecimen?.(id);

      const spec = SPECIMEN_ARCHIVE[id];
      if (spec) {
        internalStateRef.current.targetFocus.set(spec.cameraTarget[0], spec.cameraTarget[1], spec.cameraTarget[2]);
        internalStateRef.current.targetCameraPos.set(
          spec.cameraTarget[0] * 0.4,
          spec.cameraTarget[1] * 0.4,
          3.6
        );
      }
    },
    [onSelectSpecimen]
  );

  const resetToOverview = useCallback(() => {
    internalStateRef.current.targetFocus.set(0, 0, 0);
    internalStateRef.current.targetCameraPos.set(0, 0, 5.8);
    setViewMode("assembly");
    internalStateRef.current.mode = "assembly";
    internalStateRef.current.targetExplosionFactor = 0;
  }, []);

  const toggleExploded = useCallback(() => {
    const next = viewMode === "exploded" ? "assembly" : "exploded";
    setViewMode(next);
    internalStateRef.current.mode = next;
    internalStateRef.current.targetExplosionFactor = next === "exploded" ? 1.0 : 0.0;
  }, [viewMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Verify WebGL availability
    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (!gl) {
        setIsWebGLSupported(false);
        return;
      }
    } catch {
      setIsWebGLSupported(false);
      return;
    }

    // 2. Procedural PBR Texture Generator (In-memory, zero network asset dependencies)
    const createProceduralTextures = () => {
      // Linear brushed metal bump map
      const brushCanvas = document.createElement("canvas");
      brushCanvas.width = 512;
      brushCanvas.height = 512;
      const bCtx = brushCanvas.getContext("2d")!;
      bCtx.fillStyle = "#808080";
      bCtx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y++) {
        const val = Math.floor(128 + (Math.random() - 0.5) * 60);
        bCtx.fillStyle = `rgb(${val}, ${val}, ${val})`;
        bCtx.fillRect(0, y, 512, 1);
      }
      const brushedTexture = new THREE.CanvasTexture(brushCanvas);
      brushedTexture.wrapS = THREE.RepeatWrapping;
      brushedTexture.wrapT = THREE.RepeatWrapping;
      brushedTexture.repeat.set(2, 4);

      // Milled aluminium cross-hatch texture
      const millCanvas = document.createElement("canvas");
      millCanvas.width = 512;
      millCanvas.height = 512;
      const mCtx = millCanvas.getContext("2d")!;
      mCtx.fillStyle = "#808080";
      mCtx.fillRect(0, 0, 512, 512);
      mCtx.strokeStyle = "rgba(220, 220, 220, 0.4)";
      mCtx.lineWidth = 1.5;
      for (let i = -512; i < 1024; i += 12) {
        mCtx.beginPath();
        mCtx.moveTo(i, 0);
        mCtx.lineTo(i + 512, 512);
        mCtx.stroke();
        mCtx.beginPath();
        mCtx.moveTo(i, 512);
        mCtx.lineTo(i + 512, 0);
        mCtx.stroke();
      }
      const milledTexture = new THREE.CanvasTexture(millCanvas);
      milledTexture.wrapS = THREE.RepeatWrapping;
      milledTexture.wrapT = THREE.RepeatWrapping;
      milledTexture.repeat.set(3, 3);

      // Fibrous paper organic texture
      const fibreCanvas = document.createElement("canvas");
      fibreCanvas.width = 512;
      fibreCanvas.height = 512;
      const fCtx = fibreCanvas.getContext("2d")!;
      fCtx.fillStyle = "#908470";
      fCtx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 4000; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const len = 3 + Math.random() * 10;
        const angle = Math.random() * Math.PI;
        const shade = Math.floor(110 + (Math.random() - 0.5) * 50);
        fCtx.strokeStyle = `rgba(${shade}, ${shade - 10}, ${shade - 20}, 0.25)`;
        fCtx.lineWidth = 1;
        fCtx.beginPath();
        fCtx.moveTo(x, y);
        fCtx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
        fCtx.stroke();
      }
      const fibreTexture = new THREE.CanvasTexture(fibreCanvas);
      fibreTexture.wrapS = THREE.RepeatWrapping;
      fibreTexture.wrapT = THREE.RepeatWrapping;
      fibreTexture.repeat.set(2, 2);

      // Studio Reflection HDRI-equivalent gradient environment
      const envCanvas = document.createElement("canvas");
      envCanvas.width = 512;
      envCanvas.height = 256;
      const eCtx = envCanvas.getContext("2d")!;
      const grad = eCtx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, "#1A222D");
      grad.addColorStop(0.45, "#0A0D12");
      grad.addColorStop(0.5, "#303947");
      grad.addColorStop(0.55, "#0A0D12");
      grad.addColorStop(1, "#050608");
      eCtx.fillStyle = grad;
      eCtx.fillRect(0, 0, 512, 256);

      // Key soft lightboxes
      eCtx.fillStyle = "rgba(255, 255, 255, 0.85)";
      eCtx.fillRect(80, 40, 100, 60);
      eCtx.fillStyle = "rgba(217, 114, 83, 0.6)";
      eCtx.fillRect(320, 120, 120, 50);

      const envTexture = new THREE.CanvasTexture(envCanvas);
      envTexture.mapping = THREE.EquirectangularReflectionMapping;

      return { brushedTexture, milledTexture, fibreTexture, envTexture };
    };

    const { brushedTexture, milledTexture, fibreTexture, envTexture } = createProceduralTextures();

    // 3. Scene Setup
    const scene = new THREE.Scene();
    scene.environment = envTexture;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 560;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    container.appendChild(renderer.domElement);

    // 4. Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x8eb0d4, 1.3);
    fillLight.position.set(-5, -2, -3);
    scene.add(fillLight);

    const copperRimLight = new THREE.DirectionalLight(0xd97253, 2.4);
    copperRimLight.position.set(0, -4, 4);
    scene.add(copperRimLight);

    // 5. Build THE MATERIAL ATLAS Architectural Assembly
    const atlasRoot = new THREE.Group();
    scene.add(atlasRoot);

    // Architectural Datum Lattice (Calipers, mounting pins, alignment rails)
    const latticeGroup = new THREE.Group();
    atlasRoot.add(latticeGroup);

    const latticeMaterial = new THREE.MeshStandardMaterial({
      color: 0x181d25,
      metalness: 0.88,
      roughness: 0.35,
    });

    const datumLineMaterial = new THREE.LineBasicMaterial({
      color: 0x475467,
      transparent: true,
      opacity: 0.4,
    });

    // Central structural spine rail
    const spineGeo = new THREE.BoxGeometry(3.6, 0.04, 0.04);
    const spineMesh = new THREE.Mesh(spineGeo, latticeMaterial);
    latticeGroup.add(spineMesh);

    const crossSpineGeo = new THREE.BoxGeometry(0.04, 2.2, 0.04);
    const crossSpineMesh = new THREE.Mesh(crossSpineGeo, latticeMaterial);
    latticeGroup.add(crossSpineMesh);

    // Specimen tracking dictionaries
    const specimenMeshes: Record<SpecimenId, THREE.Mesh> = {} as any;
    const basePositions: Record<SpecimenId, THREE.Vector3> = {} as any;
    const explodedVectors: Record<SpecimenId, THREE.Vector3> = {} as any;

    // --- Specimen 1: Brushed Copper Billet ---
    const copperGeo = new THREE.BoxGeometry(0.95, 0.65, 0.45);
    const copperMat = new THREE.MeshPhysicalMaterial({
      color: 0xd97253,
      metalness: 0.98,
      roughness: 0.22,
      bumpMap: brushedTexture,
      bumpScale: 0.025,
      anisotropy: 0.75,
      clearcoat: 0.15,
      clearcoatRoughness: 0.2,
    });
    const copperMesh = new THREE.Mesh(copperGeo, copperMat);
    copperMesh.position.set(-1.4, 0.45, 0.25);
    atlasRoot.add(copperMesh);
    specimenMeshes.copper = copperMesh;
    basePositions.copper = copperMesh.position.clone();
    explodedVectors.copper = new THREE.Vector3(-0.6, 0.3, 0.3);

    // --- Specimen 2: Machined Aerospace Aluminium 6063 ---
    const alumGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.7, 32);
    alumGeo.rotateX(Math.PI / 2);
    const alumMat = new THREE.MeshPhysicalMaterial({
      color: 0xdde2ea,
      metalness: 0.94,
      roughness: 0.28,
      bumpMap: milledTexture,
      bumpScale: 0.02,
      anisotropy: 0.65,
    });
    const alumMesh = new THREE.Mesh(alumGeo, alumMat);
    alumMesh.position.set(0, 0.85, -0.2);
    atlasRoot.add(alumMesh);
    specimenMeshes.aluminum = alumMesh;
    basePositions.aluminum = alumMesh.position.clone();
    explodedVectors.aluminum = new THREE.Vector3(0, 0.6, -0.3);

    // --- Specimen 3: Austenitic Stainless Steel 316 Honeycomb Block ---
    const steelGeo = new THREE.BoxGeometry(0.95, 0.65, 0.45);
    const steelMat = new THREE.MeshPhysicalMaterial({
      color: 0x8a96a6,
      metalness: 0.92,
      roughness: 0.16,
      bumpMap: brushedTexture,
      bumpScale: 0.015,
      anisotropy: 0.85,
      clearcoat: 0.3,
    });
    const steelMesh = new THREE.Mesh(steelGeo, steelMat);
    steelMesh.position.set(1.4, 0.45, 0.25);
    atlasRoot.add(steelMesh);
    specimenMeshes.steel = steelMesh;
    basePositions.steel = steelMesh.position.clone();
    explodedVectors.steel = new THREE.Vector3(0.6, 0.3, 0.3);

    // --- Specimen 4: Translucent Optical rPET Polymer Block ---
    const polymerGeo = new THREE.BoxGeometry(0.85, 0.6, 0.4);
    const polymerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0fd3a6,
      metalness: 0.05,
      roughness: 0.32,
      transmission: 0.75,
      ior: 1.54,
      thickness: 1.4,
      attenuationColor: new THREE.Color(0x00e5b9),
      attenuationDistance: 1.8,
    });
    const polymerMesh = new THREE.Mesh(polymerGeo, polymerMat);
    polymerMesh.position.set(-1.2, -0.75, -0.2);
    atlasRoot.add(polymerMesh);
    specimenMeshes.polymer = polymerMesh;
    basePositions.polymer = polymerMesh.position.clone();
    explodedVectors.polymer = new THREE.Vector3(-0.5, -0.4, -0.2);

    // --- Specimen 5: Low-Iron Silica Glass Float Pane ---
    const glassGeo = new THREE.BoxGeometry(0.9, 0.65, 0.2);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xeff6f8,
      metalness: 0.02,
      roughness: 0.05,
      transmission: 0.95,
      ior: 1.52,
      thickness: 1.8,
      specularIntensity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.set(0, -0.85, 0.35);
    atlasRoot.add(glassMesh);
    specimenMeshes.glass = glassMesh;
    basePositions.glass = glassMesh.position.clone();
    explodedVectors.glass = new THREE.Vector3(0, -0.5, 0.4);

    // --- Specimen 6: Compressed Kraft Cellulose Fibre ---
    const fibreGeo = new THREE.BoxGeometry(0.85, 0.6, 0.4);
    const fibreMat = new THREE.MeshPhysicalMaterial({
      color: 0xc4b498,
      metalness: 0.02,
      roughness: 0.88,
      bumpMap: fibreTexture,
      bumpScale: 0.04,
      sheen: 0.4,
      sheenColor: new THREE.Color(0xe8dfc8),
    });
    const fibreMesh = new THREE.Mesh(fibreGeo, fibreMat);
    fibreMesh.position.set(1.2, -0.75, -0.2);
    atlasRoot.add(fibreMesh);
    specimenMeshes.fibre = fibreMesh;
    basePositions.fibre = fibreMesh.position.clone();
    explodedVectors.fibre = new THREE.Vector3(0.5, -0.4, -0.2);

    // Raycasting for interactive specimen clicking
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onPointerDown = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);

      raycaster.setFromCamera(mouse, camera);
      const meshesToTest = Object.values(specimenMeshes);
      const intersects = raycaster.intersectObjects(meshesToTest, false);

      if (intersects.length > 0) {
        const hitMesh = intersects[0].object as THREE.Mesh;
        for (const [key, mesh] of Object.entries(specimenMeshes)) {
          if (mesh === hitMesh) {
            handleSpecimenClick(key as SpecimenId);
            break;
          }
        }
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      internalStateRef.current.pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      internalStateRef.current.pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);

    // 6. Animation and Render Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const currentLookAt = new THREE.Vector3(0, 0, 0);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const state = internalStateRef.current;

      // Base idle rotation when in assembly view
      if (state.mode === "assembly") {
        atlasRoot.rotation.y += delta * 0.18;
        atlasRoot.rotation.x = Math.sin(clock.getElapsedTime() * 0.4) * 0.06;
      } else {
        // Slow dampening to orientation
        atlasRoot.rotation.y += (state.pointerX * 0.25 - atlasRoot.rotation.y) * 0.05;
        atlasRoot.rotation.x += (-state.pointerY * 0.15 - atlasRoot.rotation.x) * 0.05;
      }

      // Smooth camera position interpolation
      camera.position.lerp(state.targetCameraPos, 0.06);

      // Smooth lookAt target interpolation
      currentLookAt.lerp(state.targetFocus, 0.06);
      camera.lookAt(currentLookAt);

      // Smooth explosion interpolation
      state.explosionFactor += (state.targetExplosionFactor - state.explosionFactor) * 0.08;
      for (const [key, mesh] of Object.entries(specimenMeshes)) {
        const base = basePositions[key as SpecimenId];
        const vec = explodedVectors[key as SpecimenId];
        mesh.position.set(
          base.x + vec.x * state.explosionFactor,
          base.y + vec.y * state.explosionFactor,
          base.z + vec.z * state.explosionFactor
        );

        // Highlight selected specimen with subtle rhythmic breathing
        if (state.selectedId === key && state.mode === "inspection") {
          mesh.rotation.y += delta * 0.35;
        } else {
          mesh.rotation.y *= 0.95;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // 7. Responsive Resizing
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // 8. Strict WebGL Resource Disposal on unmount
    return () => {
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      // Dispose geometries
      copperGeo.dispose();
      alumGeo.dispose();
      steelGeo.dispose();
      polymerGeo.dispose();
      glassGeo.dispose();
      fibreGeo.dispose();
      spineGeo.dispose();
      crossSpineGeo.dispose();

      // Dispose materials & textures
      copperMat.dispose();
      alumMat.dispose();
      steelMat.dispose();
      polymerMat.dispose();
      glassMat.dispose();
      fibreMat.dispose();
      latticeMaterial.dispose();
      datumLineMaterial.dispose();

      brushedTexture.dispose();
      milledTexture.dispose();
      fibreTexture.dispose();
      envTexture.dispose();

      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [handleSpecimenClick]);

  const currentSpecimen = SPECIMEN_ARCHIVE[selectedId];

  return (
    <div className={`relative w-full flex flex-col items-center justify-center select-none ${className}`}>
      {/* 3D WebGL Canvas Viewport */}
      {isWebGLSupported ? (
        <div className="relative w-full h-[480px] sm:h-[540px] lg:h-[580px] flex items-center justify-center">
          <div
            ref={containerRef}
            className="w-full h-full cursor-pointer active:cursor-grabbing"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          />

          {/* Architectural Coordinate Overlay */}
          <div className="absolute top-4 left-4 pointer-events-none font-mono text-[10px] text-white/50 tracking-wider flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-copper-400 font-semibold">
              <Compass className="w-3.5 h-3.5" />
              <span>THE MATERIAL ATLAS · R³ SPECIMEN ARCHIVE</span>
            </div>
            <span className="text-white/30">DATUM: 144.02°E · ISO/TC 323 CIRCULARITY</span>
          </div>

          {/* View Mode Controls */}
          <div className="absolute top-4 right-4 flex items-center gap-1.5 font-mono text-[10px] z-10">
            <button
              onClick={resetToOverview}
              className={`px-2.5 py-1 rounded border transition-colors ${
                viewMode === "assembly"
                  ? "bg-white/20 border-white/40 text-white"
                  : "bg-obsidian-950/80 border-white/10 text-white/60 hover:text-white"
              }`}
            >
              ASSEMBLY
            </button>
            <button
              onClick={toggleExploded}
              className={`px-2.5 py-1 rounded border transition-colors ${
                viewMode === "exploded"
                  ? "bg-copper-500/30 border-copper-400 text-copper-300"
                  : "bg-obsidian-950/80 border-white/10 text-white/60 hover:text-white"
              }`}
            >
              EXPLODED DATUM
            </button>
          </div>

          {/* Precision Specimen Indicator Badge */}
          <div className="absolute bottom-4 left-4 right-4 pointer-events-none flex justify-between items-end">
            <div className="bg-obsidian-950/90 border border-white/10 backdrop-blur-md px-3.5 py-2 rounded-md max-w-sm pointer-events-auto shadow-2xl">
              <div className="flex items-center gap-2 mb-0.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                  style={{ backgroundColor: currentSpecimen.colorHex }}
                />
                <span className="font-mono text-xs font-bold text-white tracking-tight">
                  {currentSpecimen.name}
                </span>
                <span className="font-mono text-[10px] text-copper-400 bg-copper-500/10 px-1.5 py-0.5 rounded border border-copper-500/20">
                  {currentSpecimen.gradeCode}
                </span>
              </div>
              <p className="font-mono text-[11px] text-white/60 line-clamp-1">
                {currentSpecimen.assaySummary}
              </p>
            </div>

            <div className="hidden sm:flex flex-col items-end font-mono text-[10px] text-white/40 bg-obsidian-950/80 px-2.5 py-1.5 rounded border border-white/10">
              <span>CLICK SPECIMEN TO INSPECT</span>
              <span className="text-copper-400">PBR ANISOTROPIC SHADERS</span>
            </div>
          </div>
        </div>
      ) : (
        /* High-Craft Architectural SVG Fallback for Non-WebGL Devices */
        <div className="w-full h-[480px] flex flex-col items-center justify-center border border-white/10 bg-obsidian-900/80 p-8 text-center rounded-lg font-mono">
          <div className="w-20 h-20 border border-copper-500/60 rounded-lg flex items-center justify-center mb-4 bg-obsidian-850 shadow-2xl">
            <Layers className="w-10 h-10 text-copper-400" />
          </div>
          <span className="text-xs text-copper-400 uppercase tracking-widest mb-1">
            Architectural Specimen Atlas
          </span>
          <h3 className="text-xl font-bold text-white font-sans mb-2">{currentSpecimen.name}</h3>
          <p className="text-xs text-white/60 max-w-md mb-4">{currentSpecimen.description}</p>
          <div className="px-3 py-1 bg-white/5 border border-white/10 rounded text-xs text-white/80">
            {currentSpecimen.assaySummary}
          </div>
        </div>
      )}

      {/* Interactive Material Specimen Selector Bar */}
      <div className="w-full px-2 sm:px-4 mt-3">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 p-1.5 bg-obsidian-950/90 border border-white/10 rounded-md backdrop-blur-md">
          {(Object.keys(SPECIMEN_ARCHIVE) as SpecimenId[]).map((key) => {
            const item = SPECIMEN_ARCHIVE[key];
            const isSelected = selectedId === key;
            return (
              <button
                key={key}
                onClick={() => handleSpecimenClick(key)}
                className={`flex flex-col items-start p-2 rounded transition-all text-left ${
                  isSelected
                    ? "bg-white/15 border border-white/20 text-white shadow-sm"
                    : "text-white/45 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-1.5 w-full mb-1">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.colorHex }}
                  />
                  <span className="font-mono text-[9px] uppercase tracking-wider text-white/60 truncate">
                    {item.gradeCode.split(" ")[0]}
                  </span>
                </div>
                <span className="font-sans text-xs font-semibold tracking-tight text-white truncate w-full">
                  {item.name.split(" ")[0]}
                </span>
                <span className="font-mono text-[10px] text-copper-400 font-medium">
                  {item.benchmarkPrice.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
