import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target;
      const interactive = target?.closest?.('a, button, [role="button"], input, textarea');
      setActive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block transition-opacity duration-200"
      style={{
        transform: `translate3d(${pos.x - (active ? 20 : 14)}px, ${pos.y - (active ? 20 : 14)}px, 0)`,
      }}
    >
      <div
        className={`rounded-full border transition-all duration-150 ${
          active
            ? 'w-10 h-10 border-[#3B82F6]/70 bg-[#3B82F6]/10'
            : 'w-7 h-7 border-zinc-900/25 dark:border-white/25 bg-transparent'
        }`}
      />
    </div>
  );
}

