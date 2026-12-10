import {renderToString} from 'react-dom/server';
import {StaticRouter} from 'react-router-dom';
import {SiteContent} from './CleanApp';
import {products} from './data/products';
import {services} from './data/services';
import {projects} from './data/projects';
export {products,cataloguePrice} from './data/products';
export const routes=['/','/about','/services','/projects','/gallery','/shop','/catalogue','/contact',...services.map(s=>'/services/'+s.slug),...projects.map(p=>'/projects/'+p.slug),...products.flatMap(p=>['/product/'+p.slug,...(p.variants||[]).map(v=>'/product/'+v.slug)])];
export function render(path:string){return renderToString(<StaticRouter location={path}><SiteContent/></StaticRouter>)}
