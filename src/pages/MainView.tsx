import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, SMAA, ToneMapping } from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import * as THREE from 'three';
import { Building } from '@/core/building/Building';
import { AnnotationSystem } from '@/core/annotation/AnnotationSystem';
import { ComponentTree } from '@/components/ComponentTree';
import { Toolbar } from '@/components/Toolbar';
import { InfoPanel } from '@/components/InfoPanel';
import { MortiseTenonModal } from '@/components/MortiseTenonModal';
import { TopNav } from '@/components/TopNav';
import { componentTree } from '@/data/pavilion';
import { useAppStore } from '@/store/useAppStore';

function CameraController() {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const targetPos = useAppStore((s) => s.cameraPosition);
  const targetLook = useAppStore((s) => s.cameraTarget);
  const animRef = useRef<number | null>(null);
  const prevTarget = useRef(targetPos);

  useFrame(() => {
    if (controlsRef.current) {
      const tp = new THREE.Vector3(...targetPos);
      const tl = new THREE.Vector3(...targetLook);
      controlsRef.current.target.lerp(tl, 0.08);
      camera.position.lerp(tp, 0.08);
      controlsRef.current.update();
    }
  });

  useEffect(() => {
    if (prevTarget.current !== targetPos) {
      prevTarget.current = targetPos;
    }
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [targetPos, targetLook]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      minDistance={200}
      maxDistance={2000}
      maxPolarAngle={Math.PI / 2.05}
      target={[...targetLook] as any}
    />
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.35} color="#E8D5B7" />
      <directionalLight
        position={[400, 700, 300]}
        intensity={1.2}
        color="#FFF4E0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-600}
        shadow-camera-right={600}
        shadow-camera-top={600}
        shadow-camera-bottom={-600}
      />
      <directionalLight
        position={[-300, 400, -200]}
        intensity={0.4}
        color="#B8C8E0"
      />
      <pointLight position={[0, 600, 0]} intensity={0.5} color="#FFE8C0" distance={1500} />
    </>
  );
}

export function MainView() {
  const setSelected = useAppStore((s) => s.setSelectedComponent);

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ background: '#0D0805' }}>
      <TopNav />
      <ComponentTree tree={componentTree} />
      <InfoPanel />
      <Toolbar />
      <MortiseTenonModal />

      <Canvas
        shadows
        camera={{ position: [600, 500, 600], fov: 45, near: 1, far: 5000 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, outputColorSpace: THREE.SRGBColorSpace }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelected(null);
        }}
      >
        <color attach="background" args={['#0D0805']} />
        <fog attach="fog" args={['#0D0805', 1200, 2800]} />

        <Suspense fallback={null}>
          <SceneLights />
          <CameraController />
          <Building />
          <AnnotationSystem />
          <ContactShadows
            position={[0, 0.5, 0]}
            opacity={0.6}
            scale={1500}
            blur={2.5}
            far={500}
            color="#000000"
          />
          <Environment preset="city" />
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.5}
              luminanceThreshold={0.75}
              luminanceSmoothing={0.9}
              mipmapBlur
              radius={0.8}
            />
            <SMAA />
            <ToneMapping mode={ToneMappingMode.ACES_FILMIC} adaptive />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
