import {calculate,keys,scales} from './theory.mjs?v=3';
const $=id=>document.getElementById(id);
const key=$('key'),mode=$('mode');
keys.forEach(k=>key.add(new Option(k,k)));
Object.keys(scales).forEach((m,i)=>mode.add(new Option(['メジャー','ナチュラルマイナー','ハーモニックマイナー'][i],m)));
try{const saved=localStorage.getItem('key');if(keys.includes(saved)) key.value=saved}catch{}
let seventh=false,copyText='';
function render(){
 const chords=calculate(key.value,mode.value,seventh);
 $('title').textContent=key.value+' '+mode.value;
 $('notes').innerHTML=chords.map(c=>'<span>'+c.note+'</span>').join('');
 $('rows').innerHTML=chords.map(c=>'<div class="row"><span class="degree">'+c.degree+'</span><strong>'+c.chord+'</strong><span class="fn '+c.fn+'">'+({T:'T · トニック',SD:'SD · サブドミナント',D:'D · ドミナント'}[c.fn])+'</span></div>').join('');
 copyText=$('title').textContent+'\n'+chords.map(c=>[c.degree,c.chord,c.fn].join('  ')).join('\n');
 $('tri').setAttribute('aria-pressed',!seventh);$('sev').setAttribute('aria-pressed',seventh);$('status').textContent='';
}
key.onchange=()=>{try{localStorage.setItem('key',key.value)}catch{}render()};mode.onchange=render;
$('tri').onclick=()=>{seventh=false;render()};$('sev').onclick=()=>{seventh=true;render()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(copyText);$('status').textContent='コピーしました'}catch{prompt('コード一覧を選択してコピー',copyText)}};
const pen=document.querySelector('canvas').getContext('2d');pen.strokeStyle='#a5be87';
for(let r=10;r<120;r+=5){pen.beginPath();pen.ellipse(120,120,r,r*.85,r/110,0,Math.PI*2);pen.stroke()}
render();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js');
