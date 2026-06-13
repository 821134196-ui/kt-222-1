import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Building } from '@/core/building/Building';
import { TopNav } from '@/components/TopNav';
import { dynasties } from '@/data/pavilion';
import { useAppStore } from '@/store/useAppStore';
import { ArrowLeftRight } from 'lucide-react';

function DynastyCard({ dynasty, active, onClick }: { dynasty: typeof dynasties[number]; active: boolean; onClick: () => void }) {
  return (
    <button
      className={`px-4 py-2 rounded-lg transition-all duration-200 text-left border ${active ? 'scale-105' : 'hover:scale-[1.02]'}`}
      style={{
        background: active ? 'linear-gradient(135deg, #B33A3A, #8B2A2A)' : 'linear-gradient(135deg, #5C3A21, #3A2410)',
        borderColor: active ? '#D44A4A' : '#8B5A2B',
        color: '#F5EFE0',
        boxShadow: active ? '0 4px 16px rgba(179, 58, 58, 0.4)' : 'none'
      }}
      onClick={onClick}
    >
      <div className="font-bold" style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif', fontSize: '16px' }}>
        {dynasty.name}
      </div>
      <div className="text-xs opacity-80 mt-0.5">{dynasty.period}</div>
    </button>
  );
}

export function CompareView() {
  const currentDynasty = useAppStore((s) => s.currentDynasty);
  const compareDynasty = useAppStore((s) => s.compareDynasty);
  const setCurrent = useAppStore((s) => s.setCurrentDynasty);
  const setCompare = useAppStore((s) => s.setCompareDynasty);

  const current = dynasties.find((d) => d.id === currentDynasty) || dynasties[0];
  const compare = compareDynasty ? dynasties.find((d) => d.id === compareDynasty) : null;

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ background: '#0D0805' }}>
      <TopNav />

      <div className="absolute top-16 left-0 right-0 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-[#F5EFE0] font-bold text-2xl tracking-wider"
              style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}
            >
              朝代形制对比
            </h2>
            <p className="text-[#B8935A] text-sm">选择两个朝代对比建筑构件差异（高亮显示）</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <span className="text-[#B8935A] text-sm flex items-center mr-1">基准:</span>
              {dynasties.map((d) => (
                <DynastyCard key={d.id} dynasty={d} active={currentDynasty === d.id} onClick={() => setCurrent(d.id)} />
              ))}
            </div>
            <ArrowLeftRight size={20} className="text-[#B8935A]" />
            <div className="flex gap-2">
              <span className="text-[#B8935A] text-sm flex items-center mr-1">对比:</span>
              {dynasties.map((d) => (
                <button
                  key={d.id}
                  className="px-3 py-1.5 rounded text-sm transition-all border"
                  style={{
                    background: compareDynasty === d.id ? 'linear-gradient(135deg, #8B6B2A, #6B4A1A)' : 'rgba(92, 58, 33, 0.3)',
                    borderColor: compareDynasty === d.id ? '#D4A04A' : '#5C3A21',
                    color: '#F5EFE0'
                  }}
                  onClick={() => setCompare(compareDynasty === d.id ? null : d.id)}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-56 left-0 right-0 bottom-0 flex">
        <div className="flex-1 relative border-r" style={{ borderColor: '#3A2410' }}>
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded"
            style={{
              background: 'linear-gradient(90deg, #5C3A21, #3A2410)',
              border: '1px solid #8B5A2B',
              color: '#F5EFE0'
            }}
          >
            <span style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>{current.name}建筑</span>
            <span className="text-[#B8935A] text-xs ml-2">{current.period}</span>
          </div>
          <Canvas
            shadows
            camera={{ position: [500, 400, 500], fov: 45, near: 1, far: 5000 }}
            gl={{ antialias: true }}
          >
            <color attach="background" args={['#0D0805']} />
            <fog attach="fog" args={['#0D0805', 1000, 2500]} />
            <ambientLight intensity={0.4} color="#E8D5B7" />
            <directionalLight position={[300, 600, 300]} intensity={1.1} color="#FFF4E0" castShadow />
            <Suspense fallback={null}>
              <OrbitControls enableDamping dampingFactor={0.08} minDistance={200} maxDistance={1500} target={[0, 280, 0]} />
              <Building dynastyId={current.id} highlightDiff={!!compareDynasty} />
            </Suspense>
          </Canvas>
          <div
            className="absolute bottom-4 left-4 right-4 rounded-lg p-3 text-sm"
            style={{
              background: 'rgba(58, 36, 16, 0.9)',
              border: '1px solid #5C3A21',
              color: '#F5EFE0'
            }}
          >
            <div className="font-bold mb-1" style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>
              {current.name}特征
            </div>
            <p className="text-[#D4B896] text-xs leading-relaxed">{current.characteristics}</p>
          </div>
        </div>

        <div className="flex-1 relative">
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded"
            style={{
              background: compare
                ? 'linear-gradient(90deg, #8B6B2A, #6B4A1A)'
                : 'linear-gradient(90deg, #3A2410, #1A0F05)',
              border: `1px solid ${compare ? '#D4A04A' : '#3A2410'}`,
              color: compare ? '#F5EFE0' : '#8B5A2B'
            }}
          >
            <span style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>
              {compare ? compare.name + '建筑' : '请选择对比朝代'}
            </span>
            {compare && <span className="text-[#FFE066] text-xs ml-2">{compare.period}</span>}
          </div>
          <Canvas
            shadows
            camera={{ position: [500, 400, 500], fov: 45, near: 1, far: 5000 }}
            gl={{ antialias: true }}
          >
            <color attach="background" args={['#0D0805']} />
            <fog attach="fog" args={['#0D0805', 1000, 2500]} />
            <ambientLight intensity={0.4} color="#E8D5B7" />
            <directionalLight position={[300, 600, 300]} intensity={1.1} color="#FFF4E0" castShadow />
            <Suspense fallback={null}>
              <OrbitControls enableDamping dampingFactor={0.08} minDistance={200} maxDistance={1500} target={[0, 280, 0]} />
              {compare && <Building dynastyId={compare.id} highlightDiff={true} />}
            </Suspense>
          </Canvas>
          {compare && (
            <div
              className="absolute bottom-4 left-4 right-4 rounded-lg p-3 text-sm"
              style={{
                background: 'rgba(107, 74, 26, 0.9)',
                border: '1px solid #8B6B2A',
                color: '#F5EFE0'
              }}
            >
              <div className="font-bold mb-1" style={{ fontFamily: '"Source Han Serif SC", "Noto Serif SC", serif' }}>
                {compare.name}特征
              </div>
              <p className="text-[#FFE066]/90 text-xs leading-relaxed">{compare.characteristics}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
