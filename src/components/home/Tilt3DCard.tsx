"use client";

import { useRef, useState } from "react";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 9,
  glare = true,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setStyle({
      rotateX,
      rotateY,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  }

  function handleLeave() {
    setStyle((prev) => ({ ...prev, rotateX: 0, rotateY: 0, active: false }));
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: "1100px" }}
      className={`relative ${className}`}
    >
      <div
        style={{
          transform: `rotateX(${style.rotateX.toFixed(2)}deg) rotateY(${style.rotateY.toFixed(2)}deg) translateZ(${style.active ? "10px" : "0px"})`,
          transformStyle: "preserve-3d",
          transition: style.active
            ? "transform 120ms ease-out"
            : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative h-full w-full"
      >
        {children}

        {glare && (
          <div
            aria-hidden="true"
            style={{
              opacity: style.active ? 0.35 : 0,
              background: `radial-gradient(circle at ${style.glareX}% ${style.glareY}%, rgba(255,255,255,0.85), transparent 62%)`,
              transition: "opacity 300ms ease",
            }}
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
          />
        )}
      </div>
    </div>
  );
}
