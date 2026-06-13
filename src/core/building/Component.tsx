import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ComponentMeta } from '@/types';
import { createGeometry, createMaterial } from './ComponentFactory';
import { useAppStore } from '@/store/useAppStore';
import { buildStepTimings, computeComponentProgress, getTotalDuration, interpolateVec3 } from '@/core/disassembly/DisassemblyEngine';
import { disassemblySequence } from '@/data/pavilion';

interface BuildingComponentProps {
  meta: ComponentMeta;
  highlightOverride?: boolean;
}

const stepTimings = buildStepTimings(disassemblySequence.order);
const totalDuration = getTotalDuration(stepTimings);

export function BuildingComponent({ meta, highlightOverride }: BuildingComponentProps) {
  const groupRef = useRef<THREE.Group>(null);
  const selectedId = useAppStore((s) => s.selectedComponentId);
  const setSelected = useAppStore((s) => s.setSelectedComponent);
  const progress = useAppStore((s) => s.disassemblyProgress);
  const openMortise = useAppStore((s) => s.openMortiseModal);
  const compareDynasty = useAppStore((s) => s.compareDynasty);
  const currentDynasty = useAppStore((s) => s.currentDynasty);

  const stepTiming = useMemo(() => stepTimings.find((s) => s.componentId === meta.id), [meta.id]);
  const isSelected = selectedId === meta.id;
  const isHighlight = Boolean(highlightOverride);

  const geometry = useMemo(() => createGeometry(meta), [meta]);
  const material = useMemo(() => createMaterial(meta.material, isSelected, isHighlight), [meta.material, isSelected, isHighlight]);

  useEffect(() => {
    (material as THREE.MeshStandardMaterial).needsUpdate = true;
  }, [material, isSelected, isHighlight]);

  useFrame(() => {
    if (!groupRef.current || !stepTiming) return;
    const localT = computeComponentProgress(stepTiming, progress, totalDuration);
    const startPos = new THREE.Vector3(...meta.position);
    const endPos = new THREE.Vector3(...meta.disassembleTo);
    const pos = startPos.clone().lerp(endPos, localT);
    groupRef.current.position.copy(pos);

    const startRot = new THREE.Euler(...meta.rotation);
    const extraRotY = localT * 0.15;
    groupRef.current.rotation.set(startRot.x, startRot.y + extraRotY, startRot.z);
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    setSelected(meta.id);
    if (meta.mortiseTenon && e.delta < 2) {
      // double click
    }
  };

  const handleDoubleClick = (e: any) => {
    e.stopPropagation();
    if (meta.mortiseTenon) {
      openMortise(meta.id);
    }
  };

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    document.body.style.cursor = 'default';
  };

  const _ = compareDynasty && currentDynasty;

  return (
    <group ref={groupRef}>
      <mesh
        geometry={geometry}
        material={material}
        castShadow
        receiveShadow
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        userData={{ componentId: meta.id }}
      />
      {isSelected && (
        <lineSegments>
          <edgesGeometry args={[geometry, 15]} />
          <lineBasicMaterial color="#FFE066" transparent opacity={0.95} linewidth={2} />
        </lineSegments>
      )}
    </group>
  );
}

export { interpolateVec3 };
