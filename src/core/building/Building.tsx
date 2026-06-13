import { useMemo } from 'react';
import { BuildingComponent } from './Component';
import { componentMetas } from '@/data/pavilion';
import { useAppStore } from '@/store/useAppStore';
import { dynasties } from '@/data/pavilion';

interface BuildingProps {
  dynastyId?: string;
  highlightDiff?: boolean;
}

export function Building({ dynastyId, highlightDiff = false }: BuildingProps) {
  const currentDynasty = dynastyId || useAppStore((s) => s.currentDynasty);
  const compareDynasty = useAppStore((s) => s.compareDynasty);

  const highlightSet = useMemo(() => {
    if (!highlightDiff || !compareDynasty) return new Set<string>();
    const d = dynasties.find((x) => x.id === currentDynasty);
    return new Set(d?.highlightDiffIds || []);
  }, [highlightDiff, compareDynasty, currentDynasty]);

  const metas = useMemo(() => Object.values(componentMetas), []);

  return (
    <group>
      {metas.map((meta) => (
        <BuildingComponent
          key={meta.id}
          meta={meta}
          highlightOverride={highlightSet.has(meta.id)}
        />
      ))}
      <mesh receiveShadow position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[800, 64]} />
        <meshStandardMaterial color="#1A1510" roughness={0.95} metalness={0.02} />
      </mesh>
      <gridHelper args={[800, 40, '#2A2015', '#201810']} position={[0, 0.02, 0]} />
    </group>
  );
}
