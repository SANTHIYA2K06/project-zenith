// 3D rotating globe using three.js — green & blue themed.
// User can drag to rotate, and click the surface to select their location.
// Shows satellite markers orbiting above and the selected location pin.

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { Observer } from '../lib/useSkyData';
import type { LatLng } from '../lib/satellite';

type Props = {
  observer: Observer;
  onSelect: (loc: LatLng) => void;
  satellites?: Array<{ groundLat: number; groundLng: number; color: string; name: string; orbitType?: string }>;
};

const GLOBE_RADIUS = 2;
const DEG = Math.PI / 180;

// Convert lat/lng (deg) to a 3D vector on a sphere of given radius.
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * DEG;
  const theta = (lng + 180) * DEG;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

// Procedurally generate an earth-like texture (continents + ocean) using
// simplified continent polygons painted onto a canvas. Returns a THREE.Texture.
function createEarthTexture(): THREE.Texture {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Ocean gradient
  const ocean = ctx.createLinearGradient(0, 0, 0, h);
  ocean.addColorStop(0, '#0a3556');
  ocean.addColorStop(0.5, '#0b4a73');
  ocean.addColorStop(1, '#062235');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, w, h);

  // Subtle grid
  ctx.strokeStyle = 'rgba(120,180,255,0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 12; i++) {
    const y = (i / 12) * h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let i = 0; i <= 24; i++) {
    const x = (i / 24) * w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Continent polygons (same as 2D map, scaled to canvas equirectangular)
  const CONTINENTS: number[][][] = [
    [[-168,66],[-156,71],[-128,70],[-95,80],[-65,82],[-55,60],[-65,47],[-80,32],[-97,26],[-105,22],[-110,23],[-118,32],[-125,40],[-130,55],[-135,60],[-168,66]],
    [[-105,22],[-90,18],[-83,15],[-77,12],[-83,8],[-90,14],[-100,16],[-105,22]],
    [[-78,12],[-62,10],[-50,5],[-35,-5],[-38,-15],[-45,-23],[-58,-34],[-65,-42],[-72,-52],[-75,-50],[-72,-35],[-78,-20],[-82,-5],[-80,5],[-78,12]],
    [[-9,36],[15,38],[28,40],[40,42],[45,50],[40,60],[30,70],[10,72],[-5,60],[-8,50],[-9,36]],
    [[-17,32],[10,35],[20,32],[30,32],[40,18],[50,12],[42,0],[45,-12],[42,-25],[30,-35],[18,-35],[15,-25],[10,-10],[-5,4],[-15,12],[-17,32]],
    [[28,40],[60,45],[80,45],[100,45],[130,50],[145,60],[170,68],[175,70],[140,72],[110,78],[70,75],[45,70],[35,60],[30,55],[28,40]],
    [[68,32],[88,28],[90,22],[80,12],[75,10],[72,20],[68,32]],
    [[95,22],[108,22],[110,10],[105,2],[100,5],[98,15],[95,22]],
    [[113,-22],[140,-15],[150,-20],[153,-30],[148,-38],[138,-36],[120,-34],[115,-30],[113,-22]],
    [[-50,82],[-22,83],[-18,76],[-32,70],[-48,68],[-52,76],[-50,82]],
  ];

  const proj = (lng: number, lat: number): [number, number] => [
    ((lng + 180) / 360) * w,
    ((90 - lat) / 180) * h,
  ];

  const landGrad = ctx.createLinearGradient(0, 0, 0, h);
  landGrad.addColorStop(0, '#1fbd86');
  landGrad.addColorStop(0.5, '#119966');
  landGrad.addColorStop(1, '#0a5d42');
  ctx.fillStyle = landGrad;
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(140, 230, 190, 0.4)';

  for (const poly of CONTINENTS) {
    const pts = poly.map(([lng, lat]) => proj(lng, lat));
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Globe3D({ observer, onSelect, satellites }: Props) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    globe: THREE.Mesh;
    rotationTarget: THREE.Group;
    raycaster: THREE.Raycaster;
    pointer: THREE.Vector2;
    pin: THREE.Mesh;
    satGroup: THREE.Group;
    isDragging: boolean;
    prev: { x: number; y: number };
    autoRotate: boolean;
    radius: number;
  } | null>(null);

  // Setup three.js scene once.
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#02060d');

    // Star background
    const stars = new THREE.BufferGeometry();
    const starPositions: number[] = [];
    for (let i = 0; i < 800; i++) {
      const r = 80 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      starPositions.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    }
    stars.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.18, transparent: true, opacity: 0.85 });
    scene.add(new THREE.Points(stars, starMat));

    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 1000);
    camera.position.set(0, 0, 5.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0x4060a0, 1.1);
    scene.add(ambient);
    const dir = new THREE.DirectionalLight(0xffffff, 1.4);
    dir.position.set(5, 3, 5);
    scene.add(dir);

    // Globe
    const earthTex = createEarthTexture();
    const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const globeMat = new THREE.MeshPhongMaterial({
      map: earthTex,
      shininess: 8,
      specular: new THREE.Color(0x113344),
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    const rotationGroup = new THREE.Group();
    rotationGroup.add(globe);
    scene.add(rotationGroup);

    // Atmosphere glow
    const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.06, 64, 64);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x2a8fd6,
      transparent: true,
      opacity: 0.18,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(atmoGeo, atmoMat));

    // Outer glow
    const glow2 = new THREE.SphereGeometry(GLOBE_RADIUS * 1.18, 64, 64);
    const glow2Mat = new THREE.MeshBasicMaterial({ color: 0x129a6a, transparent: true, opacity: 0.08, side: THREE.BackSide });
    scene.add(new THREE.Mesh(glow2, glow2Mat));

    // Pin
    const pinGeo = new THREE.SphereGeometry(0.05, 16, 16);
    const pinMat = new THREE.MeshBasicMaterial({ color: 0xf99507 });
    const pin = new THREE.Mesh(pinGeo, pinMat);
    rotationGroup.add(pin);

    const satGroup = new THREE.Group();
    rotationGroup.add(satGroup);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    let isDragging = false;
    let prev = { x: 0, y: 0 };
    let autoRotate = true;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      autoRotate = false;
      prev = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      rotationGroup.rotation.y += dx * 0.005;
      rotationGroup.rotation.x = Math.max(-Math.PI / 2 + 0.1, Math.min(Math.PI / 2 - 0.1, rotationGroup.rotation.x + dy * 0.005));
      prev = { x: e.clientX, y: e.clientY };
    };
    const onClick = (e: MouseEvent) => {
      // If this was a drag, skip.
      if (Math.abs(e.clientX - prev.x) > 4 || Math.abs(e.clientY - prev.y) > 4) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(globe);
      if (hits.length > 0) {
        const hit = hits[0].point.clone();
        // Convert to lat/lng (globe rotation handled by parent group, so unproject through rotationGroup)
        const local = rotationGroup.worldToLocal(hit);
        const lat = 90 - (Math.acos(local.y / GLOBE_RADIUS) * 180) / Math.PI;
        let lng = (Math.atan2(local.z, -local.x) * 180) / Math.PI - 180;
        lng = ((lng + 540) % 360) - 180;
        const loc = { lat, lng };
        onSelect(loc);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onClick);
    renderer.domElement.style.touchAction = 'none';

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = Math.max(1, mount.clientHeight);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(mount);

    let anim = 0;
    const animate = () => {
      anim = requestAnimationFrame(animate);
      if (autoRotate) rotationGroup.rotation.y += 0.0008;
      renderer.render(scene, camera);
    };
    animate();

    stateRef.current = {
      renderer,
      scene,
      camera,
      globe,
      rotationTarget: rotationGroup,
      raycaster,
      pointer,
      pin,
      satGroup,
      isDragging,
      prev,
      autoRotate,
      radius: GLOBE_RADIUS,
    };

    return () => {
      cancelAnimationFrame(anim);
      resizeObs.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onClick);
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update pin position when observer changes.
  useEffect(() => {
    const st = stateRef.current;
    if (!st) return;
    const pos = latLngToVector3(observer.lat, observer.lng, GLOBE_RADIUS * 1.01);
    st.pin.position.copy(pos);
  }, [observer.lat, observer.lng]);

  // Update satellite markers.
  useEffect(() => {
    const st = stateRef.current;
    if (!st) return;
    // Clear existing
    while (st.satGroup.children.length > 0) {
      const child = st.satGroup.children.pop()!;
      (child as THREE.Mesh).geometry?.dispose?.();
    }
    (satellites ?? []).forEach((s) => {
      const radiusMul = s.orbitType === 'MEO' ? 1.25 : s.orbitType === 'GEO' ? 1.4 : 1.06;
      const pos = latLngToVector3(s.groundLat, s.groundLng, GLOBE_RADIUS * radiusMul);
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.025, 8, 8),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(s.color) })
      );
      m.position.copy(pos);
      st.satGroup.add(m);
    });
  }, [satellites]);

  return <div ref={mountRef} className="w-full h-full" />;
}
