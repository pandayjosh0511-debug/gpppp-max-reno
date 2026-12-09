export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  applications: string[];
};


export const services: Service[] = [
  {
    slug: 'composite-decking',
    title: 'Composite Decking',
    shortDescription: 'Premium composite decking design, supply and professional installation.',
    description:
      'Our composite decking range brings together the warmth and character of natural timber with the dimensional stability and low maintenance of modern engineered materials. Designed for residential and commercial outdoor living, each board offers a refined surface that retains its appearance through seasons of use.',
    image: '/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_41%20AM-1.png',
    gallery: ['/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_41%20AM-1.png'],
    applications: ['Residential terraces', 'Pool surrounds', 'Rooftop decks', 'Commercial plazas', 'Garden patios'],
  },
  {
    slug: 'timber-decking',
    title: 'Timber Decking',
    shortDescription: 'Premium timber decking for authentic, warm outdoor surfaces.',
    description:
      'Timber decking remains the benchmark for authentic outdoor warmth. Our curated timber range celebrates natural grain, tone and texture — each board selected for its character and architectural suitability. Ideal for projects where the living quality of real timber is essential.',
    image: '/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_44%20AM-2.png',
    gallery: ['/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_44%20AM-2.png'],
    applications: ['Residential decks', 'Garden terraces', 'Feature pathways', 'Lounge areas', 'Entertainment spaces'],
  },
  {
    slug: 'architectural-cladding',
    title: 'Architectural Cladding',
    shortDescription: 'Contemporary cladding systems that enhance building appearance and performance.',
    description:
      'Architectural cladding defines the character of a building. Our 2D and 3D cladding systems create surfaces with depth, shadow and warmth — from monolithic facades to intimate feature walls. Each system is engineered for durability and designed for architectural expression.',
    image: '/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_45%20AM-3.png',
    gallery: ['/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_45%20AM-3.png'],
    applications: ['Building facades', 'Feature walls', 'Entrance statements', 'Interior accent walls', 'Commercial frontages'],
  },
  {
    slug: 'pergolas',
    title: 'Pergolas',
    shortDescription: 'Bespoke pergola design and installation for residential and commercial environments.',
    description:
      'A pergola brings architecture to the garden — defining outdoor rooms, creating shade and introducing vertical rhythm. Our pergola systems pair with our decking and cladding ranges for cohesive outdoor environments designed for relaxation and entertaining.',
    image: '/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_46%20AM-4.png',
    gallery: ['/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_46%20AM-4.png'],
    applications: ['Outdoor dining areas', 'Lounge terraces', 'Garden focal points', 'Poolside shade', 'Entertainment zones'],
  },
  {
    slug: 'balustrades',
    title: 'Balustrades',
    shortDescription: 'Contemporary balustrade systems for safety and architectural finish.',
    description:
      'Balustrades complete the architectural deck — providing safety with a refined, contemporary presence. Our systems are designed to complement our decking and cladding ranges, with modular components that adapt to residential and commercial applications.',
    image: '/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_47%20AM-5.png',
    gallery: ['/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_47%20AM-5.png'],
    applications: ['Elevated decks', 'Stairways', 'Terrace edges', 'Balconies', 'Commercial terraces'],
  },
  {
    slug: 'outdoor-living-solutions',
    title: 'Outdoor Living Solutions',
    shortDescription: 'Complete outdoor environments designed for contemporary living.',
    description:
      'Outdoor living is about more than surfaces — it is about creating environments. Our complete solutions bring together decking, cladding, pergolas and balustrades into cohesive outdoor rooms designed for the way people live, gather and relax outside.',
    image: '/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_47%20AM-6.png',
    gallery: ['/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_47%20AM-6.png'],
    applications: ['Complete outdoor rooms', 'Entertainment areas', 'Poolside environments', 'Rooftop terraces', 'Hospitality spaces'],
  },
  {
    slug: 'architectural-facade-solutions',
    title: 'Architectural Façade Solutions',
    shortDescription: 'Innovative exterior façade design and installation for corporate buildings, banks, shopping malls and commercial developments.',
    description: 'Innovative exterior façade design and installation for corporate buildings, banks, shopping malls and commercial developments.',
    image: '/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_45%20AM-3.png',
    gallery: ['/images/ChatGPT%20Image%20Dec%208%2C%202026%2C%2011_48_45%20AM-3.png'],
    applications: ['Corporate buildings', 'Banks', 'Shopping malls', 'Hotels', 'Office buildings', 'Commercial developments'],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
