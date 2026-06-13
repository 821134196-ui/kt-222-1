import { create } from 'zustand';
import type { CameraPreset } from '@/types';
import { cameraPresets } from '@/data/pavilion';

interface AppState {
  selectedComponentId: string | null;
  disassemblyProgress: number;
  isAnimating: boolean;
  isExploded: boolean;
  showAnnotations: boolean;
  showDimensions: boolean;
  currentCameraPreset: CameraPreset;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  currentDynasty: string;
  compareDynasty: string | null;
  showMortiseModal: boolean;
  selectedMortiseComponent: string | null;

  setSelectedComponent: (id: string | null) => void;
  setDisassemblyProgress: (p: number) => void;
  setIsAnimating: (a: boolean) => void;
  toggleExploded: () => void;
  toggleAnnotations: () => void;
  toggleDimensions: () => void;
  setCameraPreset: (preset: CameraPreset) => void;
  setCameraPosition: (pos: [number, number, number]) => void;
  setCameraTarget: (target: [number, number, number]) => void;
  setCurrentDynasty: (d: string) => void;
  setCompareDynasty: (d: string | null) => void;
  openMortiseModal: (componentId: string) => void;
  closeMortiseModal: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedComponentId: null,
  disassemblyProgress: 0,
  isAnimating: false,
  isExploded: false,
  showAnnotations: false,
  showDimensions: false,
  currentCameraPreset: 'axonometric',
  cameraPosition: cameraPresets.axonometric.position,
  cameraTarget: cameraPresets.axonometric.target,
  currentDynasty: 'song',
  compareDynasty: null,
  showMortiseModal: false,
  selectedMortiseComponent: null,

  setSelectedComponent: (id) => set({ selectedComponentId: id }),
  setDisassemblyProgress: (p) => set({ disassemblyProgress: Math.max(0, Math.min(1, p)) }),
  setIsAnimating: (a) => set({ isAnimating: a }),
  toggleExploded: () => set((s) => ({ isExploded: !s.isExploded, disassemblyProgress: s.isExploded ? 0 : 1 })),
  toggleAnnotations: () => set((s) => ({ showAnnotations: !s.showAnnotations })),
  toggleDimensions: () => set((s) => ({ showDimensions: !s.showDimensions })),
  setCameraPreset: (preset) => {
    const cfg = cameraPresets[preset];
    set({ currentCameraPreset: preset, cameraPosition: cfg.position, cameraTarget: cfg.target });
  },
  setCameraPosition: (pos) => set({ cameraPosition: pos }),
  setCameraTarget: (target) => set({ cameraTarget: target }),
  setCurrentDynasty: (d) => set({ currentDynasty: d }),
  setCompareDynasty: (d) => set({ compareDynasty: d }),
  openMortiseModal: (componentId) => set({ showMortiseModal: true, selectedMortiseComponent: componentId }),
  closeMortiseModal: () => set({ showMortiseModal: false, selectedMortiseComponent: null })
}));
