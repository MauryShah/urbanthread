// Parametric garment and articulated mannequin surfaces, projected with depth sorting.
function studio(index){
open('View in 3D',`<div class="studio"><div class="stage"><canvas width="720" height="800" id="model" aria-label="Rotatable 3D mannequin"></canvas><input id="angle" aria-label="Rotation angle" type="range" min="-180" max="180" value="-20"><p class="muted">Drag to rotate · <span id="degrees"></span>°</p></div><div class="body"><h3>Fit studio</h3><label>Style<select id="tee">${products.map((p,i)=>'<option value="'+i+'">'+p.name+'</option>').join('')}</select></label><label>Mannequin<select id="figure"><option>Man</option><option>Woman</option></select></label><p class="muted">Illustrative silhouette and print. See the product photo for design details.</p><button id="choose" class="solid">Choose size</button></div></div>`);
const c=$('model'),ctx=c.getContext('2d'),slider=$('angle'),tee=$('tee'),figure=$('figure');
tee.value=index;
$('choose').onclick=()=>detail(products[+tee.value].id);
let start,base;
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);start=e.clientX;base=+slider.value};
c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){slider.value=((base+(e.clientX-start)*1.2+180)%360+360)%360-180;draw()}};
slider.oninput=tee.onchange=figure.onchange=draw;
function draw(){
let a=slider.value*Math.PI/180,C=Math.cos(a),S=Math.sin(a),female=figure.selectedIndex,w=female?.89:1,i=+tee.value;
$('degrees').textContent=slider.value;
const ink=[33,241,82,196,237,29][i],skin=165,faces=[];
ctx.clearRect(0,0,720,800);
function mesh(rows,color,x=0,z=0,lean=0,cloth=false){
let prior;
for(let [y,r,d] of rows){
let ring=[];
for(let k=0;k<=48;k++){
let t=k*Math.PI/24,fold=cloth?1+.022*Math.sin(t*11+y*.014)+.014*Math.sin(17*t-y*.009):1;
let X=x+lean*(y-265)+Math.sin(t)*r*fold,Z=z+Math.cos(t)*d*fold;
ring.push([360+C*X+S*Z,y+.045*(C*Z-S*X),C*Z-S*X]);
if(prior&&k){
let v=[prior[k-1],prior[k],ring[k],ring[k-1]],l=v[1][0]-v[0][0],m=v[1][2]-v[0][2],h=v[3][1]-v[0][1],j=v[3][2]-v[0][2],u=v[3][0]-v[0][0];
let nx=-m*h,ny=m*u-l*j,nz=l*h;
let light=.64+.44*Math.max(0,(-.52*nx-.56*ny+.64*nz)/(Math.hypot(nx,ny,nz)||1));
let b=color;if(cloth&&x===0&&i>3&&Math.cos(t)>.7&&y>300&&y<420&&Math.abs(Math.sin(t)*120-45*Math.sin((y-300)/22))<13)b=i===4?40:230;
let f=b*light;faces.push([v.reduce((n,p)=>n+p[2],0),v,'rgb('+f+','+(f*(color===196?.89:1))+','+(f*(color===196?.76:1))+')'])
}}
prior=ring}}
mesh([[530,110,70],[620,122,79],[800,138,92]],50);
mesh([[125,37,40],[205,42,42],[240,67,62]],skin);
mesh([[22,0,0],[29,40,48],[54,60,63],[97,61,69],[138,47,56],[166,24,32],[168,0,0]],skin,0,7);
mesh([[87,1,3],[115,10,14],[120,1,2]],skin,0,72);
if(female)mesh([[20,0,0],[34,50,55],[75,67,64],[150,70,51],[230,78,38]],55,0,-42);
for(let side of [-1,1]){
mesh([[260,42,44],[430,39,42],[490,36,36],[635,24,25],[677,26,30],[728,15,19],[731,0,0]],skin,side*148*w,0,side*.15);
mesh([[212,12,14],[234,51,47],[268,65,65],[353,64,63],[417,63,62],[423,63,62],[424,40,43]],ink,side*143*w,0,side*.19,true)
}
let rows=[[186,49,48],[196,81,60],[218,144*w,73],[250,163*w,86]];
for(let y=260;y<=590;y+=10)rows.push([y,(154-15*Math.sin((y-260)/120))*w,91+(female?14:4)*Math.exp(-((y-325)**2)/5300)-7*Math.sin((y-290)/103)]);
rows.push([597,149*w,88],[598,113*w,64]);mesh(rows,ink,0,0,0,true);
mesh([[177,44,45],[180,53,53],[193,56,54],[198,51,52]],ink*.84);
faces.sort((a,b)=>a[0]-b[0]);
for(let [,v,col] of faces){ctx.beginPath();for(let p of v)ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.fillStyle=ctx.strokeStyle=col;ctx.lineWidth=1.3;ctx.fill();ctx.stroke()}
}draw()}
