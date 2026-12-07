/** The content files the admin can edit, in the order they appear in the sidebar. */
export const docs = [
  {
    id: "home",
    title: "Homepage",
    description: "Every section of the front page, in order: cover, the idea, numbers, the route, stories, species, photo of the week and “Help us gather the pieces”.",
    view: "/",
  },
  {
    id: "articles",
    title: "Articles",
    description: "Write, edit and add articles: title, summary, full text, section and lead photo.",
    view: "/stories",
  },
  {
    id: "programs",
    title: "Programs",
    description: "The Programs page: add a program card, mark it “Coming soon”, and write its overview and interest form.",
    view: "/programs",
  },
  {
    id: "photography",
    title: "Photography",
    description: "Photo of the week, past weeks, galleries and photo essays.",
    view: "/photography",
  },
  {
    id: "events",
    title: "Events",
    description: "Exhibitions, nature walks, competitions and clubs. Not shown on the site at the moment.",
    view: "/contact",
  },
  {
    id: "about",
    title: "About & founders",
    description: "Mission, vision, ethics, the founders, the journey and why nature.",
    view: "/about",
  },
  {
    id: "explore",
    title: "Regions & artefacts",
    description: "The region cards on Explore Africa and the artefact records.",
    view: "/explore",
  },
  {
    id: "pages",
    title: "Other pages",
    description: "Headings and text on Stories, Explore, About, Support, Contact and the privacy notice.",
    view: "/about",
  },
  {
    id: "categories",
    title: "Sections & topics",
    description: "The story themes (History & Culture, Travel…) used as filters on Stories.",
    view: "/stories",
  },
  {
    id: "nav",
    title: "Menu",
    description: "The links in the header, the phone menu and the footer, and the Support button.",
    view: "/",
  },
  {
    id: "settings",
    title: "Settings & links",
    description: "Social and donation links, email, the footer text and newsletter sign-up, and the support box.",
    view: "/support",
  },
] as const;

export type DocId = (typeof docs)[number]["id"];

export function getDoc(id: string) {
  return docs.find((d) => d.id === id);
}

export const docFile = (id: DocId) => `content/${id}.json`;

export const PHOTOS_FILE = "content/photos.json";
