import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Section3DBackdropProps {
  variant?: 'neural' | 'cyber' | 'orbital' | 'matrix' | 'prism';
  accent?:
    | 'orange'
    | 'red'
    | 'pearl'
    | 'crimson'
    | 'emerald'
    | 'cyan'
    | 'amber'
    | 'cobalt'
    | 'violet'
    | 'purple';
}

export const Section3DBackdrop: React.FC<Section3DBackdropProps> = ({
  variant = 'orbital',
  accent = 'orange',
}) => {
  const prefersReduced = useReducedMotion();

  const resolvedAccent =
    accent === 'cyan' || accent === 'cobalt' || accent === 'purple' || accent === 'red' || accent === 'crimson'
      ? 'red'
      : accent === 'pearl'
      ? 'pearl'
      : 'orange';

  const borderAccent =
    resolvedAccent === 'red'
      ? 'border-red-500/25'
      : resolvedAccent === 'pearl'
      ? 'border-white/25'
      : 'border-orange-400/25';

  const dotBg =
    resolvedAccent === 'red'
      ? 'bg-red-500 shadow-[0_0_16px_#ef4444]'
      : resolvedAccent === 'pearl'
      ? 'bg-white shadow-[0_0_16px_#ffffff]'
      : 'bg-orange-400 shadow-[0_0_16px_#fb923c]';

  const coreBg =
    resolvedAccent === 'red'
      ? 'bg-red-500/85 shadow-[0_0_12px_#ef4444]'
      : resolvedAccent === 'pearl'
      ? 'bg-white/90 shadow-[0_0_12px_#ffffff]'
      : 'bg-orange-400/85 shadow-[0_0_12px_#fb923c]';

  const glowAccent =
    resolvedAccent === 'red'
      ? 'from-red-500/[0.075] via-orange-500/[0.03] to-transparent'
      : resolvedAccent === 'pearl'
      ? 'from-white/[0.06] via-orange-400/[0.03] to-transparent'
      : 'from-orange-500/[0.075] via-red-500/[0.03] to-transparent';

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none perspective-stage"
      aria-hidden="true"
    >
      {/* Calibrated studio top wash */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                opacity: [0.35, 0.65, 0.35],
                scale: [0.97, 1.04, 0.97],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -top-24 left-1/2 -translate-x-1/2 w-[48rem] h-[22rem] rounded-full bg-gradient-to-b ${glowAccent} blur-3xl`}
      />

      {/* Rotating 3D Perspective Orbital Gyroscope Ring */}
      <motion.div
        animate={
          prefersReduced
            ? { rotateX: 60, rotateY: -10, rotateZ: 0 }
            : {
                rotateX: [58, 66, 58],
                rotateY: [-18, 18, -18],
                rotateZ: [0, 360],
              }
        }
        transition={{
          rotateZ: { duration: 34, repeat: Infinity, ease: 'linear' },
          rotateX: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
          rotateY: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`hidden md:block absolute ${
          variant === 'cyber' || variant === 'matrix'
            ? '-left-28 top-16'
            : '-right-28 top-12'
        } w-[26rem] h-[26rem] rounded-full border ${borderAccent} border-dashed opacity-45`}
      >
        <div
          className={`absolute inset-8 rounded-full border ${borderAccent} opacity-55`}
          style={{ transform: 'translateZ(35px)' }}
        />
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full ${dotBg}`}
          style={{ transform: 'translateZ(50px)' }}
        />
      </motion.div>

      {/* Floating 3D Wireframe Prism / Isometric Cube */}
      <motion.div
        animate={
          prefersReduced
            ? { rotateX: 20, rotateY: 25 }
            : {
                y: [-14, 14, -14],
                rotateX: [15, 35, 15],
                rotateY: [0, 180, 360],
              }
        }
        transition={{
          y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
          rotateX: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
          rotateY: { duration: 24, repeat: Infinity, ease: 'linear' },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`hidden lg:flex items-center justify-center absolute ${
          variant === 'cyber' || variant === 'matrix'
            ? 'right-12 bottom-16'
            : 'left-10 bottom-14'
        } w-28 h-28 rounded-2xl border ${borderAccent} bg-white/[0.015] opacity-45`}
      >
        <div
          className={`w-16 h-16 rounded-xl border ${borderAccent}`}
          style={{ transform: 'translateZ(28px) rotate(45deg)' }}
        />
        <div
          className={`w-2.5 h-2.5 rounded-full ${coreBg}`}
          style={{ transform: 'translateZ(48px)' }}
        />
      </motion.div>

      {/* Subtle architectural scanline */}
      {!prefersReduced && (
        <motion.div
          animate={{ y: ['0%', '100%'] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="w-full h-px bg-gradient-to-r from-transparent via-orange-400/20 to-transparent"
        />
      )}
    </div>
  );
};
