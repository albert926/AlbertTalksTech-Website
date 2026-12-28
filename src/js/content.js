/*
 * AlbertTalksTech — Site content (ES Module)
 * Real camera photos exported at uniform 16:9 (1920x1080) with EXIF, copyright, and subtle watermark.
 * Every string avoids AI filler, em dashes, semicolons, and invented stats.
 */

const cathayA350Img = new URL("../assets/photos/web/cathay-a350-climbout.jpg", import.meta.url).href;
const cathayA350Raw = new URL("../assets/photos/web/cathay-a350-climbout-raw.jpg", import.meta.url).href;
const fireworksImg = new URL("../assets/photos/web/victoria-harbour-fireworks.jpg", import.meta.url).href;
const fireworksRaw = new URL("../assets/photos/web/victoria-harbour-fireworks-raw.jpg", import.meta.url).href;
const baliMynaImg = new URL("../assets/photos/web/bali-myna-perch.jpg", import.meta.url).href;
const baliMynaRaw = new URL("../assets/photos/web/bali-myna-perch-raw.jpg", import.meta.url).href;
const emiratesA380Img = new URL("../assets/photos/web/emirates-a380-dusk.jpg", import.meta.url).href;
const emiratesA380Raw = new URL("../assets/photos/web/emirates-a380-dusk-raw.jpg", import.meta.url).href;
const orioleImg = new URL("../assets/photos/web/black-hooded-oriole.jpg", import.meta.url).href;
const disneyTempleImg = new URL("../assets/photos/web/disney-a320-qingshui-temple.jpg", import.meta.url).href;
const solarTransitImg = new URL("../assets/photos/web/sunset-solar-transit.jpg", import.meta.url).href;
const leiothrixImg = new URL("../assets/photos/web/red-billed-leiothrix.jpg", import.meta.url).href;
const shandongRailImg = new URL("../assets/photos/web/shandong-737-highspeed-rail.jpg", import.meta.url).href;
const goldenTempleImg = new URL("../assets/photos/web/xiamenair-golden-temple.jpg", import.meta.url).href;
const babblerImg = new URL("../assets/photos/web/scimitar-babbler.jpg", import.meta.url).href;
const gaoqiApproachImg = new URL("../assets/photos/web/xiamenair-gaoqi-interchange.jpg", import.meta.url).href;

const cathayA350Srcset = `${new URL("../assets/photos/web/cathay-a350-climbout.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/cathay-a350-climbout.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/cathay-a350-climbout.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${cathayA350Img} 1920w`;
const cathayA350RawSrcset = `${new URL("../assets/photos/web/cathay-a350-climbout-raw.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/cathay-a350-climbout-raw.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/cathay-a350-climbout-raw.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${cathayA350Raw} 1920w`;
const fireworksSrcset = `${new URL("../assets/photos/web/victoria-harbour-fireworks.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/victoria-harbour-fireworks.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/victoria-harbour-fireworks.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${fireworksImg} 1920w`;
const fireworksRawSrcset = `${new URL("../assets/photos/web/victoria-harbour-fireworks-raw.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/victoria-harbour-fireworks-raw.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/victoria-harbour-fireworks-raw.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${fireworksRaw} 1920w`;
const baliMynaSrcset = `${new URL("../assets/photos/web/bali-myna-perch.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/bali-myna-perch.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/bali-myna-perch.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${baliMynaImg} 1920w`;
const baliMynaRawSrcset = `${new URL("../assets/photos/web/bali-myna-perch-raw.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/bali-myna-perch-raw.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/bali-myna-perch-raw.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${baliMynaRaw} 1920w`;
const emiratesA380Srcset = `${new URL("../assets/photos/web/emirates-a380-dusk.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/emirates-a380-dusk.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/emirates-a380-dusk.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${emiratesA380Img} 1920w`;
const emiratesA380RawSrcset = `${new URL("../assets/photos/web/emirates-a380-dusk-raw.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/emirates-a380-dusk-raw.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/emirates-a380-dusk-raw.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${emiratesA380Raw} 1920w`;
const orioleSrcset = `${new URL("../assets/photos/web/black-hooded-oriole.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/black-hooded-oriole.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/black-hooded-oriole.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${orioleImg} 1920w`;
const disneyTempleSrcset = `${new URL("../assets/photos/web/disney-a320-qingshui-temple.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/disney-a320-qingshui-temple.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/disney-a320-qingshui-temple.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${disneyTempleImg} 1920w`;
const solarTransitSrcset = `${new URL("../assets/photos/web/sunset-solar-transit.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/sunset-solar-transit.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/sunset-solar-transit.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${solarTransitImg} 1920w`;
const leiothrixSrcset = `${new URL("../assets/photos/web/red-billed-leiothrix.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/red-billed-leiothrix.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/red-billed-leiothrix.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${leiothrixImg} 1920w`;
const shandongRailSrcset = `${new URL("../assets/photos/web/shandong-737-highspeed-rail.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/shandong-737-highspeed-rail.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/shandong-737-highspeed-rail.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${shandongRailImg} 1920w`;
const goldenTempleSrcset = `${new URL("../assets/photos/web/xiamenair-golden-temple.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/xiamenair-golden-temple.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/xiamenair-golden-temple.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${goldenTempleImg} 1920w`;
const babblerSrcset = `${new URL("../assets/photos/web/scimitar-babbler.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/scimitar-babbler.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/scimitar-babbler.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${babblerImg} 1920w`;
const gaoqiApproachSrcset = `${new URL("../assets/photos/web/xiamenair-gaoqi-interchange.jpg?width=640&quality=82", import.meta.url).href} 640w, ${new URL("../assets/photos/web/xiamenair-gaoqi-interchange.jpg?width=960&quality=82", import.meta.url).href} 960w, ${new URL("../assets/photos/web/xiamenair-gaoqi-interchange.jpg?width=1280&quality=82", import.meta.url).href} 1280w, ${gaoqiApproachImg} 1920w`;

const benchImg = new URL("../assets/photos/maker-bench.jpg", import.meta.url).href;

export const SITE_CONTENT = {
  siteMedia: {
    bench: benchImg
  },

  creator: {
    name: "Albert",
    ign: "AlbertTalksTech",
    age: 13,
    github: "albert926"
  },

  socials: {
    youtube: {
      label: "YouTube",
      handle: "@AlbertTalksTech",
      url: "https://www.youtube.com/@AlbertTalksTech",
      note: "Tech builds, teardowns, and short clips from my desk."
    },
    instagram: {
      label: "Instagram",
      handle: "@AlbertTalksTech",
      url: "https://www.instagram.com/AlbertTalksTech/",
      note: "Plane spotting photos, birds, fireworks, and workbench progress."
    },
    github: {
      label: "GitHub",
      handle: "albert926",
      url: "https://github.com/albert926",
      note: "Code, Docker Compose files, ESP32 sketches, and this site."
    },
    email: {
      label: "Email",
      handle: "albert@alberttalkstech.com",
      url: "mailto:albert@alberttalkstech.com",
      note: "Questions about gear or homelabs go straight to my inbox."
    }
  },

  photos: [
    {
      id: "disney-a320-qingshui-temple",
      src: disneyTempleImg,
      srcset: disneyTempleSrcset,
      alt: "China Eastern Airbus A320 in blue Shanghai Disney Resort livery flying low over the colorful dragon roof of Qingshui Temple in Xiamen",
      title: "Disney A320 Over Qingshui Temple",
      category: "planes",
      featured: false,
      location: "Qingshui Temple, Xiamen",
      story: "Standing right in front of Qingshui Temple puts arriving jets just above the carved dragons. Catching China Eastern's blue Disney Resort A320 here was pure luck.",
      exif: {
        camera: "Canon EOS R",
        focal: "24mm",
        aperture: "f/4.0",
        shutter: "1/1250s",
        iso: "ISO 200",
        gear: "EF 24-105mm f/4L"
      }
    },
    {
      id: "victoria-harbour-fireworks",
      src: fireworksImg,
      srcset: fireworksSrcset,
      rawSrc: fireworksRaw,
      rawSrcset: fireworksRawSrcset,
      alt: "Pink and crimson National Day fireworks bursting above the illuminated Hong Kong Island skyline across Victoria Harbour with spectators along the waterfront",
      title: "Victoria Harbour Fireworks",
      category: "fireworks",
      featured: false,
      location: "Victoria Harbour, HK",
      story: "A 3.2-second exposure from the waterfront on October 1. Holding the shutter open stacked multiple pink shells over the skyline while keeping the crowd silhouettes sharp.",
      exif: {
        camera: "Canon EOS R",
        focal: "24mm",
        aperture: "f/6.3",
        shutter: "3.2s",
        iso: "ISO 100",
        gear: "EF 24-105mm f/4L"
      }
    },
    {
      id: "bali-myna-perch",
      src: baliMynaImg,
      srcset: baliMynaSrcset,
      rawSrc: baliMynaRaw,
      rawSrcset: baliMynaRawSrcset,
      alt: "White Bali Myna with a bright cobalt blue eye patch and feathered crest perched on a diagonal branch against soft green foliage",
      title: "Bali Myna",
      category: "birds",
      featured: false,
      location: "Hong Kong Park",
      story: "The bright blue patch around the eye pops straight off pure white plumage. Pulling back the highlights in RAW kept the fine feather texture intact.",
      exif: {
        camera: "Canon EOS R",
        focal: "363mm",
        aperture: "f/5.6",
        shutter: "1/400s",
        iso: "ISO 1600",
        gear: "RF 100-500mm f/4.5-7.1L"
      }
    },
    {
      id: "cathay-a350-climbout",
      src: cathayA350Img,
      srcset: cathayA350Srcset,
      rawSrc: cathayA350Raw,
      rawSrcset: cathayA350RawSrcset,
      alt: "Cathay Pacific Airbus A350-1000 climbing out in golden-hour light past Lantau mountains in Hong Kong with landing gear still down",
      title: "Cathay A350-1000 Climbout",
      category: "planes",
      featured: true,
      location: "Hong Kong",
      story: "Caught this Cathay Pacific A350-1000 wearing the 80 Years Together decal as it climbed past Lantau in warm late-afternoon light before pulling up its gear.",
      exif: {
        camera: "Canon EOS R",
        focal: "254mm",
        aperture: "f/5.6",
        shutter: "1/2500s",
        iso: "ISO 500",
        gear: "RF 100-500mm f/4.5-7.1L"
      }
    },
    {
      id: "black-hooded-oriole",
      src: orioleImg,
      srcset: orioleSrcset,
      alt: "Black-hooded Oriole with a jet-black head, coral-pink bill, red eye, and bright yellow back perched in dense green leaves",
      title: "Black-hooded Oriole",
      category: "birds",
      featured: false,
      location: "Hong Kong Park",
      story: "Shot through a small gap in the canopy leaves at ISO 5000. The out-of-focus foreground foliage framed the yellow feathers naturally.",
      exif: {
        camera: "Canon EOS R",
        focal: "343mm",
        aperture: "f/8.0",
        shutter: "1/800s",
        iso: "ISO 5000",
        gear: "RF 100-500mm f/4.5-7.1L"
      }
    },
    {
      id: "emirates-a380-dusk",
      src: emiratesA380Img,
      srcset: emiratesA380Srcset,
      rawSrc: emiratesA380Raw,
      rawSrcset: emiratesA380RawSrcset,
      alt: "Black-and-white telephoto shot of an Emirates Airbus A380 on short final above the airport seawall fence with a steep mountain peak behind it",
      title: "Emirates A380 at Dusk",
      category: "planes",
      featured: false,
      location: "Hong Kong",
      story: "Heavy evening haze washed out the colors as this A380 dropped toward the runway, so converting the frame to high-contrast monochrome let the mountain peak and four engines lead.",
      exif: {
        camera: "Canon EOS R",
        focal: "500mm",
        aperture: "f/7.1",
        shutter: "1/640s",
        iso: "ISO 1600",
        gear: "RF 100-500mm f/4.5-7.1L"
      }
    },
    {
      id: "sunset-solar-transit",
      src: solarTransitImg,
      srcset: solarTransitSrcset,
      alt: "Silhouette of a passenger jetliner crossing directly across the center of a glowing sunset sun disc in a deep crimson sky",
      title: "Sunset Solar Transit",
      category: "planes",
      featured: false,
      location: "Hong Kong",
      story: "Lined up at 500mm as the sun dropped behind the arrival corridor and fired a short burst the instant the jet crossed dead-center across the disc.",
      exif: {
        camera: "Canon EOS R",
        focal: "500mm",
        aperture: "f/7.1",
        shutter: "1/640s",
        iso: "ISO 160",
        gear: "RF 100-500mm f/4.5-7.1L"
      }
    },
    {
      id: "red-billed-leiothrix",
      src: leiothrixImg,
      srcset: leiothrixSrcset,
      alt: "Small Red-billed Leiothrix with a coral-red beak, orange-yellow throat, and yellow-and-crimson wing bar perched on a twig",
      title: "Red-billed Leiothrix",
      category: "birds",
      featured: false,
      location: "Hong Kong Park",
      story: "These tiny songbirds barely sit still for a second. Waiting for it to pause in a patch of dappled light gave a clean look at the red bill and colorful wing bars.",
      exif: {
        camera: "Canon EOS R",
        focal: "500mm",
        aperture: "f/7.1",
        shutter: "1/125s",
        iso: "ISO 1250",
        gear: "RF 100-500mm f/4.5-7.1L"
      }
    },
    {
      id: "shandong-737-highspeed-rail",
      src: shandongRailImg,
      srcset: shandongRailSrcset,
      alt: "Shandong Airlines Boeing 737 on approach directly above a white CRH high-speed train rounding curved railway tracks in Xiamen",
      title: "737 Over High-Speed Rail",
      category: "planes",
      featured: false,
      location: "Xiamen",
      story: "Timed an arriving Shandong Airlines 737 with a CRH bullet train curving under the approach path so air and rail crossed in the same frame.",
      exif: {
        camera: "Canon EOS R",
        focal: "105mm",
        aperture: "f/7.1",
        shutter: "1/400s",
        iso: "ISO 100",
        gear: "EF 24-105mm f/4L"
      }
    },
    {
      id: "xiamenair-golden-temple",
      src: goldenTempleImg,
      srcset: goldenTempleSrcset,
      alt: "XiamenAir Boeing 737 flying over a sunlit red-tiled Minnan temple roof topped with ceramic dragons against a clear afternoon sky",
      title: "XiamenAir Over Minnan Roof",
      category: "planes",
      featured: false,
      location: "Xiamen",
      story: "Late-afternoon sun lit up the orange tiles and rooftop dragons just as a hometown XiamenAir 737 banked across the clear sky.",
      exif: {
        camera: "Canon EOS R",
        focal: "35mm",
        aperture: "f/7.1",
        shutter: "1/1250s",
        iso: "ISO 2000",
        gear: "EF 24-105mm f/4L"
      }
    },
    {
      id: "scimitar-babbler",
      src: babblerImg,
      srcset: babblerSrcset,
      alt: "Streak-breasted Scimitar Babbler with a curved pale bill, bold white eyebrow stripe, rufous back, and streaked chest perched among broad green leaves",
      title: "Streak-breasted Scimitar Babbler",
      category: "birds",
      featured: false,
      location: "Hong Kong Park",
      story: "Spotted this scimitar babbler hopping through broad understory leaves. Its curved beak and bold white eyebrow stood out immediately in the shade.",
      exif: {
        camera: "Canon EOS R",
        focal: "500mm",
        aperture: "f/7.1",
        shutter: "1/640s",
        iso: "ISO 5000",
        gear: "RF 100-500mm f/4.5-7.1L"
      }
    },
    {
      id: "xiamenair-gaoqi-interchange",
      src: gaoqiApproachImg,
      srcset: gaoqiApproachSrcset,
      alt: "XiamenAir Boeing 737 descending low over busy multi-lane highway traffic and blue directional signs at Gaoqi Interchange in Xiamen",
      title: "Final Over Gaoqi Interchange",
      category: "planes",
      featured: false,
      location: "Gaoqi Interchange, Xiamen",
      story: "From the pedestrian overpass above Chenggong Avenue, jets descend straight past the highway signs and city traffic just before touchdown.",
      exif: {
        camera: "Canon EOS R",
        focal: "135mm",
        aperture: "f/7.1",
        shutter: "1/1600s",
        iso: "ISO 500",
        gear: "RF 100-500mm f/4.5-7.1L"
      }
    }
  ],

  bento: {
    obsessions: {
      now: [
        { label: "Aviation", text: "Practicing panning shots for golden-hour takeoffs and cleaner dusk arrivals." },
        { label: "Homelab", text: "Keeping Docker Compose configs tidy in Git and testing local backups." },
        { label: "3D & CAD", text: "Designing snap-fit brackets that print cleanly with fewer supports." }
      ],
      next: [
        { label: "ADS-B", text: "Building an ADS-B receiver to log planes flying overhead." },
        { label: "Hardware", text: "Routing a compact ESP32 sensor board with USB-C power." },
        { label: "YouTube", text: "Posting shorter build logs that show what broke and how I fixed it." }
      ]
    },
    printing: {
      functional: {
        title: "Everyday functional parts",
        copy: "Cable combs, desk clips, tripod spacers, and replacement tabs. Most prints finish in an hour or two and fit my actual desk better than generic parts.",
        tags: ["Tolerance tests", "Chamfers", "PETG / PLA"]
      },
      camera: {
        title: "Camera and spotting mounts",
        copy: "Lens cap holders, quick-release adapters, and hood protectors meant to survive getting tossed into a spotting backpack.",
        tags: ["Lightweight", "Field-tested", "Quick fit"]
      },
      rack: {
        title: "Pi & Mini-PC mounts",
        copy: "Custom trays, stands, and airflow vents so my Raspberry Pis, mini PC, and SSDs sit neatly on the desk without turning into a cable tangle.",
        tags: ["Airflow vents", "Cable slots", "Modular"]
      }
    },
    hardware: {
      esp32: {
        title: "ESP32 and microcontrollers",
        copy: "Small Wi-Fi boards for room sensors, desk lights, and quick tests hooked into my local network.",
        specs: ["GPIO / I2C / SPI", "USB-C power", "MQTT updates"]
      },
      pcb: {
        title: "Custom PCB layouts",
        copy: "Turning loose breadboard wires into compact boards that drop into a 3D-printed shell.",
        specs: ["Schematics", "Clean routing", "2-layer boards"]
      },
      solder: {
        title: "Soldering and enclosures",
        copy: "Lining up buttons, ports, and LEDs in CAD so a finished board drops in on the first or second test print.",
        specs: ["Through-hole + SMD", "Heat-set inserts", "Bench power"]
      }
    }
  },

  homelab: [
    {
      id: "server0",
      node: "server0",
      name: "server0 · Edge Gateway & Web",
      role: "Apache2 reverse proxy, TLS, website & SDR",
      badge: "server0 · RPi 5 (8 GB)",
      statusText: "Edge",
      summary: "Runs Apache2 with Let's Encrypt HTTPS for all my subdomains, hosts this website on Node, blocks abusive traffic with CrowdSec, and relays my Hong Kong aviation SDR feed.",
      why: "One low-power Raspberry Pi 5 handles all inbound HTTPS and proxies traffic internally over LAN, so my other machines don't need extra public ports.",
      specs: ["Raspberry Pi 5", "Apache2 + TLS", "CrowdSec", "Aviation SDR", "Node.js"]
    },
    {
      id: "games",
      node: "techybechy",
      name: "techybechy · Game Servers & Stats",
      role: "Minecraft SMPs, live stats & WebSockets",
      badge: "techybechy · Ryzen 7",
      statusText: "Compute",
      summary: "Hosts private Minecraft worlds (DragonSMP, Lifesteal, and JavaLava) alongside live web stat dashboards and a WebSocket log stream reverse-proxied through server0.",
      why: "The Ryzen 7 5825U and 28 GB of RAM handle multiple worlds smoothly while keeping automated save backups before updates.",
      specs: ["Ryzen 7 5825U", "28 GB RAM", "Minecraft SMPs", "Live Stats", "Playit Tunnel"]
    },
    {
      id: "containers",
      node: "techybechy",
      name: "techybechy · Chat, Git & Media",
      role: "Matrix/Element, Gitea, Plex & Docker",
      badge: "techybechy · Docker",
      statusText: "Containers",
      summary: "Runs a self-hosted Matrix and Element chat stack with LiveKit voice, private Gitea repos, Plex media streaming, and browser-based code-server in Docker containers.",
      why: "Keeping each app in its own container makes upgrades predictable and lets me roll back fast if a config breaks.",
      specs: ["Docker Compose", "Matrix + LiveKit", "Gitea", "Plex", "PostgreSQL"]
    },
    {
      id: "acloud",
      node: "acloud",
      name: "acloud · NAS, Mail & RAW Vault",
      role: "Canon RAW archive, Mailcow & local CDN",
      badge: "acloud · Synology DS925+",
      statusText: "Storage",
      summary: "My Synology DS925+ NAS stores Canon EOS R aviation RAW files and backups, runs Mailcow + SOGo email, serves my local CDN, and hosts plane spotting and school tracker apps behind server0.",
      why: "Plane spotting fills SD cards fast. Dedicated NAS storage keeps RAW files safe and offloads heavy disk writes from the Mini PC and Pis.",
      specs: ["Synology DS925+", "RAW Archive", "Mailcow + SOGo", "Local CDN", "Reverse Proxied"]
    },
    {
      id: "serveit",
      node: "serveit",
      name: "serveit · Pi-hole & Encrypted DNS",
      role: "LAN ad blocking & DNS-over-HTTPS",
      badge: "serveit · RPi 4 (8 GB)",
      statusText: "DNS",
      summary: "Runs Pi-hole FTL for network-wide ad and tracker blocking plus local hostnames, forwarding upstream lookups through DNSCrypt-Proxy over encrypted DNS-over-HTTPS.",
      why: "Giving DNS its own Raspberry Pi 4 keeps the whole home network fast and ad-free even when I'm restarting containers on the Mini PC.",
      specs: ["Raspberry Pi 4", "Pi-hole FTL", "DNSCrypt-Proxy", "DoH", "Local DNS"]
    },
    {
      id: "mesh",
      node: "mesh",
      name: "Headscale VPN & SSH Logs",
      role: "Private Tailscale mesh & live dashboard",
      badge: "All 4 Nodes",
      statusText: "Mesh",
      summary: "A self-hosted Headscale control plane on techybechy links all four nodes into a private Tailscale mesh, while a custom terminal dashboard checks service health across server0 and serveit over SSH.",
      why: "Gives me secure remote access and one-screen log checks across every machine without exposing SSH or admin panels to the internet.",
      specs: ["Headscale + Tailscale", "SSH Monitoring", "Zero Exposed Admin Ports", "Linux"]
    }
  ],

  qa: [
    {
      id: "q-age",
      category: "general",
      question: "Are you really 13 and building all of this?",
      answer: "Yes. I like taking things apart, reading docs, and improving each version a little at a time. Trial and error do most of the work."
    },
    {
      id: "q-shop",
      category: "general",
      question: "Are you selling prints or PCBs here?",
      answer: "No. This site only shares my aviation photos, homelab setup, and project notes, plus a box to send questions."
    },
    {
      id: "q-plane-fav",
      category: "aviation",
      question: "What makes a good plane spotting photo for you?",
      answer: "Good light beats rare paint schemes. Golden-hour departures, blue-hour approach lights, and wingtip condensation are my favorites."
    },
    {
      id: "q-spotting-tips",
      category: "aviation",
      question: "Any beginner tips for shooting jets?",
      answer: "Start with a fast shutter speed for clean jets, then slow it down later for props. Check the wind before heading out so you know which runway is active."
    },
    {
      id: "q-homelab-start",
      category: "homelab",
      question: "How can I start a homelab on a low budget?",
      answer: "Use an old laptop or a cheap used mini PC, install Linux, and run one Docker app you actually care about. You don't need a loud rack in your bedroom."
    },
    {
      id: "q-homelab-security",
      category: "homelab",
      question: "Do you expose your home servers to the internet?",
      answer: "No. Everything stays local first, and I connect through a private VPN when I'm away. Backups and a closed router beat opening random ports."
    },
    {
      id: "q-3d-cad",
      category: "hardware",
      question: "What do you 3D print most often?",
      answer: "Small useful parts like Pi and mini-PC mounts, cable clips, sensor boxes, and camera desk mounts. Measuring twice with calipers saves filament."
    },
    {
      id: "q-collab",
      category: "hardware",
      question: "Can I ask about your gear, code, or project ideas?",
      answer: "Sure. Use the form next to this list, email albert@alberttalkstech.com, message @AlbertTalksTech on Instagram, or check albert926 on GitHub. Skip private info like addresses or passwords."
    }
  ],

  // Cloudflare Worker API route that sends to albert@alberttalkstech.com
  // and emails a confirmation from noreply@alberttalkstech.com.
  formEndpoint: "/api/ask"
};
