export function validateRow(r){
  const errs=[]; const d=new Date(r.date);
  if(Number.isNaN(d.getTime())) errs.push('Invalid date');
  const whites=[r.n1,r.n2,r.n3,r.n4,r.n5];
  whites.forEach((n,i)=>{if(!(n>=1&&n<=70)) errs.push(`n${i+1} out of range`)});
  if(!(r.mega>=1&&r.mega<=25)) errs.push('mega out of range');
  if(new Set(whites).size!==5) errs.push('duplicate white balls');
  if(whites.join(',')!==[...whites].sort((a,b)=>a-b).join(',')) errs.push('white balls not sorted');
  return errs;
}
export function analyze(draws){
  const deltas=[]; const echo={}; const sums=[]; const chain={}; const carry={};
  for(let i=1;i<draws.length;i++) deltas.push(Math.abs(draws[i-1].mega-draws[i].mega));
  draws.forEach(d=>{[d.n1,d.n2,d.n3,d.n4,d.n5,d.mega].forEach(n=>echo[n]=(echo[n]||0)+1);sums.push(d.n1+d.n2+d.n3+d.n4+d.n5+d.mega);chain[d.mega]=(chain[d.mega]||0)+1;carry[(d.n5+d.mega)%10]=(carry[(d.n5+d.mega)%10]||0)+1;});
  return {deltas,echo,sums,chain,carry};
}
export function toCsv(rows){return ['date,n1,n2,n3,n4,n5,mega',...rows.map(r=>[r.date,r.n1,r.n2,r.n3,r.n4,r.n5,r.mega].join(','))].join('\n')}
