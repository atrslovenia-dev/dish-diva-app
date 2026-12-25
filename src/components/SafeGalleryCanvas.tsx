import { Component, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

// Probe before mounting Fiber: its Canvas fallback does not catch renderer creation failures.
export function canCreateWebGLContext(): boolean {
  const canvas = document.createElement("canvas");
  try {
    const options = { antialias: false, powerPreference: "default" } as const;
    const gl = (canvas.getContext("webgl2", options) || canvas.getContext("webgl", options)) as WebGLRenderingContext | WebGL2RenderingContext | null;
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function GalleryUnavailable({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="status" className="flex h-full w-full items-center justify-center bg-background px-6 pb-24 text-center">
      <div className="max-w-md space-y-5">
        <h2 className="font-heading text-3xl text-foreground">360° ogled trenutno ni na voljo</h2>
        <p className="text-muted-foreground">Brskalnik trenutno ne more prikazati 3D prostora. Poskusite znova ali si oglejte umetnine v galeriji.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={onRetry}>Poskusi znova</Button>
          <Button variant="outline" asChild><Link to="/gallery">Oglejte si galerijo</Link></Button>
        </div>
        <p className="text-sm text-muted-foreground">Če se težava ponavlja, omogočite strojno pospeševanje v brskalniku ali uporabite drug brskalnik.</p>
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
  const [supported, setSupported] = useState<boolean | null>(null);
  const [attempt, setAttempt] = useState(0);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => { setSupported(canCreateWebGLContext()); }, [attempt]);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const onLost = (event: Event) => {
      event.preventDefault();
      setSupported(false);
    };
    // Capture also covers context loss while scene assets are still loading.
    element.addEventListener("webglcontextlost", onLost, true);
    return () => element.removeEventListener("webglcontextlost", onLost, true);
  }, []);

  const retry = () => {
    setSupported(null);
    setAttempt((value) => value + 1);
  };
  return (
    <div ref={container} className="h-full w-full">
      {supported === null ? <div role="status" className="flex h-full items-center justify-center text-muted-foreground">Preverjam 360° ogled…</div>
        : !supported ? <GalleryUnavailable onRetry={retry} />
        : <GalleryErrorBoundary key={attempt} onRetry={retry}><Canvas {...props} /></GalleryErrorBoundary>}
    </div>
  );
}