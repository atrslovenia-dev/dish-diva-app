// Estimated from the reference film; these are not surveyed dimensions.
export const galleryArchitecture = {
  width: 6.8,
  length: 12,
  bayDepth: 6,
  springHeight: 2.25,
  vaultRise: 2.05,
  bayCenters: [-3, 3],
  // Transverse arch where the two bays meet; it hangs well below the vault shell.
  middleArch: { springHeight: 1.45, crownHeight: 3.3, thickness: 0.55 },
};

export function vaultArcHeight(offset: number, halfSpan: number) {
  return galleryArchitecture.vaultRise * Math.sqrt(Math.max(0, 1 - (offset / halfSpan) ** 2));
}

export function vaultHeight(x: number, localZ: number) {
  const { width, bayDepth, springHeight } = galleryArchitecture;
  // The upper envelope retains arched side/end lunettes and diagonal groins.
  return springHeight + Math.max(vaultArcHeight(x, width / 2), vaultArcHeight(localZ, bayDepth / 2));
}

// Underside of the transverse arch between the bays, across the room width.
export function middleArchHeight(x: number) {
  const { width, middleArch } = galleryArchitecture;
  const rise = middleArch.crownHeight - middleArch.springHeight;
  return middleArch.springHeight + rise * Math.sqrt(Math.max(0, 1 - (x / (width / 2)) ** 2));
}
