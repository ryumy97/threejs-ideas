import { Canvas, extend } from "@react-three/fiber";
import { useState } from "react";
import { Carousel } from "./Carousel";
import { IMAGES } from "./constants";
import ImageFadeMaterial from "./ImageFadeMaterial";

extend({ ImageFadeMaterial });

export default function App() {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((index + 1) % IMAGES.length);
  const previous = () => setIndex((index - 1 + IMAGES.length) % IMAGES.length);

  return (
    <div>
      <div className="bg-black" style={{ height: "100vh" }}>
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ambientLight intensity={0.1} />
          <directionalLight color="red" position={[0, 0, 5]} />
          <Carousel index={index} />
        </Canvas>
      </div>
      <div style={{ position: "absolute", top: "50%", left: "10px" }}>
        <button
          onClick={previous}
          className="bg-white text-black rounded-full py-2 px-4 hover:bg-white/16 transition-all duration-300 ease-out"
        >
          Previous
        </button>
      </div>
      <div style={{ position: "absolute", top: "50%", right: "10px" }}>
        <button
          onClick={next}
          className="bg-white text-black rounded-full py-2 px-4 hover:bg-white/16 transition-all duration-300 ease-out"
        >
          Next
        </button>
      </div>
    </div>
  );
}
