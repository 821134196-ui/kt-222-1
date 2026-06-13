import * as THREE from 'three';
import { easeInOutCubic } from '@/utils/easing';

export interface EasingMap {
  [key: string]: (t: number) => number;
}

export const easings: EasingMap = {
  easeInOutCubic,
  linear: (t) => t,
  easeOut: (t) => 1 - Math.pow(1 - t, 3)
};

export interface StepTiming {
  componentId: string;
  startTime: number;
  endTime: number;
  duration: number;
  easing: string;
}

export function buildStepTimings(sequence: { componentId: string; delay: number; duration: number; easing: string }[]): StepTiming[] {
  let currentTime = 0;
  return sequence.map((step) => {
    currentTime += step.delay;
    const startTime = currentTime;
    const endTime = currentTime + step.duration;
    currentTime = endTime;
    return {
      componentId: step.componentId,
      startTime,
      endTime,
      duration: step.duration,
      easing: step.easing
    };
  });
}

export function getTotalDuration(steps: StepTiming[]): number {
  if (steps.length === 0) return 0;
  return steps[steps.length - 1].endTime;
}

export function interpolateVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): THREE.Vector3 {
  return new THREE.Vector3(
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t
  );
}

export function computeComponentProgress(
  stepTiming: StepTiming,
  globalProgress: number,
  totalDuration: number
): number {
  const globalTime = globalProgress * totalDuration;
  if (globalTime <= stepTiming.startTime) return 0;
  if (globalTime >= stepTiming.endTime) return 1;
  const localT = (globalTime - stepTiming.startTime) / stepTiming.duration;
  const easingFn = easings[stepTiming.easing] || easeInOutCubic;
  return easingFn(localT);
}
