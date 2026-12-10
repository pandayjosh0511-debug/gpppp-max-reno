import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {routes,render} from '../.ssr/entry-server.js';
const template=await readFile('dist/index.html','utf8');
for(const route of new Set(routes)){const dest=route==='/'?'dist':join('dist',route.slice(1));await mkdir(dest,{recursive:true});await writeFile(join(dest,'index.html'),template.replace(/<div id="root">[\s\S]*?<\/div>\s*<!--root-end-->/,()=>'<div id="root" data-prerendered="true">'+render(route)+'</div><!--root-end-->'))}
console.log('Pre-rendered',new Set(routes).size,'routes');

await import('./generate-catalogue.mjs');
