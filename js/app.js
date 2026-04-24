// =============================================
// MÓDULO 6: FINANCIAL CALCULATOR
// =============================================
const FIN={
areaTerreno:330,
areaConstruida:2144,
areaVendViv:1115,
areaVendCom:0,
areaVendTotal:1115,
unidades:23,
obligAreaEspacioPublico:33,
obligAreaVip:28,
obligAreaServicios:33,
obligFactorEspacioPublico:0.50,
obligFactorVisVip:0.18,
obligFactorServicios:0.064
};

function parseNum(s){return parseInt(String(s).replace(/[.\s$%]/g,''),10)||0}
function fmtCOP(n){
if(Math.abs(n)>=1e9) return '$'+Math.round(n/1e6).toLocaleString('es-CO')+'M';
return '$'+Math.round(n).toLocaleString('es-CO');
}
function fmtCOPfull(n){return '$'+Math.round(n).toLocaleString('es-CO')}
function fmtPct(n){return (n*100).toFixed(1).replace('.',',')+'%'}
function fmtSliderPct(n){
const rounded=Math.round(n*10)/10;
if(Number.isInteger(rounded)) return String(rounded.toFixed(0)).replace('.',',')+'%';
return String(rounded.toFixed(1)).replace('.',',')+'%';
}

let costosChart=null;

function toggleObligacionesDetalle(){
const detailRows=document.querySelectorAll('[data-oblig-detalle="true"]');
const icon=document.getElementById('er-oblig-toggle-icon');
const shouldCollapse=Array.from(detailRows).some((row)=>row.style.display!== 'none');
detailRows.forEach((row)=>{
row.style.display=shouldCollapse?'none':'table-row';
});
if(icon){
icon.style.transform=shouldCollapse?'rotate(-90deg)':'rotate(0deg)';
}
}

function recalcFinanciero(){
// Read inputs
const precioVentaM2=parseNum(document.getElementById('fin-precio-venta').value);
const costoConstM2=parseNum(document.getElementById('fin-costo-const').value);
const valorRefPredio=parseNum(document.getElementById('fin-valor-ref-predio').value);
const pctIndirectos=parseFloat(document.getElementById('fin-pct-indirectos').value)/100;
const pctPredio=parseInt(document.getElementById('fin-pct-predio').value)/100;
const pctHonorarios=parseFloat(document.getElementById('fin-pct-honorarios').value)/100;
const pctDiseno=parseFloat(document.getElementById('fin-pct-diseno').value)/100;
const pctLegales=parseFloat(document.getElementById('fin-pct-legales').value)/100;
const pctFinancieros=parseFloat(document.getElementById('fin-pct-financieros').value)/100;
const pctPublicidad=parseFloat(document.getElementById('fin-pct-publicidad').value)/100;

// Update slider labels
document.getElementById('fin-pct-indirectos-val').textContent=fmtSliderPct(pctIndirectos*100);
document.getElementById('fin-pct-predio-val').textContent=Math.round(pctPredio*100)+'%';
document.getElementById('fin-pct-honorarios-val').textContent=fmtSliderPct(pctHonorarios*100);
document.getElementById('fin-pct-diseno-val').textContent=fmtSliderPct(pctDiseno*100);
document.getElementById('fin-pct-legales-val').textContent=fmtSliderPct(pctLegales*100);
document.getElementById('fin-pct-financieros-val').textContent=fmtSliderPct(pctFinancieros*100);
document.getElementById('fin-pct-publicidad-val').textContent=fmtSliderPct(pctPublicidad*100);

// INGRESOS
const ventaViv=FIN.areaVendViv*precioVentaM2;
const totalVentas=ventaViv;

// COSTOS
const costoTerreno=totalVentas*pctPredio;
const costoDirecto=FIN.areaConstruida*costoConstM2;
const costoIndirecto=costoDirecto*pctIndirectos;
const costoObligEspacio=FIN.obligAreaEspacioPublico*valorRefPredio*FIN.obligFactorEspacioPublico;
const costoObligVis=FIN.obligFactorVisVip*FIN.obligAreaVip*valorRefPredio;
const costoObligServicios=FIN.obligAreaServicios*valorRefPredio*FIN.obligFactorServicios;
const costoOblig=costoObligEspacio+costoObligVis+costoObligServicios;
const costoHonor=totalVentas*pctHonorarios;
const costoDiseno=totalVentas*pctDiseno;
const costoLegales=totalVentas*pctLegales;
const costoFinancieros=totalVentas*pctFinancieros;
const costoPublicidad=totalVentas*pctPublicidad;
const totalCostos=costoTerreno+costoDirecto+costoIndirecto+costoOblig+costoHonor+costoDiseno+costoLegales+costoFinancieros+costoPublicidad;

// RESULTADO
const utilidad=totalVentas-totalCostos;
const margen=totalVentas>0?utilidad/totalVentas:0;
const precioUnd=FIN.unidades>0?ventaViv/FIN.unidades:0;
const roe=costoTerreno>0?utilidad/costoTerreno:0;

// UPDATE METRIC CARDS
// Metric cards removed - values only in tables now

// UPDATE INGRESOS TABLE
document.getElementById('er-pvm2-viv').textContent=fmtCOPfull(precioVentaM2);
document.getElementById('er-venta-viv').textContent=fmtCOPfull(ventaViv);
document.getElementById('er-pct-viv').textContent=fmtPct(ventaViv/totalVentas);
document.getElementById('er-total-ventas').textContent=fmtCOPfull(totalVentas);

// UPDATE COSTOS TABLE
document.getElementById('er-costo-terreno').textContent=fmtCOPfull(costoTerreno);
document.getElementById('er-pct-terreno').textContent=fmtPct(costoTerreno/totalVentas);
document.getElementById('er-terreno-m2').textContent=fmtCOPfull(Math.round(costoTerreno/FIN.areaTerreno))+'/m² terreno';
document.getElementById('er-costo-directo').textContent=fmtCOPfull(costoDirecto);
document.getElementById('er-pct-directo').textContent=fmtPct(costoDirecto/totalVentas);
document.getElementById('er-directo-det').textContent=FIN.areaConstruida.toLocaleString('es-CO')+' m² × '+fmtCOPfull(costoConstM2);
document.getElementById('er-costo-indirecto').textContent=fmtCOPfull(costoIndirecto);
document.getElementById('er-pct-indirecto').textContent=fmtPct(costoIndirecto/totalVentas);
document.getElementById('er-indirecto-det').textContent=fmtSliderPct(pctIndirectos*100)+' sobre ventas';
document.getElementById('er-costo-oblig').textContent=fmtCOPfull(costoOblig);
document.getElementById('er-pct-oblig').textContent=fmtPct(costoOblig/totalVentas);
document.getElementById('er-oblig-det').textContent='Suma de espacio público + VIS/VIP + servicios públicos';
document.getElementById('er-costo-oblig-espacio').textContent=fmtCOPfull(costoObligEspacio);
document.getElementById('er-pct-oblig-espacio').textContent=fmtPct(costoObligEspacio/totalVentas);
document.getElementById('er-oblig-espacio-det').textContent=FIN.obligAreaEspacioPublico.toLocaleString('es-CO')+' × '+fmtCOPfull(valorRefPredio)+' × 0,50';
document.getElementById('er-costo-oblig-vis').textContent=fmtCOPfull(costoObligVis);
document.getElementById('er-pct-oblig-vis').textContent=fmtPct(costoObligVis/totalVentas);
document.getElementById('er-oblig-vis-det').textContent='0,18 × '+FIN.obligAreaVip.toLocaleString('es-CO')+' × '+fmtCOPfull(valorRefPredio);
document.getElementById('er-costo-oblig-serv').textContent=fmtCOPfull(costoObligServicios);
document.getElementById('er-pct-oblig-serv').textContent=fmtPct(costoObligServicios/totalVentas);
document.getElementById('er-oblig-serv-det').textContent=FIN.obligAreaServicios.toLocaleString('es-CO')+' × '+fmtCOPfull(valorRefPredio)+' × 0,064';
document.getElementById('er-total-lote').textContent=fmtCOPfull(costoTerreno+costoOblig);
document.getElementById('er-pct-total-lote').textContent=fmtPct((costoTerreno+costoOblig)/totalVentas);
document.getElementById('er-costo-honor').textContent=fmtCOPfull(costoHonor);
document.getElementById('er-pct-honor').textContent=fmtPct(costoHonor/totalVentas);
document.getElementById('er-honor-det').textContent=fmtSliderPct(pctHonorarios*100)+' sobre ventas';
document.getElementById('er-costo-diseno').textContent=fmtCOPfull(costoDiseno);
document.getElementById('er-pct-diseno').textContent=fmtPct(costoDiseno/totalVentas);
document.getElementById('er-diseno-det').textContent=fmtSliderPct(pctDiseno*100)+' sobre ventas';
document.getElementById('er-costo-legales').textContent=fmtCOPfull(costoLegales);
document.getElementById('er-pct-legales').textContent=fmtPct(costoLegales/totalVentas);
document.getElementById('er-legales-det').textContent=fmtSliderPct(pctLegales*100)+' sobre ventas';
document.getElementById('er-costo-financieros').textContent=fmtCOPfull(costoFinancieros);
document.getElementById('er-pct-financieros').textContent=fmtPct(costoFinancieros/totalVentas);
document.getElementById('er-financieros-det').textContent=fmtSliderPct(pctFinancieros*100)+' sobre ventas';
document.getElementById('er-costo-pub').textContent=fmtCOPfull(costoPublicidad);
document.getElementById('er-pct-pub').textContent=fmtPct(costoPublicidad/totalVentas);
document.getElementById('er-pub-det').textContent=fmtSliderPct(pctPublicidad*100)+' sobre ventas';
document.getElementById('er-total-costos').textContent=fmtCOPfull(totalCostos);
document.getElementById('er-pct-total-costos').textContent=fmtPct(totalCostos/totalVentas);

// RESULTADO PANEL
document.getElementById('er-utilidad').textContent=fmtCOPfull(utilidad);
document.getElementById('er-margen').textContent=fmtPct(margen);
document.getElementById('er-precio-und').textContent=fmtCOP(precioUnd);

// Color utilidad
const uEl=document.getElementById('er-utilidad');
uEl.style.color=utilidad>=0?'#AEBA7D':'#e05050';

// UPDATE CHART
if(costosChart){
costosChart.data.datasets[0].data=[
+(costoTerreno/totalVentas*100).toFixed(1),
+(costoDirecto/totalVentas*100).toFixed(1),
+(costoIndirecto/totalVentas*100).toFixed(1),
+(costoOblig/totalVentas*100).toFixed(1),
+(costoHonor/totalVentas*100).toFixed(1),
+(costoDiseno/totalVentas*100).toFixed(1),
+(costoLegales/totalVentas*100).toFixed(1),
+(costoFinancieros/totalVentas*100).toFixed(1),
+(costoPublicidad/totalVentas*100).toFixed(1),
+(utilidad/totalVentas*100).toFixed(1)
];
costosChart.update();
}
}

// Init chart when Module 6 is shown
let fin6Init=false;
const obs6=new MutationObserver(()=>{
const p6=document.getElementById('panel-5');
if(p6&&p6.classList.contains('active')&&!fin6Init){
fin6Init=true;
setTimeout(initFinChart,100);
}
});
obs6.observe(document.getElementById('panel-5'),{attributes:true,attributeFilter:['class']});

function initFinChart(){
const ctx=document.getElementById('chartCostos');
if(!ctx)return;
costosChart=new Chart(ctx,{
type:'bar',
data:{
labels:['Terreno','Construcción','Imp/Seg/Gar','Obligaciones','Honor. propios','Diseño terceros','Legales','Financieros','Publicidad','Utilidad'],
datasets:[{
label:'% sobre ventas',
data:[12.0,52.4,1.8,0.6,9.0,2.0,1.0,4.5,1.0,15.6],
backgroundColor:['#79744E','#505630','#929E61','#AEBA7D','#DEDBCC','#D8CBA8','#B9AE95','#8E8574','#C9BDA4','#626B2F'],
borderRadius:6,
barPercentage:0.7
}]
},
options:{
indexAxis:'y',
responsive:true,
maintainAspectRatio:false,
plugins:{
legend:{display:false},
tooltip:{callbacks:{label:function(ctx){return ctx.parsed.x.toFixed(1)+'% sobre ventas'}}}
},
scales:{
x:{ticks:{callback:function(v){return v+'%'}},grid:{color:'rgba(0,0,0,0.04)'},max:60},
y:{grid:{display:false}}
}
}
});
recalcFinanciero();
}
