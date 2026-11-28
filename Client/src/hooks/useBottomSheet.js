import { useRef, useState } from 'react';

// Draggable bottom sheet (mobile). Snaps to peek / half / full.
export function useBottomSheet() {
  const [h, setH] = useState(() => Math.round(window.innerHeight * 0.5));
  const [dragging, setDragging] = useState(false);
  const start = useRef(null);
  const snaps = () => [170, window.innerHeight * 0.5, window.innerHeight * 0.9];

  const bind = {
    onPointerDown: (e) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      start.current = { y: e.clientY, h };
      setDragging(true);
    },
    onPointerMove: (e) => {
      if (!start.current) return;
      const next = start.current.h + start.current.y - e.clientY;
      setH(Math.min(window.innerHeight * 0.92, Math.max(120, next)));
    },
    onPointerUp: () => {
      start.current = null;
      setDragging(false);
      setH((cur) => snaps().reduce((a, b) => (Math.abs(b - cur) < Math.abs(a - cur) ? b : a)));
    },
  };
  return { h, setH, dragging, bind };
}
