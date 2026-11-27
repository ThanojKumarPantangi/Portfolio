import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

const SERVICE_NODES = [
  { pos: [-0.62, 0.05, -0.62], color: '#3B82F6', phase: 0 },
  { pos: [0.62, 0.05, -0.62], color: '#60A5FA', phase: 1.5 },
  { pos: [-0.62, 0.05, 0.62], color: '#8B5CF6', phase: 3.0 },
  { pos: [0.62, 0.05, 0.62], color: '#A78BFA', phase: 4.5 },
];

const PACKET_PATHS = [
  { x: -0.62, z: -0.62, color: '#3B82F6', speed: 0.75, offset: 0.0 },
  { x: 0.62, z: -0.62, color: '#60A5FA', speed: 0.9, offset: 0.35 },
  { x: -0.62, z: 0.62, color: '#8B5CF6', speed: 0.8, offset: 0.65 },
  { x: 0.62, z: 0.62, color: '#A78BFA', speed: 0.85, offset: 0.15 },
];

export default function FloatingGeometry({ scrollProgress = 0 }) {
  const rootRef = useRef(null);
  const topLayerRef = useRef(null);
  const bottomLayerRef = useRef(null);
  const serviceRefs = useRef([]);
  const packetRefs = useRef([]);

  const verticalLines = useMemo(
    () =>
      SERVICE_NODES.map((node) => [
        [node.pos[0], 1.05, node.pos[2]],
        [node.pos[0], -1.05, node.pos[2]],
      ]),
    []
  );

  const horizontalMesh = useMemo(
    () => [
      [SERVICE_NODES[0].pos, SERVICE_NODES[1].pos],
      [SERVICE_NODES[1].pos, SERVICE_NODES[3].pos],
      [SERVICE_NODES[3].pos, SERVICE_NODES[2].pos],
      [SERVICE_NODES[2].pos, SERVICE_NODES[0].pos],
      [SERVICE_NODES[0].pos, SERVICE_NODES[3].pos],
      [SERVICE_NODES[1].pos, SERVICE_NODES[2].pos],
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      const targetRotY = -0.55 + state.pointer.x * 0.32 + Math.sin(t * 0.25) * 0.12 + scrollProgress * 0.9;
      const targetRotX = 0.38 - state.pointer.y * 0.22 + scrollProgress * 0.25;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.06);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.06);
      rootRef.current.position.y = Math.sin(t * 0.6) * 0.08;
    }

    if (topLayerRef.current) {
      topLayerRef.current.position.y = 1.05 + Math.sin(t * 0.9) * 0.04;
    }

    if (bottomLayerRef.current) {
      bottomLayerRef.current.position.y = -1.05 + Math.sin(t * 0.9 + Math.PI) * 0.03;
    }

    serviceRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const node = SERVICE_NODES[idx];
      mesh.position.y = 0.05 + Math.sin(t * 1.3 + node.phase) * 0.08;
    });

    packetRefs.current.forEach((packet, idx) => {
      if (!packet) return;
      const cfg = PACKET_PATHS[idx];
      const cycle = ((t * cfg.speed + cfg.offset) % 1);
      // Travel smoothly between bottom (-1.0) and top (+1.0)
      const y = idx % 2 === 0 ? -1.0 + cycle * 2.0 : 1.0 - cycle * 2.0;
      packet.position.set(cfg.x, y, cfg.z);
    });
  });

  return (
    <group ref={rootRef} scale={0.95} rotation={[0.38, -0.55, 0]}>
      {/* Top Layer: Client / Edge Interface */}
      <group ref={topLayerRef} position={[0, 1.05, 0]}>
        <mesh>
          <boxGeometry args={[2.1, 0.08, 2.1]} />
          <meshPhysicalMaterial
            color="#1e293b"
            metalness={0.5}
            roughness={0.2}
            clearcoat={1}
            transparent
            opacity={0.78}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[2.12, 0.09, 2.12]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#3B82F6"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>
      </group>

      {/* Middle Layer: 4 Modular Microservice Compute Blocks */}
      {SERVICE_NODES.map((node, idx) => (
        <group
          key={idx}
          ref={(el) => {
            serviceRefs.current[idx] = el;
          }}
          position={node.pos}
        >
          <mesh>
            <boxGeometry args={[0.58, 0.42, 0.58]} />
            <meshPhysicalMaterial
              color="#0f172a"
              metalness={0.75}
              roughness={0.18}
              clearcoat={0.9}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[0.6, 0.44, 0.6]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.55}
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>
        </group>
      ))}

      {/* Bottom Layer: Data Persistence & Cloud Infrastructure */}
      <group ref={bottomLayerRef} position={[0, -1.05, 0]}>
        <mesh>
          <boxGeometry args={[2.35, 0.14, 2.35]} />
          <meshPhysicalMaterial
            color="#0f172a"
            metalness={0.8}
            roughness={0.22}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[2.37, 0.15, 2.37]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>
      </group>

      {/* Vertical Optical Interconnects */}
      {verticalLines.map((pts, idx) => (
        <Line
          key={`v-${idx}`}
          points={pts}
          color={idx % 2 === 0 ? '#3B82F6' : '#8B5CF6'}
          lineWidth={1}
          transparent
          opacity={0.35}
        />
      ))}

      {/* Horizontal Service Mesh Links */}
      {horizontalMesh.map((pts, idx) => (
        <Line
          key={`h-${idx}`}
          points={pts}
          color="#60A5FA"
          lineWidth={0.8}
          transparent
          opacity={0.25}
        />
      ))}

      {/* Traveling Data Packets */}
      {PACKET_PATHS.map((cfg, idx) => (
        <mesh
          key={`p-${idx}`}
          ref={(el) => {
            packetRefs.current[idx] = el;
          }}
          position={[cfg.x, 0, cfg.z]}
        >
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color={cfg.color}
            emissive={cfg.color}
            emissiveIntensity={1.6}
          />
        </mesh>
      ))}
    </group>
  );
}
