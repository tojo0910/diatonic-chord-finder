export const keys='C C♯ D♭ D D♯ E♭ E F F♯ G♭ G G♯ A♭ A A♯ B♭ B'.split(' ');
export const scales={Major:[0,2,4,5,7,9,11],'Natural Minor':[0,2,3,5,7,8,10],'Harmonic Minor':[0,2,3,5,7,8,11]};
const letters='CDEFGAB', natural=[0,2,4,5,7,9,11];
const simpleNotes='C C♯ D D♯ E F F♯ G G♯ A A♯ B'.split(' ');
const qualities={'4,7':['','maj7','7'],'3,7':['m','m(maj7)','m7'],'3,6':['dim','','m7♭5'],'4,8':['aug','aug(maj7)']};
export function calculate(key,mode,seventh){
 const start=letters.indexOf(key[0]), root=natural[start]+(key[1]==='♯'?1:key[1]==='♭'?-1:0), scale=scales[mode];
 const pitch=i=>scale[i%7]+12*Math.floor(i/7);
 return scale.map((n,i)=>{
  const letter=(start+i)%7, delta=(root+n-natural[letter]+18)%12-6;
  const note=Math.abs(delta)>1
   ? simpleNotes[(root+n+12)%12]
   : letters[letter]+({'-1':'♭',0:'',1:'♯'}[delta]);
  const third=pitch(i+2)-n,fifth=pitch(i+4)-n,last=pitch(i+6)-n;
  const quality=qualities[[third,fifth]];
  const suffix=seventh?(last===9?'dim7':quality[last===11?1:2]):quality[0];
  const roman=['I','II','III','IV','V','VI','VII'][i];
  return {note,chord:note+suffix,degree:(third===3?roman.toLowerCase():roman)+(fifth===6?(seventh&&last===10?'ø':'°'):fifth===8?'+':'')+(seventh?'7':''),fn:['T','SD','T','SD','D',mode==='Major'?'T':'SD','D'][i]};
 });
}
