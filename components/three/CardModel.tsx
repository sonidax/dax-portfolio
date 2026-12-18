"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { gsap } from "@/lib/motion";
import { CardItem } from "@/content/cards";

export interface CardModelProps {
  card: CardItem;
  isReducedMotion: boolean;
}

const MAX_CARD_WIDTH = 3.2;
const MAX_CARD_HEIGHT = 2.65;

function getTargetDimensions(width: number, height: number): { w: number; h: number } {
  const aspect = width / height;
  if (MAX_CARD_WIDTH / aspect <= MAX_CARD_HEIGHT) {
    return { w: MAX_CARD_WIDTH, h: MAX_CARD_WIDTH / aspect };
  }
  return { w: MAX_CARD_HEIGHT * aspect, h: MAX_CARD_HEIGHT };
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
    ctx.fillStyle = getCssColor("--surface", "oklch(0.21 0.050 158)");
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = getCssColor("--line-strong", "oklch(0.55 0.060 158)");
    ctx.lineWidth = 14;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    ctx.fillStyle = getCssColor("--accent", "oklch(0.80 0.170 158)");
    ctx.font = "italic 600 56px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Placeholder", canvas.width / 2, canvas.height / 2 - 25);

    ctx.fillStyle = getCssColor("--muted", "oklch(0.76 0.030 158)");
    ctx.font = "400 32px Georgia, serif";
    ctx.fillText(
      `${label} ${isBack ? "— Back" : "— Front"}`,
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
  const shapeGroupRef = useRef<THREE.Group>(null);

  const { pointer } = useThree();

  // Drag and rotation physics state
  const isDragging = useRef(false);
  const prevPointerX = useRef(0);
  const dragRotationY = useRef(0);
  const dragVelocityY = useRef(0);
  const flipAngle = useRef(0);

  const initialDims = getTargetDimensions(card.width, card.height);
  const dimsRef = useRef({ w: initialDims.w, h: initialDims.h });
  const isFirstRender = useRef(true);
  const transitionTl = useRef<gsap.core.Timeline | null>(null);

  // Unit rounded rectangle geometry scaled dynamically per card
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const x = -0.5;
    const y = -0.5;
    const w = 1;
    const h = 1;
    const r = 0.055;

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
      bevelSize: 0.008,
      bevelThickness: 0.008,
    }),
    []
  );

  // Fallback placeholder textures while image textures load
  const fallbackFront = useMemo(
    () => createPlaceholderTexture(card.label, false),
    [card.label]
  );
  const fallbackBack = useMemo(
    () => createPlaceholderTexture(card.label, true),
    [card.label]
  );

  const [frontTexture, setFrontTexture] = useState<THREE.Texture>(fallbackFront);
  const [backTexture, setBackTexture] = useState<THREE.Texture>(fallbackBack);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    loader.load(
      card.front,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        setFrontTexture(tex);
      },
      undefined,
      () => {
        if (active) setFrontTexture(fallbackFront);
      }
    );

    loader.load(
      card.back,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        setBackTexture(tex);
      },
      undefined,
      () => {
        if (active) setBackTexture(fallbackBack);
      }
    );

    return () => {
      active = false;
    };
  }, [card.front, card.back, fallbackFront, fallbackBack]);

  // Ease shape change over 400 ms (instant with reduced motion), then flip 600 ms
  useEffect(() => {
    const target = getTargetDimensions(card.width, card.height);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      dimsRef.current.w = target.w;
      dimsRef.current.h = target.h;
      return;
    }

    if (transitionTl.current) {
      transitionTl.current.kill();
    }

    const targetFlip = flipAngle.current + Math.PI * 2;
    const tl = gsap.timeline();
    transitionTl.current = tl;

    if (isReducedMotion) {
      dimsRef.current.w = target.w;
      dimsRef.current.h = target.h;
    } else {
      tl.to(dimsRef.current, {
        w: target.w,
        h: target.h,
        duration: 0.4,
        ease: "power2.inOut",
      });
    }

    tl.to(flipAngle, {
      current: targetFlip,
      duration: 0.6,
      ease: "power2.inOut",
    });

    return () => {
      tl.kill();
    };
  }, [card.id, card.width, card.height, isReducedMotion]);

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
    const shapeGroup = shapeGroupRef.current;
    if (!group || !shapeGroup) return;

    shapeGroup.scale.set(dimsRef.current.w, dimsRef.current.h, 1);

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
        dragVelocityY.current *= 0.92;
        dragRotationY.current += dragVelocityY.current;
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
      <group ref={shapeGroupRef}>
        {/* 3D Extruded Card Body with Bevel */}
        <mesh castShadow receiveShadow>
          <extrudeGeometry args={[shape, extrudeSettings]} />
          <meshStandardMaterial
            color={resolveCssColorToHex("--surface", "rgb(1, 31, 15)")}
            roughness={0.25}
            metalness={0.15}
          />
        </mesh>

        {/* Front Face Texture Plate */}
        <mesh position={[0, 0, 0.029]}>
          <planeGeometry args={[0.985, 0.985]} />
          <meshStandardMaterial
            map={frontTexture}
            transparent
            alphaTest={0.05}
            roughness={0.3}
            metalness={0.05}
          />
        </mesh>

        {/* Back Face Texture Plate */}
        <mesh position={[0, 0, -0.009]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.985, 0.985]} />
          <meshStandardMaterial
            map={backTexture}
            transparent
            alphaTest={0.05}
            roughness={0.3}
            metalness={0.05}
          />
        </mesh>
      </group>
    </group>
  );
}
