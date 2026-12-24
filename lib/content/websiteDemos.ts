// Screenshots: save the first page (top of the homepage, desktop width about 1400px) of each site as WebP in /public/website-demos/<id>.webp, about 1400x1000, under 150 KB each.

export interface WebsiteDemoSite {
  id: string;
  name: string;
  url: string;
  domain: string;
  image: string;
}

export const websiteDemoSites: WebsiteDemoSite[] = [
  {
    id: "blooming-sparrow",
    name: "Blooming Sparrow",
    url: "https://www.bloomingsparrow.com",
    domain: "bloomingsparrow.com",
    image: "/website-demos/blooming-sparrow.webp",
  },
  {
    id: "crystagrid",
    name: "Crystagrid",
    url: "https://www.crystagrid.com",
    domain: "crystagrid.com",
    image: "/website-demos/crystagrid.webp",
  },
  {
    id: "kaftan-company",
    name: "The Kaftan Company",
    url: "https://www.thekaftancompany.com",
    domain: "thekaftancompany.com",
    image: "/website-demos/kaftan-company.webp",
  },
  {
    id: "by-shree",
    name: "By Shree",
    url: "https://byshree.com/",
    domain: "byshree.com",
    image: "/website-demos/by-shree.webp",
  },
  {
    id: "anna-janelle",
    name: "Anna Janelle Jewelry",
    url: "https://annajanellejewelry.com/",
    domain: "annajanellejewelry.com",
    image: "/website-demos/anna-janelle.webp",
  },
  {
    id: "hilton-hyland",
    name: "Hilton Hyland",
    url: "https://hiltonhyland.com/",
    domain: "hiltonhyland.com",
    image: "/website-demos/hilton-hyland.webp",
  },
  {
    id: "blue-marine",
    name: "Blue Marine Foundation",
    url: "https://www.bluemarinefoundation.com/",
    domain: "bluemarinefoundation.com",
    image: "/website-demos/blue-marine.webp",
  },
  {
    id: "lodha-group",
    name: "Lodha Group",
    url: "https://www.lodhagroup.com/",
    domain: "lodhagroup.com",
    image: "/website-demos/lodha-group.webp",
  },
  {
    id: "antoine-lours",
    name: "Antoine Lours",
    url: "https://antoinelours.com/",
    domain: "antoinelours.com",
    image: "/website-demos/antoine-lours.webp",
  },
  {
    id: "nightfall-group",
    name: "Nightfall Group",
    url: "https://nightfallgroup.com/",
    domain: "nightfallgroup.com",
    image: "/website-demos/nightfall-group.webp",
  },
];
