import { useMemo } from 'react';
import { AnnotationLabel } from './AnnotationLabel';
import { componentMetas } from '@/data/pavilion';
import { useAppStore } from '@/store/useAppStore';
import { buildStepTimings, computeComponentProgress, getTotalDuration } from '@/core/disassembly/DisassemblyEngine';
import { disassemblySequence } from '@/data/pavilion';

const stepTimings = buildStepTimings(disassemblySequence.order);
const totalDuration = getTotalDuration(stepTimings);

export function AnnotationSystem() {
  const showAnnotations = useAppStore((s) => s.showAnnotations);
  const showDimensions = useAppStore((s) => s.showDimensions);
  const progress = useAppStore((s) => s.disassemblyProgress);
  const selectedId = useAppStore((s) => s.selectedComponentId);

  const visibleMetas = useMemo(() => {
    if (!showAnnotations && !selectedId) return [];
    const metas = Object.values(componentMetas);
    if (selectedId) {
      return metas.filter((m) => m.id === selectedId);
    }
    return metas;
  }, [showAnnotations, selectedId]);

  if (!showAnnotations && !selectedId) return null;

  return (
    <group>
      {visibleMetas.map((meta) => {
        const stepTiming = stepTimings.find((s) => s.componentId === meta.id);
        let posX = meta.position[0];
        let posY = meta.position[1];
        let posZ = meta.position[2];
        if (stepTiming) {
          const localT = computeComponentProgress(stepTiming, progress, totalDuration);
          posX = meta.position[0] + (meta.disassembleTo[0] - meta.position[0]) * localT;
          posY = meta.position[1] + (meta.disassembleTo[1] - meta.position[1]) * localT;
          posZ = meta.position[2] + (meta.disassembleTo[2] - meta.position[2]) * localT;
        }
        return (
          <AnnotationLabel
            key={meta.id}
            meta={meta}
            worldPosition={[posX, posY, posZ]}
            showDimensions={showDimensions}
          />
        );
      })}
    </group>
  );
}
