export interface HomelabNode {
  id: string;
  node: string;
  name: string;
  role: string;
  badge: string;
  statusText: string;
  summary: string;
  why: string;
  specs: readonly string[];
}

export const HOMELAB_NODES: readonly HomelabNode[] = [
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
] as const;
