export const RAW_CSV = `date,n1,n2,n3,n4,n5,mega
2026-04-28,12,23,34,45,60,14
2026-04-24,5,11,22,33,69,7
2026-04-21,8,17,29,41,58,19
2026-04-18,1,14,27,42,70,25
2026-04-14,10,19,31,44,66,13
2026-04-10,3,16,24,39,55,9
2026-04-07,7,21,30,48,61,2
2026-04-03,6,13,28,47,68,21`;

export const parseCsvText = (text)=>text.trim().split(/\r?\n/).slice(1).map((r,i)=>{
  const [date,n1,n2,n3,n4,n5,mega]=r.split(',');
  return {row:i+2,date,n1:+n1,n2:+n2,n3:+n3,n4:+n4,n5:+n5,mega:+mega};
});
