"use client";

import React, { useMemo } from 'react';
import { useTheme } from 'next-themes';

export function ParticleBackground() {
  const { theme } = useTheme();

  const particles = useMemo(() => {
    return Array.from({ length: 100 }).map((_, i) => {
      const size = Math.random() * 3 + 1;
      const duration = Math.random() * 10 + 10;
      const delay = Math.random() * -20;
      const x = Math.random() * 100;
      const y = Math.random() * 100;

      const style: React.CSSProperties = {
        width: `${size}px`,
        height: `${size}px`,
        left: `${x}vw`,
        top: `${y}vh`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        position: 'absolute',
        borderRadius: '50%',
        background: `hsla(0, 78%, 56%, ${Math.random() * 0.5 + 0.2})`, // Primary color with random opacity
        boxShadow: `0 0 ${Math.random() * 10 + 5}px hsla(0, 78%, 56%, 0.5)`,
        animationName: 'move',
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
      };
      return <div key={i} style={style} />;
    });
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes move {
            0% {
              transform: translate(0, 0) rotate(0deg) scale(1);
            }
            25% {
                transform: translate(${Math.random() * 20 - 10}vw, ${Math.random() * 20 - 10}vh) rotate(90deg) scale(1.2);
            }
            50% {
                transform: translate(${Math.random() * 20 - 10}vw, ${Math.random() * 20 - 10}vh) rotate(180deg) scale(1);
            }
            75% {
                transform: translate(${Math.random() * 20 - 10}vw, ${Math.random() * 20 - 10}vh) rotate(270deg) scale(1.2);
            }
            100% {
              transform: translate(0, 0) rotate(360deg) scale(1);
            }
          }
        `}
      </style>
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          overflow: 'hidden',
          background: 'var(--background-color, #000)',
          display: theme === 'light' ? 'none' : 'block'
        }}
      >
        {particles}
      </div>
    </>
  );
}
