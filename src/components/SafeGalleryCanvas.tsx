import { Component, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GalleryPanorama } from "@/components/GalleryPanorama";

// Fiber initializes its renderer asynchronously, so detect unavailable WebGL first.
function canCreateWebGLContext(): boolean {
  const canvas = document.createElement("canvas");
  try {
    const gl = (canvas.getContext("webgl2", { antialias: false, powerPreference: "default" })
      || canvas.getContext("webgl", { antialias: false, powerPreference: "default" })) as WebGLRenderingContext | null;
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

// Without WebGL the visitor still gets the room as a draggable panorama of stills.
function GalleryUnavailable({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="relative h-full w-full">
      <GalleryPanorama />
      <div role="status" className="absolute left-4 top-4 z-10 flex max-w-[calc(100%-5.5rem)] flex-wrap items-center gap-2 rounded-2xl border border-border bg-background/90 px-4 py-2 text-sm text-foreground shadow-md backdrop-blur-md">
        <span>Poenostavljen 360° ogled · povlecite za razgled</span>
        <Button size="sm" variant="outline" onClick={onRetry}>Poskusi 3D ogled</Button>
        <Button size="sm" variant="outline" asChild><Link to="/gallery">Oglejte si galerijo</Link></Button>
      </div>
    </div>
  );
}

class GalleryErrorBoundary extends Component<{ children: ReactNode; onRetry: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed ? <GalleryUnavailable onRetry={this.props.onRetry} /> : this.props.children;
  }
}

export function SafeGalleryCanvas(props: ComponentProps<typeof Canvas>) {
  const [contextLost, setContextLost] = useState(false);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [attempt, setAttempt] = useState(0);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => { setSupported(canCreateWebGLContext()); }, [attempt]);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const onLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    // Capture also covers context loss while scene assets are still loading.
    element.addEventListener("webglcontextlost", onLost, true);
    return () => element.removeEventListener("webglcontextlost", onLost, true);
  }, []);

  const retry = () => {
    setContextLost(false);
    setSupported(null);
    setAttempt((value) => value + 1);
  };
  return (
    <div ref={container} className="h-full w-full">
      {supported === null ? <div role="status" className="flex h-full items-center justify-center text-muted-foreground">Preverjam 360° ogled…</div>
        : contextLost || !supported ? <GalleryUnavailable onRetry={retry} />
        : <GalleryErrorBoundary key={attempt} onRetry={retry}><Canvas {...props} onCreated={(state) => {
          // Dev-only handle used to re-render the panorama stills when the room changes.
          if (import.meta.env.DEV) (window as unknown as { __galleryScene?: unknown }).__galleryScene = state;
          props.onCreated?.(state);
        }} /></GalleryErrorBoundary>}
    </div>
  );
}