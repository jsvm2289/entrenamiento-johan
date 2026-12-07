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
{const match=sw.match(/const ASSETS=(\[[\s\S]*?\]);/);const assets=new Function(`return ${match[1]}`)();for(const asset of assets)assert.ok(fs.existsSync(asset==='./'?'.':asset.replace(/^\.\//,'')),`ASSETS inexistente: ${asset}`);assert.ok(assets.includes('./assets/avatar/etapa1.webp'))}
assert.match(sw,/johan-pwa-v6/);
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
console.log('Cálculos, calentamientos y cardio: correctos.');

const {migrateData,avatarLevel,suggestion,resolveExercise,calculateAwards}=require('./app.js');
const migrated=migrateData(data);assert.equal(migrated.sets.length,1);assert.deepEqual(migrated.profile.days,data.profile.days);assert.equal(migrated.voice,true);
assert.equal(avatarLevel(30),3);assert.equal(avatarLevel(0),1);
assert.equal(avatarLevel(11),1);assert.equal(avatarLevel(12),2);assert.equal(avatarLevel(29),2);assert.equal(avatarLevel(100),5);
const {LEVEL_NAMES}=require('./app.js');
assert.equal(LEVEL_NAMES.length,5);
for(let lvl=1;lvl<=5;lvl++)assert.ok(fs.existsSync(`assets/avatar/etapa${lvl}.webp`),lvl);
assert.ok(!fs.existsSync('assets/avatar/etapa1.svg')&&!fs.existsSync('assets/avatar/etapa1.png'),'avatar viejo eliminado');
assert.equal(suggestion([[{weight:20,reps:12},{weight:20,reps:12}]],2,12,'barra').weight,22.5);
assert.equal(suggestion([[{weight:20,reps:11}]],2,12,'barra').weight,20);
assert.equal(suggestion([[{weight:20,reps:12}]],1,12,'barra',6).weight,12);
assert.equal(resolveExercise('Face pull',migrated.gym,exercises,exercises.ALTERNATIVES).name,'Pájaros sentado');
assert.ok(calculateAwards({...migrated,sessions:[{date:'2026-12-01'}]},'2026-12-01').sesiones1);
for(const routine of routines)for(const [name] of routine.ex){assert.ok(exercises.ALTERNATIVES[name].length,name);for(const alt of exercises.ALTERNATIVES[name])for(const img of exercises[alt].images)assert.ok(fs.existsSync(img),img)}
for(const x of Object.values(exercises))for(const tip of x.steps)assert.doesNotMatch(tip,/ \.$/);
for(const file of fs.readdirSync('assets/avatar')){assert.ok(sw.includes('./assets/avatar/'+file),file)}

// Manifiesto de ilustraciones con el avatar (ejercicio por ejercicio)
const EXERCISE_AVATAR_IMAGES=require('./exercise-images.js');
const knownIds=new Set(Object.values(exercises).map(x=>x.id));
assert.ok(Object.keys(EXERCISE_AVATAR_IMAGES).length>0,'exercise-images.js no debe estar vacío');
for(const [exid,paths] of Object.entries(EXERCISE_AVATAR_IMAGES)){
 assert.ok(knownIds.has(exid),`id desconocido en exercise-images.js: ${exid}`);
 assert.equal(paths.length,2,exid);
 for(const p of paths){assert.ok(fs.existsSync(p),p);assert.ok(sw.includes('./'+p),p);assert.ok(fs.statSync(p).size<90*1024,`${p} supera 90 KB`)}
}
for(const file of fs.readdirSync('assets/ex-avatar')){assert.ok(sw.includes('./assets/ex-avatar/'+file),file)}
assert.ok(sw.includes('./exercise-images.js'));
// Upright_Barbell_Row (Jalón al mentón) todavía no tiene fuente en avatar-ex: debe caer a la foto de img/ej.
assert.ok(!EXERCISE_AVATAR_IMAGES['Upright_Barbell_Row'],'Jalón al mentón debería seguir usando el respaldo de img/ej');

// Migración y equipo concreto: los datos previos sobreviven y la selección nueva se conserva.
const oldGym=migrateData({...data,gym:['barra','mancuernas','máquina','ninguno']});
assert.deepEqual(oldGym.sets,data.sets);
assert.deepEqual(oldGym.gym,['barra','mancuernas','banco plano','banco inclinable','paralelas','banda elástica','rodillo','bicicleta']);
assert.deepEqual(migrateData({...oldGym,gym:['polea']}).gym,['polea']);
for(const name of ['Banda elástica','Rotación de hombros','Bicicleta'])assert.equal(resolveExercise(name,oldGym.gym,exercises,exercises.ALTERNATIVES).name,name);
assert.equal(exercises['Sentadilla goblet'].equipment,'mancuernas');
assert.equal(exercises['Crunch con mancuerna'].equipment,'mancuernas');
assert.deepEqual(exercises['Curl femoral'].requirements,[]);
assert.deepEqual(exercises.Caminar.requirements,['caminadora']);
const warmups=['Movilidad de hombros','Banda elástica','Rotación de hombros','Bicicleta','Sentadilla sin peso','Caminar','Estiramiento de pecho','Estiramiento de piernas'];
for(const name of warmups)for(const alt of exercises.ALTERNATIVES[name])assert.ok(warmups.includes(alt),`${name}: ${alt}`);
assert.equal(suggestion([],3,12,'barra').weight,20);
assert.equal(suggestion([],3,12,'mancuernas').weight,6);
assert.equal(suggestion([],3,12,'polea').weight,10);
assert.equal(suggestion([],3,12,'kettlebell').weight,8);
assert.equal(suggestion([],3,12,'peso corporal').weight,0);
assert.equal(calculateAwards({...migrated,sessions:[{date:'2026-12-01'}]},'2026-12-01').sesiones1,'Primera sesión');
assert.match(fs.readFileSync('index.html','utf8'),/rel="icon" href="\.\/icon-192.png"/);
assert.match(fs.readFileSync('index.html','utf8'),/<script src="\.\/exercise-images\.js">/);
console.log('Migración, equipo y pesos iniciales: correctos.');
