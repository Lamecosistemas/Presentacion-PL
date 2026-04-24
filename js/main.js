// Navigation
const leafletMaps=[];

function refreshLeafletMaps(){
if(typeof L==='undefined')return;
leafletMaps.forEach(map=>{
setTimeout(()=>map.invalidateSize(),60);
setTimeout(()=>map.invalidateSize(),220);
});
}

const panelTitles={
'panel-1':['Identificación de predios','Fichas catastrales y localización'],
'panel-2':['Norma urbana','Tratamiento, usos, aprovechamientos'],
'panel-3':['Estudio de mercado','Demanda, competencia, segmento'],
'panel-4':['Cabida arquitectónica','Volumetría, áreas, ocupación'],
'panel-5':['Prefactibilidad financiera','Costos, ingresos, utilidad'],
'panel-6':['Conclusiones y recomendaciones','Recomendaciones estratégicas']
};
document.querySelectorAll('.nav-item').forEach(item=>{
item.addEventListener('click',function(){
document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
this.classList.add('active');
const panelId=this.getAttribute('data-panel');
document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
document.getElementById(panelId).classList.add('active');
const t=panelTitles[panelId];
if(t){document.getElementById('topbar-title').textContent=t[0];document.getElementById('topbar-sub').textContent=t[1]}
document.querySelector('.main').scrollTo({top:0,behavior:'smooth'});
refreshLeafletMaps();
});
});

// Collapsible sections
function toggleSection(header){
const card=header.closest('.section-card');
card.classList.toggle('open');
refreshLeafletMaps();
}

// Floor selector
function showFloor(id){
document.querySelectorAll('.floor-panel').forEach(p=>p.style.display='none');
document.querySelectorAll('.floor-btn').forEach(b=>b.classList.remove('floor-btn--active'));
document.getElementById('floor-'+id).style.display='block';
document.getElementById('fb-'+id).classList.add('floor-btn--active');
}

function initCabidaCarousel(){
document.querySelectorAll('[data-carousel]').forEach(carousel=>{
const slides=[...carousel.querySelectorAll('[data-slide]')];
const dots=[...carousel.querySelectorAll('[data-carousel-dot]')];
const prev=carousel.querySelector('[data-carousel-prev]');
const next=carousel.querySelector('[data-carousel-next]');
if(!slides.length)return;

let current=slides.findIndex(slide=>slide.classList.contains('is-active'));
if(current<0)current=0;

const render=index=>{
slides.forEach((slide,slideIndex)=>slide.classList.toggle('is-active',slideIndex===index));
dots.forEach((dot,dotIndex)=>dot.classList.toggle('is-active',dotIndex===index));
current=index;
};

prev?.addEventListener('click',()=>render((current-1+slides.length)%slides.length));
next?.addEventListener('click',()=>render((current+1)%slides.length));
dots.forEach((dot,index)=>dot.addEventListener('click',()=>render(index)));
render(current);
});
}

function initCompetitionMap(){
const mapElement=document.getElementById('marketCompetitionMap');
if(!mapElement||typeof L==='undefined')return;

const projects=[
{name:'Castello PI',address:'Cl. 105 # 54-49',type:'NO VIS',coords:[4.6938639,-74.0639028]},
{name:'Albura',address:'Cr. 68A # 105-73',type:'VIS Renovación',coords:[4.6973417,-74.0701000]},
{name:'Lagom',address:'Cr. 45A # 106-15',type:'NO VIS',coords:[4.6942667,-74.0572639]},
{name:'Minimal 106',address:'Cr. 54 # 106-38',type:'VIS',coords:[4.6950667,-74.0605000]},
{name:'Vival de la Alameda',address:'Cl. 108 # 51-55',type:'NO VIS',coords:[4.6968556,-74.0619889]},
{name:'Zento',address:'Cr. 53 # 100-25',type:'NO VIS',coords:[4.6893306,-74.0632528]}
];
const lot={name:'Lote de estudio',address:'TV 56 # 104A',type:'Referencia',coords:[4.6931167,-74.0643944]};

const map=L.map(mapElement,{scrollWheelZoom:false,zoomControl:true,attributionControl:false});
leafletMaps.push(map);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
maxZoom:19,
subdomains:['a','b','c']
}).addTo(map);

const projectIcon=L.divIcon({className:'',html:'<span class="market-map-marker"></span>',iconSize:[42,42],iconAnchor:[21,21],popupAnchor:[0,-20]});
const lotIcon=L.divIcon({className:'',html:'<span class="market-map-marker market-map-marker--lot"></span>',iconSize:[42,42],iconAnchor:[21,21],popupAnchor:[0,-20]});

const bounds=[];
projects.forEach(project=>{
L.marker(project.coords,{icon:projectIcon}).addTo(map).bindPopup(
`<div class="market-map-popup-title">${project.name}</div><div class="market-map-popup-address">${project.address}</div><span class="market-map-popup-tag">${project.type}</span>`
);
bounds.push(project.coords);
});

L.marker(lot.coords,{icon:lotIcon}).addTo(map).bindPopup(
`<div class="market-map-popup-title">${lot.name}</div><div class="market-map-popup-address">${lot.address}</div><span class="market-map-popup-tag">${lot.type}</span>`
);
bounds.push(lot.coords);

map.fitBounds(bounds,{padding:[28,28],maxZoom:15});
}

initCabidaCarousel();
initCompetitionMap();
window.addEventListener('load',refreshLeafletMaps);
window.addEventListener('resize',refreshLeafletMaps);

// PDF generation handled by generatePDF()
