import {cp,mkdir,readFile,writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const out=new URL('dist/',root);
await mkdir(out,{recursive:true});
for(const name of ['index.html','estilo.css','checkout.js','amostras.js','pagina.js','assets']){
  await cp(new URL(name,root),new URL(name,out),{recursive:true});
}
// Embed the two small local stylesheets so the first render needs no CSS round trip.
const page = new URL('index.html', out);
let html = await readFile(page, 'utf8');
for (const path of ['estilo.css', 'assets/conversas.css']) {
  const css = await readFile(new URL(path, root), 'utf8');
  html = html.replace(`<link rel="stylesheet" href="./${path}">`, () => `<style>
${css}
</style>`);
}
await writeFile(page, html);
console.log('Página pronta em dist/.');
