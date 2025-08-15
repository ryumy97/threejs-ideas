import { shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

const ImageFadeMaterial = shaderMaterial(
  {
    uProgress: 0,
    uTexture1: null as THREE.Texture | null,
    uPlaneAspectRatio: 1.0,
    uTexture1AspectRatio: 1.0,
  },
  // vertex shader
  `
    varying vec2 vUv;
    uniform float uProgress;
    attribute float randomOffset;

    void main() {
      vUv = uv;

      float pixelStartTime = randomOffset; 
      vec3 displacedPosition = position;


      if (uProgress > 1.0) {
        float arrivalProgress = 0.0;
        
        if (2.0 - uProgress > pixelStartTime) {
          arrivalProgress = 1.0;
        }

        float displacementStrength = 2.0;

        displacedPosition.x -= (1.0 - arrivalProgress) * displacementStrength;
      }
      else {
        float arrivalProgress = 0.0;
        if (uProgress > pixelStartTime) {
          arrivalProgress = 1.0;
        }

        float displacementStrength = 2.0;

        displacedPosition.x += (1.0 - arrivalProgress) * displacementStrength;
      }

      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(displacedPosition, 1.0);
    }
  `,
  // fragment shader
  `
    varying vec2 vUv;
    uniform sampler2D uTexture1;
    uniform sampler2D uTexture2;
    uniform float uProgress;
    uniform float uPlaneAspectRatio;
    uniform float uTexture1AspectRatio;

    vec2 getCorrectedUv(vec2 uv, float planeAspectRatio, float textureAspectRatio) {
      vec2 newUv = uv;
      float scaleX = 1.0;
      float scaleY = 1.0;
      vec2 offset = vec2(0.0, 0.0);

      if (planeAspectRatio > textureAspectRatio) { // Plane is wider than texture (texture is taller)
        scaleX = planeAspectRatio / textureAspectRatio;
        offset.x = (1.0 - scaleX) * 0.5;
      } else { // Plane is taller than texture (texture is wider)
        scaleY = textureAspectRatio / planeAspectRatio;
        offset.y = (1.0 - scaleY) * 0.5;
      }

      newUv = (uv * vec2(scaleX, scaleY)) + offset;

      return newUv;
    }

    void main() {
      vec2 uv1 = getCorrectedUv(vUv, uPlaneAspectRatio, uTexture1AspectRatio);

      // Check if UV coordinates are outside the [0, 1] range
      if (uv1.x < 0.0 || uv1.x > 1.0 || uv1.y < 0.0 || uv1.y > 1.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0); // Fully transparent
      } else {
        vec4 texture1 = texture2D(uTexture1, uv1);
        gl_FragColor = texture1;
      }
    }
  `
);

export default ImageFadeMaterial;
