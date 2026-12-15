export type ImageSize = { width: number; height: number }

// Intrinsic sizes of the files in /public/images. A file that is not listed
// here is treated as missing and renders as a labelled placeholder frame.
const IMAGE_SIZES: Record<string, ImageSize> = {
  "hero-room-3d.png": { width: 2600, height: 1495 },
  "work-drawings.png": { width: 2400, height: 1698 },
  "proof-hub.png": { width: 2335, height: 1135 },
  "system-overview.png": { width: 1045, height: 1005 },
  "system-schedule.png": { width: 1545, height: 1150 },
  "room-1.jpg": { width: 1500, height: 2000 },
  "room-2.jpg": { width: 900, height: 1200 },
  "room-3.jpg": { width: 900, height: 1200 },
  "room-4.jpg": { width: 900, height: 1200 },
  "room-5.jpg": { width: 1600, height: 1200 },
  "room-6.jpg": { width: 1075, height: 806 },
  "room-7.jpg": { width: 1075, height: 806 },
  "room-8.jpg": { width: 1075, height: 806 },
}

export function getImageSize(file: string): ImageSize | null {
  return IMAGE_SIZES[file] ?? null
}
