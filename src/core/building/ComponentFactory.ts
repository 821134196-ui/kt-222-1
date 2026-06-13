import * as THREE from 'three';
import type { ComponentMeta } from '@/types';
import {
  createColumnGeometry,
  createBaseGeometry,
  createBeamGeometry,
  createFangGeometry,
  createPurlinGeometry,
  createRafterGeometry,
  createLuDouGeometry,
  createGongGeometry,
  createShuaTouGeometry,
  createRoofGeometry
} from './geometry';

const woodMaterialMap: Record<string, THREE.MeshStandardMaterialParameters> = {
  '杉木': { color: '#A67C52', roughness: 0.75, metalness: 0.05 },
  '楠木': { color: '#8B5A2B', roughness: 0.7, metalness: 0.08 },
  '杉木薄板': { color: '#C8996C', roughness: 0.8, metalness: 0.03 }
};

export function createMaterial(materialName: string, isSelected: boolean, isHighlight: boolean): THREE.Material {
  const baseParams = woodMaterialMap[materialName] || { color: '#A67C52', roughness: 0.75, metalness: 0.05 };

  if (materialName === '青石') {
    return new THREE.MeshStandardMaterial({
      color: isSelected ? '#DAA520' : isHighlight ? '#4A90A4' : '#8A8A8A',
      roughness: 0.85,
      metalness: 0.1,
      emissive: isSelected ? '#3D2B00' : '#000000',
      emissiveIntensity: isSelected ? 0.25 : 0
    });
  }

  return new THREE.MeshStandardMaterial({
    ...baseParams,
    color: isSelected ? '#FFD700' : isHighlight ? '#E08040' : baseParams.color,
    emissive: isSelected ? '#6B4A00' : isHighlight ? '#4A2000' : '#000000',
    emissiveIntensity: isSelected ? 0.35 : isHighlight ? 0.15 : 0
  });
}

export function createGeometry(meta: ComponentMeta): THREE.BufferGeometry {
  const { category, dimensions } = meta;
  switch (category) {
    case 'column':
      return createColumnGeometry(dimensions);
    case 'base':
      return createBaseGeometry(dimensions);
    case 'beam':
      return createBeamGeometry(dimensions);
    case 'fang':
      return createFangGeometry(dimensions);
    case 'purlin':
      return createPurlinGeometry(dimensions);
    case 'rafter':
      return createRafterGeometry(dimensions);
    case 'dougong':
      if (meta.id.startsWith('lu-dou')) return createLuDouGeometry(dimensions);
      if (meta.id.startsWith('shua-tou')) return createShuaTouGeometry(dimensions);
      return createGongGeometry(dimensions);
    case 'roof':
      return createRoofGeometry(dimensions);
    default:
      return new THREE.BoxGeometry(dimensions.length, dimensions.height, dimensions.width);
  }
}

export function createWireframeOutline(geometry: THREE.BufferGeometry): THREE.LineSegments {
  const edges = new THREE.EdgesGeometry(geometry, 20);
  const material = new THREE.LineBasicMaterial({
    color: '#FFD700',
    transparent: true,
    opacity: 0.8
  });
  return new THREE.LineSegments(edges, material);
}
