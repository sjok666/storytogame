// 浏览器级语言与布局回归：使用系统浏览器和原生调试协议，无需新增依赖。
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve, join } from 'node:path';
const base = process.argv[2] || 'http://127.0.0.1:3137';
const browser = process.env.CASEFILE_BROWSER || ['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
assert.ok(browser, 'Set CASEFILE_BROWSER to an installed Chromium browser');
await mkdir(resolve('.work'),{recursive:true});
const profile = await mkdtemp(resolve('.work/browser-'));
const processHandle = spawn(browser, ['--headless=new','--disable-gpu',...(process.env.CASEFILE_BROWSER_NO_SANDBOX === '1' ? ['--no-sandbox'] : []),'--no-first-run','--no-default-browser-check','--remote-debugging-port=0',`--user-data-dir=${profile}`,'about:blank'], {windowsHide:true,stdio:['ignore','ignore','pipe']});
processHandle.stderr.on('data',()=>{});

const pause = ms => new Promise(r=>setTimeout(r,ms));
let socket;
try {
  let port;
  for(let i=0;i<150;i++){try{port=Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]);break;}catch{await pause(100);}}
  assert.ok(port,'Headless browser started');
  const version=await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
  socket=new WebSocket(version.webSocketDebuggerUrl);await new Promise((r,j)=>{socket.onopen=r;socket.onerror=j;});
  let nextId=0;const pending=new Map();
  socket.onclose=()=>{for(const p of pending.values())p.reject(new Error('Browser connection closed'));pending.clear();};
  socket.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);if(m.error)p.reject(new Error(m.error.message));else p.resolve(m.result);}};
  function call(method,params={},sessionId){return new Promise((resolve,reject)=>{const id=++nextId;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params,sessionId}));});}
  const {targetId}=await call('Target.createTarget',{url:'about:blank'});
  const {sessionId}=await call('Target.attachToTarget',{targetId,flatten:true});
  const command=(m,p)=>call(m,p,sessionId);
  const evaluate=async expression=>{const r=await command('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.text);return r.result.value;};
  await command('Page.enable');
  const failures=[];
  const routes=['play.html','characters.html','scenes.html','relations.html','knowledge-graph.html','themes.html','objects.html'];
  for(const width of [1440,390]){
    await command('Emulation.setDeviceMetricsOverride',{width,height:960,deviceScaleFactor:1,mobile:width===390});
    for(const locale of ['en','zh']){
      await command('Network.setCookie',{url:base,name:'casefile-lang',value:locale,path:'/'});
      for(const slug of ['speckled-band','lamplighter','canterville']){
        for(const route of routes){
          await command('Page.navigate',{url:`${base}/${route}?case=${slug}`});
          for(let i=0;i<100;i++){if(await evaluate(`document.readyState==='complete' && !!window.Casefile && !!document.querySelector('.language-toggle') && !document.documentElement.classList.contains('case-loading') && ((document.querySelector('#content')?.firstElementChild?.tagName !== 'P') || !document.querySelector('#content'))`))break;await pause(100);}
          await pause(80);
          console.log(width,locale,slug,route);
          const inspect = () => evaluate(`(()=>{
            const protectedValues=new Set();function collect(v){if(typeof v==='string')protectedValues.add(v.trim());else if(Array.isArray(v))v.forEach(collect);else if(v&&typeof v==='object')Object.values(v).forEach(collect);}collect(window.__CASE__);
            const texts=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode,p=n.parentElement,t=n.nodeValue.trim();if(!t||!p||p.closest('script,style,.language-toggle,[data-case-content]')||!p.getClientRects().length||protectedValues.has(t)||window.Casefile.isContent(t))continue;texts.push(t);}
            return {lang:document.documentElement.lang,width:document.documentElement.scrollWidth,viewport:innerWidth,texts,caseTitle:window.__CASE__?.meta.title,buttons:[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length).map(b=>b.textContent.trim())};})()`);
          const result=await inspect();
          assert.equal(result.lang,locale==='zh'?'zh-CN':'en');
          if(result.width>width+2)failures.push(`${width} ${locale} ${slug}/${route}: overflow ${result.width}`);
          // 案件内容可包含人名和原文；此处只验证界面控件与导航标题。
          const leaks=result.texts.filter(t=>locale==='en'?/[\u3400-\u9fff]/.test(t):/[A-Za-z]{3}/.test(t.replace(/\b(?:TXT|PDF|OCR)\b/g,''))&&!/^L\d|^C\d|^\d/.test(t));
          if(leaks.length)failures.push(`${width} ${locale} ${slug}/${route}: ${JSON.stringify(leaks)}`);
          if(route==='play.html'){
            assert.ok(result.caseTitle,`${slug} loaded`);
            assert.equal(/[\u3400-\u9fff]/.test(result.caseTitle),locale==='zh',`${slug} case content locale`);
          }
          if(route==='play.html'){
            await evaluate(`document.querySelector('#intro-go').click()`);
            await pause(80);
            const active=await inspect();
            const activeLeaks=active.texts.filter(t=>locale==='en'?/[\u3400-\u9fff]/.test(t):/[A-Za-z]{3}/.test(t.replace(/\b(?:TXT|PDF|OCR)\b/g,''))&&!/^L\d|^C\d|^\d/.test(t));
            if(activeLeaks.length)failures.push(`${width} ${locale} ${slug}/active: ${JSON.stringify(activeLeaks)}`);
            if(active.width>width+2)failures.push(`${width} ${locale} ${slug}/active: overflow ${active.width}`);
            if(slug==='speckled-band'){
              const shot=await command('Page.captureScreenshot',{format:'png'});await writeFile(resolve(`.work/active-${locale}-${width}.png`),Buffer.from(shot.data,'base64'));
            }
          }
          if(slug==='speckled-band'&&route==='play.html'){
            const shot=await command('Page.captureScreenshot',{format:'png'});await writeFile(resolve(`.work/play-${locale}-${width}.png`),Buffer.from(shot.data,'base64'));
          }
        }
      }
    }
  }
  // 首页在真实免费资料库上执行章节选择，并用本地响应验证预览到播放器的完整客户端链路。
  for(const width of [1440,390]){
    await command('Emulation.setDeviceMetricsOverride',{width,height:960,deviceScaleFactor:1,mobile:width===390});
    for(const locale of ['en','zh']){
      await command('Network.setCookie',{url:base,name:'casefile-lang',value:locale,path:'/'});
      await command('Page.navigate',{url:base+'/'});
      for(let i=0;i<100;i++){if(await evaluate(`!!document.querySelector('[data-work]') && document.querySelectorAll('#case-grid .case').length===3`))break;await pause(100);}
      const homepage=await evaluate(`(()=>{const nodes=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,p=n.parentElement,t=n.nodeValue.trim();if(t&&p.getClientRects().length&&!p.closest('script,style,.language-toggle,[data-case-content]')&&!Casefile.isContent(t))nodes.push(t);}return {texts:nodes,width:document.documentElement.scrollWidth};})()`);
      const mixed=homepage.texts.filter(t=>locale==='en'?/[\u3400-\u9fff]/.test(t):/[A-Za-z]{3}/.test(t.replace(/\b(?:TXT|PDF|OCR)\b/g,''))&&!/^L\d|^C\d|^\d/.test(t));
      if(mixed.length)failures.push(`${width} ${locale} home: ${JSON.stringify(mixed)}`);
      if(homepage.width>width+2)failures.push(`${width} ${locale} home overflow ${homepage.width}`);
      const homeShot=await command('Page.captureScreenshot',{format:'png'});await writeFile(resolve(`.work/home-${locale}-${width}.png`),Buffer.from(homeShot.data,'base64'));
      await evaluate(`(()=>{const original=window.fetch;window.fetch=(url,options)=>{
        if(String(url)==='/api/generate/preview')return Promise.resolve(new Response(JSON.stringify({ok:true,suitable:true,isMystery:true,confidence:0.9,estimate:{characters:3,scenes:3,minutes:10}}),{status:200}));
        if(String(url)==='/api/generate'){sessionStorage.setItem('casefile-test-request',options.body);return Promise.resolve(new Response(JSON.stringify({ok:true,slug:'speckled-band',play:'play.html?case=speckled-band'}),{status:201}));}
        return original(url,options);};document.querySelector('[data-work]').click();})()`);
      for(let i=0;i<100;i++){if(await evaluate(`!!document.querySelector('.source-sections select')`))break;await pause(100);}
      assert.ok(await evaluate(`document.querySelectorAll('.source-sections option').length>0`),'Source exposes real sections');
      await evaluate(`document.querySelector('.source-sections button').click()`);
      for(let i=0;i<100;i++){if(await evaluate(`!!document.querySelector('#auth-ok')`))break;await pause(100);}
      assert.ok(await evaluate(`document.querySelector('.source-preview')?.textContent.length>200`),'Preview contains the actual source');
      const previewChrome=await evaluate(`(()=>{const texts=[],w=document.createTreeWalker(document.querySelector('#preview-body'),NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,t=n.nodeValue.trim();if(t&&!n.parentElement.closest('[data-case-content]'))texts.push(t);}return texts;})()`);
      const previewLeaks=previewChrome.filter(t=>locale==='en'?/[\u3400-\u9fff]/.test(t):/[A-Za-z]{3}/.test(t.replace(/\b(?:TXT|PDF|OCR|AI)\b/g,'')));
      if(previewLeaks.length)failures.push(`${width} ${locale} preview: ${JSON.stringify(previewLeaks)}`);
      await evaluate(`document.querySelector('#auth-ok').click();document.querySelector('#gen-start').click()`);
      for(let i=0;i<100;i++){if(await evaluate(`location.pathname==='/play.html' && !!window.__CASE__`))break;await pause(100);}
      const generated=await evaluate(`JSON.parse(sessionStorage.getItem('casefile-test-request'))`);
      assert.ok(generated.text.length>200 && generated.source && generated.slug.startsWith('story-'),'Generate receives selected source and attribution');
      assert.ok(await evaluate(`location.pathname==='/play.html'`),'Generation opens the archive player');
      console.log(width,locale,'home source -> section -> preview -> generate -> player passed');
      for(const path of ['/create','/play/demo-night-bus']){
        await command('Page.navigate',{url:base+path});
        for(let i=0;i<100;i++){if(await evaluate(`document.readyState==='complete' && !!document.querySelector('[aria-pressed]')`))break;await pause(100);}
        const chrome=await evaluate(`({lang:document.documentElement.lang,width:document.documentElement.scrollWidth,text:[...document.querySelectorAll('body>header a,body>footer')].map(el=>el.textContent).join(' ')})`);
        assert.equal(chrome.lang,locale==='zh'?'zh-CN':'en');
        assert.ok(locale==='en'?!/[\u3400-\u9fff]/.test(chrome.text):!/[A-Za-z]{3}/.test(chrome.text),'Next chrome follows shared cookie');
        assert.ok(chrome.width<=width+2,'Next page fits viewport');
      }
    }
  }
  // 浏览器为中文时仍默认英文；切换按钮将显式偏好同步到另一套页面。
  await command('Network.deleteCookies',{name:'casefile-lang',url:base});
  await evaluate(`localStorage.removeItem('casefile-lang')`);
  await command('Emulation.setLocaleOverride',{locale:'zh-CN'});
  await command('Page.navigate',{url:base+'/'});
  for(let i=0;i<100;i++){if(await evaluate(`!!document.querySelector('.language-toggle')`))break;await pause(100);}
  assert.equal(await evaluate(`document.documentElement.lang`),'en','Browser language does not override English default');
  await evaluate(`document.querySelectorAll('.language-toggle button')[1].click()`);
  for(let i=0;i<100;i++){if(await evaluate(`document.documentElement.lang==='zh-CN'`))break;await pause(100);}
  assert.equal(await evaluate(`localStorage.getItem('casefile-lang')`),'zh','Toggle persists explicit preference');
  await command('Page.navigate',{url:base+'/create'});
  for(let i=0;i<100;i++){if(await evaluate(`document.readyState==='complete'`))break;await pause(100);}
  assert.equal(await evaluate(`document.documentElement.lang`),'zh-CN','Archive preference reaches Next');
  await writeFile(resolve('.work/i18n-results.json'),JSON.stringify(failures,null,2));
  assert.deepEqual(failures,[], 'No mixed-language UI or horizontal overflow');
  console.log('84 page/locale/viewport combinations passed; six featured locale loads verified.');
} finally {
  if(socket?.readyState===WebSocket.OPEN){socket.send(JSON.stringify({id:99999,method:'Browser.close'}));socket.close();}
  processHandle.kill();
  // 测试浏览器只使用本次创建的临时目录；关闭后回收目录。
  await pause(300);await rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200}).catch(()=>{});
}



