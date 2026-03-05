import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Box, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface CubeVisualizationProps {
  facelets?: number[]; // Assuming this is the format from gan-web-bluetooth
}

const COLORS = [
  0xffffff, // White
  0xffff00, // Yellow
  0x00ff00, // Green
  0x0000ff, // Blue
  0xffa500, // Orange
  0xff0000, // Red
];

export const CubeVisualization: React.FC<CubeVisualizationProps> = ({ facelets }) => {
  // This is a placeholder. A full cube visualization is complex.
  // For now, let's render a simple 3x3x3 grid of boxes.
  
  const cubes = useMemo(() => {
    const items = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          items.push({ position: [x, y, z] });
        }
      }
    }
    return items;
  }, []);

  return (
    <div className="w-full h-64">
      <Canvas camera={{ position: [3, 3, 3] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        {cubes.map((cube, i) => (
          <Box key={i} position={cube.position as [number, number, number]} args={[0.9, 0.9, 0.9]}>
            <meshStandardMaterial color={0x333333} />
          </Box>
        ))}
        <OrbitControls />
      </Canvas>
    </div>
  );
};
