import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { studioTextures } from "./textures";

export const useMainStudioTextures = () => {
  const textures = useTexture(studioTextures.main);
  Object.values(textures).forEach((texture) => {
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
  });
  return textures;
};
