// 3D Volumetry viewer
function init3D(){
const canvas=document.getElementById('vol3dCanvas');
if(!canvas)return;
const w=canvas.clientWidth,h=canvas.clientHeight;
const scene=new THREE.Scene();
scene.background=new THREE.Color(0xE8E4D8);
const camera=new THREE.PerspectiveCamera(35,w/h,0.1,1000);
camera.position.set(25,20,25);
camera.lookAt(0,6,0);
const renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true});
renderer.setSize(w,h);
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
renderer.shadowMap.enabled=true;
const amb=new THREE.AmbientLight(0xffffff,0.6);scene.add(amb);
const dir=new THREE.DirectionalLight(0xffffff,0.8);dir.position.set(10,20,10);dir.castShadow=true;scene.add(dir);
const bldg=new THREE.Group();
function box(w,h,d,color,x,y,z){const g=new THREE.BoxGeometry(w,h,d);const m=new THREE.MeshLambertMaterial({color:color});const mesh=new THREE.Mesh(g,m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;const edges=new THREE.EdgesGeometry(g);const line=new THREE.LineSegments(edges,new THREE.LineBasicMaterial({color:0x000000,transparent:true,opacity:0.12}));line.position.copy(mesh.position);bldg.add(mesh);bldg.add(line)}
// Ground plane
const gnd=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshLambertMaterial({color:0x3a3a3a}));gnd.rotation.x=-Math.PI/2;gnd.position.y=-0.5;gnd.receiveShadow=true;scene.add(gnd);
// Streets
const st1=new THREE.Mesh(new THREE.PlaneGeometry(40,0.3),new THREE.MeshLambertMaterial({color:0x7799cc}));st1.rotation.x=-Math.PI/2;st1.position.set(0,-0.48,8);scene.add(st1);
const st2=new THREE.Mesh(new THREE.PlaneGeometry(0.3,40),new THREE.MeshLambertMaterial({color:0x7799cc}));st2.rotation.x=-Math.PI/2;st2.position.set(8,-0.48,0);scene.add(st2);
// Sidewalk
const sw=new THREE.Mesh(new THREE.PlaneGeometry(12,12),new THREE.MeshLambertMaterial({color:0x505630}));sw.rotation.x=-Math.PI/2;sw.position.set(0,-0.49,0);scene.add(sw);
// Neighbor buildings removed
// MAIN BUILDING
// Sótano
box(8,1,6,0xd0cdc0,0,0,0);
// Piso 1: Comercio + Zonas comunes
box(3,1.2,6,0xFFD700,-2.5,1.1,0);
box(1,1.2,6,0xC0C0C0,0,1.1,0);
box(4,1.2,6,0x1E90FF,2.5,1.1,0);
// Pisos 2-3 (más anchos, VIS)
box(8,1,6,0xFF6B35,0,2.2,0);
box(8,1,6,0xFF6B35,0,3.3,0);
// Punto fijo pisos 2-3
box(1,2,1,0xFF1493,0,2.7,3.5);
// Pisos 4-9
for(let i=0;i<6;i++){box(7,0.9,5.5,0xFF6B35,0,4.3+i*1,0)}
// Punto fijo pisos 4-9
box(0.8,6,0.8,0xFF1493,0,7.2,3.2);
// Pisos 10-12 (retroceso)
box(5.5,0.9,4.5,0xFF6B35,0,10.3,0);
box(5.5,0.9,4.5,0xFF6B35,0,11.3,0);
box(5.5,0.9,4.5,0xFF6B35,0,12.3,0);
// Punto fijo pisos 10-12
box(0.7,3,0.7,0xFF1493,0,11.3,2.6);
scene.add(bldg);
// Mouse rotation
let isDragging=false,prevX=0,prevY=0,rotY=0.6,rotX=0.3;
bldg.rotation.y=rotY;
canvas.addEventListener('mousedown',e=>{isDragging=true;prevX=e.clientX;prevY=e.clientY;canvas.style.cursor='grabbing'});
window.addEventListener('mouseup',()=>{isDragging=false;canvas.style.cursor='grab'});
window.addEventListener('mousemove',e=>{if(!isDragging)return;rotY+=(e.clientX-prevX)*0.008;rotX+=(e.clientY-prevY)*0.005;rotX=Math.max(-0.5,Math.min(0.8,rotX));prevX=e.clientX;prevY=e.clientY});
// Touch
canvas.addEventListener('touchstart',e=>{isDragging=true;prevX=e.touches[0].clientX;prevY=e.touches[0].clientY},{passive:true});
canvas.addEventListener('touchend',()=>{isDragging=false});
canvas.addEventListener('touchmove',e=>{if(!isDragging)return;rotY+=(e.touches[0].clientX-prevX)*0.008;rotX+=(e.touches[0].clientY-prevY)*0.005;rotX=Math.max(-0.5,Math.min(0.8,rotX));prevX=e.touches[0].clientX;prevY=e.touches[0].clientY},{passive:true});
function animate(){requestAnimationFrame(animate);if(!isDragging){rotY+=0.002}bldg.rotation.y=rotY;camera.position.y=8+rotX*15;camera.lookAt(0,6,0);renderer.render(scene,camera)}
animate();
window.addEventListener('resize',()=>{const nw=canvas.clientWidth,nh=canvas.clientHeight;camera.aspect=nw/nh;camera.updateProjectionMatrix();renderer.setSize(nw,nh)});
}
// Init when Module 5 volumetry section is opened
const obs5=new MutationObserver(()=>{const p5=document.getElementById('panel-4');if(p5&&p5.classList.contains('active')&&!window.vol3dInit){
// Check if the canvas is actually visible (section open)
const canvas=document.getElementById('vol3dCanvas');
if(canvas&&canvas.offsetWidth>0){window.vol3dInit=true;setTimeout(init3D,150)}
}});
obs5.observe(document.getElementById('panel-4'),{attributes:true,attributeFilter:['class'],subtree:true,childList:true});
// Also listen for section toggles within panel-4
document.getElementById('panel-4').addEventListener('click',function(){
if(!window.vol3dInit){
const canvas=document.getElementById('vol3dCanvas');
if(canvas&&canvas.offsetWidth>0){window.vol3dInit=true;setTimeout(init3D,200)}
}
});
