export type Project = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
};

export const projects: Project[] = [
  {
    "slug": "the-proshop",
    "title": "Commercial project 01",
    "category": "Commercial",
    "shortDescription": "Retail project featured in our commercial portfolio.",
    "description": "Retail project featured in our commercial portfolio. Contact our team to discuss materials, dimensions and installation requirements.",
    "image": "https://www.reno-decks.com/images/Comp1.png",
    "gallery": [
      "https://www.reno-decks.com/images/Comp1.png"
    ]
  },
  {
    "slug": "burger-king",
    "title": "Commercial project 02",
    "category": "Commercial",
    "shortDescription": "Restaurant project featured in our commercial portfolio.",
    "description": "Restaurant project featured in our commercial portfolio. Contact our team to discuss materials, dimensions and installation requirements.",
    "image": "https://www.reno-decks.com/images/Comp2.png",
    "gallery": [
      "https://www.reno-decks.com/images/Comp2.png"
    ]
  },
  {
    "slug": "long-marston",
    "title": "Long Marston",
    "category": "Residential",
    "shortDescription": "Residential project in Long Marston, featured in our portfolio.",
    "description": "Residential project in Long Marston, featured in our portfolio. Contact our team to discuss materials, dimensions and installation requirements.",
    "image": "https://www.reno-decks.com/images/Res1.png",
    "gallery": [
      "https://www.reno-decks.com/images/Res1.png"
    ]
  },
  {
    "slug": "bishop-thornton",
    "title": "Bishop Thornton",
    "category": "Residential",
    "shortDescription": "Residential project in Bishop Thornton, featured in our portfolio.",
    "description": "Residential project in Bishop Thornton, featured in our portfolio. Contact our team to discuss materials, dimensions and installation requirements.",
    "image": "https://www.reno-decks.com/images/Res2.png",
    "gallery": [
      "https://www.reno-decks.com/images/Res2.png"
    ]
  }
];

export const projectCategories = ['All', 'Residential', 'Commercial'];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(slug: string, limit = 3): Project[] {
  const project = getProject(slug);
  if (!project) return [];
  return projects.filter((p) => p.slug !== slug && p.category === project.category).slice(0, limit);
}
