import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { computeMagneticOffset } from '../utils/studioLogic';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  ariaLabel?: string;
  cursorLabel?: string;
  strength?: number;
  type?: 'button' | 'submit' | 'reset';
}

export function MagneticButton({
  children,
  onClick,
  href,
  className = '',
  ariaLabel,
  cursorLabel = 'CLICK',
  strength = 10,
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset(computeMagneticOffset(relX, relY, strength));
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const motionStyle = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: offset.x === 0 && offset.y === 0 ? 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 110ms ease-out',
  };

  const sharedClasses = `inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334DFF] ${className}`;

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={motionStyle}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
        className={sharedClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={motionStyle}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      className={sharedClasses}
    >
      {children}
    </button>
  );
}
