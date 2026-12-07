'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {progression,protein,validateBackup}=require('./app.js');
assert.match(progression([],8,12),/Elige/);
assert.match(progression([[{reps:12},{reps:12}]],8,12),/sube el peso/);
assert.match(progression([[{reps:12},{reps:11}]],8,12),/sumar/);
assert.match(progression([[{reps:7}],[{reps:6}]],8,12),/Dos sesiones/);
assert.match(progression([],8,12,6),/descarga/);
assert.deepEqual(protein(70),[112,154]);
assert.equal(protein(0),null);
const data={profile:{weight:'70',waist:'',equipment:'banda',days:[1,2,4,5],start:''},sets:[{date:'2026-01-01',exercise:'Remo',set:1,weight:10,reps:12}],body:[{id:1,date:'2026-01-01',weight:'70',waist:''}]};
assert.deepEqual(validateBackup(JSON.parse(JSON.stringify({version:1,data}))),data);
assert.throws(()=>validateBackup({version:2,data}));
assert.throws(()=>validateBackup({version:1,data:{...data,sets:[{reps:-1}]}}));
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest'));
const sw=fs.readFileSync('sw.js','utf8');
for(const asset of ['index.html','app.js','styles.css','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']){assert.ok(fs.existsSync(asset),asset);assert.ok(sw.includes(`./${asset}`),asset)}
for(const icon of manifest.icons)assert.ok(fs.existsSync(icon.src));
for(const file of ['index.html','manifest.webmanifest','sw.js'])assert.doesNotMatch(fs.readFileSync(file,'utf8'),/(?:href|src|start_url|scope)\s*[=:]\s*["']\/(?!\/)/);
console.log('Pruebas y validaciones de assets: correctas.');
const {routines,SWIM_PLAN,swimWeek,cardioForDay}=require('./app.js');
const exercises=require('./exercise-data.js');
for(const routine of routines) for(const [name] of routine.ex){const x=exercises[name];assert.ok(x, name);assert.equal(x.images.length,2,name);assert.ok(x.steps.length>=3 && x.errors.length>=2 && x.primary && x.secondary,name)}
for(const [name,x] of Object.entries(exercises))for(const image of x.images){assert.ok(fs.existsSync(image),`${name}: ${image}`);assert.ok(sw.includes('./'+image),image)}
for(const technique of ['crol','tabla','flotar','caminar']){const image=`img/ej/nadar-${technique}.svg`;assert.ok(fs.existsSync(image));assert.ok(sw.includes('./'+image))}
assert.equal(SWIM_PLAN.length,8);assert.deepEqual(SWIM_PLAN.map(x=>x.week),[1,2,3,4,5,6,7,8]);assert.match(SWIM_PLAN[3].block,/descarga/i);assert.match(SWIM_PLAN[7].block,/descarga/i);assert.equal(swimWeek([]),1);assert.equal(swimWeek([{},{}]),2);assert.equal(swimWeek(Array(20).fill({})),8);
const cardioState={profile:{defaultCardio:'Nadar'},cardio:{'2026-01-01':{choice:'Otro',other:'Baile'}}};assert.equal(cardioForDay(cardioState,'2026-01-01').other,'Baile');assert.equal(cardioForDay(cardioState,'2026-01-02').choice,'Nadar');
assert.ok(sw.includes('./exercise-data.js'));assert.ok(fs.readdirSync('img/ej').reduce((n,f)=>n+fs.statSync('img/ej/'+f).size,0)<3_000_000);
const {volume,streak,personalRecords,nextWeight}=require('./app.js');
assert.equal(volume([{weight:20,reps:10},{weight:2.5,reps:8}]),220);
const streakSessions=['2026-11-23','2026-11-25','2026-11-27','2026-11-30','2026-12-02','2026-12-04'].map(date=>({date}));
assert.equal(streak(streakSessions,'2026-12-06'),2);
assert.equal(streak(streakSessions,'2026-12-07'),2);
assert.equal(streak(streakSessions,'2026-12-14'),0);
assert.deepEqual(personalRecords([{exercise:'Remo',weight:12},{exercise:'Remo',weight:11}],[{exercise:'Remo',weight:10}]),['Remo']);
assert.deepEqual(personalRecords([{exercise:'Remo',weight:10}],[{exercise:'Remo',weight:10}]),[]);
assert.equal(nextWeight([[{weight:20,reps:12},{weight:20,reps:12}]],8,12,2.5),22.5);
assert.equal(nextWeight([[{weight:20,reps:10}]],8,12,2.5),20);
assert.equal(nextWeight([[{weight:20,reps:12}]],8,12,2.5,6),12.5);
assert.equal(nextWeight([],8,12,1),null);
for(const name of ['Movilidad de hombros','Banda elástica','Rotación de hombros','Bicicleta','Sentadilla sin peso','Caminar']){assert.ok(exercises[name],name);for(const image of exercises[name].images){assert.ok(fs.existsSync(image),image);assert.ok(sw.includes('./'+image),image)}}
assert.match(sw,/johan-pwa-v4/);
console.log('Cálculos, calentamientos y cardio: correctos.');
