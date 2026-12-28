const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
async function check(){
 const browser=await chromium.launch({channel:'msedge'})
 try {
 const page=await browser.newPage()
 await page.goto(require('node:url').pathToFileURL(process.cwd()+'/index.html').href)
 assert.equal(await page.locator('#education article').count(),3)
 assert.equal(await page.locator('details').count(),10)
 await page.locator('#motion').click({timeout:8000})
 await page.setViewportSize({width:360,height:820})
 await page.locator('summary').last().click()
 assert.equal(await page.locator('details[open]').count(),1)
 assert.equal(await page.evaluate(()=>document.body.scrollWidth),360)
 console.log('Checks passed')
 }finally{await browser.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})
