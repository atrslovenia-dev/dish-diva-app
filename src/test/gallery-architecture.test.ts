import { describe, expect, it } from "vitest";
import { galleryArchitecture as room, middleArchHeight, vaultHeight } from "@/lib/gallery-architecture";

describe("film gallery vault proportions", () => {
  it("uses exactly two consecutive vaults covering the room", () => {
    expect(room.bayCenters).toEqual([-3, 3]);
    expect(room.bayCenters.length * room.bayDepth).toBe(room.length);
  });
  it("starts the vault almost halfway up the floor-to-crown height", () => {
    const ratio = room.springHeight / vaultHeight(0, 0);
    expect(ratio).toBeGreaterThanOrEqual(0.5);
    expect(ratio).toBeLessThanOrEqual(0.55);
  });
  it("joins each diagonal groin to the wall spring without a floating canopy", () => {
    expect(vaultHeight(room.width / 2, room.bayDepth / 2)).toBe(room.springHeight);
    expect(vaultHeight(0, 0)).toBeCloseTo(4.3);
  });
  it("drops the middle arch well below the vault at the crown and at the walls", () => {
    expect(vaultHeight(0, room.bayDepth / 2) - middleArchHeight(0)).toBeGreaterThanOrEqual(0.9);
    expect(room.springHeight - middleArchHeight(room.width / 2)).toBeGreaterThanOrEqual(0.7);
  });
});
