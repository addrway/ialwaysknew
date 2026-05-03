let instances={};
export function drawBar(id,labels,data,label){
  const ctx=document.getElementById(id); if(!ctx) return;
  if(instances[id]) instances[id].destroy();
  instances[id]=new Chart(ctx,{type:'bar',data:{labels,datasets:[{label,data}]},options:{responsive:true,plugins:{legend:{labels:{color:'#d9f6ff'}}},scales:{x:{ticks:{color:'#9ec'}},y:{ticks:{color:'#9ec'}}}}});
}
