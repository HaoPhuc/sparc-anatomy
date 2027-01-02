// What only SPARC can get wrong: counts and positions from the sources, the plasma inside the wall and its own view rules.
await settle();
const D=MachineGeometry.D,of=id=>A.piecesOf.get(id),mesh=(pc,sub)=>pc.children.find(m=>m.userData.sub===sub);
const deg=pc=>((pc.parent.rotation.z*180/Math.PI)%360+360)%360,count=(id,n,text)=>ok(of(id).length===n,text+' ('+of(id).length+')');
ok(A.state.cut,'the page opens in the cutaway');
count('tf',18,'18 toroidal field coils');count('cs',6,'three pairs of solenoid coils');count('pf',8,'four pairs of ring coils');
count('divCoils',4,'two pairs of divertor coils');count('efcc',18,'three rows of six error field coils');count('icrh',12,'twelve antennas');count('ports',54,'three ports in each of 18 gaps');
ok(of('tf').every(p=>p.children.filter(m=>m.userData.sub==='Radial plates').length===16),'each field coil holds 16 pancakes');
ok(new Set(of('icrh').map(deg).map(Math.round)).size===6,'antennas in six ports, one above and one below');
ok(of('icrh').every(p=>of('ports').some(q=>Math.abs(deg(p)-deg(q))<.1)),'every antenna sits at a port');
ok(of('ports').every(q=>of('tf').every(p=>Math.abs(((deg(p)-deg(q)+540)%360)-180)>9.9)),'no coil stands in front of a port');
// Published size of one coil: 3.0 x 4.3 m.
const r=D.tf.outline.map(p=>p[0]),z=D.tf.outline.map(p=>p[1]),w=Math.max(...r)-Math.min(...r),h=Math.max(...z)-Math.min(...z);
ok(Math.abs(w-300)<5&&Math.abs(h-430)<5,`coil drawn ${(w/100).toFixed(2)} x ${(h/100).toFixed(2)} m, published 3.0 x 4.3 m`);
// Plasma size follows the published major and minor radius.
const xs=D.plasma.line.map(p=>p[0]),a=Math.min(...xs),b=Math.max(...xs);
ok(Math.abs((a+b)/2-185)<1&&Math.abs((b-a)/2-57)<1,`plasma drawn with R ${((a+b)/2).toFixed(1)} cm and a ${((b-a)/2).toFixed(1)} cm`);
ok(D.plasma.line.every(([x,y])=>D.plasma.line.some(([u,v])=>Math.abs(u-x)<.01&&Math.abs(v+y)<.01)),'the plasma is the same above and below the midplane');
// Every edge point lies between the inner wall and the limiters, then between the inner wall and the shoulder.
const at=(line,y)=>{for(let i=1;i<line.length;i++){const [p,q]=[line[i-1],line[i]].sort((s,t)=>s[1]-t[1]);if(y>=p[1]&&y<=q[1])return p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]||1)}return null};
const outer=[...D.wall.shoulder,...D.wall.limiter],gaps=D.plasma.line.map(([x,y])=>{const q=Math.abs(y),i=at(D.wall.inner,q),o=at(outer,q);return x<170&&i!=null?x-i:o!=null?o-x:9});
ok(Math.min(...gaps)>.5,'the drawn plasma edge stays inside the first wall, closest '+Math.min(...gaps).toFixed(1)+' cm');
ok(D.plasma.legs.every(l=>Math.hypot(l[0][0]-D.plasma.xr,l[0][1]-D.plasma.zx)<.1),'all legs start at an X-point');
// The comparison with ITER: the card in the Machine pane and its dialog.
const why=document.querySelector('#inspBody .why');
ok(why&&why.textContent.includes(A.docs.SIZE.title)&&why.textContent.includes(A.docs.SIZE.short),'the Machine pane offers the size comparison');
why.click();
const dialog=document.getElementById('dialog'),text=dialog.textContent;
ok(dialog.open&&dialog.querySelectorAll('.sizes .section').length===2&&/12\.2 T/.test(text)&&/5\.3 T/.test(text)&&/projection/.test(text),'the size comparison opens with both fields and calls the gains projections');
const own=dialog.querySelector('.section.own').getBBox(),ref=dialog.querySelector('.section.ref').getBBox();
ok(Math.abs(own.width/ref.width-.57/2)<.01,'both plasma sections share one scale');
ok(dialog.querySelectorAll('h3').length===A.docs.SIZE.steps.length+1&&dialog.querySelectorAll('table tr').length===A.docs.SIZE.rows.length,'every step and number is listed');
ok(dialog.querySelectorAll('p .ref').length===A.docs.SIZE.steps.reduce((n,s)=>n+s[2].length,0),'every step links its sources');
document.getElementById('closeDialog').click();
ok(!dialog.open,'the comparison closes');
// Overview drawing and view controls.
ok(document.querySelectorAll('#inspBody .winding path').length===19,'the overview drawing shows 18 coils and the solenoid');
ok(of('vessel').filter(p=>!p.children[0].visible).length===6,'the cutaway opens six vessel sectors');
document.querySelector('#plasmaSwitch').click();await settle();
ok(!A.state.plasma&&!of('plasma')[0].children[0].visible&&location.hash.includes('plasma=0'),'plasma switch uncovers the wall and updates the link');
document.querySelector('#plasmaSwitch').click();
A.setMode('full');await settle();
ok(!A.state.cut&&of('tf').every(pc=>pc.children.every(m=>m.visible)),'all coils visible in full mode');
A.setMode('explode');await settle();
ok(!of('cryostat').some(p=>p.children.some(m=>m.visible)),'the exploded view leaves the cryostat out');
const cryo=document.getElementById('bOuterVessel');
ok(cryo.disabled&&cryo.getAttribute('aria-pressed')==='false','its button is off in the exploded view');
ok(/Exploded, without cryostat/.test(document.getElementById('status').textContent),'the exploded view announces it');
A.select('cryostat',of('cryostat')[0]);await settle();
ok(of('cryostat').some(p=>p.children.some(m=>m.visible)),'choosing the cryostat brings it back');
A.select(null);A.setMode('cut');await settle();
ok(of('cryostat').some(p=>p.children.some(m=>m.visible)),'the cutaway shows the cryostat again');
ok(!cryo.disabled&&cryo.getAttribute('aria-pressed')==='true','the button works again in the cutaway');
// In the cutaway a cut sector stays away until that piece is chosen.
const cutAway=of('vessel').filter(p=>p.userData.front),isDrawn=p=>p.children.some(m=>m.visible);
A.select('vessel',of('vessel').find(p=>!p.userData.front));await settle();
ok(cutAway.length===6&&!cutAway.some(isDrawn),'choosing another sector leaves the cut ones away');
A.select('vessel',cutAway[0]);await settle();
ok(isDrawn(cutAway[0])&&!cutAway.slice(1).some(isDrawn),'choosing a cut sector brings back that one only');
// A link that names no view opens in the cutaway.
A.select(null);A.setMode('full');await settle();A.applyLink('#theme=lab');await settle();
ok(A.state.cut,'a link without a view opens in the cutaway');
const before=A.linkOf().split('view=')[1];
A.select('divertor',of('divertor')[2]);await settle();
ok(A.linkOf().split('view=')[1]===before,'selection leaves the camera unchanged');
A.openExample();await settle();
ok(A.iso.part==='tf'&&A.iso.apart&&A.iso.focus.userData.best,'the worked example opens one field coil');
A.setStep(1);A.setGhost(false);A.setSpread(1.2);A.keep('Case cover');await settle();
const url=A.linkOf(),focus=A.iso.focus,row=mesh(focus,'Case cover');
ok(Math.abs(row.position.y-210*1.2)<.01,'the case cover moves by the documented step and spread');
ok(inside(A.screenRectOf('tf'),freeRect()),'the open coil fits above the controls');
A.endInspect();await settle();A.applyLink(url);await settle();
ok(A.iso.focus===focus&&A.iso.step===1&&A.iso.pins.includes('Case cover')&&url.includes('gap=1.2'),'the link restores coil, step, spread and sheet');
// Run guide and chart. Nothing about SPARC's plasma may read as measured.
A.endInspect();await settle();A.showPane('run');
ok(document.querySelectorAll('#inspBody dl.history dt').length===A.docs.HISTORY.length,'the run guide lists the history');
ok([...document.querySelectorAll('#inspBody dl.history dd')].every(d=>d.querySelector('.chip')),'every history line carries a source');
ok(/still being assembled/.test(document.getElementById('inspBody').textContent),'the run guide says that SPARC has not run yet');
A.showPane('chart');
const pts=document.querySelectorAll('#inspBody .lawson .pt.own');
ok(pts.length===1&&/SPARC, projected/.test(document.querySelector('.lawson').textContent),'the only SPARC point is labelled projected');
ok(pts[0].classList.contains('projected')&&document.querySelectorAll('#inspBody .lawson .pt.projected').length===2,'the SPARC and ITER points are drawn hollow');
ok(A.docs.LAWSON.points.every(p=>/^(Projection|Measured)/.test(p.what)),'every point says whether it is measured or projected');
return out;
