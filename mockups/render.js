const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file:///home/user/project/mockups/build.html');await p.waitForTimeout(800);
await p.pdf({path:'/home/user/project/mockups/HiiiSage-mockups.pdf',width:'1280px',height:'720px',printBackground:true});
await p.setViewportSize({width:1280,height:720});await p.screenshot({path:'/tmp/claude-0/s/710673803436/scratchpad/prev.png',fullPage:true});await b.close()})()
