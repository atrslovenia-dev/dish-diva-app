import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import front from "@/assets/gallery-panorama/front.jpg";
import right from "@/assets/gallery-panorama/right.jpg";
import back from "@/assets/gallery-panorama/back.jpg";
import left from "@/assets/gallery-panorama/left.jpg";
import up from "@/assets/gallery-panorama/up.jpg";
import down from "@/assets/gallery-panorama/down.jpg";

// Six stills of the 3D room, shown as a CSS cube so the room is viewable without WebGL.
const SIZE = 2048;
const DISTANCE = SIZE / 2 - 1; // 1px overlap hides the seams
const faces = [
  { src: front, transform: `translateZ(${-DISTANCE}px)` },
  { src: right, transform: `rotateY(-90deg) translateZ(${-DISTANCE}px)` },
  { src: back, transform: `rotateY(180deg) translateZ(${-DISTANCE}px)` },
  { src: left, transform: `rotateY(90deg) translateZ(${-DISTANCE}px)` },
  { src: up, transform: `rotateX(-90deg) translateZ(${-DISTANCE}px)` },
  { src: down, transform: `rotateX(90deg) translateZ(${-DISTANCE}px)` },
];
// Small tiles: browsers mis-clip one large face when it passes behind the viewer.
const TILES_PER_SIDE = 4;
const TILE = SIZE / TILES_PER_SIDE;
const tiles = Array.from({ length: TILES_PER_SIDE ** 2 }, (_, i) => ({ col: i % TILES_PER_SIDE, row: Math.floor(i / TILES_PER_SIDE) }));
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function GalleryPanorama() {
  const container = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [height, setHeight] = useState(800);
  const [view, setView] = useState({ yaw: 0, pitch: 4, fov: 78 });

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const measure = () => setHeight(element.clientHeight || 800);
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(element);
    // Non-passive so the wheel zooms the room instead of scrolling the page.
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const step = clamp(event.deltaY, -60, 60) * 0.06;
      setView((v) => ({ ...v, fov: clamp(v.fov + step, 35, 95) }));
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => { observer?.disconnect(); element.removeEventListener("wheel", onWheel); };
  }, []);

  const turn = (yaw: number, pitch: number) =>
    setView((v) => ({ ...v, yaw: v.yaw + yaw, pitch: clamp(v.pitch + pitch, -80, 80) }));
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const degreesPerPixel = view.fov / height;
    turn(-(event.clientX - drag.current.x) * degreesPerPixel, (event.clientY - drag.current.y) * degreesPerPixel);
    drag.current = { x: event.clientX, y: event.clientY };
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, [number, number]> = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    turn(step[0], step[1]);
  };

  const perspective = height / 2 / Math.tan((view.fov * Math.PI) / 360);
  return (
    <div
      ref={container}
      role="application"
      aria-label="Panoramski ogled galerije"
      tabIndex={0}
      className="relative h-full w-full cursor-grab touch-none select-none overflow-hidden bg-background active:cursor-grabbing"
      style={{ perspective: `${perspective}px` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => { drag.current = null; }}
      onPointerCancel={() => { drag.current = null; }}
      onKeyDown={onKeyDown}
    >
      <div
        className="absolute left-1/2 top-1/2 h-0 w-0"
        style={{ transformStyle: "preserve-3d", transform: `translateZ(${perspective}px) rotateX(${view.pitch}deg) rotateY(${view.yaw}deg)` }}
      >
        {faces.flatMap((face) => tiles.map(({ col, row }) => (
          <div
            key={`${face.src}-${col}-${row}`}
            className="absolute"
            style={{
              // +1px so neighbouring tiles overlap instead of showing hairlines.
              width: TILE + 1, height: TILE + 1, left: -SIZE / 2 + col * TILE, top: -SIZE / 2 + row * TILE,
              backgroundImage: `url(${face.src})`, backgroundSize: `${SIZE}px ${SIZE}px`,
              backgroundPosition: `${-col * TILE}px ${-row * TILE}px`,
              transformOrigin: `${SIZE / 2 - col * TILE}px ${SIZE / 2 - row * TILE}px`,
              transform: face.transform, backfaceVisibility: "hidden",
            }}
          />
        )))}
      </div>
    </div>
  );
}
