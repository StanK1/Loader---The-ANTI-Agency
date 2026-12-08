import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkDesktop = () => {
      const isFinePointer = window.matchMedia('(pointer: fine)').matches;
      const isDesktop = window.innerWidth >= 1024;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return isFinePointer && isDesktop && !prefersReduced;
    };

    const syncEnabled = () => {
      const next = checkDesktop();
      setEnabled(next);
      if (!next) {
        setIsVisible(false);
        setLabel('');
        document.body.classList.remove('has-custom-cursor');
      }
    };

    syncEnabled();
    window.addEventListener('resize', syncEnabled, { passive: true });
    return () => window.removeEventListener('resize', syncEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    const moveDotX = dotRef.current
      ? gsap.quickTo(dotRef.current, 'x', { duration: 0.1, ease: 'power3.out' })
      : null;
    const moveDotY = dotRef.current
      ? gsap.quickTo(dotRef.current, 'y', { duration: 0.1, ease: 'power3.out' })
      : null;
    const moveRingX = ringRef.current
      ? gsap.quickTo(ringRef.current, 'x', { duration: 0.22, ease: 'power3.out' })
      : null;
    const moveRingY = ringRef.current
      ? gsap.quickTo(ringRef.current, 'y', { duration: 0.22, ease: 'power3.out' })
      : null;

    const handleMove = (e: MouseEvent) => {
      setIsVisible(true);
      moveDotX?.(e.clientX);
      moveDotY?.(e.clientY);
      moveRingX?.(e.clientX);
      moveRingY?.(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('[data-cursor]') as HTMLElement | null;
      if (interactive) {
        setLabel(interactive.getAttribute('data-cursor') || '');
      } else {
        setLabel('');
      }
    };

    const handleScroll = () => {
      setLabel('');
      setIsVisible(false);
    };

    const handleLeave = () => {
      setIsVisible(false);
      setLabel('');
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const expanded = Boolean(label);

  return (
    <>
      {/* Sharp inner ink dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`hidden lg:block pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#171717] transition-opacity duration-150 ${
          isVisible && !expanded ? 'opacity-100 h-2.5 w-2.5' : 'opacity-0 h-1 w-1'
        }`}
      />

      {/* Expressive outer ring / contextual pill */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`hidden lg:flex pointer-events-none fixed left-0 top-0 z-[99] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#171717] transition-all duration-150 ${
          !isVisible
            ? 'opacity-0 scale-50'
            : expanded
              ? 'opacity-100 h-13 px-4 bg-[#CBFF38] text-[#171717] shadow-[4px_4px_0_#171717]'
              : 'opacity-100 h-8 w-8 bg-[#CBFF38]/25'
        }`}
      >
        {expanded && (
          <span className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase whitespace-nowrap">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
