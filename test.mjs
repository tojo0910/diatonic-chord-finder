import assert from 'node:assert/strict';
import {keys,scales,calculate} from './theory.mjs';
const offsets=[[2,2,1,2,2,2,1],[2,1,2,2,1,2,2],[2,1,2,2,1,3,1]];
const suffixes=[
 [['','m','m','','','m','dim'],['maj7','m7','m7','maj7','7','m7','m7♭5']],
 [['m','dim','','m','m','',''],['m7','m7♭5','maj7','m7','m7','maj7','7']],
 [['m','dim','aug','m','','','dim'],['m(maj7)','m7♭5','aug(maj7)','m7','7','maj7','dim7']]
];
function pitch(note){return {C:0,D:2,E:4,F:5,G:7,A:9,B:11}[note[0]]+(note.includes('♭')?-1:1)*(note.length-1)}
for(const key of keys)for(const [s,mode] of Object.keys(scales).entries())for(const seventh of [0,1]){
 const chords=calculate(key,mode,seventh);assert.equal(chords.length,7);assert.equal(chords[0].note,key);
 chords.forEach(({note,chord},i)=>{assert.match(note,/^[A-G][♯♭]?$/);assert.equal(chord,note+suffixes[s][seventh][i]);assert.equal((pitch(chords[(i+1)%7].note)-pitch(note)+24)%12,offsets[s][i])});
}
console.log('102 combinations passed');
