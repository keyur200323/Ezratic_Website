// src/components/three/BackgroundCanvas.tsx

'use client';

import { useEffect, useRef } from 'react';
import { createScene } from '@/lib/three-scene';

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<{ dispose: () => void } | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    try {
      sceneRef.current = createScene({ canvas: canvasRef.current });
    } catch (e) {
      console.warn('WebGL unavailable', e);
    }

    return () => {
      if (sceneRef.current) {
        sceneRef.current.dispose();
        sceneRef.current = null;
      }
    };
  }, []);

  return <canvas ref={canvasRef} id="gl" />;
}

