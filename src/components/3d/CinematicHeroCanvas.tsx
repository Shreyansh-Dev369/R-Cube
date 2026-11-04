"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { 
  Sparkles, 
  RotateCw, 
  Sliders, 
  Maximize2, 
  Eye, 
  CheckCircle2, 
  Layers, 
  Lock, 
  Unlock,
  ChevronRight,
  ShieldCheck,
  Compass
} from "lucide-react";

export type ContainerSpecimenKey = "copper" | "aluminum" | "steel" | "polymer" | "ewaste" | "glass";

export interface SpecimenDetail {
  key: ContainerSpecimenKey;
  name: string;
  category: string;
  gradeCode: string;
  isriStandard: string;
  purity: string;
  carbonAbated: string;
  spotPrice: string;
  colorHex: string;
  targetPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export const CONTAINER_SPECIMENS: Record<ContainerSpecimenKey, SpecimenDetail> = {
  copper: {
    key: "copper",
    name: "Electrolytic Copper Cathode & Millberry",
    category: "Non-Ferrous Metals",
    gradeCode: "CU-ETP 99.98%",
    isriStandard: "ISRI Barley / Berry",
    purity: "99.98% Cu",
    carbonAbated: "4.8 MT CO₂/MT",
    spotPrice: "$8,950 / MT",
    colorHex: "#D97253",
    targetPos: [-0.75, -0.1, 1.2],
    cameraTarget: [-0.65, 0.15, 2.2],
  },
  aluminum: {
    key: "aluminum",
    name: "Aerospace Aluminium 6063 Extrusions",
    category: "Non-Ferrous Metals",
    gradeCode: "AL-6063 Clean",
    isriStandard: "ISRI Taste Clean",
    purity: "98.9% Al",
    carbonAbated: "8.2 MT CO₂/MT",
    spotPrice: "$2,250 / MT",
    colorHex: "#DEE2E8",
    targetPos: [0.75, -0.1, 1.2],
    cameraTarget: [0.65, 0.15, 2.2],
  },
  steel: {
    key: "steel",
    name: "Austenitic Stainless Steel 316 Plates",
    category: "Ferrous Metals",
    gradeCode: "AISI 316L / 1.4404",
    isriStandard: "ISRI 316 Solids",
    purity: "98.5% Alloy",
    carbonAbated: "2.1 MT CO₂/MT",
    spotPrice: "$1,650 / MT",
    colorHex: "#8A96A6",
    targetPos: [-0.75, -0.1, 0.0],
    cameraTarget: [-0.65, 0.15, 1.0],
  },
  polymer: {
    key: "polymer",
    name: "Hot Washed Clear rPET Polymer Flakes",
    category: "Polymers & Resins",
    gradeCode: "IV 0.76 dl/g",
    isriStandard: "Bottle-to-Bottle",
    purity: "99.4% rPET",
    carbonAbated: "1.7 MT CO₂/MT",
    spotPrice: "$1,150 / MT",
    colorHex: "#0FD3A6",
    targetPos: [0.75, -0.1, 0.0],
    cameraTarget: [0.65, 0.15, 1.0],
  },
  ewaste: {
    key: "ewaste",
    name: "High-Grade Server PCBs with Gold Contacts",
    category: "E-Waste & IT Assets",
    gradeCode: "Tier-1 Server Grade",
    isriStandard: "ISRI Gold Finger",
    purity: "97.0% Recoverable",
    carbonAbated: "8.5 MT CO₂/MT",
    spotPrice: "$18,500 / MT",
    colorHex: "#E6C65A",
    targetPos: [-0.75, -0.1, -1.2],
    cameraTarget: [-0.65, 0.15, -0.2],
  },
  glass: {
    key: "glass",
    name: "Low-Iron Float Glass Cullet",
    category: "Glass & Minerals",
    gradeCode: "Flint Silica Cullet",
    isriStandard: "ISRI Flint Clean",
    purity: "99.2% SiO₂",
    carbonAbated: "0.6 MT CO₂/MT",
    spotPrice: "$145 / MT",
    colorHex: "#8EE5E8",
    targetPos: [0.75, -0.1, -1.2],
    cameraTarget: [0.65, 0.15, -0.2],
  },
};

interface CinematicHeroCanvasProps {
  className?: string;
  onTimelineChange?: (progress: number) => void;
  selectedSpecimen?: ContainerSpecimenKey;
  onSelectSpecimen?: (specimen: ContainerSpecimenKey) => void;
}

export const CinematicHeroCanvas: React.FC<CinematicHeroCanvasProps> = ({
  className = "",
  onTimelineChange,
  selectedSpecimen: externalSpecimen,
  onSelectSpecimen: externalSelectSpecimen,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isWebGLSupported, setIsWebGLSupported] = useState<boolean>(true);
  const [activeSpecimen, setActiveSpecimen] = useState<ContainerSpecimenKey>("copper");
  const [timelineProgress, setTimelineProgress] = useState<number>(0.28);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);

  // Sync external specimen if provided
  useEffect(() => {
    if (externalSpecimen && externalSpecimen !== activeSpecimen) {
      setActiveSpecimen(externalSpecimen);
      animStateRef.current.activeSpecimenKey = externalSpecimen;
      animStateRef.current.isTargetingSpecimen = true;
    }
  }, [externalSpecimen]);

  // High-performance mutable animation state
  const animStateRef = useRef({
    currentProgress: 0.28,
    targetProgress: 0.28,
    doorAngle: 0.45,
    targetDoorAngle: 0.45,
    pointerX: 0,
    pointerY: 0,
    orbitAngleX: 0,
    orbitAngleY: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    activeSpecimenKey: "copper" as ContainerSpecimenKey,
    isTargetingSpecimen: false,
    cameraPos: new THREE.Vector3(-1.1, 0.35, 5.6),
    cameraTarget: new THREE.Vector3(0, 0.1, 0.5),
    isReducedMotion: false,
  });

  // Check reduced motion
  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      animStateRef.current.isReducedMotion = mediaQuery.matches;
      const listener = (e: MediaQueryListEvent) => {
        animStateRef.current.isReducedMotion = e.matches;
      };
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, []);

  // Main Three.js Scene Setup & Render Loop
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. WebGL Support Verification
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

    // 2. Procedural In-Memory PBR Textures
    const createPBRTextures = () => {
      // A. Corrugated Container Wall Ribbing Bump Texture
      const corrCanvas = document.createElement("canvas");
      corrCanvas.width = 1024;
      corrCanvas.height = 1024;
      const cCtx = corrCanvas.getContext("2d")!;
      cCtx.fillStyle = "#808080";
      cCtx.fillRect(0, 0, 1024, 1024);

      // Draw regular trapezoidal corrugated ribs
      const ribCount = 16;
      const ribWidth = 1024 / ribCount;
      for (let i = 0; i < ribCount; i++) {
        const x = i * ribWidth;
        const grad = cCtx.createLinearGradient(x, 0, x + ribWidth, 0);
        grad.addColorStop(0.0, "#333333");
        grad.addColorStop(0.2, "#E0E0E0");
        grad.addColorStop(0.5, "#FFFFFF");
        grad.addColorStop(0.8, "#E0E0E0");
        grad.addColorStop(1.0, "#333333");
        cCtx.fillStyle = grad;
        cCtx.fillRect(x, 0, ribWidth, 1024);
      }

      // Add horizontal weld seams and micro scratches
      cCtx.fillStyle = "rgba(0,0,0,0.2)";
      cCtx.fillRect(0, 256, 1024, 2);
      cCtx.fillRect(0, 768, 1024, 2);

      const corrugatedTexture = new THREE.CanvasTexture(corrCanvas);
      corrugatedTexture.wrapS = THREE.RepeatWrapping;
      corrugatedTexture.wrapT = THREE.RepeatWrapping;
      corrugatedTexture.repeat.set(1, 1);

      // B. ISO Container Marine Stencils Texture
      const stencilCanvas = document.createElement("canvas");
      stencilCanvas.width = 1024;
      stencilCanvas.height = 1024;
      const sCtx = stencilCanvas.getContext("2d")!;
      sCtx.fillStyle = "#161B22";
      sCtx.fillRect(0, 0, 1024, 1024);

      // Stencil markings
      sCtx.fillStyle = "rgba(255, 255, 255, 0.75)";
      sCtx.font = "bold 34px monospace";
      sCtx.fillText("RCU 482091 4", 60, 120);
      sCtx.font = "bold 26px monospace";
      sCtx.fillText("45G1 · HIGH CUBE", 60, 160);

      sCtx.font = "bold 20px monospace";
      sCtx.fillStyle = "rgba(255, 255, 255, 0.65)";
      sCtx.fillText("MAX. GROSS   30,480 KG   67,200 LBS", 60, 240);
      sCtx.fillText("TARE WT.      2,240 KG    4,940 LBS", 60, 275);
      sCtx.fillText("NET PAYLOAD  28,240 KG   62,260 LBS", 60, 310);
      sCtx.fillText("CU. CAP.       76.4 CU.M. 2,700 CU.FT.", 60, 345);

      // Hazard & circular economy stencil
      sCtx.strokeStyle = "#C86D51";
      sCtx.lineWidth = 4;
      sCtx.strokeRect(60, 420, 380, 140);
      sCtx.fillStyle = "#C86D51";
      sCtx.font = "bold 22px monospace";
      sCtx.fillText("R³ — R CUBE LOGISTICS", 80, 465);
      sCtx.font = "16px monospace";
      sCtx.fillText("CIRCULAR COMMODITIES ONLY", 80, 498);
      sCtx.fillText("VALUE IS NEVER WASTE", 80, 528);

      const stencilTexture = new THREE.CanvasTexture(stencilCanvas);

      // C. Hardwood Container Flooring Texture
      const floorCanvas = document.createElement("canvas");
      floorCanvas.width = 1024;
      floorCanvas.height = 1024;
      const fCtx = floorCanvas.getContext("2d")!;
      fCtx.fillStyle = "#2D261E";
      fCtx.fillRect(0, 0, 1024, 1024);

      // Longitudinal wooden planks with grain variations
      const plankCount = 12;
      const plankH = 1024 / plankCount;
      for (let p = 0; p < plankCount; p++) {
        const y = p * plankH;
        const shade = Math.floor(35 + (Math.random() - 0.5) * 15);
        fCtx.fillStyle = `rgb(${shade + 8}, ${shade + 2}, ${shade - 5})`;
        fCtx.fillRect(0, y, 1024, plankH);
        fCtx.fillStyle = "rgba(10, 8, 6, 0.4)";
        fCtx.fillRect(0, y + plankH - 2, 1024, 2);
      }
      const floorTexture = new THREE.CanvasTexture(floorCanvas);
      floorTexture.wrapS = THREE.RepeatWrapping;
      floorTexture.wrapT = THREE.RepeatWrapping;
      floorTexture.repeat.set(2, 6);

      // D. Linear Brushed Metal Texture
      const brushCanvas = document.createElement("canvas");
      brushCanvas.width = 512;
      brushCanvas.height = 512;
      const bCtx = brushCanvas.getContext("2d")!;
      bCtx.fillStyle = "#808080";
      bCtx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y++) {
        const val = Math.floor(128 + (Math.random() - 0.5) * 70);
        bCtx.fillStyle = `rgb(${val}, ${val}, ${val})`;
        bCtx.fillRect(0, y, 512, 1);
      }
      const brushedTexture = new THREE.CanvasTexture(brushCanvas);
      brushedTexture.wrapS = THREE.RepeatWrapping;
      brushedTexture.wrapT = THREE.RepeatWrapping;
      brushedTexture.repeat.set(2, 4);

      // E. Equirectangular Industrial Studio Reflection Map
      const envCanvas = document.createElement("canvas");
      envCanvas.width = 1024;
      envCanvas.height = 512;
      const eCtx = envCanvas.getContext("2d")!;
      
      const envGrad = eCtx.createLinearGradient(0, 0, 0, 512);
      envGrad.addColorStop(0, "#19202A");
      envGrad.addColorStop(0.48, "#090A0D");
      envGrad.addColorStop(0.5, "#252E3B");
      envGrad.addColorStop(0.52, "#090A0D");
      envGrad.addColorStop(1, "#050608");
      eCtx.fillStyle = envGrad;
      eCtx.fillRect(0, 0, 1024, 512);

      // Overhead industrial luminaire strips
      eCtx.fillStyle = "rgba(255, 255, 255, 0.95)";
      eCtx.fillRect(160, 40, 260, 80);
      eCtx.fillRect(680, 60, 220, 80);

      // Warm copper bounce panel
      eCtx.fillStyle = "rgba(200, 109, 81, 0.7)";
      eCtx.fillRect(440, 190, 180, 110);

      const envTexture = new THREE.CanvasTexture(envCanvas);
      envTexture.mapping = THREE.EquirectangularReflectionMapping;

      return { corrugatedTexture, stencilTexture, floorTexture, brushedTexture, envTexture };
    };

    const { corrugatedTexture, stencilTexture, floorTexture, brushedTexture, envTexture } = createPBRTextures();

    // 3. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.environment = envTexture;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(-1.1, 0.35, 5.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 4. Directional Industrial Bay Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const keySun = new THREE.DirectionalLight(0xfff5ea, 2.5);
    keySun.position.set(6, 8, 7);
    keySun.castShadow = true;
    keySun.shadow.mapSize.width = 1024;
    keySun.shadow.mapSize.height = 1024;
    scene.add(keySun);

    const coolFill = new THREE.DirectionalLight(0xa5c4e8, 1.2);
    coolFill.position.set(-7, -2, -4);
    scene.add(coolFill);

    const interiorWarmGlow = new THREE.PointLight(0xffb894, 3.8, 8.5);
    interiorWarmGlow.position.set(0, 0.9, 0.4);
    scene.add(interiorWarmGlow);

    // 5. Construct Monumental Industrial Container
    const containerGroup = new THREE.Group();
    scene.add(containerGroup);

    // Container Outer Shell Dimensions
    const cWidth = 2.6;
    const cHeight = 2.8;
    const cLength = 6.2;

    // Outer marine steel material
    const marineSteelMat = new THREE.MeshPhysicalMaterial({
      color: 0x1A202A,
      metalness: 0.88,
      roughness: 0.35,
      bumpMap: corrugatedTexture,
      bumpScale: 0.045,
      clearcoat: 0.18,
    });

    const interiorWhiteMat = new THREE.MeshPhysicalMaterial({
      color: 0xE8ECEF,
      metalness: 0.65,
      roughness: 0.45,
      bumpMap: brushedTexture,
      bumpScale: 0.015,
    });

    // Left Wall
    const leftWallGeo = new THREE.BoxGeometry(0.08, cHeight, cLength);
    const leftWall = new THREE.Mesh(leftWallGeo, marineSteelMat);
    leftWall.position.set(-cWidth / 2, 0, 0);
    containerGroup.add(leftWall);

    // Right Wall (with Stencils on outside)
    const rightWallMat = new THREE.MeshPhysicalMaterial({
      color: 0x1A202A,
      metalness: 0.85,
      roughness: 0.38,
      map: stencilTexture,
      bumpMap: corrugatedTexture,
      bumpScale: 0.03,
    });
    const rightWallGeo = new THREE.BoxGeometry(0.08, cHeight, cLength);
    const rightWall = new THREE.Mesh(rightWallGeo, rightWallMat);
    rightWall.position.set(cWidth / 2, 0, 0);
    containerGroup.add(rightWall);

    // Rear Wall (Closed Back)
    const rearWallGeo = new THREE.BoxGeometry(cWidth, cHeight, 0.08);
    const rearWall = new THREE.Mesh(rearWallGeo, marineSteelMat);
    rearWall.position.set(0, 0, -cLength / 2);
    containerGroup.add(rearWall);

    // Roof Panel
    const roofGeo = new THREE.BoxGeometry(cWidth, 0.08, cLength);
    const roof = new THREE.Mesh(roofGeo, marineSteelMat);
    roof.position.set(0, cHeight / 2, 0);
    containerGroup.add(roof);

    // Hardwood Flooring
    const floorMat = new THREE.MeshPhysicalMaterial({
      color: 0x8C745A,
      metalness: 0.08,
      roughness: 0.72,
      map: floorTexture,
      bumpMap: brushedTexture,
      bumpScale: 0.02,
    });
    const floorGeo = new THREE.BoxGeometry(cWidth - 0.1, 0.12, cLength - 0.1);
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.set(0, -cHeight / 2 + 0.06, 0);
    containerGroup.add(floor);

    // Heavy Structural Corner Castings & Rails
    const cornerMat = new THREE.MeshPhysicalMaterial({
      color: 0x141820,
      metalness: 0.95,
      roughness: 0.28,
    });

    const createCornerCastings = () => {
      const corners = [
        [-cWidth/2, -cHeight/2, cLength/2],
        [cWidth/2, -cHeight/2, cLength/2],
        [-cWidth/2, cHeight/2, cLength/2],
        [cWidth/2, cHeight/2, cLength/2],
        [-cWidth/2, -cHeight/2, -cLength/2],
        [cWidth/2, -cHeight/2, -cLength/2],
        [-cWidth/2, cHeight/2, -cLength/2],
        [cWidth/2, cHeight/2, -cLength/2],
      ];
      corners.forEach(([x, y, z]) => {
        const blockGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
        const block = new THREE.Mesh(blockGeo, cornerMat);
        block.position.set(x, y, z);
        containerGroup.add(block);
      });
    };
    createCornerCastings();

    // 6. Dual Cargo Hinged Doors
    const doorWidth = (cWidth - 0.1) / 2;
    const doorHeight = cHeight - 0.14;

    const doorMat = new THREE.MeshPhysicalMaterial({
      color: 0x1E242E,
      metalness: 0.9,
      roughness: 0.32,
      bumpMap: corrugatedTexture,
      bumpScale: 0.04,
      clearcoat: 0.2,
    });

    const lockBarMat = new THREE.MeshPhysicalMaterial({
      color: 0xDEE2E8,
      metalness: 0.98,
      roughness: 0.15,
      bumpMap: brushedTexture,
      bumpScale: 0.015,
    });

    const handleGripMat = new THREE.MeshStandardMaterial({
      color: 0xC86D51,
      roughness: 0.4,
    });

    // LEFT DOOR ASSEMBLY (Pivot at left corner post)
    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-cWidth / 2 + 0.04, 0, cLength / 2);
    containerGroup.add(leftDoorPivot);

    const leftDoorLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, 0.06),
      doorMat
    );
    leftDoorLeaf.position.set(doorWidth / 2, 0, 0);
    leftDoorPivot.add(leftDoorLeaf);

    // Left Door Vertical Locking Bars (2 rods)
    const leftRod1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, doorHeight + 0.08, 16), lockBarMat);
    leftRod1.position.set(doorWidth * 0.35, 0, 0.045);
    leftDoorPivot.add(leftRod1);

    const leftRod2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, doorHeight + 0.08, 16), lockBarMat);
    leftRod2.position.set(doorWidth * 0.75, 0, 0.045);
    leftDoorPivot.add(leftRod2);

    const leftHandle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.08), handleGripMat);
    leftHandle.position.set(doorWidth * 0.75, -0.2, 0.09);
    leftDoorPivot.add(leftHandle);

    // RIGHT DOOR ASSEMBLY (Pivot at right corner post)
    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(cWidth / 2 - 0.04, 0, cLength / 2);
    containerGroup.add(rightDoorPivot);

    const rightDoorLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(doorWidth, doorHeight, 0.06),
      doorMat
    );
    rightDoorLeaf.position.set(-doorWidth / 2, 0, 0);
    rightDoorPivot.add(rightDoorLeaf);

    // Right Door Vertical Locking Bars
    const rightRod1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, doorHeight + 0.08, 16), lockBarMat);
    rightRod1.position.set(-doorWidth * 0.35, 0, 0.045);
    rightDoorPivot.add(rightRod1);

    const rightRod2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, doorHeight + 0.08, 16), lockBarMat);
    rightRod2.position.set(-doorWidth * 0.75, 0, 0.045);
    rightDoorPivot.add(rightRod2);

    const rightHandle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.08), handleGripMat);
    rightHandle.position.set(-doorWidth * 0.75, -0.2, 0.09);
    rightDoorPivot.add(rightHandle);

    // 7. Interior Material World Exhibition
    const exhibitionGroup = new THREE.Group();
    containerGroup.add(exhibitionGroup);

    const pedestalMat = new THREE.MeshPhysicalMaterial({
      color: 0x141820,
      metalness: 0.9,
      roughness: 0.3,
      bumpMap: brushedTexture,
      bumpScale: 0.015,
      clearcoat: 0.3,
    });

    const createPedestal = (x: number, z: number, height: number = 0.55) => {
      const geo = new THREE.BoxGeometry(0.65, height, 0.65);
      const mesh = new THREE.Mesh(geo, pedestalMat);
      mesh.position.set(x, -cHeight / 2 + height / 2 + 0.12, z);
      exhibitionGroup.add(mesh);
      return mesh;
    };

    // A. Specimen 1: Refined Electrolytic Copper Bar & Coiled Wire
    createPedestal(-0.75, 1.2);
    const copperGroup = new THREE.Group();
    copperGroup.position.set(-0.75, -0.7, 1.2);

    const copperBilletGeo = new THREE.BoxGeometry(0.38, 0.18, 0.42);
    const copperMat = new THREE.MeshPhysicalMaterial({
      color: 0xD97253,
      metalness: 0.98,
      roughness: 0.16,
      bumpMap: brushedTexture,
      bumpScale: 0.02,
      clearcoat: 0.3,
      anisotropy: 0.85,
    });
    const copperBillet = new THREE.Mesh(copperBilletGeo, copperMat);
    copperGroup.add(copperBillet);

    const copperCoilGeo = new THREE.TorusGeometry(0.18, 0.04, 16, 48);
    copperCoilGeo.rotateX(Math.PI / 2.2);
    const copperCoil = new THREE.Mesh(copperCoilGeo, copperMat);
    copperCoil.position.set(0, 0.14, 0);
    copperGroup.add(copperCoil);
    exhibitionGroup.add(copperGroup);

    // B. Specimen 2: Aerospace Aluminium 6063 Milled Block & Extrusion
    createPedestal(0.75, 1.2);
    const alumGroup = new THREE.Group();
    alumGroup.position.set(0.75, -0.7, 1.2);

    const alumMat = new THREE.MeshPhysicalMaterial({
      color: 0xDEE2E8,
      metalness: 0.96,
      roughness: 0.22,
      bumpMap: brushedTexture,
      bumpScale: 0.025,
      clearcoat: 0.2,
    });
    const alumBlock = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.36), alumMat);
    alumGroup.add(alumBlock);

    const alumRing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.32, 24, 1, true), alumMat);
    alumRing.position.set(0, 0.18, 0);
    alumGroup.add(alumRing);
    exhibitionGroup.add(alumGroup);

    // C. Specimen 3: Austenitic Stainless Steel 316 Laser-Cut Slotted Plate
    createPedestal(-0.75, 0.0);
    const steelGroup = new THREE.Group();
    steelGroup.position.set(-0.75, -0.7, 0.0);

    const steelMat = new THREE.MeshPhysicalMaterial({
      color: 0x8A96A6,
      metalness: 0.94,
      roughness: 0.18,
      bumpMap: brushedTexture,
      bumpScale: 0.02,
      clearcoat: 0.4,
    });
    const steelPlate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.12), steelMat);
    steelPlate.rotation.y = 0.4;
    steelGroup.add(steelPlate);
    exhibitionGroup.add(steelGroup);

    // D. Specimen 4: Translucent rPET Crystalline Polymer Specimen
    createPedestal(0.75, 0.0);
    const polymerGroup = new THREE.Group();
    polymerGroup.position.set(0.75, -0.7, 0.0);

    const polymerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0FD3A6,
      metalness: 0.05,
      roughness: 0.12,
      transmission: 0.88,
      ior: 1.54,
      thickness: 1.4,
      transparent: true,
      opacity: 0.95,
    });
    const polymerCylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.35, 32), polymerMat);
    polymerGroup.add(polymerCylinder);
    exhibitionGroup.add(polymerGroup);

    // E. Specimen 5: Server E-Waste Gold-Finger Motherboard Substrate
    createPedestal(-0.75, -1.2);
    const ewasteGroup = new THREE.Group();
    ewasteGroup.position.set(-0.75, -0.7, -1.2);

    const pcbMat = new THREE.MeshPhysicalMaterial({
      color: 0x1B442E,
      metalness: 0.6,
      roughness: 0.3,
    });
    const pcbBoard = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.02, 0.38), pcbMat);
    ewasteGroup.add(pcbBoard);

    const goldEdgeMat = new THREE.MeshPhysicalMaterial({
      color: 0xE6C65A,
      metalness: 0.98,
      roughness: 0.14,
    });
    const goldEdge = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.04), goldEdgeMat);
    goldEdge.position.set(0, 0.02, 0.16);
    ewasteGroup.add(goldEdge);
    exhibitionGroup.add(ewasteGroup);

    // F. Specimen 6: Low-Iron Float Glass Cullet Cluster
    createPedestal(0.75, -1.2);
    const glassGroup = new THREE.Group();
    glassGroup.position.set(0.75, -0.7, -1.2);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x8EE5E8,
      metalness: 0.02,
      roughness: 0.06,
      transmission: 0.94,
      ior: 1.52,
      thickness: 1.2,
      transparent: true,
      opacity: 0.92,
    });
    const glassPrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 1), glassMat);
    glassPrism.rotation.x = 0.5;
    glassGroup.add(glassPrism);
    exhibitionGroup.add(glassGroup);

    // 8. Ground Logistics Bay Floor
    const groundFloorMat = new THREE.MeshStandardMaterial({
      color: 0x0A0D12,
      roughness: 0.6,
      metalness: 0.2,
    });
    const groundFloor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), groundFloorMat);
    groundFloor.rotation.x = -Math.PI / 2;
    groundFloor.position.set(0, -cHeight / 2 - 0.01, 0);
    groundFloor.receiveShadow = true;
    scene.add(groundFloor);

    // Ground Yellow Caution Stripes around container opening
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xE6A122 });
    const stripeLeft = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 4.0), stripeMat);
    stripeLeft.rotation.x = -Math.PI / 2;
    stripeLeft.position.set(-cWidth / 2 - 0.25, -cHeight / 2 + 0.005, cLength / 2 + 1.2);
    scene.add(stripeLeft);

    const stripeRight = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 4.0), stripeMat);
    stripeRight.rotation.x = -Math.PI / 2;
    stripeRight.position.set(cWidth / 2 + 0.25, -cHeight / 2 + 0.005, cLength / 2 + 1.2);
    scene.add(stripeRight);

    // 9. Floating Atmospheric Micro-Glints
    const glintGeo = new THREE.BufferGeometry();
    const glintCount = 80;
    const glintPositions = new Float32Array(glintCount * 3);
    for (let i = 0; i < glintCount; i++) {
      glintPositions[i * 3] = (Math.random() - 0.5) * 2.2;
      glintPositions[i * 3 + 1] = (Math.random() - 0.5) * 1.8;
      glintPositions[i * 3 + 2] = (Math.random() - 0.5) * 5.0 + 1.0;
    }
    glintGeo.setAttribute("position", new THREE.BufferAttribute(glintPositions, 3));
    const glintMat = new THREE.PointsMaterial({
      color: 0xDE856A,
      size: 0.035,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const glints = new THREE.Points(glintGeo, glintMat);
    scene.add(glints);

    // 10. Animation Loop & Camera Choreography
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const renderLoop = () => {
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();
      const state = animStateRef.current;

      // Smooth interpolation of timeline progress
      state.currentProgress += (state.targetProgress - state.currentProgress) * 0.08;
      
      // Calculate Door Angle: Doors open progressively between progress 0.15 and 0.55
      const doorOpenFactor = THREE.MathUtils.clamp(
        (state.currentProgress - 0.15) / 0.35,
        0,
        1
      );
      state.targetDoorAngle = doorOpenFactor * (Math.PI * 0.64); // ~115 degrees
      state.doorAngle += (state.targetDoorAngle - state.doorAngle) * 0.1;

      // Apply Door Rotations
      leftDoorPivot.rotation.y = -state.doorAngle;
      rightDoorPivot.rotation.y = state.doorAngle;

      // Rotate specimens slowly for physical realism
      copperGroup.rotation.y = elapsed * 0.25;
      alumGroup.rotation.y = elapsed * 0.3;
      steelGroup.rotation.y = elapsed * 0.2;
      polymerGroup.rotation.y = elapsed * 0.35;
      ewasteGroup.rotation.y = elapsed * 0.15;
      glassGroup.rotation.y = elapsed * 0.28;

      // Shimmer atmospheric particles
      glints.rotation.y = elapsed * 0.02;

      // Determine Target Camera Position
      let targetCamX = -1.1;
      let targetCamY = 0.35;
      let targetCamZ = 5.6;
      let lookTargetX = 0;
      let lookTargetY = 0.1;
      let lookTargetZ = 0.5;

      if (state.isTargetingSpecimen) {
        const spec = CONTAINER_SPECIMENS[state.activeSpecimenKey];
        targetCamX = spec.cameraTarget[0];
        targetCamY = spec.cameraTarget[1];
        targetCamZ = spec.cameraTarget[2];
        lookTargetX = spec.targetPos[0];
        lookTargetY = spec.targetPos[1];
        lookTargetZ = spec.targetPos[2];
      } else {
        // Stage 0 -> 1: Wide approaching shot
        if (state.currentProgress < 0.3) {
          const t = state.currentProgress / 0.3;
          targetCamX = -1.2 + t * 0.4;
          targetCamY = 0.4 - t * 0.1;
          targetCamZ = 6.4 - t * 1.6;
          lookTargetZ = 1.0;
        } 
        // Stage 1 -> 2: Doors swinging open, moving to entry portal
        else if (state.currentProgress < 0.6) {
          const t = (state.currentProgress - 0.3) / 0.3;
          targetCamX = -0.8 + t * 0.8;
          targetCamY = 0.3 - t * 0.1;
          targetCamZ = 4.8 - t * 1.8;
          lookTargetZ = 0.8;
        } 
        // Stage 2 -> 3: Entering interior exhibition
        else {
          const t = (state.currentProgress - 0.6) / 0.4;
          targetCamX = (Math.sin(elapsed * 0.4) * 0.2);
          targetCamY = 0.15 + (Math.cos(elapsed * 0.3) * 0.05);
          targetCamZ = 3.0 - t * 1.6;
          lookTargetZ = 0.0;
        }
      }

      // Add Pointer Parallax
      const parallaxX = state.pointerX * 0.35 + state.orbitAngleX;
      const parallaxY = state.pointerY * 0.2 + state.orbitAngleY;

      state.cameraPos.x += (targetCamX + parallaxX - state.cameraPos.x) * 0.06;
      state.cameraPos.y += (targetCamY - parallaxY - state.cameraPos.y) * 0.06;
      state.cameraPos.z += (targetCamZ - state.cameraPos.z) * 0.06;

      state.cameraTarget.x += (lookTargetX - state.cameraTarget.x) * 0.08;
      state.cameraTarget.y += (lookTargetY - state.cameraTarget.y) * 0.08;
      state.cameraTarget.z += (lookTargetZ - state.cameraTarget.z) * 0.08;

      camera.position.copy(state.cameraPos);
      camera.lookAt(state.cameraTarget);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    // 11. Responsive Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener("resize", handleResize);

    // 12. Pointer & Mouse Movement Tracking
    const handlePointerMove = (e: MouseEvent) => {
      const state = animStateRef.current;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      state.pointerX = x;
      state.pointerY = y;

      if (state.isDragging) {
        const deltaX = (e.clientX - state.dragStartX) * 0.004;
        const deltaY = (e.clientY - state.dragStartY) * 0.003;
        state.orbitAngleX += deltaX;
        state.orbitAngleY = THREE.MathUtils.clamp(state.orbitAngleY + deltaY, -0.3, 0.3);
        state.dragStartX = e.clientX;
        state.dragStartY = e.clientY;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      animStateRef.current.isDragging = true;
      animStateRef.current.dragStartX = e.clientX;
      animStateRef.current.dragStartY = e.clientY;
      setIsInteracting(true);
    };

    const handleMouseUp = () => {
      animStateRef.current.isDragging = false;
      setIsInteracting(false);
    };

    container.addEventListener("mousemove", handlePointerMove);
    container.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Touch Support for Mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        const x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
        animStateRef.current.pointerX = x * 0.6;
      }
    };
    container.addEventListener("touchmove", handleTouchMove, { passive: true });

    // 13. Strict Three.js Memory Cleanup on Unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousemove", handlePointerMove);
      container.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      container.removeEventListener("touchmove", handleTouchMove);

      // Recursive scene disposal
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else if (obj.material) {
            obj.material.dispose();
          }
        }
      });

      corrugatedTexture.dispose();
      stencilTexture.dispose();
      floorTexture.dispose();
      brushedTexture.dispose();
      envTexture.dispose();

      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Handler for Specimen Switch
  const handleSelectSpecimen = (key: ContainerSpecimenKey) => {
    setActiveSpecimen(key);
    animStateRef.current.activeSpecimenKey = key;
    animStateRef.current.isTargetingSpecimen = true;
    if (externalSelectSpecimen) {
      externalSelectSpecimen(key);
    }
  };

  // Handler for Scrubbing Container Open/Close Progress
  const handleTimelineScrub = (val: number) => {
    setTimelineProgress(val);
    animStateRef.current.targetProgress = val;
    animStateRef.current.isTargetingSpecimen = false;
    if (onTimelineChange) {
      onTimelineChange(val);
    }
  };

  const activeData = CONTAINER_SPECIMENS[activeSpecimen];

  return (
    <div className={`relative w-full h-full overflow-hidden select-none ${className}`}>
      
      {/* 3D WebGL Canvas Mounting Point */}
      <div 
        ref={containerRef} 
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-0"
        aria-label="Interactive 3D Open Shipping Container with Secondary Industrial Materials"
      />

      {/* Non-WebGL Fallback */}
      {!isWebGLSupported && (
        <div className="absolute inset-0 w-full h-full bg-[#0E1116] flex flex-col items-center justify-center p-6 text-center z-10">
          <div className="w-16 h-16 rounded-full bg-copper-500/20 border border-copper-500/40 flex items-center justify-center mb-4">
            <Layers className="w-8 h-8 text-copper-400" />
          </div>
          <h3 className="font-sans font-bold text-xl text-white">R³ Open Material Container Archive</h3>
          <p className="text-white/60 font-sans text-xs max-w-md mt-2">
            Interactive WebGL is unavailable on your browser. Browse secondary raw material feedstocks below.
          </p>
        </div>
      )}

      {/* TOP-RIGHT TELEMETRY OVERLAY */}
      <div className="absolute top-20 right-4 sm:right-8 z-20 pointer-events-none hidden md:flex flex-col items-end gap-2 font-mono text-[11px]">
        <div className="bg-[#090A0D]/85 border border-white/10 backdrop-blur-md px-3 py-2 rounded-sm text-right shadow-2xl">
          <div className="flex items-center gap-2 justify-end mb-1">
            <span className="w-2 h-2 rounded-full bg-phosphor-400 animate-pulse" />
            <span className="text-white/90 font-bold uppercase tracking-wider text-[10px]">
              CONTAINER SPEC: ISO 45G1 HC
            </span>
          </div>
          <div className="text-white/50 text-[10px] space-y-0.5">
            <div>UNIT ID: <span className="text-copper-400 font-semibold">RCU-482091-4</span></div>
            <div>STATUS: <span className="text-white font-medium">{timelineProgress > 0.4 ? "DOORS OPEN (115°)" : "SEALED IN TRANSIT"}</span></div>
            <div>PAYLOAD: <span className="text-white font-medium">28,240 KG CIRCULAR FEEDSTOCK</span></div>
          </div>
        </div>
      </div>

      {/* BOTTOM CONTROL DOCK & SPECIMEN SELECTOR */}
      <div className="absolute bottom-16 sm:bottom-12 left-4 right-4 sm:left-8 sm:right-8 z-20 flex flex-col md:flex-row items-center justify-between gap-4 pointer-events-none">
        
        {/* Left: Active Specimen Detail Badge */}
        <div className="pointer-events-auto bg-[#090A0D]/90 border border-white/15 backdrop-blur-md px-4 py-3 rounded-md shadow-2xl max-w-sm w-full md:w-auto flex items-start gap-3 transition-all">
          <div 
            className="w-3.5 h-3.5 rounded-full mt-1 shrink-0 shadow-sm"
            style={{ backgroundColor: activeData.colorHex }}
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-copper-400 font-bold uppercase tracking-wider">
                {activeData.category}
              </span>
              <span className="text-white/30 text-[10px]">·</span>
              <span className="font-mono text-[10px] text-white/60">
                {activeData.isriStandard}
              </span>
            </div>
            <h4 className="font-sans font-bold text-sm text-white leading-snug">
              {activeData.name}
            </h4>
            <div className="flex items-center gap-3 mt-1 font-mono text-[11px] text-white/70">
              <span>Purity: <strong className="text-white">{activeData.purity}</strong></span>
              <span>·</span>
              <span>Spot: <strong className="text-copper-400">{activeData.spotPrice}</strong></span>
            </div>
          </div>
        </div>

        {/* Center/Right: Interactive Material Quick Selector Pills */}
        <div className="pointer-events-auto flex items-center gap-1.5 p-1.5 bg-[#090A0D]/90 border border-white/15 backdrop-blur-md rounded-full shadow-2xl overflow-x-auto max-w-full">
          {(Object.keys(CONTAINER_SPECIMENS) as ContainerSpecimenKey[]).map((key) => {
            const spec = CONTAINER_SPECIMENS[key];
            const isActive = activeSpecimen === key;
            return (
              <button
                key={key}
                onClick={() => handleSelectSpecimen(key)}
                className={`px-3 py-1.5 rounded-full font-mono text-[11px] transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? "bg-copper-500 text-white font-bold shadow-md scale-105"
                    : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
                title={`Inspect ${spec.name}`}
              >
                <span 
                  className="w-1.5 h-1.5 rounded-full" 
                  style={{ backgroundColor: spec.colorHex }}
                />
                <span>{spec.key.toUpperCase()}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Container Scrub Slider */}
        <div className="pointer-events-auto hidden lg:flex items-center gap-2.5 px-3 py-2 bg-[#090A0D]/90 border border-white/15 backdrop-blur-md rounded-md shadow-2xl font-mono text-[10px] text-white/70">
          <span className="uppercase tracking-wider flex items-center gap-1">
            {timelineProgress > 0.4 ? <Unlock className="w-3 h-3 text-copper-400" /> : <Lock className="w-3 h-3 text-white/50" />}
            <span>DOORS:</span>
          </span>
          <input 
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={timelineProgress}
            onChange={(e) => handleTimelineScrub(parseFloat(e.target.value))}
            className="w-24 accent-copper-500 cursor-pointer"
            aria-label="Container Door Open Timeline Scrub"
          />
          <span className="font-bold text-white w-8 text-right">
            {Math.round(timelineProgress * 100)}%
          </span>
        </div>

      </div>

    </div>
  );
};
