import React, { useEffect, useState } from 'react';

export const BackgroundBlobs = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top Left Gradient Blob */}
      <div className="blob w-[500px] h-[500px] bg-brand-blue/30 top-[-100px] left-[-100px] animate-float-slow" />

      {/* Top Right Purple Blob */}
      <div className="blob w-[600px] h-[600px] bg-brand-purple/25 top-[10%] right-[-150px] animate-float-delayed" />

      {/* Bottom Center Cyan Blob */}
      <div className="blob w-[550px] h-[550px] bg-brand-cyan/20 bottom-[-150px] left-[30%] animate-float-slow" />

      {/* Mouse Spotlight Glow */}
      <div
        className="fixed w-[400px] h-[400px] bg-brand-indigo/15 rounded-full blur-[100px] transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.x - 200}px, ${mousePos.y - 200}px)`
        }}
      />
    </div>
  );
};
