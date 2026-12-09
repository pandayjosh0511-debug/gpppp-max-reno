import {mkdir,writeFile} from 'node:fs/promises';
await mkdir('public/images/projects',{recursive:true});
await Promise.all(['Res1','Res2','Comp1','Comp2'].map(async name=>{try{const r=await fetch('https://www.reno-decks.com/images/'+name+'.png',{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error(String(r.status));const b=Buffer.from(await r.arrayBuffer());if(b.length<100||b[0]!==137||b[1]!==80)throw Error('Not a PNG');await writeFile('public/images/projects/'+name+'.png',b)}catch(e){console.warn('Portfolio photo download failed:',name,String(e))}}));
