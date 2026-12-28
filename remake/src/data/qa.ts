export type QaCategory = "general" | "aviation" | "homelab" | "hardware";

export interface QaItem {
  id: string;
  category: QaCategory;
  question: string;
  answer: string;
}

export const QA_ITEMS: readonly QaItem[] = [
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
] as const;
