import { ProjectType } from "@/types/project";

// Personal / indie projects only - work done at companies lives in works.ts.
export const projects: ProjectType[] = [
  {
    id: 1,
    name: "Webyz.io",
    iconSrc: "/images/projects/webyz.png",
    description:
      "Privacy-focused web analytics platform providing real-time insights into website traffic and user behavior.",
    url: "https://webyz.io",
    badge: { label: "Live", tone: "emerald" },
    featured: true,
  },
  {
    id: 2,
    name: "MacRoom.app",
    iconSrc: "/images/projects/macroom.png",
    description:
      "macOS menu bar app bundling system utilities - brightness, volume, metrics, network, SSH, battery, clipboard and more - behind one icon.",
    url: "https://macroom.app",
    badge: { label: "Live", tone: "emerald" },
    tags: ["macOS"],
    featured: true,
  },
  {
    id: 6,
    name: "SpiderMail.app",
    iconSrc: "/images/projects/spidermail.svg",
    description:
      "Native Mac mail client that connects only to your mail server, encrypts your mail on disk and logs every connection it makes. Free and open source.",
    url: "https://spidermail.app",
    badge: { label: "Live", tone: "emerald" },
    tags: ["macOS"],
    featured: true,
  },
  {
    id: 3,
    name: "Trippay",
    iconSrc: "/images/projects/trippay.png",
    description:
      "Group trip expense splitter for iPhone and Android - add bills as you go, see who owes whom, and settle up in fewer payments.",
    url: "/trippay",
    badge: { label: "Building", tone: "amber" },
    tags: ["Expo", "Fastify"],
    featured: true,
  },
  {
    id: 5,
    name: "Pushup Buddy",
    iconSrc: "/images/projects/pushup-buddy.png",
    description:
      "Adaptive push-up trainer - one small target every training day that adjusts to how you actually perform. Free, offline, no account needed.",
    url: "/pushup-buddy",
    badge: { label: "Building", tone: "amber" },
    tags: ["Expo", "Fastify"],
    featured: true,
  },
  {
    id: 7,
    name: "X Auto Follow",
    iconSrc: "/images/projects/auto-follow.png",
    description:
      "Free Chrome extension that follows or unfollows X accounts from your own signed-in browser, at a random interval with a daily limit.",
    url: "/x-autofollow",
    badge: { label: "Building", tone: "amber" },
    tagline: "Follow and unfollow on X, paced",
    tags: ["Chrome extension"],
    featured: true,
    small: true,
  },
  {
    id: 4,
    name: "Majlisunnoor",
    iconSrc: "/images/projects/majlisunnoor.png",
    tagline: "The Badr Baith on your phone",
    description:
      "Offline devotional reading app for iPhone and Android - the surahs, duas and Badr Baith, typeset with justified Arabic.",
    url: "/majlisunnoor",
    badge: { label: "Building", tone: "amber" },
    tags: ["Expo", "Skia"],
    featured: true,
    small: true,
  },
];
