const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');(async()=>{let b=await chromium.launch({channel:'chrome',headless:true});try{for(let width of [390,1366]){let p=await b.newPage({viewport:{width,height:900},offline:!process.env.URL_CHECK});p.setDefaultTimeout(5500);
let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(process.env.URL_CHECK||pathToFileURL(path.resolve('yonetici.html')).href);
let q=async s=>{await p.fill('#q',s);await p.press('#q','Enter')};
console.log(width,await p.innerText('#brief'),await p.innerText('#alarm'));

for(let [s,n] of [['Bugün ne sattık',1],['Son on gün ihracat',10],['Son on beş gün',15],['son 30 gün',30]]){await q(s);assert.equal(await p.locator('.bars i').count(),n);assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));if(width===390)console.log(s,await p.innerText('#brief'))}
assert.match(await p.innerText('#brief'),/50.000 ton/);assert.equal(await p.evaluate(()=>sum(current,'rev')-sum(current,'cost')-sum(current,'freight')-sum(current,'net')),0);
await q('son on gün');if(width===390)console.log(await p.innerText('#brief'));
await p.click('#loss');assert(await p.evaluate(()=>shown.length>0&&shown.every(r=>r.net<0)));
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#export')]);
const csv=require('node:fs').readFileSync(await dl.path(),'utf8').trim().split('\n');
assert.equal(csv.length,1+await p.evaluate(()=>shown.length));
assert(csv.slice(1).every(row=>Number(row.split(';').pop())<0));
await q('Son 10 ve 15 gün');assert.match(await p.innerText('#note'),/uygulamadım/);
await q('Dün kaç ton sattık');assert.match(await p.innerText('#note'),/uygulamadım/);
await p.click('#normal');assert.match(await p.innerText('#savings'),/2,42/);await p.click('#bulk');assert.match(await p.innerText('#savings'),/0,91/);await p.click('#small');assert.match(await p.innerText('#savings'),/5,46/);await p.fill('#v1','0');assert.match(await p.innerText('#savings'),/geçersiz/);assert.deepEqual(errors,[]);console.log('PASS');await p.close()}}finally{await b.close()}})()
