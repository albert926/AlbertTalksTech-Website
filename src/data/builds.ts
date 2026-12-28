export interface ObsessionItem {
  label: string;
  text: string;
}

export interface BenchCard {
  id: string;
  title: string;
  copy: string;
  tags: readonly string[];
}

export const OBSESSIONS: Record<"now" | "next", readonly ObsessionItem[]> = {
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
};

export const PRINTING_TABS: readonly BenchCard[] = [
  {
    id: "functional",
    title: "Everyday functional parts",
    copy: "Cable combs, desk clips, tripod spacers, and replacement tabs. Most prints finish in an hour or two and fit my actual desk better than generic parts.",
    tags: ["Tolerance tests", "Chamfers", "PETG / PLA"]
  },
  {
    id: "camera",
    title: "Camera and spotting mounts",
    copy: "Lens cap holders, quick-release adapters, and hood protectors meant to survive getting tossed into a spotting backpack.",
    tags: ["Lightweight", "Field-tested", "Quick fit"]
  },
  {
    id: "rack",
    title: "Pi & Mini-PC mounts",
    copy: "Custom trays, stands, and airflow vents so my Raspberry Pis, mini PC, and SSDs sit neatly on the desk without turning into a cable tangle.",
    tags: ["Airflow vents", "Cable slots", "Modular"]
  }
];

export const HARDWARE_TABS: readonly BenchCard[] = [
  {
    id: "esp32",
    title: "ESP32 and microcontrollers",
    copy: "Small Wi-Fi boards for room sensors, desk lights, and quick tests hooked into my local network.",
    tags: ["GPIO / I2C / SPI", "USB-C power", "MQTT updates"]
  },
  {
    id: "pcb",
    title: "Custom PCB layouts",
    copy: "Turning loose breadboard wires into compact boards that drop into a 3D-printed shell.",
    tags: ["Schematics", "Clean routing", "2-layer boards"]
  },
  {
    id: "solder",
    title: "Soldering and enclosures",
    copy: "Lining up buttons, ports, and LEDs in CAD so a finished board drops in on the first or second test print.",
    tags: ["Through-hole + SMD", "Heat-set inserts", "Bench power"]
  }
];
