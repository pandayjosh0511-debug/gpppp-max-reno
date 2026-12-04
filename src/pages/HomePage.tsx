import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Compass, MessageCircle, Ruler } from 'lucide-react';
import { projects } from '@/data/projects';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';

const heroImg = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80';
const introImg = 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80';
const ctaImg = 'https://images.unsplash.com/photo-1564013799919-ab6000bffc30?auto=format&fit=crop&w=1920&q=80';


const planSteps = [
  { number: '01', title: 'Discuss Your Project', text: 'Tell us what you want to build or renovate.', icon: Compass },
  { number: '02', title: 'Choose Your Materials', text: 'Discuss suitable finishes, requirements and measurements.', icon: MessageCircle },
  { number: '03', title: 'Request a Quote', text: 'Get in touch to discuss your project and next steps.', icon: Ruler },
];

export function HomePage() {
  const featuredProjects = projects.slice(0, 2);

  return (
    <>
      <section className="relative flex min-h-[620px] h-[85svh] items-center overflow-hidden bg-obsidian">
        <div className="absolute inset-0 hero-scale">
          <SmartImage src={heroImg} alt="Luxury home with outdoor timber deck at dusk" className="h-full w-full" loading="eager" fetchPriority="high" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/30" />

        <div className="relative container-lux w-full pt-20 md:pt-24">
          <p className="eyebrow text-champagne mb-5 reveal-up delay-300">
            Decking &amp; Outdoor Contractors
          </p>
          <h1 className="heading-arch max-w-5xl text-5xl leading-[0.9] text-porcelain reveal-up delay-400 sm:text-6xl md:text-7xl lg:text-8xl">
            Crafted for
            <br />
            <span className="font-serif normal-case italic font-light tracking-normal text-champagne">
              life outside.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-porcelain/80 md:text-lg reveal-up delay-500">
            Decking, cladding and outdoor construction solutions for residential and commercial spaces.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row reveal-up delay-600">
            <Link to="/contact" className="btn-primary">
              Request a Quote <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link to="/projects" className="btn-outline !border-emerald bg-forest/80 text-porcelain hover:!bg-emerald hover:!text-porcelain">
              View Our Work
            </Link>
          </div>
        </div>

        <div className="absolute bottom-20 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 fade-in delay-800">
          <span className="text-[0.6rem] uppercase tracking-ultra-wide text-porcelain/50">Scroll</span>
          <div className="relative h-10 w-px overflow-hidden bg-porcelain/20">
            <div className="scroll-dot absolute left-0 top-0 h-3 w-px bg-champagne" />
          </div>
          <ArrowDown className="h-3 w-3 text-emerald" strokeWidth={1.5} />
        </div>
      </section>

      <section className="bg-porcelain py-16 md:py-24">
        <div className="container-lux grid items-center gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <p className="eyebrow mb-5">What We Do</p>
            <h2 className="heading-arch mb-7 text-4xl text-ink md:text-5xl lg:text-6xl">
              Outdoor spaces,
              <br />
              <span className="font-serif normal-case italic font-light tracking-normal text-copper">built to last.</span>
            </h2>
            <p className="mb-8 max-w-md text-base leading-relaxed text-ink/70 md:text-lg">
              From decking and cladding to outdoor architectural finishes, RenoDecks helps bring your project from concept to installation.
            </p>
            <Link to="/services" className="btn-ghost">
              Explore Our Services <ArrowRight className="h-4 w-4 arrow-anim" strokeWidth={1.5} />
            </Link>
          </Reveal>
          <Reveal delay="reveal-delay-2" className="relative">
            <div className="relative aspect-[4/5] overflow-hidden edge-light">
              <SmartImage src={introImg} alt="Architectural outdoor terrace" className="h-full w-full" imgClassName="img-zoom" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden h-32 w-32 border border-copper/30 md:block" />
          </Reveal>
        </div>
      </section>

      <section className="bg-limestone py-20 md:py-28">
        <div className="container-lux">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow mb-4">Selected Projects</p>
              <h2 className="heading-arch text-4xl text-ink md:text-5xl">Spaces Transformed.</h2>
            </div>
            <Link to="/projects" className="btn-ghost">
              View All Projects <ArrowRight className="h-4 w-4 arrow-anim" strokeWidth={1.5} />
            </Link>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={`reveal-delay-${(index % 2) + 1}` as never}>
                <Link to={`/projects/${project.slug}`} className="group relative block overflow-hidden edge-light">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <SmartImage src={project.image} alt={project.title} className="h-full w-full" imgClassName="img-zoom" />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <p className="mb-2 text-[0.6rem] uppercase tracking-wider-2 text-champagne">{project.category}</p>
                    <h3 className="mb-2 text-xl font-light text-porcelain md:text-2xl">{project.title}</h3>
                    <span className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-wider-2 text-champagne">
                      View Project <ArrowRight className="h-3.5 w-3.5 arrow-anim" strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest py-20 md:py-28">
        <div className="container-lux">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-4 text-champagne">Plan Your Project</p>
            <h2 className="heading-arch mb-4 text-4xl text-porcelain md:text-5xl">Your Project Starts Here.</h2>
            <p className="text-base leading-relaxed text-porcelain/70 md:text-lg">
              A clear path from your initial enquiry to planning your outdoor project.
            </p>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {planSteps.map(({ number, title, text, icon: Icon }, index) => (
              <Reveal key={number} delay={`reveal-delay-${index + 1}` as never}>
                <div className="group border-t border-emerald/70 pt-6 transition-colors duration-500 hover:border-copper">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-serif text-5xl text-champagne/60">{number}</span>
                    <Icon className="h-6 w-6 text-copper transition-transform duration-300 group-hover:-translate-y-1" strokeWidth={1.2} />
                  </div>
                  <h3 className="mb-3 text-sm font-medium uppercase tracking-wider-2 text-porcelain">{title}</h3>
                  <p className="text-sm leading-relaxed text-porcelain/60">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <Link to="/contact" className="btn-primary">
              Request a Quote <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-porcelain py-12 md:py-16">
        <div className="container-lux flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow mb-3">Materials &amp; Supplies</p>
            <h2 className="heading-arch text-3xl text-ink md:text-4xl">Shopping for materials?</h2>
            <p className="mt-3 text-ink/70">Browse our decking, timber and outdoor product catalogue.</p>
          </div>
          <Link to="/shop" className="btn-primary shrink-0">Visit the Shop <ArrowRight className="h-4 w-4" strokeWidth={1.5} /></Link>
        </div>
      </section>

      <section className="relative overflow-hidden bg-obsidian">
        <SmartImage src={ctaImg} alt="Outdoor terrace at golden hour" className="absolute inset-0 h-full w-full opacity-45" imgClassName="hero-scale" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/50" />
        <div className="relative container-lux py-24 text-center md:py-32">
          <Reveal>
            <h2 className="heading-arch mb-5 text-4xl text-porcelain md:text-6xl">
              Let&apos;s Create Something
              <br />
              <span className="font-serif normal-case italic font-light tracking-normal text-champagne">Exceptional.</span>
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-base text-porcelain/70 md:text-lg">
              Explore the possibilities for your next outdoor or architectural project.
            </p>
            <Link to="/contact" className="btn-primary">
              Request a Quote <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </section>

    </>
  );
}
