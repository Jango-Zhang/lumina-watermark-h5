export interface WatermarkConfig {
  text: string;
  color: string;
  opacity: number;
  fontSizeRatio: number; // Ratio relative to image width (0.0 - 1.0)
  rotation: number;
  gapXRatio: number;     // Ratio relative to image width
  gapYRatio: number;     // Ratio relative to image width
  offsetXRatio: number;  // Ratio relative to image width
  offsetYRatio: number;  // Ratio relative to image width
  isRepeated: boolean;
}

export interface UploadedImage {
  id: string;
  file: File;
  previewUrl: string;
  width: number;
  height: number;
}

// Benchmark: 4032px width.
// Font: 0.05 -> ~200px on 4K image (Readable on mobile preview)
// Opacity: 0.3 -> Clearer by default
export const DEFAULT_CONFIG: WatermarkConfig = {
  text: 'Lumina 水印',
  color: '#ffffff',
  opacity: 0.30,
  fontSizeRatio: 0.05, 
  rotation: -30,
  gapXRatio: 0.15,
  gapYRatio: 0.15,
  offsetXRatio: 0,
  offsetYRatio: 0,
  isRepeated: true,
};