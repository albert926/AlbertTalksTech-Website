import type { ImageMetadata } from "astro";

import cathayA350Img from "../assets/photos/web/cathay-a350-climbout.jpg";
import cathayA350Url from "../assets/photos/web/cathay-a350-climbout.jpg?url";
import cathayA350Raw from "../assets/photos/web/cathay-a350-climbout-raw.jpg";

import fireworksImg from "../assets/photos/web/victoria-harbour-fireworks.jpg";
import fireworksUrl from "../assets/photos/web/victoria-harbour-fireworks.jpg?url";
import fireworksRaw from "../assets/photos/web/victoria-harbour-fireworks-raw.jpg";

import baliMynaImg from "../assets/photos/web/bali-myna-perch.jpg";
import baliMynaUrl from "../assets/photos/web/bali-myna-perch.jpg?url";
import baliMynaRaw from "../assets/photos/web/bali-myna-perch-raw.jpg";

import emiratesA380Img from "../assets/photos/web/emirates-a380-dusk.jpg";
import emiratesA380Url from "../assets/photos/web/emirates-a380-dusk.jpg?url";
import emiratesA380Raw from "../assets/photos/web/emirates-a380-dusk-raw.jpg";

import orioleImg from "../assets/photos/web/black-hooded-oriole.jpg";
import orioleUrl from "../assets/photos/web/black-hooded-oriole.jpg?url";

import disneyTempleImg from "../assets/photos/web/disney-a320-qingshui-temple.jpg";
import disneyTempleUrl from "../assets/photos/web/disney-a320-qingshui-temple.jpg?url";

import solarTransitImg from "../assets/photos/web/sunset-solar-transit.jpg";
import solarTransitUrl from "../assets/photos/web/sunset-solar-transit.jpg?url";

import leiothrixImg from "../assets/photos/web/red-billed-leiothrix.jpg";
import leiothrixUrl from "../assets/photos/web/red-billed-leiothrix.jpg?url";

import shandongRailImg from "../assets/photos/web/shandong-737-highspeed-rail.jpg";
import shandongRailUrl from "../assets/photos/web/shandong-737-highspeed-rail.jpg?url";

import goldenTempleImg from "../assets/photos/web/xiamenair-golden-temple.jpg";
import goldenTempleUrl from "../assets/photos/web/xiamenair-golden-temple.jpg?url";

import babblerImg from "../assets/photos/web/scimitar-babbler.jpg";
import babblerUrl from "../assets/photos/web/scimitar-babbler.jpg?url";

import gaoqiApproachImg from "../assets/photos/web/xiamenair-gaoqi-interchange.jpg";
import gaoqiApproachUrl from "../assets/photos/web/xiamenair-gaoqi-interchange.jpg?url";

import benchImg from "../assets/photos/maker-bench.jpg";

export type PhotoCategory = "planes" | "birds" | "fireworks";
export type SpotCity = "hong-kong" | "xiamen";

export interface PhotoExif {
  camera: string;
  focal: string;
  focalMm: number;
  aperture: string;
  shutter: string;
  iso: string;
  gear: string;
}

export interface PhotoItem {
  id: string;
  image: ImageMetadata;
  originalUrl: string;
  rawImage?: ImageMetadata;
  alt: string;
  title: string;
  category: PhotoCategory;
  city: SpotCity;
  featured: boolean;
  homeSelected: boolean;
  location: string;
  story: string;
  exif: PhotoExif;
}

export const BENCH_IMAGE = benchImg;

export const PHOTOS: readonly PhotoItem[] = [
  {
    id: "cathay-a350-climbout",
    image: cathayA350Img,
    originalUrl: cathayA350Url,
    rawImage: cathayA350Raw,
    alt: "Cathay Pacific Airbus A350-1000 climbing out in golden-hour light past Lantau mountains in Hong Kong with landing gear still down",
    title: "Cathay A350-1000 Climbout",
    category: "planes",
    city: "hong-kong",
    featured: true,
    homeSelected: true,
    location: "Hong Kong",
    story: "Caught this Cathay Pacific A350-1000 wearing the 80 Years Together decal as it climbed past Lantau in warm late-afternoon light before pulling up its gear.",
    exif: { camera: "Canon EOS R", focal: "254mm", focalMm: 254, aperture: "f/5.6", shutter: "1/2500s", iso: "ISO 500", gear: "RF 100-500mm f/4.5-7.1L" }
  },
  {
    id: "disney-a320-qingshui-temple",
    image: disneyTempleImg,
    originalUrl: disneyTempleUrl,
    alt: "China Eastern Airbus A320 in blue Shanghai Disney Resort livery flying low over the colorful dragon roof of Qingshui Temple in Xiamen",
    title: "Disney A320 Over Qingshui Temple",
    category: "planes",
    city: "xiamen",
    featured: false,
    homeSelected: true,
    location: "Qingshui Temple, Xiamen",
    story: "Standing right in front of Qingshui Temple puts arriving jets just above the carved dragons. Catching China Eastern's blue Disney Resort A320 here was pure luck.",
    exif: { camera: "Canon EOS R", focal: "24mm", focalMm: 24, aperture: "f/4.0", shutter: "1/1250s", iso: "ISO 200", gear: "EF 24-105mm f/4L" }
  },
  {
    id: "victoria-harbour-fireworks",
    image: fireworksImg,
    originalUrl: fireworksUrl,
    rawImage: fireworksRaw,
    alt: "Pink and crimson National Day fireworks bursting above the illuminated Hong Kong Island skyline across Victoria Harbour with spectators along the waterfront",
    title: "Victoria Harbour Fireworks",
    category: "fireworks",
    city: "hong-kong",
    featured: false,
    homeSelected: false,
    location: "Victoria Harbour, HK",
    story: "A 3.2-second exposure from the waterfront on October 1. Holding the shutter open stacked multiple pink shells over the skyline while keeping the crowd silhouettes sharp.",
    exif: { camera: "Canon EOS R", focal: "24mm", focalMm: 24, aperture: "f/6.3", shutter: "3.2s", iso: "ISO 100", gear: "EF 24-105mm f/4L" }
  },
  {
    id: "bali-myna-perch",
    image: baliMynaImg,
    originalUrl: baliMynaUrl,
    rawImage: baliMynaRaw,
    alt: "White Bali Myna with a bright cobalt blue eye patch and feathered crest perched on a diagonal branch against soft green foliage",
    title: "Bali Myna",
    category: "birds",
    city: "hong-kong",
    featured: false,
    homeSelected: true,
    location: "Hong Kong Park",
    story: "The bright blue patch around the eye pops straight off pure white plumage. Pulling back the highlights in RAW kept the fine feather texture intact.",
    exif: { camera: "Canon EOS R", focal: "363mm", focalMm: 363, aperture: "f/5.6", shutter: "1/400s", iso: "ISO 1600", gear: "RF 100-500mm f/4.5-7.1L" }
  },
  {
    id: "black-hooded-oriole",
    image: orioleImg,
    originalUrl: orioleUrl,
    alt: "Black-hooded Oriole with a jet-black head, coral-pink bill, red eye, and bright yellow back perched in dense green leaves",
    title: "Black-hooded Oriole",
    category: "birds",
    city: "hong-kong",
    featured: false,
    homeSelected: false,
    location: "Hong Kong Park",
    story: "Shot through a small gap in the canopy leaves at ISO 5000. The out-of-focus foreground foliage framed the yellow feathers naturally.",
    exif: { camera: "Canon EOS R", focal: "343mm", focalMm: 343, aperture: "f/8.0", shutter: "1/800s", iso: "ISO 5000", gear: "RF 100-500mm f/4.5-7.1L" }
  },
  {
    id: "emirates-a380-dusk",
    image: emiratesA380Img,
    originalUrl: emiratesA380Url,
    rawImage: emiratesA380Raw,
    alt: "Black-and-white telephoto shot of an Emirates Airbus A380 on short final above the airport seawall fence with a steep mountain peak behind it",
    title: "Emirates A380 at Dusk",
    category: "planes",
    city: "hong-kong",
    featured: false,
    homeSelected: false,
    location: "Hong Kong",
    story: "Heavy evening haze washed out the colors as this A380 dropped toward the runway, so converting the frame to high-contrast monochrome let the mountain peak and four engines lead.",
    exif: { camera: "Canon EOS R", focal: "500mm", focalMm: 500, aperture: "f/7.1", shutter: "1/640s", iso: "ISO 1600", gear: "RF 100-500mm f/4.5-7.1L" }
  },
  {
    id: "sunset-solar-transit",
    image: solarTransitImg,
    originalUrl: solarTransitUrl,
    alt: "Silhouette of a passenger jetliner crossing directly across the center of a glowing sunset sun disc in a deep crimson sky",
    title: "Sunset Solar Transit",
    category: "planes",
    city: "hong-kong",
    featured: false,
    homeSelected: true,
    location: "Hong Kong",
    story: "Lined up at 500mm as the sun dropped behind the arrival corridor and fired a short burst the instant the jet crossed dead-center across the disc.",
    exif: { camera: "Canon EOS R", focal: "500mm", focalMm: 500, aperture: "f/7.1", shutter: "1/640s", iso: "ISO 160", gear: "RF 100-500mm f/4.5-7.1L" }
  },
  {
    id: "red-billed-leiothrix",
    image: leiothrixImg,
    originalUrl: leiothrixUrl,
    alt: "Small Red-billed Leiothrix with a coral-red beak, orange-yellow throat, and yellow-and-crimson wing bar perched on a twig",
    title: "Red-billed Leiothrix",
    category: "birds",
    city: "hong-kong",
    featured: false,
    homeSelected: false,
    location: "Hong Kong Park",
    story: "These tiny songbirds barely sit still for a second. Waiting for it to pause in a patch of dappled light gave a clean look at the red bill and colorful wing bars.",
    exif: { camera: "Canon EOS R", focal: "500mm", focalMm: 500, aperture: "f/7.1", shutter: "1/125s", iso: "ISO 1250", gear: "RF 100-500mm f/4.5-7.1L" }
  },
  {
    id: "shandong-737-highspeed-rail",
    image: shandongRailImg,
    originalUrl: shandongRailUrl,
    alt: "Shandong Airlines Boeing 737 on approach directly above a white CRH high-speed train rounding curved railway tracks in Xiamen",
    title: "737 Over High-Speed Rail",
    category: "planes",
    city: "xiamen",
    featured: false,
    homeSelected: false,
    location: "Xiamen",
    story: "Timed an arriving Shandong Airlines 737 with a CRH bullet train curving under the approach path so air and rail crossed in the same frame.",
    exif: { camera: "Canon EOS R", focal: "105mm", focalMm: 105, aperture: "f/7.1", shutter: "1/400s", iso: "ISO 100", gear: "EF 24-105mm f/4L" }
  },
  {
    id: "xiamenair-golden-temple",
    image: goldenTempleImg,
    originalUrl: goldenTempleUrl,
    alt: "XiamenAir Boeing 737 flying over a sunlit red-tiled Minnan temple roof topped with ceramic dragons against a clear afternoon sky",
    title: "XiamenAir Over Minnan Roof",
    category: "planes",
    city: "xiamen",
    featured: false,
    homeSelected: false,
    location: "Xiamen",
    story: "Late-afternoon sun lit up the orange tiles and rooftop dragons just as a hometown XiamenAir 737 banked across the clear sky.",
    exif: { camera: "Canon EOS R", focal: "35mm", focalMm: 35, aperture: "f/7.1", shutter: "1/1250s", iso: "ISO 2000", gear: "EF 24-105mm f/4L" }
  },
  {
    id: "scimitar-babbler",
    image: babblerImg,
    originalUrl: babblerUrl,
    alt: "Streak-breasted Scimitar Babbler with a curved pale bill, bold white eyebrow stripe, rufous back, and streaked chest perched among broad green leaves",
    title: "Streak-breasted Scimitar Babbler",
    category: "birds",
    city: "hong-kong",
    featured: false,
    homeSelected: false,
    location: "Hong Kong Park",
    story: "Spotted this scimitar babbler hopping through broad understory leaves. Its curved beak and bold white eyebrow stood out immediately in the shade.",
    exif: { camera: "Canon EOS R", focal: "500mm", focalMm: 500, aperture: "f/7.1", shutter: "1/640s", iso: "ISO 5000", gear: "RF 100-500mm f/4.5-7.1L" }
  },
  {
    id: "xiamenair-gaoqi-interchange",
    image: gaoqiApproachImg,
    originalUrl: gaoqiApproachUrl,
    alt: "XiamenAir Boeing 737 descending low over busy multi-lane highway traffic and blue directional signs at Gaoqi Interchange in Xiamen",
    title: "Final Over Gaoqi Interchange",
    category: "planes",
    city: "xiamen",
    featured: false,
    homeSelected: false,
    location: "Gaoqi Interchange, Xiamen",
    story: "From the pedestrian overpass above Chenggong Avenue, jets descend straight past the highway signs and city traffic just before touchdown.",
    exif: { camera: "Canon EOS R", focal: "135mm", focalMm: 135, aperture: "f/7.1", shutter: "1/1600s", iso: "ISO 500", gear: "RF 100-500mm f/4.5-7.1L" }
  }
] as const;

export const HERO_PHOTO = PHOTOS[0];
export const BANNER_PHOTO = PHOTOS[2];
export const HOME_SELECTED_PHOTOS = PHOTOS.filter((p) => p.homeSelected);
export const COMPARE_PHOTOS = PHOTOS.filter((p) => p.rawImage !== undefined);
