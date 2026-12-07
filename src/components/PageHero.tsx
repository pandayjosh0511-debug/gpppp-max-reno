import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
export function PageHero({eyebrow,title,description,align='left'}:{eyebrow:string;title:string|React.ReactNode;description?:string;image:string;align?:'left'|'center'}){
return <section className="reno-page-hero bg-[#397a43] text-white"><div className={'container-lux py-10 md:py-16 '+(align==='center'?'text-center':'')}><p className="text-xs uppercase font-bold tracking-widest mb-3">{eyebrow}</p><h1 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h1>{description&&<p className="mt-4 max-w-2xl text-base md:text-lg">{description}</p>}</div></section>;
}
export function CTASection({title,primaryLink='/contact',primaryLabel='Request a Quote',secondaryLink='/shop',secondaryLabel='Explore Products'}:{title:React.ReactNode;image:string;primaryLink?:string;primaryLabel?:string;secondaryLink?:string;secondaryLabel?:string}){
return <section className="bg-[#edf4ed] py-12 text-center"><div className="container-lux"><h2 className="text-3xl font-bold mb-6">{title}</h2><div className="flex flex-wrap justify-center gap-3"><Link to={primaryLink} className="btn-primary">{primaryLabel}<ArrowRight size={18}/></Link><Link to={secondaryLink} className="btn-outline rounded-md text-[#397a43]">{secondaryLabel}</Link></div></div></section>;
}