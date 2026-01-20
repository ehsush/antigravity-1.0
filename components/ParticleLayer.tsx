
import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { ParticleEngine, DEFAULT_THEME, ParticleIntensity } from '../utils/ParticleEngine';

export interface ParticleLayerRef {
  triggerBurst: (x: number, y: number) => void;
  triggerSwirl: (x: number, y: number) => void;
  triggerSweep: (rect: {top: number, bottom: number, left: number, right: number}) => void;
}

interface ParticleLayerProps {
  intensity?: ParticleIntensity;
  className?: string;
}

const ParticleLayer = forwardRef<ParticleLayerRef, ParticleLayerProps>(({ intensity = 'idle', className }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    // Instantiate engine
    engineRef.current = new ParticleEngine(canvasRef.current, DEFAULT_THEME);

    return () => {
      engineRef.current?.destroy();
    };
  }, []);

  // React to prop changes (declarative control)
  useEffect(() => {
      if (engineRef.current) {
          engineRef.current.setIntensity(intensity);
      }
  }, [intensity]);

  // Expose methods (imperative control for specific FX)
  useImperativeHandle(ref, () => ({
    triggerBurst: (x, y) => {
      engineRef.current?.emitBurst(x, y, 1.5);
    },
    triggerSwirl: (x, y) => {
      engineRef.current?.emitSwirl(x, y);
    },
    triggerSweep: (rect) => {
        engineRef.current?.emitSweep(rect);
    }
  }));

  return (
    <canvas 
      ref={canvasRef} 
      className={`absolute inset-0 pointer-events-none z-10 mix-blend-screen ${className || ''}`}
      style={{ width: '100%', height: '100%' }}
    />
  );
});

export default ParticleLayer;
