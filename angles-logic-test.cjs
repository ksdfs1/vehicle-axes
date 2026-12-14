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
const root=doc.appendChild(new E('div'));root.id='anglestop';root.dataset.widget='angles-top';
const fallback=root.appendChild(new E('p'));fallback.className='widget-fallback';
const context={document:doc,console,window:{},Math,Number,isFinite};vm.createContext(context);
const dir=require('path').join(__dirname,'assets/');for(const f of ['plot.js','components.js','axes.js'])vm.runInContext(fs.readFileSync(dir+f,'utf8'),context,{filename:f});
context.RVD=context.window.RVD;vm.runInContext(fs.readFileSync(dir+'standalone.js','utf8'),context);

assert(!root.querySelector('.widget-fallback'));
const svg=root.querySelector('svg');assert(svg);
const inputs=root.querySelectorAll('input');assert.equal(inputs.length,4);
const buttons=root.querySelectorAll('button');
const click=label=>{const b=buttons.find(e=>e.textContent===label);assert(b,label);b.emit('click')};
const vals=()=>inputs.map(e=>+e.value);
const snapshot=()=>JSON.stringify(svg.querySelectorAll('polygon').map(e=>e.attrs));
const readouts=()=>root.querySelectorAll('.readout__value').map(e=>e.textContent);
assert.deepEqual(vals(),[3,11.5,-0.5,25]);
assert(readouts().every(x=>typeof x==='string' && x.includes('1') || x.includes('2')));
const before=snapshot();click('ISO 8855');assert.deepEqual(vals(),[-3,-11.5,0.5,25]);assert.equal(snapshot(),before);
click('SAE (RCVD)');assert.deepEqual(vals(),[3,11.5,-0.5,25]);
click('Straight');assert.deepEqual(vals(),[0,0,0,25]);assert(readouts().every(x=>x.includes('0.0')));
click('Left turn');assert.deepEqual(vals(),[-3,-11.5,0.5,25]);
click('Drifting right');assert.deepEqual(vals(),[-6,20,-12,15]);
click('Right turn');const magnified=snapshot(),numbers=readouts();click('True size');assert.notEqual(snapshot(),magnified);assert.deepEqual(readouts(),numbers);click('Angles magnified');assert.equal(snapshot(),magnified);
for(let i=0;i<4;i++){const before=snapshot();inputs[i].value=[7,18,4,35][i];inputs[i].emit('input');assert.notEqual(snapshot(),before)}
assert(!snapshot().includes('NaN'));
console.log('PASS: mount, four sliders, SAE/ISO pose and sign changes, all four presets, true-size/magnified display with unchanged readouts.');
