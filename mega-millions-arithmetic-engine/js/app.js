import {RAW_CSV, parseCsvText} from './data.js';
import {validateRow, analyze, toCsv} from './analysis.js';
import {drawBar} from './charts.js';
import {generateSets, setsToCsv} from './generator.js';

const tabs=['Overview','Position Deltas','Echo Numbers','Sum Drift','Mega Chain','Carry Residue','Generate Sets','Raw Data','Upload Data'];
let draws=loadData(); let generated=JSON.parse(localStorage.getItem('generatedSets')||'[]');

function loadData(){const s=localStorage.getItem('cleanedData'); return parseCsvText(s||RAW_CSV);}
function save(name,obj){localStorage.setItem(name,typeof obj==='string'?obj:JSON.stringify(obj));}
function download(name,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text]));a.download=name;a.click();}
function renderTabs(){const t=document.getElementById('tabs'); t.innerHTML=tabs.map((x,i)=>`<button class="tab ${i===0?'active':''}" data-i="${i}">${x}</button>`).join(''); t.onclick=e=>{if(e.target.dataset.i){document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');render(+e.target.dataset.i);}}}
function render(i=0){const c=document.getElementById('content'); const a=analyze(draws);
  if(i===0)c.innerHTML=`<div class='card'>Draws: ${draws.length}</div><div class='card'><button id='exportJson'>Export analysis summary JSON</button></div>`;
  if(i===1)c.innerHTML=`<div class='card'><canvas id='c1'></canvas></div>`;
  if(i===2)c.innerHTML=`<div class='card'><canvas id='c2'></canvas></div>`;
  if(i===3)c.innerHTML=`<div class='card'><canvas id='c3'></canvas></div>`;
  if(i===4)c.innerHTML=`<div class='card'><canvas id='c4'></canvas></div>`;
  if(i===5)c.innerHTML=`<div class='card'><canvas id='c5'></canvas></div>`;
  if(i===6)c.innerHTML=`<div class='card'><button id='gen'>Generate 2 Sets</button><button id='exportSets'>Export generated sets CSV</button><pre id='sets'></pre></div>`;
  if(i===7)c.innerHTML=`<div class='card'><button id='exportCsv'>Export cleaned CSV</button><pre>${toCsv(draws)}</pre></div>`;
  if(i===8)c.innerHTML=uploadHtml();
  if(i===1)drawBar('c1',a.deltas.map((_,j)=>j+1),a.deltas,'Inter-draw delta');
  if(i===2)drawBar('c2',Object.keys(a.echo),Object.values(a.echo),'Echo counts');
  if(i===3)drawBar('c3',a.sums.map((_,j)=>j+1),a.sums,'Sum drift');
  if(i===4)drawBar('c4',Object.keys(a.chain),Object.values(a.chain),'Mega chain');
  if(i===5)drawBar('c5',Object.keys(a.carry),Object.values(a.carry),'Carry residue');
  if(i===6){document.getElementById('gen').onclick=()=>{const weights=JSON.parse(localStorage.getItem('weights')||'{"delta":1,"echo":1,"sum":1}');generated=generateSets(draws,weights);save('generatedSets',generated);document.getElementById('sets').textContent=JSON.stringify(generated,null,2)}; document.getElementById('exportSets').onclick=()=>download('generated_sets.csv',setsToCsv(generated));}
  if(i===7)document.getElementById('exportCsv').onclick=()=>download('cleaned.csv',toCsv(draws));
  if(i===0)document.getElementById('exportJson').onclick=()=>download('analysis_summary.json',JSON.stringify(a,null,2));
  if(i===8)wireUpload();
}
function uploadHtml(){return `<div class='card'><div id='dz' class='dropzone'>Drop CSV/XLSX/XLS/PDF here</div><input id='file' type='file' accept='.csv,.xlsx,.xls,.pdf'/><div id='report'></div><button id='confirm'>Confirm & Analyze</button><button id='download'>Download cleaned CSV</button><pre id='preview'></pre></div>`}
async function parseFile(file){const ext=file.name.split('.').pop().toLowerCase(); if(ext==='csv') return parseCsvText(await file.text());
 if(ext==='xlsx'||ext==='xls'){const wb=XLSX.read(await file.arrayBuffer());const ws=wb.Sheets[wb.SheetNames[0]];const rows=XLSX.utils.sheet_to_json(ws,{header:1}); return rows.slice(1).map((r,i)=>({row:i+2,date:r[0],n1:+r[1],n2:+r[2],n3:+r[3],n4:+r[4],n5:+r[5],mega:+r[6]}));}
 if(ext==='pdf'){const pdfjsLib=await import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs'); const pdf=await pdfjsLib.getDocument(URL.createObjectURL(file)).promise; let lines=[]; for(let p=1;p<=pdf.numPages;p++){const page=await pdf.getPage(p);const txt=await page.getTextContent();lines.push(txt.items.map(i=>i.str).join(' '));}
 return lines.flatMap((line,ix)=>{const m=line.match(/(\d{1,4}[-\/]\d{1,2}[-\/]\d{1,2}).*?(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/); return m?[{row:ix+1,date:m[1],n1:+m[2],n2:+m[3],n3:+m[4],n4:+m[5],n5:+m[6],mega:+m[7]}]:[]});}
 throw new Error('Unsupported file type');}
function wireUpload(){let cleaned=[]; let invalid=[];
 const handle=async(file)=>{try{const rows=await parseFile(file); cleaned=[]; invalid=[]; rows.forEach(r=>{const errs=validateRow(r); if(errs.length) invalid.push({row:r.row,reason:errs.join('; '),raw:r}); else cleaned.push(r)});
 document.getElementById('preview').textContent=cleaned.slice(0,20).map(r=>JSON.stringify(r)).join('\n');
 document.getElementById('report').innerHTML=`<p>Valid: ${cleaned.length} | Invalid: ${invalid.length}</p><div class='error'>${invalid.map(x=>`Row ${x.row}: ${x.reason}`).join('<br>')}</div>`;
 }catch(e){document.getElementById('report').innerHTML=`<p class='error'>${e.message}</p>`;}}
 const dz=document.getElementById('dz'); dz.ondragover=e=>{e.preventDefault();dz.classList.add('drag')}; dz.ondragleave=()=>dz.classList.remove('drag'); dz.ondrop=e=>{e.preventDefault();dz.classList.remove('drag'); handle(e.dataTransfer.files[0])};
 document.getElementById('file').onchange=e=>handle(e.target.files[0]);
 document.getElementById('confirm').onclick=()=>{if(!cleaned.length) return alert('No valid rows to confirm'); draws=cleaned; save('cleanedData',toCsv(cleaned)); render(0)};
 document.getElementById('download').onclick=()=>download('cleaned.csv',toCsv(cleaned));
}
renderTabs(); render(0);
