import {cp,mkdir} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const out=new URL('dist/',root);
await mkdir(out,{recursive:true});
for(const name of ['index.html','estilo.css','checkout.js','amostras.js','pagina.js','assets']){
  await cp(new URL(name,root),new URL(name,out),{recursive:true});
}
console.log('Página pronta em dist/.');
