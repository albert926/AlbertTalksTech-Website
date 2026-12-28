export interface SocialLink {
  id: "youtube" | "instagram" | "github" | "email" | "boring";
  label: string;
  handle: string;
  url: string;
  external: boolean;
}

export const CREATOR = {
  name: "Albert",
  ign: "AlbertTalksTech",
  age: 13,
  github: "albert926",
  email: "albert@alberttalkstech.com",
  siteUrl: "https://alberttalkstech.com"
} as const;

export const SOCIALS: readonly SocialLink[] = [
  {
    id: "youtube",
    label: "YouTube",
    handle: "@AlbertTalksTech",
    url: "https://www.youtube.com/@AlbertTalksTech",
    external: true
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@AlbertTalksTech",
    url: "https://www.instagram.com/AlbertTalksTech/",
    external: true
  },
  {
    id: "github",
    label: "GitHub",
    handle: "albert926",
    url: "https://github.com/albert926",
    external: true
  },
  {
    id: "email",
    label: "Email",
    handle: "albert@alberttalkstech.com",
    url: "mailto:albert@alberttalkstech.com",
    external: false
  }
] as const;

export const BORING_SITE_URL = "https://boring.alberttalkstech.com";
