'use client';

import { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorOutlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      // Move dot to cursor position
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${x}px`;
        cursorDotRef.current.style.top = `${y}px`;
      }

      // Move outline with slight delay for smooth trailing effect
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.left = `${x}px`;
        cursorOutlineRef.current.style.top = `${y}px`;
      }
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-hover')
      ) {
        if (cursorOutlineRef.current) {
          cursorOutlineRef.current.classList.add('cursor-expand');
        }
      }
    };

    const handleMouseLeave = () => {
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.classList.remove('cursor-expand');
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseEnter);
    document.addEventListener('mouseout', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseEnter);
      document.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);

  return (
    <>
      <style>{`
        * {
          cursor: none;
        }
        
        .cursor-dot {
          position: fixed;
          width: 8px;
          height: 8px;
          background-color: #00d4ff;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
        }
        
        .cursor-outline {
          position: fixed;
          width: 32px;
          height: 32px;
          border: 2px solid #00d4ff;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
          transform: translate(-50%, -50%);
          transition: all 0.3s ease-out;
        }
        
        .cursor-outline.cursor-expand {
          width: 48px;
          height: 48px;
          border-width: 3px;
          border-color: #1a1f3a;
          background-color: rgba(0, 212, 255, 0.15);
        }
      `}</style>
      <div ref={cursorDotRef} className="cursor-dot" />
      <div ref={cursorOutlineRef} className="cursor-outline" />
    </>
  );
};

export default CustomCursor;
