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
const mount = () => render(<MemoryRouter><SafeGalleryCanvas /></MemoryRouter>);
const support = () => vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ getExtension: () => null } as never);

describe("360° gallery availability", () => {
  it("shows navigation instead of mounting 3D when WebGL is unavailable", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    mount();
    expect(await screen.findByText("360° ogled trenutno ni na voljo")).toBeVisible();
    expect(screen.queryByTestId("gallery-canvas")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Oglejte si galerijo" })).toHaveAttribute("href", "/gallery");
  });
  it("rechecks support when the visitor retries", async () => {
    const probe = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    mount();
    await screen.findByText("360° ogled trenutno ni na voljo");
    probe.mockReturnValue({ getExtension: () => null } as never);
    fireEvent.click(screen.getByRole("button", { name: "Poskusi znova" }));
    expect(await screen.findByTestId("gallery-canvas")).toBeVisible();
  });
  it("catches a renderer failure even after a successful support check", async () => {
    support(); renderer.fail = true;
    vi.spyOn(console, "error").mockImplementation(() => {});
    mount();
    expect(await screen.findByText("360° ogled trenutno ni na voljo")).toBeVisible();
  });
  it("replaces the canvas when its context is lost", async () => {
    support(); mount();
    await screen.findByTestId("gallery-canvas");
    fireEvent(renderer.canvas!, new Event("webglcontextlost", { cancelable: true }));
    expect(await screen.findByText("360° ogled trenutno ni na voljo")).toBeVisible();
    expect(screen.queryByTestId("gallery-canvas")).not.toBeInTheDocument();
  });
});