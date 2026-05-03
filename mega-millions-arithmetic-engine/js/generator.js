export function generateSets(draws,weights={delta:1,echo:1,sum:1}){
  const freq={};draws.forEach(d=>[d.n1,d.n2,d.n3,d.n4,d.n5].forEach(n=>freq[n]=(freq[n]||0)+1));
  const pool=Object.keys(freq).map(Number).sort((a,b)=>(freq[b]-freq[a])*weights.echo + (Math.random()-0.5));
  const setA=[...new Set(pool.slice(0,5))].sort((a,b)=>a-b);
  let setB=pool.filter(n=>!setA.includes(n)).slice(0,5);
  if(setB.length<5){for(let i=1;i<=70&&setB.length<5;i++) if(!setA.includes(i)&&!setB.includes(i)) setB.push(i);}
  setB=setB.sort((a,b)=>a-b);
  const megaA=1+Math.floor(Math.random()*25), megaB=1+Math.floor(Math.random()*25);
  return [{white:setA,mega:megaA},{white:setB,mega:megaB}];
}
export function setsToCsv(sets){return 'set,n1,n2,n3,n4,n5,mega\n'+sets.map((s,i)=>`${i+1},${s.white.join(',')},${s.mega}`).join('\n')}
