import { extend, useFrame, useLoader } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferAttribute, TextureLoader } from "three";
import { lerp } from "three/src/math/MathUtils";
import { IMAGES } from "./constants";
import ImageFadeMaterial from "./ImageFadeMaterial";
import { animate } from "motion";
import { useSpring } from "motion/react";
import { useControls } from "leva";

extend({ ImageFadeMaterial });

interface CarouselProps {
  index: number;
}

const planeArgs = [1, 1, 1, 1080]; // Add segments for more vertices

export function Carousel({ index }: CarouselProps) {
  const textures = useLoader(TextureLoader, IMAGES);

  const materialRef = useRef<any>(null!);
  const geometryRef = useRef<any>(null!);

  const indexProgress = useSpring(0, {
    stiffness: 1000,
    damping: 350,
  });

  const randomOffsets = useMemo(() => {
    const count = (planeArgs[2] + 1) * (planeArgs[3] + 1); // Corrected calculation
    const array = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      array[i] = Math.random();
    }
    return new BufferAttribute(array, 1);
  }, []);

  const { value } = useControls({
    value: 0,
  });

  useEffect(() => {
    if (!materialRef.current) return;

    indexProgress.set(index);
  }, [index, textures]);

  useFrame(() => {
    if (!materialRef.current) return;
    const progress = indexProgress.get();
    // const progress = value;

    const realIndex = Math.round(progress);

    materialRef.current.uProgress = (progress - realIndex) * 2 + 1;

    materialRef.current.uTexture1 = textures[realIndex];
    materialRef.current.uPlaneAspectRatio = planeArgs[0] / planeArgs[1];
    materialRef.current.uTexture1AspectRatio =
      textures[realIndex].image.naturalWidth /
      textures[realIndex].image.naturalHeight;
  });

  return (
    <mesh>
      {/* @ts-ignore */}
      <planeGeometry args={planeArgs} ref={geometryRef}>
        <bufferAttribute
          attach="attributes-randomOffset"
          args={[randomOffsets.array, randomOffsets.itemSize]}
        />
      </planeGeometry>
      {/* @ts-ignore */}
      <imageFadeMaterial ref={materialRef} />
    </mesh>
  );
}
