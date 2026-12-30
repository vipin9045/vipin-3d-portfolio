import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import "./ControlRoom.css";

function RoomEnvironment() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />

      <pointLight
        position={[-5, 4, 0]}
        color="#00ffa0"
        intensity={25}
      />

      <pointLight
        position={[5, 4, 0]}
        color="#0080ff"
        intensity={25}
      />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#101820" />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 3, -5]}>
        <boxGeometry args={[14, 6, 0.2]} />
        <meshStandardMaterial color="#111820" />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-7, 3, 0]}>
        <boxGeometry args={[0.2, 6, 10]} />
        <meshStandardMaterial color="#101820" />
      </mesh>

      {/* Right Wall */}
      <mesh position={[7, 3, 0]}>
        <boxGeometry args={[0.2, 6, 10]} />
        <meshStandardMaterial color="#101820" />
      </mesh>

      {/* Floor Grid */}
      <Grid
        position={[0, 0.02, 0]}
        args={[14, 10]}
        cellSize={0.5}
        cellColor="#16433e"
        sectionColor="#008c80"
        fadeDistance={25}
      />

      <OrbitControls
        target={[0, 2, -2]}
        enablePan={false}
        minDistance={5}
        maxDistance={18}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

function ControlRoom() {
  return (
    <div className="control-room">
      <Canvas camera={{ position: [0, 3.5, 9], fov: 55 }}>
        <color attach="background" args={["#03080d"]} />
        <RoomEnvironment />
      </Canvas>
    </div>
  );
}

export default ControlRoom;
