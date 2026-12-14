const fs=require('fs'),vm=require('vm'),assert=require('assert');
class E{
 constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.events={};this.style={};this.dataset={};this.className='';}
 appendChild(e){this.children.push(e);e.parent=this;return e}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]}
 addEventListener(k,f){(this.events[k]??=[]).push(f)}
 emit(k,e={}){for(const f of this.events[k]||[])f(e)}
 setPointerCapture(){}
 remove(){this.parent.children=this.parent.children.filter(x=>x!==this)}
 set textContent(v){this.children=[];this._text=v} get textContent(){return this._text}
 set innerHTML(v){this.children=[]} get innerHTML(){return JSON.stringify(this.children)}
 querySelector(s){return this.querySelectorAll(s)[0]||null}
 querySelectorAll(s){return this.children.flatMap(c=>[...(s==='[data-widget]'?c.dataset.widget:s.startsWith('.')?c.className.split(' ').includes(s.slice(1)):c.tag===s)?[c]:[],...c.querySelectorAll(s)])}
}
const doc=new E('document');doc.createElement=t=>new E(t);doc.createElementNS=(n,t)=>new E(t);
const root=doc.appendChild(new E('div'));root.id='axes3d';root.dataset.widget='axes-3d';
const fallback=root.appendChild(new E('p'));fallback.className='widget-fallback';
const context={document:doc,console,window:{},Math,Number,isFinite};vm.createContext(context);
const dir=require('path').join(__dirname,'assets/');for(const f of ['plot.js','components.js','axes.js'])vm.runInContext(fs.readFileSync(dir+f,'utf8'),context,{filename:f});
context.RVD=context.window.RVD;vm.runInContext(fs.readFileSync(dir+'standalone.js','utf8'),context);
assert(!root.querySelector('.widget-fallback'));const svg=root.querySelector('svg');assert(svg);
const ranges=root.querySelectorAll('input');assert.equal(ranges.length,3);
const shapes=()=>JSON.stringify(svg.querySelectorAll('polygon').map(e=>e.attrs));
for(let i=0;i<3;i++){let before=shapes();ranges[i].value=[15,12,35][i];ranges[i].emit('input');assert.notEqual(shapes(),before)}
const buttons=root.querySelectorAll('button');let before=shapes();buttons.find(b=>b.textContent==='ISO 8855').emit('click');assert.equal(shapes(),before);assert.equal(+ranges[1].value,-12);assert.equal(+ranges[2].value,-35);
buttons.find(b=>b.textContent==='SAE (RCVD)').emit('click');assert.equal(shapes(),before);
svg.emit('pointerdown',{clientX:100,clientY:100,pointerId:1});svg.emit('pointermove',{clientX:150,clientY:120});assert.notEqual(shapes(),before);svg.emit('pointerup');before=shapes();svg.emit('pointermove',{clientX:200,clientY:140});assert.equal(shapes(),before);
buttons.find(b=>b.textContent==='Reset').emit('click');assert.deepEqual(ranges.map(e=>+e.value),[0,0,0]);
assert(!shapes().includes('NaN'));
console.log('PASS: mount, SVG creation, all three rotations, SAE/ISO physical pose invariance and sign changes, drag orbit, pointer release, reset.');


