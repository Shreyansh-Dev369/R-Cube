# Complete WebGL Resource Disposal

```ts
export function disposeScene(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry?.dispose();
    if (Array.isArray(object.material)) {
      object.material.forEach((mat) => disposeMaterial(mat));
    } else if (object.material) {
      disposeMaterial(object.material);
    }
  });
  renderer.dispose();
}

function disposeMaterial(mat: THREE.Material) {
  Object.keys(mat).forEach((prop) => {
    const value = (mat as any)[prop];
    if (value && typeof value.dispose === "function") {
      value.dispose();
    }
  });
  mat.dispose();
}
```