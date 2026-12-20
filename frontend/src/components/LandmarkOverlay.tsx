import { useEffect, useRef } from "react";
import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

type LandmarkOverlayProps = {
  image: HTMLImageElement;
  landmarks: NormalizedLandmark[];
};

export function LandmarkOverlay({ image, landmarks }: LandmarkOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const bounds = image.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(bounds.width * ratio);
    canvas.height = Math.round(bounds.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, bounds.width, bounds.height);
    context.fillStyle = "#9ac59f";
    context.strokeStyle = "#244b34";
    context.lineWidth = 0.7;

    for (const point of landmarks) {
      const x = point.x * bounds.width;
      const y = point.y * bounds.height;
      context.beginPath();
      context.arc(x, y, 1.65, 0, Math.PI * 2);
      context.fill();
      context.stroke();
    }
  }, [image, landmarks]);

  return <canvas className="landmark-overlay" ref={canvasRef} aria-hidden="true" />;
}
