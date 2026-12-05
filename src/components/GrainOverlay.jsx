import { useEffect, useRef } from 'react';

/**
 * Generates a lightweight monochrome noise texture once on mount
 * to soften flat digital white surfaces without hurting scroll performance.
 */
export default function GrainOverlay() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 180;
    canvas.width = size;
    canvas.height = size;

    const imageData = ctx.createImageData(size, size);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      const shade = Math.floor(Math.random() * 255);
      data[i] = shade;
      data[i + 1] = shade;
      data[i + 2] = shade;
      data[i + 3] = 20;
    }

    ctx.putImageData(imageData, 0, 0);
  }, []);

  return <canvas ref={canvasRef} className="grain-canvas" aria-hidden="true" />;
}
