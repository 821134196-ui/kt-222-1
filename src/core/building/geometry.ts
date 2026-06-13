import * as THREE from 'three';

export function createColumnGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: d, width: w, height: h } = dimensions;
  const geo = new THREE.CylinderGeometry(d / 2, d / 2 * 0.95, h, 16, 1);
  geo.translate(0, h / 2, 0);
  return geo;
}

export function createBaseGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: l, width: w, height: h } = dimensions;
  const geo = new THREE.BoxGeometry(l, h, w);
  geo.translate(0, h / 2, 0);
  return geo;
}

export function createBeamGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: l, width: w, height: h } = dimensions;
  const geo = new THREE.BoxGeometry(l, h, w);
  geo.translate(0, h / 2, 0);
  return geo;
}

export function createFangGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: l, width: w, height: h } = dimensions;
  const geo = new THREE.BoxGeometry(w, h, l);
  geo.translate(0, h / 2, 0);
  return geo;
}

export function createPurlinGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: l, width: d, height: _h } = dimensions;
  const geo = new THREE.CylinderGeometry(d / 2, d / 2, l, 12, 1);
  geo.rotateZ(Math.PI / 2);
  geo.translate(0, d / 2, 0);
  return geo;
}

export function createRafterGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: l, width: w, height: h } = dimensions;
  const geo = new THREE.BoxGeometry(w, h, l);
  return geo;
}

export function createLuDouGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: l, width: w, height: h } = dimensions;
  const shape = new THREE.Shape();
  const topL = l * 0.5;
  const topW = w * 0.5;
  shape.moveTo(-l / 2, -w / 2);
  shape.lineTo(l / 2, -w / 2);
  shape.lineTo(l / 2, w / 2);
  shape.lineTo(-l / 2, w / 2);
  shape.closePath();
  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    steps: 2,
    depth: h,
    bevelEnabled: true,
    bevelThickness: h * 0.15,
    bevelSize: (l - topL) / 2,
    bevelSegments: 2
  };
  const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geo.rotateX(-Math.PI / 2);
  return geo;
}

export function createGongGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: l, width: w, height: h } = dimensions;
  const bodyGeo = new THREE.BoxGeometry(l, h, w);
  bodyGeo.translate(0, h / 2, 0);
  return bodyGeo;
}

export function createShuaTouGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: l, width: w, height: h } = dimensions;
  const geo = new THREE.BoxGeometry(l, h, w);
  geo.translate(l / 3, h / 2, 0);
  return geo;
}

export function createRoofGeometry(dimensions: { length: number; width: number; height: number }): THREE.BufferGeometry {
  const { length: l, width: w, height: h } = dimensions;
  const shape = new THREE.Shape();
  shape.moveTo(-l / 2, 0);
  shape.lineTo(0, w * 0.35);
  shape.lineTo(l / 2, 0);
  shape.lineTo(-l / 2, 0);
  shape.closePath();
  const extrude: THREE.ExtrudeGeometryOptions = {
    steps: 1,
    depth: w,
    bevelEnabled: false
  };
  const geo = new THREE.ExtrudeGeometry(shape, extrude);
  geo.translate(0, 0, -w / 2);
  geo.rotateX(-Math.PI / 2);
  return geo;
}
