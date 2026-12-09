import {mkdir,readFile,access} from 'node:fs/promises';
const names=["10_42_05 PM-1","10_42_07 PM-2","10_42_09 PM-3","10_42_11 PM-4","10_42_13 PM-5","10_42_14 PM-6","10_42_17 PM-7","10_42_18 PM-8","10_42_20 PM-9","10_42_22 PM-10"];
await mkdir('public/images/approved',{recursive:true});
let sharp;try{sharp=(await import('sharp')).default}catch{console.warn('Optional sharp not installed; original PNGs remain available.')}
if(sharp){for(let i=0;i<names.length;i++){const input='public/images/ChatGPT Image Dec 9, 2026, '+names[i]+'.png';try{await access(input);await sharp(input).resize({width:1800,height:1800,fit:'inside',withoutEnlargement:true}).webp({quality:80}).toFile('public/images/approved/project-'+(i+1)+'.webp')}catch(e){console.warn('Photo conversion failed:',input,String(e))}}}
