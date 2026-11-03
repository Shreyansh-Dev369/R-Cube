# R3F Production Architecture

## Interactive 3D Canvas
```tsx
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Environment, ContactShadows } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function FloatingProduct() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    meshRef.current.rotation.y += delta * 0.4;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.35, 128, 32]} />
        <meshPhysicalMaterial roughness={0.1} metalness={0.9} color="#e5e5e5" clearcoat={1} />
      </mesh>
    </Float>
  );
}

export function ProductCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <Environment preset="city" />
        <FloatingProduct />
        <ContactShadows position={[0, -1.8, 0]} opacity={0.4} scale={10} blur={2} />
      </Suspense>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}
```