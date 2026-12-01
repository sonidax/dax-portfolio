"use client";

import React, { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { gsap } from "@/lib/motion";
import { CardItem } from "@/content/cards";

export interface CardModelProps {
  card: CardItem;
  isReducedMotion: boolean;
}

function getCssColor(varName: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return val || fallback;
}

function resolveCssColorToHex(varName: string, fallback: string): string {
  const cssColor = getCssColor(varName, fallback);
  if (typeof document === "undefined") return fallback;
  const probe = document.createElement("canvas");
  probe.width = 1;
  probe.height = 1;
  const ctx = probe.getContext("2d");
  if (!ctx) return fallback;
  ctx.fillStyle = cssColor;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `rgb(${r}, ${g}, ${b})`;
}

function createPlaceholderTexture(label: string, isBack: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = Math.round(1024 / 1.586);
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Surface fill from CSS token
    ctx.fillStyle = getCssColor("--surface", "oklch(0.21 0.050 158)");
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border from CSS token
    ctx.strokeStyle = getCssColor("--line-strong", "oklch(0.55 0.060 158)");
    ctx.lineWidth = 14;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Subtle inner hairline from CSS token
    ctx.strokeStyle = getCssColor("--line", "oklch(0.32 0.055 158)");
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    // Accent header text
    ctx.fillStyle = getCssColor("--accent", "oklch(0.80 0.170 158)");
    ctx.font = "italic 600 56px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Placeholder", canvas.width / 2, canvas.height / 2 - 25);

    // Subtitle
    ctx.fillStyle = getCssColor("--muted", "oklch(0.76 0.030 158)");
    ctx.font = "400 32px Georgia, serif";
    const sub = label !== "TODO" ? label : "Vertex360";
    ctx.fillText(
      `${sub} ${isBack ? "— Back" : "— Front"}`,
      canvas.width / 2,
      canvas.height / 2 + 40
    );
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function CardModel({ card, isReducedMotion }: CardModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const cardMeshRef = useRef<THREE.Mesh>(null);

  const { pointer } = useThree();

  // Drag and rotation physics state
  const isDragging = useRef(false);
  const prevPointerX = useRef(0);
  const dragRotationY = useRef(0);
  const dragVelocityY = useRef(0);
  const flipAngle = useRef(0);

  // 1.586 : 1 ratio rounded rectangle geometry
  const cardWidth = 3.172;
  const cardHeight = 2.0;
  const radius = 0.08;

  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const x = -cardWidth / 2;
    const y = -cardHeight / 2;
    const w = cardWidth;
    const h = cardHeight;
    const r = radius;

    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);

    return s;
  }, []);

  const extrudeSettings = useMemo(
    () => ({
      depth: 0.02,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.01,
      bevelThickness: 0.01,
    }),
    []
  );

  // Textures
  const frontTexture = useMemo(() => {
    return createPlaceholderTexture(card.label, false);
  }, [card.label]);

  const backTexture = useMemo(() => {
    return createPlaceholderTexture(card.label, true);
  }, [card.label]);

  // Flip card around vertical axis (Y) over 600 ms on card change
  useEffect(() => {
    const targetFlip = flipAngle.current + Math.PI * 2;
    gsap.to(flipAngle, {
      current: targetFlip,
      duration: 0.6,
      ease: "power2.inOut",
    });
  }, [card.id]);

  // Pointer drag listeners on the window
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const deltaX = e.clientX - prevPointerX.current;
      prevPointerX.current = e.clientX;
      const sensitivity = 0.008;
      dragRotationY.current += deltaX * sensitivity;
      dragVelocityY.current = deltaX * sensitivity;
    };

    const onPointerUp = () => {
      isDragging.current = false;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;

    // 1. Idle float: ±4 px (~0.04 units) over 6 seconds
    if (!isReducedMotion) {
      const floatOffset =
        Math.sin(state.clock.getElapsedTime() * ((Math.PI * 2) / 6)) * 0.04;
      group.position.y = floatOffset;
    } else {
      group.position.y = 0;
    }

    // 2. Pointer tilt: ±12 degrees (~0.209 radians)
    const maxTilt = 0.209;
    const targetTiltX = -pointer.y * maxTilt;
    const targetTiltY = pointer.x * maxTilt;

    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetTiltX, 0.1);

    // 3. Inertia and spring back to rest
    if (!isDragging.current) {
      if (!isReducedMotion) {
        // Apply inertia decay
        dragVelocityY.current *= 0.92;
        dragRotationY.current += dragVelocityY.current;
        // Spring back to 0
        dragRotationY.current = THREE.MathUtils.lerp(
          dragRotationY.current,
          0,
          0.06
        );
      } else {
        dragRotationY.current = 0;
        dragVelocityY.current = 0;
      }
    }

    // Combine base tilt, flip animation, and drag rotation
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      targetTiltY + flipAngle.current + dragRotationY.current,
      0.15
    );
  });

  return (
    <group
      ref={groupRef}
      onPointerDown={(e) => {
        isDragging.current = true;
        prevPointerX.current = e.clientX;
        dragVelocityY.current = 0;
      }}
    >
      {/* 3D Extruded Card Body with Bevel */}
      <mesh ref={cardMeshRef} castShadow receiveShadow>
        <extrudeGeometry args={[shape, extrudeSettings]} />
        <meshStandardMaterial
          color={resolveCssColorToHex("--surface", "rgb(1, 31, 15)")}
          roughness={0.25}
          metalness={0.15}
        />
      </mesh>

      {/* Front Face Texture Plate */}
      <mesh position={[0, 0, 0.021]}>
        <planeGeometry args={[cardWidth - 0.04, cardHeight - 0.04]} />
        <meshStandardMaterial
          map={frontTexture}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Back Face Texture Plate */}
      <mesh position={[0, 0, -0.001]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[cardWidth - 0.04, cardHeight - 0.04]} />
        <meshStandardMaterial
          map={backTexture}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}
