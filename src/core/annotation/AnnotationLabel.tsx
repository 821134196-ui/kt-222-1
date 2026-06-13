import { Html } from '@react-three/drei';
import type { ComponentMeta } from '@/types';

interface AnnotationLabelProps {
  meta: ComponentMeta;
  worldPosition: [number, number, number];
  showDimensions?: boolean;
}

export function AnnotationLabel({ meta, worldPosition, showDimensions = false }: AnnotationLabelProps) {
  const [x, y, z] = worldPosition;
  const offsetY = meta.dimensions.height / 2 + 40;

  return (
    <group position={[x, y + offsetY, z]}>
      <Html
        center
        distanceFactor={12}
        position={[0, 0, 0]}
        style={{ pointerEvents: 'none' }}
      >
        <div
          style={{
            background: 'rgba(245, 239, 224, 0.95)',
            border: '1px solid #5C3A21',
            borderRadius: '4px',
            padding: '4px 10px',
            fontSize: '13px',
            color: '#3A2410',
            fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            position: 'relative'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '8px', height: '8px', background: '#B33A3A', borderRadius: '50%' }} />
            {meta.name}
          </div>
          {showDimensions && (
            <div style={{ fontSize: '11px', fontWeight: 400, color: '#6B4A2E', marginTop: '2px' }}>
              {meta.dimensions.length}×{meta.dimensions.width}×{meta.dimensions.height} cm
            </div>
          )}
          <div
            style={{
              position: 'absolute',
              bottom: '-6px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '0',
              height: '0',
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: '6px solid #5C3A21'
            }}
          />
        </div>
      </Html>
      <line>
        <bufferGeometry
          attach="geometry"
          onUpdate={(geo) => {
            const positions = new Float32Array([0, -offsetY, 0, 0, 0, 0]);
            geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geo.computeBoundingSphere();
          }}
        />
        <lineBasicMaterial color="#B33A3A" linewidth={1} />
      </line>
    </group>
  );
}

import * as THREE from 'three';
