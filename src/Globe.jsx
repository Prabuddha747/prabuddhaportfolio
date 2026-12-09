import React, { useRef } from 'react';
import { useGlobe } from './useGlobe';

export default function Globe() {
  const canvasRef = useRef(null);
  const labelsRef = useRef(null);
  useGlobe(canvasRef, labelsRef);

  return (
    <div className="tech-globe">
      <canvas ref={canvasRef} className="tech-globe-canvas" />
      <div ref={labelsRef} className="tech-globe-labels" aria-hidden="true" />
    </div>
  );
}
