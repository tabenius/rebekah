import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE)
const origin=process.env.GATEWAY
const real=process.env.OPERATOR_REAL==='1'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true})
try {
 const page=await browser.newPage({viewport:{width:375,height:812}})
 const errors=[]
 const moduleRequests=[]
 const externalRequests=[]
 page.on('request',r=>{if(!r.url().startsWith(origin+'/'))externalRequests.push(r.url())})
 page.on('pageerror',e=>errors.push(e.message))
 page.on('request',r=>{if(r.url().includes('/ui/operator-views/operator-views.js'))moduleRequests.push(r.url())})
 await page.goto(origin+'/')
 assert.equal((await page.request.get(origin+'/api/v1/daily-agenda')).status(),401)
 assert.equal((await page.request.get(origin+'/api/v1/system')).status(),401)
 assert.equal(await page.locator('#agendaEntry').isVisible(),false)
 async function connect(){
   await page.locator('#openAuth').click()
   await page.locator('#token').fill('fixture-token')
   await page.locator('#connect').click()
   await page.locator('#agendaEntry').waitFor({state:'visible'})
   await page.locator('#agendaOpen').click()
   // The shared views mount into open shadow roots. Assert the host's shadow
   // content directly; Playwright text locators do not reliably pierce it.
   await page.waitForFunction(() => document.querySelector('#agendaBody > div')?.shadowRoot?.textContent.includes('Private synthetic agenda'))
   if(real){
     await page.evaluate(()=>document.querySelector('#agendaBody > div').shadowRoot.querySelector('.agenda-overview button').click())
     await page.waitForFunction(()=>document.querySelector('#agendaBody > div').shadowRoot.querySelector('.agenda-task summary'))
     await page.evaluate(()=>document.querySelector('#agendaBody > div').shadowRoot.querySelector('.agenda-task summary').click())
     await page.waitForFunction(()=>document.querySelector('#agendaBody > div').shadowRoot.textContent.includes('Literal <script>fixture</script> scope'))
     assert.equal(await page.evaluate(()=>document.querySelector('#agendaBody > div').shadowRoot.querySelectorAll('script').length),0)
     await page.locator('#agendaRefresh').click()
     await page.waitForFunction(()=>!document.querySelector('#agendaRefresh').disabled)
     await page.waitForFunction(()=>document.querySelector('#agendaBody > div').shadowRoot.querySelector('.agenda-overview button')?.getAttribute('aria-pressed')==='true')
   }
   await page.locator('#tab-frog').click()
   await page.waitForFunction(() => document.querySelector('#frogBoard')?.shadowRoot?.textContent.includes('Private synthetic task'))
 }
 await connect()
 if(!real)assert.equal(await page.evaluate(()=>window.__operatorModuleLoads),1)
 assert.equal(moduleRequests.length,1)
 await page.locator('#tab-services').click()
 const hasRuntime=await page.evaluate(async()=>typeof (await import('/ui/operator-views/operator-views.js')).mountRuntimeInventory==='function')
 if(!real)assert.equal(hasRuntime,true)
 if(hasRuntime){
   await page.waitForFunction(()=>document.querySelector('#runtimeInventory')?.shadowRoot?.textContent.includes('running'))
 }else{
   await page.getByText('Detailed host diagnostics below (older operator bundle).',{exact:true}).waitFor()
 }
 await page.locator('#tiles details summary').click()
 await page.getByText('Private synthetic host diagnostics',{exact:true}).waitFor()
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 const preservation=page.locator('#preservationInventory')
 await preservation.getByText('Observation: stale',{exact:true}).waitFor()
 await preservation.getByText('git: incomplete',{exact:false}).waitFor()
 await preservation.getByText('Mirror configured',{exact:true}).waitFor()
 await preservation.getByText('missing chunks: 1',{exact:false}).waitFor()
 await preservation.getByText('Local chunk accounting only; not digest verification, remote synchronization or recovery evidence.',{exact:true}).waitFor()
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 // The configured-but-unavailable report must not imply zero counts.
 await page.route('**/api/v1/system',async route=>{
   const response=await route.fetch(), data=await response.json()
   data.preservation={schema:'rbq.preservation-observation.v1',status:'unavailable',observed_at:null,layers:[]}
   await route.fulfill({response,json:data})
 },{times:1})
 await page.locator('#svcRefresh').click()
 await preservation.getByText('Observation: unavailable',{exact:true}).waitFor()
 assert.equal(await preservation.getByText('missing chunks:',{exact:false}).count(),0)
 // Older/unconfigured gateways omit the entire preservation view.
 await page.route('**/api/v1/system',async route=>{
   const response=await route.fetch(), data=await response.json()
   delete data.preservation
   await route.fulfill({response,json:data})
 },{times:1})
 await page.locator('#svcRefresh').click()
 await page.getByText('No backends exposed.',{exact:true}).waitFor()
 assert.equal(await preservation.count(),0)
 // Hold an authenticated system response, then sign out while it is in flight.
 let enteredSystem,releaseSystem
 const seenSystem=new Promise(r=>enteredSystem=r),holdSystem=new Promise(r=>releaseSystem=r)
 await page.route('**/api/v1/system',async route=>{
   const response=await route.fetch();enteredSystem();await holdSystem;await route.fulfill({response})
 },{times:1})
 await page.locator('#svcRefresh').click()
 await seenSystem
 // Delay an already-authorized agenda response, then sign out.
 await page.locator('#tab-agenda').click()
 await page.waitForFunction(()=>!document.querySelector('#agendaRefresh').disabled)
 let entered,release
 const seen=new Promise(r=>entered=r), hold=new Promise(r=>release=r)
 const delayedAgenda=async route=>{const response=await route.fetch();entered();await hold;await route.fulfill({response})}
 await page.route('**/api/v1/daily-agenda',delayedAgenda,{times:1})
 await page.locator('#agendaRefresh').click()
 await seen
 await page.locator('#signout').click()
 assert.equal(await page.locator('#agendaEntry').isVisible(),false)
 assert.equal(await page.locator('#agendaBody').innerText(),'Connect to read the private agenda.')
 assert.equal(await page.evaluate(()=>document.querySelector('#frogBoard').shadowRoot.childNodes.length),0)
 const response=page.waitForResponse(r=>r.url().endsWith('/api/v1/daily-agenda'))
 const systemResponse=page.waitForResponse(r=>r.url().endsWith('/api/v1/system'))
 release()
 releaseSystem()
 await Promise.all([response,systemResponse])
 await page.waitForTimeout(100)
 assert.equal(await page.locator('#agendaEntry').isVisible(),false)
 assert.equal(await page.locator('#agendaBody').innerText(),'Connect to read the private agenda.')
 assert.equal(await page.locator('#tiles').innerText(),'')
 assert.equal(await page.locator('#runtimeInventory').count(),0)
 assert.equal(await page.locator('#preservationInventory').count(),0)
 await connect()
 if(!real)assert.equal(await page.evaluate(()=>window.__operatorModuleLoads),1)
 // Simulate a reconnect already in flight at signout. Its stale info response
 // must not recreate either private view or restore connected state.
 let enteredInfo,releaseInfo
 const seenInfo=new Promise(r=>enteredInfo=r),holdInfo=new Promise(r=>releaseInfo=r)
 await page.route('**/api/info',async route=>{
   const response=await route.fetch();enteredInfo();await holdInfo;await route.fulfill({response})
 },{times:1})
 await page.evaluate(()=>document.querySelector('#connect').click())
 await seenInfo
 await page.locator('#signout').click()
 const infoResponse=page.waitForResponse(r=>r.url().endsWith('/api/info'))
 releaseInfo()
 await infoResponse
 await page.waitForTimeout(100)
 assert.equal(await page.locator('#agendaEntry').isVisible(),false)
 assert.equal(await page.locator('#agendaBody').innerText(),'Connect to read the private agenda.')
 assert.equal(await page.locator('#signout').isVisible(),false)
 assert.deepEqual(errors,[])
 assert.equal(moduleRequests.length,1)
 assert.deepEqual(externalRequests,[])
 console.log('operator host: '+(real?'actual vendored module':'synthetic fixture')+', one import, logout/reconnect races passed')
} finally {await browser.close()}
