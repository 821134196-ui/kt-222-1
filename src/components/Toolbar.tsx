import { useRef, useEffect } from 'react';
import { Play, RotateCcw, Maximize2, Tag, Ruler, Eye, Camera as CameraIcon, Pause } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { disassemblySequence } from '@/data/pavilion';
import { buildStepTimings, getTotalDuration } from '@/core/disassembly/DisassemblyEngine';
import type { CameraPreset } from '@/types';

const stepTimings = buildStepTimings(disassemblySequence.order);
const totalDuration = getTotalDuration(stepTimings);

export function Toolbar() {
  const progress = useAppStore((s) => s.disassemblyProgress);
  const setProgress = useAppStore((s) => s.setDisassemblyProgress);
  const isAnimating = useAppStore((s) => s.isAnimating);
  const setIsAnimating = useAppStore((s) => s.setIsAnimating);
  const isExploded = useAppStore((s) => s.isExploded);
  const toggleExploded = useAppStore((s) => s.toggleExploded);
  const showAnnotations = useAppStore((s) => s.showAnnotations);
  const toggleAnnotations = useAppStore((s) => s.toggleAnnotations);
  const showDimensions = useAppStore((s) => s.showDimensions);
  const toggleDimensions = useAppStore((s) => s.toggleDimensions);
  const setCameraPreset = useAppStore((s) => s.setCameraPreset);

  const animRef = useRef<number | null>(null);
  const directionRef = useRef<1 | -1>(1);
  const startTimeRef = useRef<number>(0);
  const startProgressRef = useRef<number>(0);

  useEffect(() => {
    if (isAnimating) {
      startTimeRef.current = performance.now();
      startProgressRef.current = progress;
      const animate = () => {
        const elapsed = performance.now() - startTimeRef.current;
        const targetDuration = totalDuration * 0.6;
        const delta = (elapsed / targetDuration) * directionRef.current;
        const newProgress = Math.max(0, Math.min(1, startProgressRef.current + delta));
        setProgress(newProgress);
        if (newProgress <= 0 || newProgress >= 1) {
          setIsAnimating(false);
          return;
        }
        animRef.current = requestAnimationFrame(animate);
      };
      animRef.current = requestAnimationFrame(animate);
    } else if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isAnimating, setProgress, setIsAnimating, progress]);

  const handlePlay = () => {
    if (isAnimating) {
      setIsAnimating(false);
    } else {
      directionRef.current = progress >= 1 ? -1 : 1;
      setIsAnimating(true);
    }
  };

  const handleReset = () => {
    setIsAnimating(false);
    setProgress(0);
  };

  const cameraPresets: { id: CameraPreset; label: string }[] = [
    { id: 'front', label: '正视' },
    { id: 'side', label: '侧视' },
    { id: 'top', label: '俯视' },
    { id: 'axonometric', label: '轴测' }
  ];

  const btnBase = `flex items-center gap-1.5 px-3 py-2 rounded text-sm transition-all duration-200 border
    hover:brightness-110 active:scale-95`;

  return (
    <div
      className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-xl px-4 py-3 flex items-center gap-3 z-10 shadow-2xl"
      style={{
        background: 'linear-gradient(180deg, rgba(58, 36, 16, 0.96) 0%, rgba(42, 26, 10, 0.96) 100%)',
        border: '1px solid #5C3A21',
        backdropFilter: 'blur(10px)'
      }}
    >
      <button
        className={btnBase}
        style={{
          background: isAnimating ? 'linear-gradient(180deg, #8B3030, #6B2020)' : 'linear-gradient(180deg, #B33A3A, #8B2A2A)',
          borderColor: '#D44A4A',
          color: '#F5EFE0'
        }}
        onClick={handlePlay}
      >
        {isAnimating ? <Pause size={16} /> : <Play size={16} />}
        {progress === 0 ? '逐步拆解' : progress === 1 ? '反向组装' : isAnimating ? '暂停' : '继续'}
      </button>

      <div className="flex items-center gap-2 px-2">
        <span className="text-[#B8935A] text-xs w-10 text-right">{Math.round(progress * 100)}%</span>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          onChange={(e) => {
            setIsAnimating(false);
            setProgress(Number(e.target.value) / 100);
          }}
          className="w-36 accent-[#B33A3A] cursor-pointer"
        />
      </div>

      <div className="w-px h-6 bg-[#5C3A21]" />

      <button
        className={btnBase}
        style={{
          background: isExploded ? 'linear-gradient(180deg, #8B6B2A, #6B4A1A)' : 'linear-gradient(180deg, #5C3A21, #4A2E18)',
          borderColor: '#8B5A2B',
          color: '#F5EFE0'
        }}
        onClick={toggleExploded}
      >
        <Maximize2 size={16} />
        {isExploded ? '收回' : '爆炸视图'}
      </button>

      <button
        className={btnBase}
        style={{
          background: 'linear-gradient(180deg, #5C3A21, #4A2E18)',
          borderColor: '#8B5A2B',
          color: '#F5EFE0'
        }}
        onClick={handleReset}
      >
        <RotateCcw size={16} />
        重置
      </button>

      <div className="w-px h-6 bg-[#5C3A21]" />

      <button
        className={btnBase}
        style={{
          background: showAnnotations ? 'linear-gradient(180deg, #8B6B2A, #6B4A1A)' : 'linear-gradient(180deg, #5C3A21, #4A2E18)',
          borderColor: '#8B5A2B',
          color: '#F5EFE0'
        }}
        onClick={toggleAnnotations}
      >
        <Tag size={16} />
        标注
      </button>

      <button
        className={btnBase}
        style={{
          background: showDimensions ? 'linear-gradient(180deg, #8B6B2A, #6B4A1A)' : 'linear-gradient(180deg, #5C3A21, #4A2E18)',
          borderColor: '#8B5A2B',
          color: '#F5EFE0'
        }}
        onClick={toggleDimensions}
      >
        <Ruler size={16} />
        尺寸
      </button>

      <div className="w-px h-6 bg-[#5C3A21]" />

      <div className="flex items-center gap-1">
        <Eye size={14} className="text-[#B8935A]" />
        {cameraPresets.map((preset) => (
          <button
            key={preset.id}
            className="px-2 py-1 rounded text-xs transition-all border"
            style={{
              background: 'linear-gradient(180deg, #5C3A21, #4A2E18)',
              borderColor: '#8B5A2B',
              color: '#F5EFE0'
            }}
            onClick={() => setCameraPreset(preset.id)}
          >
            {preset.label}
          </button>
        ))}
        <CameraIcon size={14} className="text-[#B8935A] ml-1" />
      </div>
    </div>
  );
}
