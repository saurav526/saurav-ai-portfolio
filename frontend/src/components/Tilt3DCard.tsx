import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  intensity?: number;
  pedestal?: boolean;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  glowColor = 'rgba(16, 185, 129, 0.18)',
  intensity = 8.5,
  pedestal = false,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const boundedIntensity = Math.min(Math.max(intensity, 3), 9.5);

  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rawRx, { stiffness: 240, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRy, { stiffness: 240, damping: 24, mass: 0.6 });

  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, ${glowColor}, transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    rawRx.set(-(py * boundedIntensity * 1.8));
    rawRy.set(px * boundedIntensity * 2.0);
    glareX.set(((e.clientX - rect.left) / rect.width) * 100);
    glareY.set(((e.clientY - rect.top) / rect.height) * 100);
    if (!hovered) setHovered(true);
  };

  const handleMouseLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    setHovered(false);
  };

  return (
    <div className={`perspective-stage relative ${className}`}>
      {pedestal && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-4/5 h-4 rounded-full pedestal-shadow z-0"
        />
      )}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={prefersReduced ? undefined : { scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          transformPerspective: 1150,
          transformStyle: 'preserve-3d',
        }}
        className="preserve-3d relative group h-full rounded-[inherit]"
      >
        {/* Dynamic 3D Specular Spotlight Glare */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
          style={{
            opacity: hovered && !prefersReduced ? 1 : 0,
            background: glareBg,
          }}
        />
        <div
          style={{
            transform: prefersReduced ? 'none' : 'translateZ(16px)',
            transformStyle: 'preserve-3d',
          }}
          className="relative z-10 h-full rounded-[inherit]"
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};
