"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCw, ZoomIn, ZoomOut, Ruler, Smartphone } from "lucide-react";
import type { AgeStageKey } from "@/types";

interface Props {
  colorHex: string;
  ageStage: AgeStageKey;
  garmentStyle?: "romper" | "frock" | "twopiece" | "swaddle" | "giftbox";
  title: string;
}

export function Garment3DViewer({
  colorHex,
  ageStage,
  garmentStyle = "romper",
  title,
}: Props) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [showGrowthShell, setShowGrowthShell] = useState(true);
  const [zoom, setZoom] = useState(4.2);
  const [arNotice, setArNotice] = useState(false);

  const spinRef = useRef(autoSpin);
  const zoomRef = useRef(zoom);
  const growthRef = useRef(showGrowthShell);

  useEffect(() => {
    spinRef.current = autoSpin;
  }, [autoSpin]);
  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);
  useEffect(() => {
    growthRef.current = showGrowthShell;
  }, [showGrowthShell]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#FFFDF7");

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.35, zoomRef.current);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Warm studio daylight lighting
    const ambient = new THREE.AmbientLight(0xfff7ef, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.3);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf8c8b4, 0.85);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    // Soft studio pedestal shadow disk
    const floorGeo = new THREE.CircleGeometry(1.5, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xfce6dc,
      roughness: 0.95,
      metalness: 0,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.25;
    scene.add(floor);

    // Build stylized tactile 3D organic fabric garment drape (no cartoon faces)
    const garmentGroup = new THREE.Group();
    const fabricMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex || "#9E3520"),
      roughness: 0.88,
      metalness: 0.02,
    });
    const buttonMat = new THREE.MeshStandardMaterial({
      color: 0x6e4a35,
      roughness: 0.7,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xfff8f0,
      roughness: 0.9,
    });

    if (garmentStyle === "frock") {
      // A-line flared frock drape + smocked yoke + flutter sleeves
      const bodice = new THREE.CylinderGeometry(0.42, 0.5, 0.55, 32);
      const bodiceMesh = new THREE.Mesh(bodice, fabricMat);
      bodiceMesh.position.y = 0.52;
      garmentGroup.add(bodiceMesh);

      const skirt = new THREE.CylinderGeometry(0.49, 0.92, 1.15, 36, 1, false);
      const skirtMesh = new THREE.Mesh(skirt, fabricMat);
      skirtMesh.position.y = -0.28;
      garmentGroup.add(skirtMesh);

      // Flutter sleeves
      const sleeveGeo = new THREE.SphereGeometry(0.24, 20, 16);
      sleeveGeo.scale(1.1, 0.75, 0.8);
      const leftS = new THREE.Mesh(sleeveGeo, fabricMat);
      leftS.position.set(-0.56, 0.62, 0);
      const rightS = new THREE.Mesh(sleeveGeo, fabricMat);
      rightS.position.set(0.56, 0.62, 0);
      garmentGroup.add(leftS, rightS);

      // Smocked ivory trim band
      const smock = new THREE.TorusGeometry(0.46, 0.035, 12, 32);
      const smockMesh = new THREE.Mesh(smock, trimMat);
      smockMesh.rotation.x = Math.PI / 2;
      smockMesh.position.y = 0.34;
      garmentGroup.add(smockMesh);
    } else if (garmentStyle === "giftbox") {
      // Heirloom keepsake box with sage ribbon
      const box = new THREE.BoxGeometry(1.5, 0.72, 1.2);
      const boxMesh = new THREE.Mesh(box, trimMat);
      boxMesh.position.y = -0.15;
      garmentGroup.add(boxMesh);

      const foldedCloth = new THREE.BoxGeometry(1.25, 0.28, 0.95);
      const clothMesh = new THREE.Mesh(foldedCloth, fabricMat);
      clothMesh.position.y = 0.25;
      garmentGroup.add(clothMesh);

      const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xa8bfa8, roughness: 0.7 });
      const rib1 = new THREE.BoxGeometry(1.54, 0.76, 0.14);
      const rib2 = new THREE.BoxGeometry(0.14, 0.76, 1.24);
      const r1 = new THREE.Mesh(rib1, ribbonMat);
      const r2 = new THREE.Mesh(rib2, ribbonMat);
      r1.position.y = -0.15;
      r2.position.y = -0.15;
      garmentGroup.add(r1, r2);
    } else {
      // Organic Muslin Romper / Two-Piece silhouette with soft bubble diaper allowance
      const torso = new THREE.CylinderGeometry(0.48, 0.56, 1.1, 32);
      const torsoMesh = new THREE.Mesh(torso, fabricMat);
      torsoMesh.position.y = 0.22;
      garmentGroup.add(torsoMesh);

      // Soft bubble diaper gusset
      const hip = new THREE.SphereGeometry(0.57, 28, 20);
      hip.scale(1, 0.68, 0.85);
      const hipMesh = new THREE.Mesh(hip, fabricMat);
      hipMesh.position.y = -0.35;
      garmentGroup.add(hipMesh);

      // Leg cuffs
      const legGeo = new THREE.CylinderGeometry(0.21, 0.18, 0.42, 20);
      const leftLeg = new THREE.Mesh(legGeo, fabricMat);
      leftLeg.position.set(-0.26, -0.72, 0);
      const rightLeg = new THREE.Mesh(legGeo, fabricMat);
      rightLeg.position.set(0.26, -0.72, 0);
      garmentGroup.add(leftLeg, rightLeg);

      // Raglan sleeves
      const sleeveGeo = new THREE.CylinderGeometry(0.16, 0.14, 0.58, 20);
      const leftSleeve = new THREE.Mesh(sleeveGeo, fabricMat);
      leftSleeve.position.set(-0.62, 0.45, 0);
      leftSleeve.rotation.z = 0.75;
      const rightSleeve = new THREE.Mesh(sleeveGeo, fabricMat);
      rightSleeve.position.set(0.62, 0.45, 0);
      rightSleeve.rotation.z = -0.75;
      garmentGroup.add(leftSleeve, rightSleeve);

      // Wooden coconut buttons down center front
      for (let i = 0; i < 3; i++) {
        const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16), buttonMat);
        btn.rotation.x = Math.PI / 2;
        btn.position.set(0, 0.55 - i * 0.22, 0.52);
        garmentGroup.add(btn);
      }
    }

    // Translucent +3-4 Months Growth Allowance Envelope (Wireframe)
    const growthGeo = new THREE.CapsuleGeometry(0.76, 1.05, 10, 22);
    const growthMat = new THREE.MeshBasicMaterial({
      color: 0x5f7d5f,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const growthShell = new THREE.Mesh(growthGeo, growthMat);
    growthShell.position.y = 0.02;
    garmentGroup.add(growthShell);

    scene.add(garmentGroup);

    // Drag to rotate 360°
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      garmentGroup.rotation.y += dx * 0.012;
      garmentGroup.rotation.x = Math.max(-0.5, Math.min(0.5, garmentGroup.rotation.x + dy * 0.006));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (spinRef.current && !isDragging) {
        garmentGroup.rotation.y += 0.008;
      }
      growthShell.visible = growthRef.current;
      camera.position.z += (zoomRef.current - camera.position.z) * 0.1;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, [colorHex, garmentStyle]);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-blush bg-cream">
      {/* Top Info Pill */}
      <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-brand shadow-sm">
          3D 360° Garment Drape · {ageStage}
        </span>
        {showGrowthShell && (
          <span className="rounded-full bg-sage/30 px-2.5 py-1 text-[10px] font-semibold text-sage-dark backdrop-blur">
            +3.5cm Growth Allowance Mesh
          </span>
        )}
      </div>

      {/* Three.js Canvas Mount */}
      <div
        ref={mountRef}
        aria-label={`Interactive 3D 360 degree view of ${title}`}
        className="h-[430px] w-full sm:h-[490px]"
      />

      {/* Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-blush/60 bg-white px-4 py-3 text-xs">
        <span className="text-[11px] text-cocoa/65">Drag to rotate 360°</span>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-semibold ${
              autoSpin ? "bg-brand text-white" : "bg-blush-soft text-brand"
            }`}
          >
            <RotateCw size={13} />
            Spin
          </button>
          <button
            type="button"
            onClick={() => setShowGrowthShell((g) => !g)}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-semibold ${
              showGrowthShell ? "bg-sage/35 text-sage-dark" : "bg-cream text-cocoa border border-blush"
            }`}
          >
            <Ruler size={13} />
            Growth Room
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(2.8, z - 0.5))}
            aria-label="Zoom in"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-blush text-brand hover:bg-blush-soft"
          >
            <ZoomIn size={13} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(5.8, z + 0.5))}
            aria-label="Zoom out"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-blush text-brand hover:bg-blush-soft"
          >
            <ZoomOut size={13} />
          </button>
          <button
            type="button"
            onClick={() => setArNotice((a) => !a)}
            className="inline-flex items-center gap-1 rounded-full border border-brand px-3 py-1.5 font-semibold text-brand hover:bg-blush-soft"
          >
            <Smartphone size={13} />
            AR View
          </button>
        </div>
      </div>

      {arNotice && (
        <div className="border-t border-blush/50 bg-blush-soft/60 px-4 py-2.5 text-[11px] text-cocoa">
          <strong>Mobile AR Ready:</strong> Connect a Draco-compressed <code>.glb</code> model URL in{" "}
          <code>/admin/products</code> to open native Google <code>&lt;model-viewer&gt;</code> AR directly in your mobile browser.
        </div>
      )}
    </div>
  );
}
