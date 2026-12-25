import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SafeGalleryCanvas } from "@/components/SafeGalleryCanvas";

const renderer = vi.hoisted(() => ({ fail: false, canvas: null as HTMLCanvasElement | null }));
vi.mock("@react-three/fiber", () => ({
  Canvas: () => {
    if (renderer.fail) throw new Error("Error creating WebGL context.");
    return <canvas data-testid="gallery-canvas" ref={(element) => { renderer.canvas = element; }} />;
  },
}));

afterEach(() => { cleanup(); vi.restoreAllMocks(); renderer.fail = false; renderer.canvas = null; });
const mount = () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ getExtension: () => null } as never);
  return render(<MemoryRouter><SafeGalleryCanvas /></MemoryRouter>);
};

describe("360° gallery availability", () => {
  it("shows navigation when the actual renderer cannot create WebGL", async () => {
    renderer.fail = true;
    vi.spyOn(console, "error").mockImplementation(() => {});
    mount();
    expect(await screen.findByText("360° ogled trenutno ni na voljo")).toBeVisible();
    expect(screen.queryByTestId("gallery-canvas")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Oglejte si galerijo" })).toHaveAttribute("href", "/gallery");
  });
  it("recreates the renderer when the visitor retries", async () => {
    renderer.fail = true;
    vi.spyOn(console, "error").mockImplementation(() => {});
    mount();
    await screen.findByText("360° ogled trenutno ni na voljo");
    renderer.fail = false;
    fireEvent.click(screen.getByRole("button", { name: "Poskusi znova" }));
    expect(await screen.findByTestId("gallery-canvas")).toBeVisible();
  });
  it("uses the same low-cost context options for its support check", async () => {
    mount();
    expect(await screen.findByTestId("gallery-canvas")).toBeVisible();
    expect(HTMLCanvasElement.prototype.getContext).toHaveBeenCalledWith("webgl2", { antialias: false, powerPreference: "default" });
  });
  it("replaces the canvas when its context is lost", async () => {
    mount();
    await screen.findByTestId("gallery-canvas");
    fireEvent(renderer.canvas!, new Event("webglcontextlost", { cancelable: true }));
    expect(await screen.findByText("360° ogled trenutno ni na voljo")).toBeVisible();
    expect(screen.queryByTestId("gallery-canvas")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Odpri v novem zavihku" })).toHaveAttribute("target", "_blank");
  });
});