import {build} from 'esbuild';
import {readFile,writeFile,copyFile} from 'node:fs/promises';
await build({entryPoints:['docs/app.mjs'],bundle:true,minify:true,legalComments:'inline',outfile:'docs/game.js',target:'es2020'});
await copyFile('node_modules/three/LICENSE','docs/THREE-LICENSE.txt');
const [html,css,script,license]=await Promise.all(['index.html','style.css','game.js','THREE-LICENSE.txt'].map(f=>readFile('docs/'+f,'utf8')));
const preview=html.replace(/<link rel="stylesheet".*?>/,()=>'<style>'+css+'</style>')
 .replace('<script defer src="./game.js"></script>','')
 .replace('</body>',()=>'<script>/* Three.js\n'+license+'*/\n'+script.replaceAll('</script','<\\/script')+'</script></body>');
await writeFile('preview.html',preview);
