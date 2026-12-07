import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Layers, Wrench, Users } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCardMinimal } from '@/components/ProductCard';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { SmartImage } from '@/components/SmartImage';
const hero = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80';
const featured = ['composite-decking','architectural-cladding','balustrades','pergolas'];
const benefits = [{icon:ShieldCheck,label:'Quality workmanship'},{icon:Layers,label:'Premium materials'},{icon:Wrench,label:'Professional installation'},{icon:Users,label:'Residential & commercial'}];
export function HomePage(){
return <>
<section className="relative isolate overflow-hidden bg-[#163c22] text-white">
<SmartImage src={hero} alt="Outdoor architectural inspiration" className="absolute inset-0 -z-20 h-full w-full" loading="eager" fetchPriority="high"/>
<div className="absolute inset-0 -z-10 bg-black/55"/>
<div className="container-lux py-16 md:py-28 lg:py-32">
<p className="mb-4 text-xs font-bold tracking-widest uppercase">Decking · Cladding · Balustrades</p>
<h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">Transform Your<br className="hidden sm:block"/> Outdoor Space.</h1>
<p className="mt-5 max-w-lg text-lg">Expert decking, cladding and outdoor installations built to last.</p>
<div className="mt-7 flex flex-col sm:flex-row gap-3"><Link to="/contact" className="btn-primary">Request a Quote <ArrowRight size={18}/></Link><Link to="/projects" className="inline-flex justify-center items-center gap-2 rounded-md border-2 border-white px-6 py-3 font-semibold text-white">View Our Projects <ArrowRight size={18}/></Link></div>
</div></section>
<section className="border-b border-gray-200 bg-white"><div className="container-lux grid grid-cols-2 md:grid-cols-4 gap-4 py-6">{benefits.map(({icon:Icon,label})=><div key={label} className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left font-semibold text-sm"><Icon className="text-[#397a43] shrink-0" size={30}/>{label}</div>)}</div></section>
<section className="bg-white py-12 lg:py-16"><div className="container-lux grid lg:grid-cols-5 gap-6"><div><p className="text-xs font-bold uppercase tracking-widest text-[#397a43]">Our services</p><h2 className="text-3xl font-bold mt-2">What We Do.</h2><p className="my-4 text-gray-700">Outdoor solutions tailored to your property and lifestyle.</p><Link to="/services" className="btn-primary">View All Services <ArrowRight size={16}/></Link></div><div className="lg:col-span-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{featured.map(slug=>services.find(s=>s.slug===slug)).map(s=>s&&<Link key={s.slug} to={'/services/'+s.slug} className="flex sm:block items-center gap-4 rounded-lg border border-gray-200 overflow-hidden p-3 sm:p-0"><SmartImage src={s.image} alt={s.title} className="w-28 h-24 shrink-0 rounded-md sm:w-full sm:h-40 sm:rounded-none"/><div className="sm:p-4 flex-1"><h3 className="font-bold text-lg">{s.title}</h3><p className="text-sm text-gray-700 mt-1">{s.shortDescription}</p></div><ArrowRight className="sm:hidden shrink-0 text-[#397a43]" size={18}/></Link>)}</div></div></section>
<section className="bg-[#397a43] text-white py-12"><div className="container-lux grid lg:grid-cols-4 gap-6"><div><p className="text-xs font-bold uppercase tracking-widest">Our projects</p><h2 className="text-3xl font-bold mt-2">Recent Work.</h2><p className="my-4">Explore our residential and commercial project portfolio.</p><Link to="/projects" className="inline-flex items-center gap-2 bg-white text-[#397a43] font-bold px-5 py-3 rounded-md">View All Projects <ArrowRight size={16}/></Link></div><div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">{projects.slice(0,3).map(p=><Link key={p.slug} to={'/projects/'+p.slug} className="block bg-white text-gray-900 rounded-lg overflow-hidden"><SmartImage src={p.image} alt={p.title} className="aspect-video w-full"/><div className="p-4"><h3 className="font-bold">{p.title}</h3><p className="text-sm text-gray-600">{p.category}</p></div></Link>)}</div></div></section>
<section className="bg-white py-12"><div className="container-lux"><div className="flex flex-wrap items-end justify-between gap-4 mb-6"><div><p className="text-xs font-bold uppercase text-[#437943]">Materials & supplies</p><h2 className="text-3xl font-bold mt-2">Explore Our Products.</h2></div><Link to="/shop" className="btn-primary">View All Products <ArrowRight size={18}/></Link></div><div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{products.filter(p=>p.featured).slice(0,8).map(p=><div key={p.id} className="border border-gray-200 rounded-lg p-3"><ProductCardMinimal product={p}/></div>)}</div></div></section>
<section className="bg-[#edf4ed] py-12 text-center"><div className="container-lux"><h2 className="text-3xl font-bold">Let's build your outdoor space.</h2><p className="my-4">Talk to us about your project and request a quote.</p><Link to="/contact" className="btn-primary">Get in Touch <ArrowRight size={18}/></Link></div></section>
</>;
}
