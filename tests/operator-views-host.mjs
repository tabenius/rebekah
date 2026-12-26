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
 assert.equal((await page.request.get(origin+'/api/v1/ci-snapshot')).status(),401)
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
 // Workspace: the shared shell over this gateway's own /api/v1 views. The
 // fixture gateway runs without Ephor, so Oversight must say so, not show holds.
 await page.locator('#tab-workspace').click()
 if(real){
   await page.waitForFunction(()=>document.querySelector('#workspaceShell')?.shadowRoot?.textContent.includes('Ephor not available.'))
   assert.equal(await page.evaluate(()=>document.querySelector('#workspaceShell').shadowRoot.textContent.includes('This host')),true)
 }else{
   await page.getByText('This operator bundle predates the shared workspace.',{exact:true}).waitFor()
 }
 assert.equal(moduleRequests.length,1)
 await page.locator('#tab-services').click()
 const hasRuntime=await page.evaluate(async()=>typeof (await import('/ui/operator-views/operator-views.js')).mountRuntimeInventory==='function')
 if(!real || process.env.OPERATOR_EXPECT_INVENTORIES==='1')assert.equal(hasRuntime,true)
 if(hasRuntime){
   await page.waitForFunction(()=>document.querySelector('#runtimeInventory')?.shadowRoot?.textContent.includes('running'))
 }else{
   await page.getByText('Detailed host diagnostics below (older operator bundle).',{exact:true}).waitFor()
 }
 const hasPreservation=await page.evaluate(async()=>typeof (await import('/ui/operator-views/operator-views.js')).mountPreservationInventory==='function')
 if(!real || process.env.OPERATOR_EXPECT_INVENTORIES==='1')assert.equal(hasPreservation,true)
 if(hasPreservation){
   await page.waitForFunction(()=>document.querySelector('#preservationInventory')?.shadowRoot?.textContent.includes('Missing local chunks'))
   if(real)await page.waitForFunction(()=>document.querySelector('#preservationInventory')?.shadowRoot?.textContent.includes('Mirror configured · remote state unknown'))
 }else{
   await page.getByText('Shared preservation renderer unavailable; inspect the native report. Remote state unknown.',{exact:true}).waitFor()
 }
 await page.locator('#tiles details summary').click()
 await page.getByText('Private synthetic host diagnostics',{exact:true}).waitFor()
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 // Real same-origin fleet widget, with untrusted local JSON and no uploads.
 await page.locator('#fleetOpen').click()
 const fleet=page.locator('#fleetReports')
 await fleet.locator('input[type=file]').waitFor()
 const commit='a'.repeat(40)
 const report={schema:'ragbaz.ci.run-observation/1',repository:{forge:'github',owner:'fixture',name:'repo'},workflow:'Literal <script>fleet</script>',availability:'available',observed_at:'2026-12-01T22:00:00Z',commit,run:{id:'1',status:'completed',commit:'b'.repeat(40),conclusion:'passed',web_url:'https://example.invalid/?secret=hidden'}}
 await fleet.locator('input[type=file]').setInputFiles({name:'run.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(report))})
 await fleet.getByText('Literal <script>fleet</script>',{exact:true}).waitFor()
 assert.equal(await fleet.locator('script').count(),0)
 assert.match(await fleet.innerText(),/Commit match\s+different/)
 assert.doesNotMatch(await fleet.innerText(),/secret=hidden/)
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 await fleet.getByRole('button',{name:'Clear reports'}).click()
 assert.equal(await fleet.locator('article').count(),0)
 // Hold a selected file's asynchronous read, leave System, and ensure the
 // detached widget cannot recreate private content in the new view.
 await page.evaluate(()=>{
   const original=File.prototype.text
   File.prototype.text=function(){const file=this;return new Promise(resolve=>{window.__releaseFleet=()=>resolve(original.call(file))})}
 })
 await fleet.locator('input[type=file]').setInputFiles({name:'delayed.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(report))})
 await page.waitForFunction(()=>typeof window.__releaseFleet==='function')
 await page.locator('#tab-frog').click()
 await page.evaluate(()=>window.__releaseFleet())
 await page.locator('#tab-services').click()
 assert.equal(await fleet.locator('article').count(),0)
 assert.equal(await fleet.locator('input').count(),0)
 await page.locator('#fleetRefresh').click()
 await fleet.getByText('Exact-commit CI comparison',{exact:true}).waitFor()
 await fleet.getByText('commit mismatch',{exact:true}).waitFor()
 await fleet.getByRole('button',{name:'Prepare portable Markdoc'}).click()
 assert.match(await fleet.locator('textarea').inputValue(),/ragbaz.document\/1/)
 let enteredCI,releaseCI
 const seenCI=new Promise(r=>enteredCI=r),holdCI=new Promise(r=>releaseCI=r)
 await page.route('**/api/v1/ci-snapshot',async route=>{
   const response=await route.fetch();enteredCI();await holdCI;await route.fulfill({response})
 },{times:1})
 await page.locator('#fleetRefresh').click()
 await seenCI
 await page.locator('#tab-frog').click()
 const ciResponse=page.waitForResponse(r=>r.url().endsWith('/api/v1/ci-snapshot'))
 releaseCI()
 await ciResponse
 await page.locator('#tab-services').click()
 assert.equal(await fleet.innerText(),'')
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
 await page.locator('#tab-workspace').waitFor({state:'hidden'})
 assert.equal(await page.evaluate(()=>document.querySelector('#workspaceShell').shadowRoot?.childNodes.length??0),0)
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
 assert.equal(await page.locator('#fleetReports').innerText(),'')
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
