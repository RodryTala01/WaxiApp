import {createHash} from 'node:crypto';
import {mkdir,copyFile,cp,rm,readFile,writeFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});for(const file of ['index.html','generar-claves.html','styles.css','app.js','core.js','storage.js','selectores.js','compras.js','compras-core.js','mejoras-core.js','desperdicio-core.js','desperdicios.js','tareas.js','recetas.js','analitica.js','documentos.js','plancha.html','plancha.js','plancha-core.js','plancha.css','sw.js','manifest.webmanifest'])await copyFile(file,'dist/'+file);await cp('assets','dist/assets',{recursive:true});

const hash=createHash('sha256');for(const file of ['app.js','styles.css','core.js','storage.js','selectores.js','compras.js','compras-core.js','mejoras-core.js','desperdicio-core.js','desperdicios.js','tareas.js','recetas.js','analitica.js','documentos.js','plancha.html','plancha.js','plancha-core.js','plancha.css'])hash.update(await readFile(file));const version=hash.digest('hex').slice(0,12);
const versioned=name=>name.replace('.js','.'+version+'.js');
const core='plancha-core.js',ui='plancha.js';
await copyFile('dist/'+core,'dist/'+versioned(core));
await writeFile('dist/'+versioned(ui),(await readFile(ui,'utf8')).replace('./'+core,'./'+versioned(core)));
await writeFile('dist/plancha.html',(await readFile('plancha.html','utf8')).replace('src="'+ui+'"','src="'+versioned(ui)+'"'));
const sw=(await readFile('sw.js','utf8')).replace('waxi-v1','waxi-'+version)
  .replace("'./"+ui+"'","'./"+versioned(ui)+"'").replace("'./"+core+"'","'./"+versioned(core)+"'");
await writeFile('dist/sw.js',sw);
