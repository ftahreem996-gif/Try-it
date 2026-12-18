'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [imageHeight, setImageHeight] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const y = clientY - rect.top;
    const percentage = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setSliderPosition(percentage);
  }, []);

  useEffect(() => {
    if (containerRef.current) setImageHeight(containerRef.current.offsetHeight);
  }, []);

  useEffect(() => {
    const up = () => setIsDragging(false);
    window.addEventListener('mouseup', up);
    window.addEventListener('touchend', up);
    return () => {
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchend', up);
    };
  }, []);

  return (
    <div className="w-full max-w-md mx-auto rounded-[24px] bg-white border border-black/10 shadow-sm p-4 md:p-5 text-black">
      <p className="text-[11px] tracking-[0.3em] text-black/40 text-center font-bold">BEFORE / AFTER</p>
      <h3 className="text-xl md:text-2xl font-black text-center leading-tight mt-1">Change Outfits or Models Easily</h3>
      <p className="text-[13px] text-black/50 text-center mt-1.5">Effortlessly switch between different outfits and models to find your perfect look.</p>

      <div
        ref={containerRef}
        className="relative w-full rounded-2xl overflow-hidden mt-4 select-none cursor-ns-resize bg-[#E8E0D6]"
        style={{ height: '380px' }}
        onMouseMove={(e) => { if (isDragging) handleMove(e.clientY); }}
        onTouchMove={(e) => handleMove(e.touches[0].clientY)}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
      >
        <img src={afterImage} alt="After" className="absolute inset-0 w-full h-full object-cover object-top" draggable={false} />

        <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: `${sliderPosition}%` }}>
          <img src={beforeImage} alt="Before" className="absolute inset-x-0 top-0 w-full object-cover object-top" style={{ height: imageHeight ? `${imageHeight}px` : '100%' }} draggable={false} />
        </div>

        <div className="absolute left-0 right-0 h-[3px] bg-white shadow-lg" style={{ top: `${sliderPosition}%` }}>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-black">
            <span className="text-black text-base font-bold">↕</span>
          </div>
        </div>

        <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">Before</span>
        <span className="absolute bottom-3 right-3 bg-black text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">After</span>
      </div>

      <div className="flex items-center justify-center gap-2.5 mt-4">
        <img src={beforeImage} alt="" className="w-9 h-9 rounded-full object-cover border-2 border-black/10" />
        <span className="text-black/40 text-sm font-bold">&</span>
        <img src={afterImage} alt="" className="w-9 h-9 rounded-full object-cover border-2 border-black" />
        <span className="text-[11px] text-black/40 ml-1">Drag up / down to compare</span>
      </div>
    </div>
  );
}