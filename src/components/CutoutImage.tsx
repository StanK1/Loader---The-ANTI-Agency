import { useEffect, useState } from 'react';
import {
  removeChromaBackground,
  removeConnectedOuterBackground,
} from '../utils/studioLogic';

interface CutoutImageProps {
  src: string;
  alt: string;
  className?: string;
  tolerance?: number;
  maxProcessingSize?: number;
  mode?: 'outer' | 'chroma';
}

const cutoutCache = new Map<string, string>();

export function CutoutImage({
  src,
  alt,
  className = '',
  tolerance = 46,
  maxProcessingSize = 720,
  mode = 'outer',
}: CutoutImageProps) {
  const cacheKey = `${src}|${tolerance}|${mode}`;
  const [processedSrc, setProcessedSrc] = useState<string>(
    () => cutoutCache.get(cacheKey) || src
  );
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (cutoutCache.has(cacheKey)) {
      setProcessedSrc(cutoutCache.get(cacheKey)!);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      if (cancelled) return;
      try {
        const scale = Math.min(1, maxProcessingSize / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const cleaned =
          mode === 'chroma'
            ? removeChromaBackground(imageData.data, w, h, tolerance)
            : removeConnectedOuterBackground(imageData.data, w, h, tolerance);
        imageData.data.set(cleaned);
        ctx.putImageData(imageData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        cutoutCache.set(cacheKey, dataUrl);
        if (!cancelled) {
          setProcessedSrc(dataUrl);
        }
      } catch {
        // Fallback smoothly to original image if canvas extraction is restricted
        if (!cancelled) {
          setProcessedSrc(src);
        }
      }
    };

    img.onerror = () => {
      if (!cancelled) {
        setHasError(true);
      }
    };

    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src, tolerance, cacheKey, maxProcessingSize]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center rounded-3xl bg-[#334DFF]/15 border-2 border-[#171717] p-6 text-center font-display text-2xl font-black uppercase tracking-tight text-[#171717] ${className}`}
      >
        {alt}
      </div>
    );
  }

  return (
    <img
      src={processedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={false}
      className={className}
    />
  );
}
