// Chart colors from LAM palette
const lamColors={dark:'#626B2F',mid:'#929E61',accent:'#AEBA7D',card:'#505630',gray:'#79744E',offwhite:'#DEDBCC'};
let chartsInit=false;

// Observer to init charts when Module 3 becomes visible
const obs=new MutationObserver(()=>{
const p3=document.getElementById('panel-3');
if(p3&&p3.classList.contains('active')&&!chartsInit){
chartsInit=true;
initCharts();
}
});
obs.observe(document.getElementById('panel-3'),{attributes:true,attributeFilter:['class']});

function initCharts(){
// Tamaño de hogar — evolución 2014-2021 con proyección 2026
new Chart(document.getElementById('chartHogar'),{
type:'line',
data:{
labels:['2014','2017','2021','2026 (proy)'],
datasets:[{
label:'Personas por hogar',
data:[3.16,2.98,2.79,2.50],
borderColor:lamColors.dark,
backgroundColor:'rgba(98,107,47,0.15)',
borderWidth:3,
fill:true,
tension:0.35,
pointBackgroundColor:lamColors.accent,
pointBorderColor:lamColors.dark,
pointRadius:6,
pointHoverRadius:8
}]
},
options:{
responsive:true,maintainAspectRatio:false,
plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>ctx.parsed.y+' personas'}}},
scales:{y:{min:2.0,max:3.5,ticks:{stepSize:0.25,callback:v=>v.toFixed(2)},grid:{color:'rgba(0,0,0,0.04)'}},x:{grid:{display:false}}}
}
});

// Composición de hogares 2021
new Chart(document.getElementById('chartComposicion'),{
type:'doughnut',
data:{
labels:['Unipersonales (1 persona)','Hogares de 2+ personas'],
datasets:[{data:[19.3,80.7],backgroundColor:[lamColors.accent,lamColors.card],borderWidth:0}]
},
options:{
responsive:true,maintainAspectRatio:false,
plugins:{
legend:{display:true,position:'bottom',labels:{font:{size:11,family:'Montserrat'},usePointStyle:true,pointStyle:'rectRounded',padding:16}},
tooltip:{callbacks:{label:ctx=>ctx.label+': '+ctx.parsed+'%'}}
}
}
});

// Búsqueda inmobiliaria 2025 — arriendo vs compra
new Chart(document.getElementById('chartBusqueda'),{
type:'doughnut',
data:{
labels:['Arriendo','Compra'],
datasets:[{data:[71,29],backgroundColor:[lamColors.card,lamColors.accent],borderWidth:0}]
},
options:{
responsive:true,maintainAspectRatio:false,
plugins:{
legend:{display:true,position:'bottom',labels:{font:{size:11,family:'Montserrat'},usePointStyle:true,pointStyle:'rectRounded',padding:16}},
tooltip:{callbacks:{label:ctx=>ctx.label+': '+ctx.parsed+'%'}}
}
}
});

// Crecimiento por segmento 2025 — Camacol
new Chart(document.getElementById('chartSegmentos'),{
type:'bar',
data:{
labels:['NO VIS','VIS (sin VIP)','VIP'],
datasets:[{
label:'Var. anual ventas (%)',
data:[18.7,13.8,-11.8],
backgroundColor:[lamColors.dark,lamColors.mid,lamColors.gray],
borderRadius:6
}]
},
options:{
responsive:true,maintainAspectRatio:false,
plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>(ctx.parsed.y>0?'+':'')+ctx.parsed.y+'%'}}},
scales:{y:{ticks:{callback:v=>v+'%'},grid:{color:'rgba(0,0,0,0.04)'}},x:{grid:{display:false}}}
}
});

// Velocidad de venta por proyecto
new Chart(document.getElementById('chartVelocidad'),{
type:'bar',
data:{
labels:['Castello PI','Albura','Lagom','Minimal 106','Vival','Zento'],
datasets:[{
label:'Unidades vendidas / mes',
data:[2,56,7,3,2,32],
backgroundColor:[lamColors.gray,lamColors.dark,lamColors.accent,lamColors.gray,lamColors.gray,lamColors.gray],
borderRadius:6
}]
},
options:{
indexAxis:'y',responsive:true,maintainAspectRatio:false,
plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>ctx.parsed.x+' und/mes'}}},
scales:{x:{ticks:{callback:v=>v+' u/m'},grid:{color:'rgba(0,0,0,0.04)'}},y:{grid:{display:false},ticks:{font:{size:11}}}}
}
});

// Precios por m² competencia
new Chart(document.getElementById('chartPrecios'),{
type:'bar',
data:{
labels:['Castello PI','Albura','Lagom','Minimal 106','Vival','Zento'],
datasets:[{
label:'$/m² (millones)',
data:[10.07,8.75,10.15,11.73,10.40,12.73],
backgroundColor:[lamColors.dark,lamColors.gray,lamColors.dark,lamColors.mid,lamColors.dark,lamColors.mid],
borderRadius:6
}]
},
options:{
indexAxis:'y',responsive:true,maintainAspectRatio:false,
plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>'$'+ctx.parsed.x.toFixed(2)+'M / m²'}}},
scales:{x:{ticks:{callback:v=>'$'+v+'M'},grid:{color:'rgba(0,0,0,0.04)'}},y:{grid:{display:false},ticks:{font:{size:11}}}}
}
});
}
