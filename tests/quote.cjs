const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});try{
for(const width of [390,1366]){
 const p=await b.newPage({viewport:{width,height:850},offline:!process.env.DEMO_URL});p.setDefaultTimeout(5000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto((process.env.DEMO_URL||pathToFileURL(path.resolve('index.html')).href)+'#teklif');
 const calc=async()=>{await p.fill('#tax','20');await p.fill('#disc','5');await p.fill('#freight','1000')};
 await p.waitForSelector('#tax');await calc();assert.match(await p.innerText('#paper'),/309.000,00 TRY/);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#json')]);
 const data=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));assert.equal(data.totalMinor,30900000);assert.equal(data.writeAllowed,false);
 if(width===1366&&process.env.SAMPLE_PDF)await p.pdf({path:process.env.SAMPLE_PDF,format:'A4',printBackground:true});
 await p.selectOption('#curr','USD');assert(await p.isDisabled('#pdf'));await p.fill('#price','500');await p.fill('#tax','0');assert.match(await p.innerText('#paper'),/7.125,00 USD/);
 await p.fill('#price','-10');assert(await p.isDisabled('#json'));
 await p.click('#reset');await p.click('[data-case="1"]');await p.click('#quote summary');await p.waitForSelector('#qscope .flag');assert(await p.isDisabled('#pdf'));
 await p.click('[data-case="3"]');await p.click('[data-set="quote"]');await calc();assert.match(await p.innerText('#paper'),/AX-483/);
 await p.click('#lab summary');await p.click('#clean');await p.fill('#amt','10');await p.selectOption('#basis','active');await p.click('#fromlab');await calc();assert.match(await p.innerText('#paper'),/20.000 kg/);
 await p.selectOption('#channel',{index:1});await p.click('#fromlab');await p.waitForSelector('#qscope .flag');assert(await p.isDisabled('#pdf'));assert.deepEqual(errors,[]);console.log('Quote PASS',width);await p.close()
}}finally{await b.close()}})()
