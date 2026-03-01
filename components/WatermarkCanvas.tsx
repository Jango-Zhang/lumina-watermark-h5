import React, { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { WatermarkConfig, UploadedImage } from '../types';

interface WatermarkCanvasProps {
  image: UploadedImage;
  config: WatermarkConfig;
  className?: string;
}

export interface WatermarkCanvasHandle {
  download: () => void;
}

const WatermarkCanvas = forwardRef<WatermarkCanvasHandle, WatermarkCanvasProps>(
  ({ image, config, className }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useImperativeHandle(ref, () => ({
      download: () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const link = document.createElement('a');
        link.download = `watermarked-${image.file.name}`;
        link.href = canvas.toDataURL(image.file.type);
        link.click();
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = image.previewUrl;

      img.onload = () => {
        // Set high resolution canvas dimensions
        canvas.width = image.width;
        canvas.height = image.height;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw original image
        ctx.drawImage(img, 0, 0);

        if (!config.text) return;

        // --- Calculate Real Pixel Values from Ratios ---
        const baseUnit = image.width; // As requested, Width = 1
        
        const fontSize = Math.max(12, baseUnit * config.fontSizeRatio); 
        const gapX = baseUnit * config.gapXRatio;
        const gapY = baseUnit * config.gapYRatio;
        const offsetX = baseUnit * config.offsetXRatio;
        const offsetY = baseUnit * config.offsetYRatio;
        // -----------------------------------------------

        // Configure Text Styles
        ctx.save();
        ctx.font = `bold ${fontSize}px sans-serif`;
        ctx.fillStyle = config.color;
        ctx.globalAlpha = config.opacity;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';

        const textMetrics = ctx.measureText(config.text);
        const textWidth = textMetrics.width;
        const textHeight = fontSize; // Approximation

        // Calculate center position including offset
        const centerX = (canvas.width / 2) + offsetX;
        const centerY = (canvas.height / 2) + offsetY;

        if (config.isRepeated) {
            // Calculate diagonal length of the canvas
            const canvasDiag = Math.sqrt(canvas.width ** 2 + canvas.height ** 2);
            
            // To ensure the pattern covers the image even when the center is shifted
            const maxOffsetX = Math.abs(offsetX);
            const maxOffsetY = Math.abs(offsetY);
            
            const d1 = Math.hypot(centerX, centerY);
            const d2 = Math.hypot(canvas.width - centerX, centerY);
            const d3 = Math.hypot(centerX, canvas.height - centerY);
            const d4 = Math.hypot(canvas.width - centerX, canvas.height - centerY);
            const limit = Math.max(d1, d2, d3, d4);
            
            // Move coordinate system to the offset center and rotate
            ctx.translate(centerX, centerY);
            ctx.rotate((config.rotation * Math.PI) / 180);
            
            const strideX = gapX + textWidth;
            const strideY = gapY + textHeight;

            // Prevent infinite loops if stride is too small
            if (strideX <= 0 || strideY <= 0) {
                ctx.restore();
                return;
            }

            // Calculate how many items we need in each direction
            const countX = Math.ceil(limit / strideX);
            const countY = Math.ceil(limit / strideY);

            // Draw grid centered at (0,0) (which is physically at centerX, centerY)
            for (let y = -countY * strideY; y <= countY * strideY; y += strideY) {
                for (let x = -countX * strideX; x <= countX * strideX; x += strideX) {
                    ctx.fillText(config.text, x, y);
                }
            }
        } else {
            // Center Single Watermark
             ctx.translate(centerX, centerY);
             ctx.rotate((config.rotation * Math.PI) / 180);
             ctx.fillText(config.text, 0, 0);
        }

        ctx.restore();
      };
    }, [image, config]);

    return (
      <canvas 
          ref={canvasRef} 
          className={`block ${className || ''}`}
          style={{ width: 'auto', height: 'auto' }}
      />
    );
  }
);

WatermarkCanvas.displayName = 'WatermarkCanvas';

export default WatermarkCanvas;