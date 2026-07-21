#!/usr/bin/env node
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const target=process.argv[2];
if(!target){
  console.error('Usage: validate_deck.mjs <deck.html>');
  process.exit(2);
}
const file=path.resolve(target);
if(!fs.existsSync(file)){
  console.error(`File not found: ${file}`);
  process.exit(2);
}

function loadPlaywright(){
  const roots=[
    process.env.CODEX_NODE_MODULES,
    path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules'),
    path.join(process.cwd(),'node_modules')
  ].filter(Boolean);
  for(const root of roots){
    try{return createRequire(path.join(root,'package.json'))('playwright')}
    catch{}
  }
  throw new Error('Playwright not found. Load workspace dependencies and set CODEX_NODE_MODULES to the bundled node_modules path.');
}

function browserLaunchOptions(){
  const candidates=[
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium'
  ].filter(Boolean);
  const executablePath=candidates.find(p=>fs.existsSync(p));
  return executablePath?{headless:true,executablePath}:{headless:true};
}

const source=fs.readFileSync(file,'utf8');
const failures=[];
const passes=[];
const fail=msg=>failures.push(msg);
const pass=msg=>passes.push(msg);

if(/scale\s*\(\s*calc\s*\(/i.test(source))fail('forbidden invalid scaling pattern: scale(calc(...))');
else pass('no invalid CSS scale(calc(...)) pattern');
if(/<(?:script|img|link)[^>]+(?:src|href)=["']https?:\/\//i.test(source))fail('external network asset found; deck must remain offline-capable');
else pass('no external network assets');
if(!/Math\.min\s*\(\s*innerWidth\s*\/\s*1920\s*,\s*innerHeight\s*\/\s*1080\s*\)/.test(source))fail('required width-and-height scaling formula not found');
else pass('fixed-stage scaling formula present');
if(!/closest\([^)]*input[^)]*textarea[^)]*contenteditable/i.test(source))fail('keyboard handler input guard not found');
else pass('keyboard input guard present');

let browser;
let server;
try{
  const { chromium }=loadPlaywright();
  server=http.createServer((req,res)=>{
    res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});
    res.end(source);
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});
  const address=server.address();
  browser=await chromium.launch(browserLaunchOptions());
  const page=await browser.newPage();
  const consoleErrors=[];
  page.on('pageerror',e=>consoleErrors.push(`pageerror: ${e.message}`));
  page.on('console',m=>{if(m.type()==='error')consoleErrors.push(`console: ${m.text()}`)});
  await page.goto(`http://127.0.0.1:${address.port}/`,{waitUntil:'load'});

  const sizes=[[1280,720],[1422,800],[1920,1080],[2133,1200]];
  for(const [width,height] of sizes){
    await page.setViewportSize({width,height});
    await page.evaluate(()=>window.deck?.scale());
    const state=await page.evaluate(()=>{
      const stage=document.querySelector('[data-deck-stage],.deck-stage,.stage');
      if(!stage)return {missing:true};
      const r=stage.getBoundingClientRect();
      return {missing:false,rect:[r.left,r.top,r.right,r.bottom,r.width,r.height],viewport:[innerWidth,innerHeight],active:document.querySelectorAll('.slide.active').length,scroll:[document.documentElement.scrollWidth,document.documentElement.scrollHeight]};
    });
    if(state.missing){fail('deck stage not found');break}
    const [left,top,right,bottom]=state.rect;
    const centered=Math.abs(left-(width-right))<=3&&Math.abs(top-(height-bottom))<=3;
    const fits=left>=-2&&top>=-2&&right<=width+2&&bottom<=height+2;
    if(!fits||!centered)fail(`viewport ${width}x${height}: stage must fit and remain centered; rect=${state.rect.map(x=>Math.round(x)).join(',')}`);
    if(state.active!==1)fail(`viewport ${width}x${height}: expected exactly one active slide, found ${state.active}`);
  }
  if(!failures.some(x=>x.startsWith('viewport')))pass('stage fits and centers at four viewport sizes');

  await page.setViewportSize({width:1920,height:1080});
  const count=await page.locator('.slide').count();
  if(count<1)fail('no slides rendered');
  else pass(`${count} slides rendered`);
  const hasDeckApi=await page.evaluate(()=>typeof window.deck?.show==='function'&&typeof window.deck?.scale==='function');
  if(!hasDeckApi)fail('required window.deck runtime API is missing; start from the bundled template');

  if(hasDeckApi)for(let i=0;i<count;i++){
    await page.evaluate(index=>window.deck?.show(index,false),i);
    const result=await page.evaluate(()=>{
      const slide=document.querySelector('.slide.active');
      const board=slide?.querySelector('.board');
      if(!slide||!board)return {missing:true,problems:[]};
      const problems=[];
      if(board.scrollWidth>board.clientWidth+5||board.scrollHeight>board.clientHeight+35)problems.push('board overflow');
      const selectors='.content,.title,.hero-title,.hero-sub,.divider-word,.divider-sub,.rule-statement,.rule-examples,.outline-grid,.contrast-grid,.pill-list,.q-stem,.choices,.choice,.analysis,.summary-grid';
      slide.querySelectorAll(selectors).forEach(el=>{
        if(el.scrollWidth>el.clientWidth+8||el.scrollHeight>el.clientHeight+8)problems.push(`${el.className||el.tagName} overflow`);
      });
      return {missing:false,problems};
    });
    if(result.missing)fail(`slide ${i+1}: active slide or board missing`);
    if(result.problems.length)fail(`slide ${i+1}: ${[...new Set(result.problems)].join(', ')}`);
  }
  if(hasDeckApi&&!failures.some(x=>/^slide \d+:/.test(x)))pass('all slides pass overflow checks');

  const questions=await page.locator('.slide.question').count();
  if(hasDeckApi)for(let q=0;q<questions;q++){
    const meta=await page.locator('.slide.question').nth(q).evaluate((el)=>({index:+el.dataset.index,answer:el.dataset.answer,choices:[...el.querySelectorAll('.choice')].map(x=>x.dataset.key),stem:el.querySelector('.q-stem')?.textContent.trim(),explanation:el.querySelector('.explain')?.textContent.trim()}));
    if(!meta.stem||!meta.explanation)fail(`question ${q+1}: stem or explanation is empty`);
    if(meta.choices.length<2||!meta.choices.includes(meta.answer))fail(`question ${q+1}: answer is missing from options`);
    await page.evaluate(index=>window.deck.show(index,false),meta.index);
    const correct=page.locator(`.slide.active .choice[data-key="${meta.answer}"]`);
    if(await correct.count()!==1){fail(`question ${q+1}: correct option is not unique`);continue}
    await correct.click();
    const step1=await page.evaluate(()=>({step:document.querySelector('.slide.active')?.dataset.step,marked:document.querySelectorAll('.slide.active .choice.correct').length}));
    await page.keyboard.press('ArrowRight');
    const step2=await page.evaluate(()=>({step:document.querySelector('.slide.active')?.dataset.step,opacity:+getComputedStyle(document.querySelector('.slide.active .explain')).opacity}));
    if(step1.step!=='1'||step1.marked!==1||step2.step!=='2'||step2.opacity<.9)fail(`question ${q+1}: two-step answer interaction failed`);
  }
  if(hasDeckApi&&questions&&!failures.some(x=>x.startsWith('question ')))pass(`${questions} question interactions pass`);

  if(hasDeckApi){
    await page.evaluate(()=>window.deck.show(0,false));
    await page.keyboard.press('g');
    const search=page.locator('#overviewSearch,.overview-search');
    if(await search.count()!==1)fail('overview search input not found');
    else{
      const before=await page.evaluate(()=>window.deck.i);
      await search.fill('alpha');
      await search.press('Space');
      await search.press('ArrowRight');
      const after=await page.evaluate(()=>({i:window.deck.i,value:document.activeElement?.value,open:document.querySelector('.overview')?.classList.contains('open')}));
      if(after.i!==before||after.value!=='alpha '||!after.open)fail('search input keys leak into deck navigation');
      else pass('overview search isolates Space and Arrow keys');
    }
  }

  if(consoleErrors.length)fail(consoleErrors.join(' | '));
  else pass('no console or page errors');
}catch(error){
  fail(`validator runtime error: ${error.message}`);
}finally{
  if(browser)await browser.close();
  if(server)await new Promise(resolve=>server.close(resolve));
}

for(const item of passes)console.log(`PASS: ${item}`);
for(const item of failures)console.error(`FAIL: ${item}`);
console.log(`SUMMARY: ${passes.length} passed, ${failures.length} failed`);
if(failures.length)process.exitCode=1;
