'use client';

import React from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';

interface RackProps {
  id: string;
  code: string;
  position: [number, number, number];
  zoneCode: string;
}

const RACK_DEFINITIONS: Array<{ id: string; code: string; pos: [number, number, number]; zone: string }> = [
  { id: 'rack-a1', code: 'Rack A-01', pos: [-16, 0, -12], zone: 'ZONE-A' },
  { id: 'rack-a2', code: 'Rack A-02', pos: [-12, 0, -12], zone: 'ZONE-A' },
  { id: 'rack-a3', code: 'Rack A-03', pos: [-16, 0, -4], zone: 'ZONE-A' },
  { id: 'rack-a4', code: 'Rack A-04', pos: [-12, 0, -4], zone: 'ZONE-A' },

  { id: 'rack-b1', code: 'Rack B-01', pos: [4, 0, -12], zone: 'ZONE-B' },
  { id: 'rack-b2', code: 'Rack B-02', pos: [8, 0, -12], zone: 'ZONE-B' },
  { id: 'rack-b3', code: 'Rack B-03', pos: [4, 0, -4], zone: 'ZONE-B' },
  { id: 'rack-b4', code: 'Rack B-04', pos: [8, 0, -4], zone: 'ZONE-B' },

  { id: 'rack-c1', code: 'Rack C-01', pos: [-16, 0, 14], zone: 'ZONE-C' },
  { id: 'rack-c2', code: 'Rack C-02', pos: [-12, 0, 14], zone: 'ZONE-C' },

  { id: 'rack-d1', code: 'Rack D-01', pos: [4, 0, 14], zone: 'ZONE-D' },
  { id: 'rack-d2', code: 'Rack D-02', pos: [8, 0, 14], zone: 'ZONE-D' },
];

export const Racks: React.FC = () => {
  const { viewMode, setSelectedObject } = useWarehouseStore();

  const handleRackClick = (code: string, id: string) => {
    setSelectedObject({
      type: 'RACK',
      id,
      title: code,
      data: { rackCode: code },
    });
  };

  return (
    <group>
      {RACK_DEFINITIONS.map((r) => {
        let boxColor = '#38496b'; // standard steel blue

        if (viewMode === 'HEATMAP') {
          boxColor = r.zone === 'ZONE-A' ? '#f43f5e' : r.zone === 'ZONE-B' ? '#f59e0b' : '#10b981';
        } else if (viewMode === 'CONGESTION' && r.zone === 'ZONE-B') {
          boxColor = '#8b5cf6'; // purple congestion highlight
        } else if (viewMode === 'OCCUPANCY') {
          boxColor = '#00f0ff';
        }

        return (
          <group
            key={r.id}
            position={r.pos}
            onClick={(e) => {
              e.stopPropagation();
              handleRackClick(r.code, r.id);
            }}
          >
            {/* Rack Uprights (Vertical Steel Posts) */}
            <mesh position={[-1.2, 2.5, -0.6]}>
              <boxGeometry args={[0.1, 5, 0.1]} />
              <meshStandardMaterial color="#1a2235" roughness={0.3} metalness={0.8} />
            </mesh>
            <mesh position={[1.2, 2.5, -0.6]}>
              <boxGeometry args={[0.1, 5, 0.1]} />
              <meshStandardMaterial color="#1a2235" roughness={0.3} metalness={0.8} />
            </mesh>
            <mesh position={[-1.2, 2.5, 0.6]}>
              <boxGeometry args={[0.1, 5, 0.1]} />
              <meshStandardMaterial color="#1a2235" roughness={0.3} metalness={0.8} />
            </mesh>
            <mesh position={[1.2, 2.5, 0.6]}>
              <boxGeometry args={[0.1, 5, 0.1]} />
              <meshStandardMaterial color="#1a2235" roughness={0.3} metalness={0.8} />
            </mesh>

            {/* Horizontal Beams / Shelves */}
            {[0.8, 2.2, 3.6, 4.8].map((lvlY, i) => (
              <group key={i}>
                <mesh position={[0, lvlY, 0]}>
                  <boxGeometry args={[2.5, 0.08, 1.2]} />
                  <meshStandardMaterial color="#26334d" metalness={0.6} />
                </mesh>

                {/* Boxes / Cargo Packages on Shelves */}
                <mesh position={[-0.6, lvlY + 0.35, 0]}>
                  <boxGeometry args={[0.7, 0.6, 0.7]} />
                  <meshStandardMaterial color={boxColor} roughness={0.4} />
                </mesh>
                <mesh position={[0.6, lvlY + 0.35, 0]}>
                  <boxGeometry args={[0.7, 0.6, 0.7]} />
                  <meshStandardMaterial
                    color={r.code === 'Rack A-01' && i === 0 ? '#f59e0b' : boxColor}
                    roughness={0.4}
                  />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}
    </group>
  );
};
