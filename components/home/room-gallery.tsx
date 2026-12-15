import Image from "next/image"
import { FadeUp } from "@/components/fx/motion"
import { Lightbox } from "@/components/fx/lightbox"
import { getImageSize } from "@/lib/images"

type Tile = {
  file: string
  alt: string
  className: string
  sizes: string
}

// Desktop uses a 6-track grid so row 3 can split into two 1.5-column tiles.
// room-4 has no aspect ratio on desktop: it stretches to room-5's row height.
const TILES: Tile[] = [
  {
    file: "room-5.jpg",
    alt: "Open workplace lounge with dual displays and a video bar on a patterned wall, facing a curved green sofa",
    className: "aspect-[16/10] md:col-span-2 lg:col-span-4",
    sizes: "(min-width: 1024px) 38vw, 100vw",
  },
  {
    file: "room-4.jpg",
    alt: "Boardroom under a wood coffered ceiling with a long table, a touch panel, and a large display wall",
    className: "aspect-[4/3] lg:col-span-2 lg:aspect-auto",
    sizes: "(min-width: 1024px) 19vw, (min-width: 768px) 50vw, 100vw",
  },
  {
    file: "room-1.jpg",
    alt: "Finished conference room with dual wall displays, a video bar, and a touch panel on the table",
    className: "aspect-[4/3] lg:col-span-2",
    sizes: "(min-width: 1024px) 19vw, (min-width: 768px) 50vw, 100vw",
  },
  {
    file: "room-3.jpg",
    alt: "Lounge with a leather sofa facing dual displays and a video bar, with a touch panel on a side table",
    className: "aspect-[4/3] lg:col-span-2",
    sizes: "(min-width: 1024px) 19vw, (min-width: 768px) 50vw, 100vw",
  },
  {
    file: "room-6.jpg",
    alt: "Lounge and bar area with a wall display, lounge chairs, and banquette seating along a window wall",
    className: "aspect-[4/3] lg:col-span-2",
    sizes: "(min-width: 1024px) 19vw, (min-width: 768px) 50vw, 100vw",
  },
  {
    file: "room-7.jpg",
    alt: "High-floor collaboration space with curved green seating, standing tables, and a wall display",
    className: "aspect-[16/9] lg:col-span-3",
    sizes: "(min-width: 1024px) 28vw, (min-width: 768px) 50vw, 100vw",
  },
  {
    file: "room-8.jpg",
    alt: "Corner meeting room with a wall-mounted display and camera beside a layered wave art wall",
    className: "aspect-[16/9] lg:col-span-3",
    sizes: "(min-width: 1024px) 28vw, (min-width: 768px) 50vw, 100vw",
  },
]

export function RoomGallery() {
  return (
    <figure className="flex flex-col gap-3">
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-6">
        {TILES.map((tile, i) => (
          <GalleryTile key={tile.file} tile={tile} index={i} />
        ))}
      </ul>
      <figcaption className="t-label border border-border px-4 py-3 text-background/70">
        FIG. 05 / ROOMS WE DESIGNED AND DELIVERED
      </figcaption>
    </figure>
  )
}

function GalleryTile({ tile, index }: { tile: Tile; index: number }) {
  const size = getImageSize(tile.file)
  if (!size) return null

  return (
    <li className={`room-tile relative overflow-hidden border border-border ${tile.className}`}>
      <FadeUp delay={index * 0.06} className="absolute inset-0">
        <Lightbox
          src={`/images/${tile.file}`}
          alt={tile.alt}
          width={size.width}
          height={size.height}
          fit={false}
          className="absolute inset-0 block cursor-zoom-in"
        >
          <Image src={`/images/${tile.file}`} alt={tile.alt} fill sizes={tile.sizes} className="object-cover" />
        </Lightbox>
      </FadeUp>
    </li>
  )
}
