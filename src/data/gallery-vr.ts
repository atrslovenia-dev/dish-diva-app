// Downscaled copies for the 360° room: full-size photos exhaust graphics memory and load slowly.
// Regenerate with the same long edge (1536 px featured, 512 px salon) when a photo changes.
import full0010 from "@/assets/gallery/AKR_0010.jpg";
import vr0010 from "@/assets/gallery-vr/AKR_0010.jpg";
import full0014 from "@/assets/gallery/AKR_0014.jpg";
import vr0014 from "@/assets/gallery-vr/AKR_0014.jpg";
import full0083 from "@/assets/gallery/AKR_0083.jpg";
import vr0083 from "@/assets/gallery-vr/AKR_0083.jpg";
import full0086 from "@/assets/gallery/AKR_0086.jpg";
import vr0086 from "@/assets/gallery-vr/AKR_0086.jpg";
import full0108 from "@/assets/gallery/AKR_0108.jpg";
import vr0108 from "@/assets/gallery-vr/AKR_0108.jpg";
import full0117 from "@/assets/gallery/AKR_0117.jpg";
import vr0117 from "@/assets/gallery-vr/AKR_0117.jpg";
import full0137 from "@/assets/gallery/AKR_0137.jpg";
import vr0137 from "@/assets/gallery-vr/AKR_0137.jpg";
import full0152 from "@/assets/gallery/AKR_0152.jpg";
import vr0152 from "@/assets/gallery-vr/AKR_0152.jpg";
import full0199 from "@/assets/gallery/AKR_0199.jpg";
import vr0199 from "@/assets/gallery-vr/AKR_0199.jpg";
import full0209 from "@/assets/gallery/AKR_0209.jpg";
import vr0209 from "@/assets/gallery-vr/AKR_0209.jpg";
import full0601 from "@/assets/gallery/AKR_0601.jpg";
import vr0601 from "@/assets/gallery-vr/AKR_0601.jpg";
import full0607 from "@/assets/gallery/AKR_0607.jpg";
import vr0607 from "@/assets/gallery-vr/AKR_0607.jpg";
import full0613 from "@/assets/gallery/AKR_0613.jpg";
import vr0613 from "@/assets/gallery-vr/AKR_0613.jpg";
import full0624 from "@/assets/gallery/AKR_0624.jpg";
import vr0624 from "@/assets/gallery-vr/AKR_0624.jpg";
import full0637 from "@/assets/gallery/AKR_0637.jpg";
import vr0637 from "@/assets/gallery-vr/AKR_0637.jpg";
import full0639 from "@/assets/gallery/AKR_0639.jpg";
import vr0639 from "@/assets/gallery-vr/AKR_0639.jpg";
import full0641 from "@/assets/gallery/AKR_0641.jpg";
import vr0641 from "@/assets/gallery-vr/AKR_0641.jpg";
import full0643 from "@/assets/gallery/AKR_0643.jpg";
import vr0643 from "@/assets/gallery-vr/AKR_0643.jpg";
import full0644 from "@/assets/gallery/AKR_0644.jpg";
import vr0644 from "@/assets/gallery-vr/AKR_0644.jpg";
import full0645 from "@/assets/gallery/AKR_0645.jpg";
import vr0645 from "@/assets/gallery-vr/AKR_0645.jpg";
import full0649 from "@/assets/gallery/AKR_0649.jpg";
import vr0649 from "@/assets/gallery-vr/AKR_0649.jpg";
import full0653 from "@/assets/gallery/AKR_0653.jpg";
import vr0653 from "@/assets/gallery-vr/AKR_0653.jpg";

const vrTextures = new Map<string, string>([
  [full0010, vr0010],
  [full0014, vr0014],
  [full0083, vr0083],
  [full0086, vr0086],
  [full0108, vr0108],
  [full0117, vr0117],
  [full0137, vr0137],
  [full0152, vr0152],
  [full0199, vr0199],
  [full0209, vr0209],
  [full0601, vr0601],
  [full0607, vr0607],
  [full0613, vr0613],
  [full0624, vr0624],
  [full0637, vr0637],
  [full0639, vr0639],
  [full0641, vr0641],
  [full0643, vr0643],
  [full0644, vr0644],
  [full0645, vr0645],
  [full0649, vr0649],
  [full0653, vr0653],
]);

export function vrTextureFor(src: string): string {
  return vrTextures.get(src) ?? src;
}
