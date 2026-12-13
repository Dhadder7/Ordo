// Run with Node: node academy/tests/check.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const h=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=h.match(/<script>([\s\S]+)<\/script>/)[1];
new vm.Script(js);
new vm.Script(fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8'));
const photos=JSON.parse(fs.readFileSync(new URL('../garage-photos/credits.json',import.meta.url),'utf8'));
const D=JSON.parse(js.match(/const D=(.*);\nconst \$=/)[1]);
const ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(ids).size,ids.length);
for(const id of [...js.matchAll(/\$\('([^']+)'\)/g)].map(x=>x[1]))assert(ids.includes(id)||js.includes(".id='"+id+"'"),id);
for(const q of [...D.diag,...D.cases,...D.know,...D.advanced,...D.diagnosticExercises.map(x=>x.question)]){assert([0,1,2].includes(q[5]));assert(q[6]);if(q[7])assert(D.refs[q[7]])}
for(const q of [...D.philosophy,...D.german,...D.guitar,...D.reading])assert([0,1,2].includes(q[7]));
for(const q of [...D.martial,...D.practical])assert([0,1,2].includes(q[6]));
for(let d=0;d<365;d++){assert.equal(Array.from({length:3},(_,i)=>D.goals[(d*3+i)%D.goals.length][0]).join(),'Read,Research,Build')}
for(const x of D.pathways){assert(D.refs[x.source]);assert.equal(x.steps.length,3);for(const q of x.steps)assert([0,1,2].includes(q[2]))}
for(const p of D.parts)assert(photos[p[1]]||D.illustrations[p[1]],p[1]);
console.log('Academy source, curriculum, diagrams, workflow and service worker syntax checks passed.');
