// SPARC, design version V2 of 2020 · centimetres, +z up. Angles run counterclockwise from +x seen from above.
// Sector n is centred on (n - 1) × 20 degrees. The sector numbers belong to this drawing, not to the owner.
// Source ids refer to data.js. "Figure" means the vector cross-section in S1, figure 2, read to about 0.5 cm.
// Everything without a source id is an illustrative drawing choice.
(function(root) {
  const D={
    // Separatrix, S1 figure. [R, Z] for the upper half; the lower half mirrors it.
    plasma:{zx:112.5,xr:153.5,w:3.2,
      out:[[242.1,0],[242,4.7],[241.6,9.4],[241.1,13.6],[240.2,18.8],[239.2,23.4],[238.4,26.2],[236.4,32.8],[235.8,34.4],[233.1,40.9],[230.5,46.5],[227.8,51.3],[225.2,55.7],[222.5,59.7],[217.2,66.7],[209.2,75.6],[198.6,85.4],[190.6,91.5],[177.3,100.2],[172,103.2],[166.7,106.2],[163,107.8],[161.4,108.9],[156.1,111.8],[153.5,112.5]],
      in:[[128.1,0],[128.3,9.4],[128.9,18.8],[129.8,28.1],[131.1,37.5],[132.8,46.9],[134.9,56.2],[137.5,66.6],[140.2,75.6],[143.1,84.4],[148.1,98.1],[150.3,103.1],[152.4,107.8],[153.5,112.5]],
      legs:[[[153.5,112.5],[142.8,116.8],[127.6,122.2]],[[153.5,112.5],[156.4,117.2],[161.4,127.4],[165.7,135.9],[170.2,144.6]]]},
    // Midline of the toroidal field coil and its radial build, S1 figure. The width around the ring is a drawing choice.
    tf:{n:18,first:10,half:16.25,w:31,case:3,pancakes:16,turns:12,
      line:[[356.25,0],[353.85,31.8],[346.6,62.8],[334.8,92.2],[318.7,119.3],[298.7,143.25],[275.35,163.6],[249.15,179.8],[220.9,191.35],[191.25,198],[166.5,199.75],[154.3,198.75],[142.35,195.85],[131.1,191.1],[120.7,184.55],[111.45,176.45],[103.6,167],[97.45,156.4],[92.95,145],[90.4,133],[89.75,124.5],[89.75,60],[89.75,0]]},
    // Coil sections [R0, R1, Z0, Z1] of the upper coils, S1 figure.
    cs:[['CS1',39.9,67.5,5,87.8],['CS2',39.9,67.5,97.8,139.2],['CS3',39.9,67.5,149.2,190.6]],
    pf:[['PF1',72.5,105.5,208.5,251.5],['PF2',140,190,223,255],['PF3',243.5,286.5,209,237],['PF4',356,394,111,149]],
    div:[['Div1',199.5,214.5,136.5,151.5],['Div2',199.5,214.5,118.5,133.5]],
    vs:[235,245,65,75],
    // Error field coils, S1 figure: conductor centres and an 8 cm square section. Six per row, S6 figure 4 and S16.
    efcc:{mid:[285,75],up:[[241,127],[267.5,89.5]],s:8,half:27.6},
    // First wall surfaces, S1 figure.
    wall:{inner:[[126.9,0],[126.9,50],[145.6,108.8]],shoulder:[[169.3,113.6],[172.8,111.6],[181.3,105.9],[190.6,98.1],[211.9,76.8],[221,65.6],[227.4,56.2],[230.5,50.9]],
      limiter:[[230.5,48.4],[233.6,42.2],[235.8,37],[237.3,32.8],[238.8,28.1],[240.1,23.4],[241.1,18.7],[241.9,14],[242.5,9.4],[242.8,4.7],[243,0]]},
    plate:[[177.2,112.1],[187.8,104.4],[197.9,94.8],[208.6,84.4]],
    // Vessel: [outer, inner] corner pairs of the upper half, S1 figure, with extra points at the port openings.
    vessel:[[[272.5,58],[266,58]],[[272.5,66.5],[266,63]],[[252.5,93.9],[246.6,89.6]],[[240.1,110.9],[234.2,106.6]],[[236.7,115.5],[232.4,109]],[[196.5,115.5],[190,109]],[[196.5,169.5],[190,163]],[[182,172.5],[182,165]],[[163,170.5],[165,163]],[[117.5,127],[124,124]]],
    // Midplane port: 55 cm wide (S5). Height and length are drawing choices.
    port:{hy:27.5,hz:56,t:2,x0:269.4,face:392,ft:3,gasket:.6,fy:36,fz:65},
    slant:{at:[246.3,102.4],tilt:36.2,h:9,t:1.5,len:158},
    bolt:{r:1,len:11,head:1.6,af:3.4},
    cryo:{R:436,t:4,base:365.8,z0:-330,z1:300}
  };
  function build(THREE, paint) {
    const DEG=Math.PI/180, V=(x,y,z)=>new THREE.Vector3(x,y,z);
    const root3=new THREE.Group(), pieces=[];
    const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
    const unit=(deg)=>V(Math.cos(deg*DEG),Math.sin(deg*DEG),0);
    const shift=(x,y,z)=>new THREE.Matrix4().makeTranslation(x,y,z);
    const spin=(deg,x=0,z=0)=>new THREE.Matrix4().makeRotationZ(deg*DEG).setPosition(unit(deg).multiplyScalar(x).setZ(z));
    // The cutaway opens sectors 10 to 15, from 170 to 290 degrees. Coils on its two edges stay.
    const zone=(deg)=>{const q=((deg%360)+360)%360;return q>171&&q<289};
    const mirror=(p)=>p.map(([r,z])=>[r,-z]);

    // ---------- Solids. Every builder returns position and normal only, with outward winding ----------
    function geometry(pos,idx){
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      g.setIndex(idx);g.computeVertexNormals();return g;
    }
    function merge(list){
      const pos=[],nor=[],idx=[];
      for(const g of list){
        const p=g.attributes.position,n=g.attributes.normal,base=pos.length/3;
        for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}
        if(g.index)for(let i=0;i<g.index.count;i++)idx.push(base+g.index.getX(i));
        else for(let i=0;i<p.count;i++)idx.push(base+i);
        g.dispose();
      }
      const out=new THREE.BufferGeometry();
      out.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      out.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
      out.setIndex(idx);out.computeBoundingBox();out.computeBoundingSphere();return out;
    }
    const box=(x0,x1,y0,y1,z0,z1)=>{const g=new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);g.deleteAttribute('uv');return g};
    const drum=(r,len,seg=32)=>{const g=new THREE.CylinderGeometry(r,r,len,seg);g.deleteAttribute('uv');return g};
    const area=(p)=>p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*y},0)/2;
    const ccw=(p)=>area(p)<0?[...p].reverse():p;
    // A polygon in the R,Z plane turned about the axis. Open turns get flat end caps.
    function arc(poly,start=0,length=360,steps=Math.max(1,Math.ceil(length/3))){
      const p=ccw(poly),n=p.length,pos=[],idx=[];
      const put=([r,z],deg)=>pos.push(r*Math.cos(deg*DEG),r*Math.sin(deg*DEG),z);
      for(let j=0;j<n;j++){
        const base=pos.length/3;
        for(let k=0;k<=steps;k++){
          const deg=start+length*k/steps,b=base+2*k;put(p[j],deg);put(p[(j+1)%n],deg);
          if(k<steps)idx.push(b,b+2,b+1,b+1,b+2,b+3);
        }
      }
      if(length<360)for(const end of [0,1]){
        const base=pos.length/3;p.forEach(q=>put(q,start+length*end));
        for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(p.map(q=>new THREE.Vector2(...q)),[]))
          idx.push(base+a,base+(end?c:b),base+(end?b:c));
      }
      return geometry(pos,idx);
    }
    const rect=(r0,r1,z0,z1,b=0)=>b?[[r0+b,z0],[r1-b,z0],[r1,z0+b],[r1,z1-b],[r1-b,z1],[r0+b,z1],[r0,z1-b],[r0,z0+b]]:[[r0,z0],[r1,z0],[r1,z1],[r0,z1]];
    // Curves: a Catmull-Rom line through the points, resampled evenly.
    function smooth(points,n,closed){
      const c=new THREE.CatmullRomCurve3(points.map(([x,y])=>V(x,y,0)),closed,'centripetal');
      return c.getSpacedPoints(n).slice(0,closed?n:n+1).map(p=>[p.x,p.y]);
    }
    // Move a line sideways, to its right when positive.
    function offset(line,d,closed){
      const n=line.length;
      return line.map(([x,y],i)=>{
        const a=line[closed?(i+n-1)%n:Math.max(0,i-1)],b=line[closed?(i+1)%n:Math.min(n-1,i+1)];
        const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [x+d*(b[1]-a[1])/l,y-d*(b[0]-a[0])/l];
      });
    }
    // A closed layer between two matching polygons, flat between corners, with openings `holes` at {t:[from,to] degrees, j: strip}.
    function facets(outer,inner,angles,holes){
      const n=outer.length,m=angles.length-1,list=[],pos=[],idx=[];
      const hollow=(k,j)=>{const a=(angles[k]+angles[k+1])/2;return holes.some(h=>a>h.t[0]&&a<h.t[1]&&j===h.j)};
      const at=(line,k,j)=>{const [r,z]=line[(j+n)%n],a=angles[k]*DEG;return [r*Math.cos(a),r*Math.sin(a),z]};
      const quad=(a,b,c,d)=>{const q=pos.length/3;pos.push(...a,...b,...c,...d);idx.push(q,q+1,q+2,q,q+2,q+3)};
      for(let j=0;j<n;j++)for(const [line,flip] of [[outer,false],[inner,true]]){
        const p=[],x=[];for(let k=0;k<=m;k++)p.push(...at(line,k,j),...at(line,k,j+1));
        for(let k=0;k<m;k++){if(hollow(k,j))continue;const q=2*k;flip?x.push(q,q+1,q+2,q+1,q+3,q+2):x.push(q,q+2,q+1,q+1,q+2,q+3)}
        list.push(geometry(p,x));
      }
      for(let k=0;k<m;k++)for(let j=0;j<n;j++){
        if(hollow(k,j))continue;
        const solid=(a,b)=>a>=0&&a<m&&!hollow(a,(b+n)%n);
        if(!solid(k-1,j))quad(at(inner,k,j),at(outer,k,j),at(outer,k,j+1),at(inner,k,j+1));
        if(!solid(k+1,j))quad(at(outer,k+1,j),at(inner,k+1,j),at(inner,k+1,j+1),at(outer,k+1,j+1));
        if(!solid(k,j-1))quad(at(outer,k,j),at(inner,k,j),at(inner,k+1,j),at(outer,k+1,j));
        if(!solid(k,j+1))quad(at(inner,k,j+1),at(outer,k,j+1),at(outer,k+1,j+1),at(inner,k+1,j+1));
      }
      if(pos.length)list.push(geometry(pos,idx));return merge(list);
    }
    // A closed loop in the R,Z plane with thickness across it. y0 and y1 give the two side faces at each radius.
    function hoop(line,d0,d1,y0,y1){
      const inside=offset(line,d0,true),outside=offset(line,d1,true),n=line.length,list=[];
      const strip=(p,q)=>{const pos=[],idx=[];for(let i=0;i<=n;i++)pos.push(...p(i%n),...q(i%n));for(let i=0;i<n;i++){const b=2*i;idx.push(b,b+1,b+2,b+1,b+3,b+2)}list.push(geometry(pos,idx))};
      const pt=(l,y)=>(i)=>{const [r,z]=l[i];return [r,y(r),z]};
      strip(pt(outside,y0),pt(outside,y1));strip(pt(inside,y1),pt(inside,y0));
      strip(pt(inside,y0),pt(outside,y0));strip(pt(outside,y1),pt(inside,y1));
      return merge(list);
    }
    // A rectangular duct along +x. Sections are [x, half width, half height] of the bore; t is the wall.
    function duct(sections,t){
      const pos=[],idx=[],quad=(a,b,c,d)=>{const q=pos.length/3;pos.push(...a,...b,...c,...d);idx.push(q,q+1,q+2,q,q+2,q+3)};
      const corner=([x,y,z],k,w)=>{const [a,b]=[[-1,-1],[1,-1],[1,1],[-1,1]][k%4];return [x,a*(y+w),b*(z+w)]};
      for(let k=0;k<4;k++){
        for(let i=0;i<sections.length-1;i++){
          const s=sections[i],e=sections[i+1];
          quad(corner(s,k,t),corner(s,k+1,t),corner(e,k+1,t),corner(e,k,t));
          quad(corner(s,k+1,0),corner(s,k,0),corner(e,k,0),corner(e,k+1,0));
        }
        const s=sections[0],e=sections[sections.length-1];
        quad(corner(s,k,0),corner(s,k+1,0),corner(s,k+1,t),corner(s,k,t));
        quad(corner(e,k+1,0),corner(e,k,0),corner(e,k,t),corner(e,k+1,t));
      }
      const g=geometry(pos,idx),p=g.attributes.position; // outward check: flip once if the volume is negative
      let vol=0;const a=V(),b=V(),c=V();
      for(let i=0;i<idx.length;i+=3){a.fromBufferAttribute(p,idx[i]);b.fromBufferAttribute(p,idx[i+1]);c.fromBufferAttribute(p,idx[i+2]);vol+=a.dot(b.cross(c))}
      if(vol<0){for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];g.setIndex(idx);g.computeVertexNormals()}
      return g;
    }
    // A flat rectangular flange facing +x, with an optional opening and round holes.
    function flange(x,t,hy,hz,open,holes){
      const sh=new THREE.Shape([[-hy,-hz],[hy,-hz],[hy,hz],[-hy,hz]].map(p=>new THREE.Vector2(...p)));
      if(open)sh.holes.push(new THREE.Path([[-open[0],-open[1]],[-open[0],open[1]],[open[0],open[1]],[open[0],-open[1]]].map(p=>new THREE.Vector2(...p))));
      for(const [y,z,r] of holes||[]){const h=new THREE.Path();h.absarc(y,z,r,0,2*Math.PI,true);sh.holes.push(h)}
      const g=new THREE.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false,curveSegments:8});g.deleteAttribute('uv');
      return g.applyMatrix4(new THREE.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)).setPosition(x,0,0));
    }
    // A straight bar between two points, `w` wide and `h` high.
    function bar(p,q,w,h){
      const a=V(...p),b=V(...q),x=b.clone().sub(a),len=x.length();x.normalize();
      const y=V(0,0,1).cross(x);if(y.lengthSq()<1e-6)y.set(-p[1],p[0],0);y.normalize();
      return box(0,len,-w/2,w/2,-h/2,h/2).applyMatrix4(new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)).setPosition(a));
    }
    // ---------- Pieces ----------
    function piece(part,label,deg,o={}){
      const parent=new THREE.Group();parent.rotation.z=deg*DEG;root3.add(parent);
      const g=new THREE.Group();
      Object.assign(g.userData,{part,label,apart:V(o.dx||0,o.dy||0,o.dz||0),detach:V(o.out||0,0,o.lift||0),front:!!o.front,best:!!o.best});
      parent.add(g);pieces.push(g);return g;
    }
    function tag(pc,m,sub,o={}){m.userData.sub=sub;m.userData.ex=V(...(o.ex||[0,0,0]));if(o.mode)m.userData.mode=o.mode;pc.add(m);return m}
    const add=(pc,g,tone,sub,o)=>tag(pc,paint(g,tone,{part:pc.userData.part}),sub,o);
    const inst=(pc,g,tone,at,sub,o)=>tag(pc,paint.instanced(g,tone,at,{part:pc.userData.part}),sub,o);
    // A full ring whose near part disappears in the cutaway.
    function parted(pc,poly,tone,sub,o={}){
      const list=Array.isArray(poly[0][0])?poly:[poly];
      add(pc,merge(list.map(p=>arc(p,-70,240))),tone,sub,{...o,mode:'back'});add(pc,merge(list.map(p=>arc(p,170,120))),tone,sub,{...o,mode:'front'});
    }
    const partedAt=(pc,g,tone,angles,sub,o={})=>{for(const front of [false,true]){const list=angles.filter(a=>zone(a)===front);if(list.length)inst(pc,g,tone,list.map(a=>spin(a)),sub,{...o,mode:front?'front':'back'})}};
    const coilAngles=seq(18,k=>10+20*k), sectorAngles=seq(18,k=>20*k);

    // ---------- Plasma. The outline table is shared with the glow, plasma() in config.js ----------
    {
      const P=D.plasma,n=48;
      const lookup=(list,z)=>{let i=1;while(i<list.length-1&&list[i][1]<z)i++;const [a,b]=[list[i-1],list[i]];return a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])};
      P.edge=seq(n+1,i=>{const z=P.zx*i/n;return [lookup(P.in,z),lookup(P.out,z)]});
      const upOut=P.edge.map(([,r],i)=>[r,P.zx*i/n]),upIn=P.edge.map(([r],i)=>[r,P.zx*i/n]);
      const line=[...upOut,...[...upIn].reverse().slice(1),...mirror(upIn).slice(1),...mirror([...upOut]).reverse().slice(1,-1)];
      P.line=line;
      const pc=piece('plasma','Confined volume',0,{lift:20}),m=line.length,steps=144,pos=[],idx=[];
      for(let k=0;k<=steps;k++)for(const [r,z] of line){const q=2*Math.PI*k/steps;pos.push(r*Math.cos(q),r*Math.sin(q),z)}
      for(let k=0;k<steps;k++)for(let j=0;j<m;j++){const p=k*m+j,q=k*m+(j+1)%m;idx.push(p,p+m,q,q,p+m,q+m)}
      const tubes=P.legs.flatMap(l=>[l,mirror(l)]).map(l=>arc([...offset(l,P.w,false),...offset(l,-P.w,false).reverse()],0,360,144));
      add(pc,merge([geometry(pos,idx),...tubes]),'plasma','Plasma boundary');
    }

    // ---------- Toroidal field coils ----------
    const T=D.tf,spine=(()=>{const l=smooth([...T.line,...mirror(T.line.slice(1,-1).reverse())],96,true);return area(l)<0?l.reverse():l})();
    const around=(d)=>offset(spine,d,true);
    const reach=around(T.half); // outer face of the coil
    T.outline=reach;
    {
      const h=(r)=>Math.min(T.w/2,r*Math.tan(10*DEG)-.35),H=T.half,c=T.case;
      const body=merge([hoop(spine,H-c,H,r=>-h(r),r=>h(r)-c),hoop(spine,-H,-H+c,r=>-h(r),r=>h(r)-c),hoop(spine,-H+c,H-c,r=>-h(r),r=>-h(r)+c)]);
      const lid=hoop(spine,-H,H,r=>h(r)-c+.05,r=>h(r));
      const y=(i)=>(r)=>-h(r)+c+.1+(2*h(r)-2*c-.2)*i/T.pancakes;
      const ribbon=(d0,d1,f)=>{const a=offset(spine,d0,true),b=offset(spine,d1,true),n=a.length,pos=[],idx=[];
        for(let i=0;i<=n;i++)for(const [r,z] of [a[i%n],b[i%n]])pos.push(r,f(r),z);
        for(let i=0;i<n;i++){const q=2*i;idx.push(q,q+2,q+1,q+1,q+2,q+3)}return geometry(pos,idx)};
      const inner=H-c-.4,pitch=2*(inner-1.2)/T.turns;
      const plates=seq(T.pancakes,i=>{const a=y(i),b=y(i+1);return hoop(spine,-inner,inner,a,r=>b(r)-.12)});
      const tapes=seq(T.pancakes,i=>{const b=y(i+1);return merge(seq(T.turns,k=>ribbon(-inner+1.2+k*pitch+.35,-inner+1.2+(k+1)*pitch-.35,r=>b(r)-.06)))});
      // Outward check for the ribbons: they face +y.
      for(const g of tapes){const n=g.attributes.normal;if(n.getY(0)<0){const ix=g.index.array;for(let i=0;i<ix.length;i+=3)[ix[i+1],ix[i+2]]=[ix[i+2],ix[i+1]];for(let i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i))}}
      for(const deg of coilAngles){
        const pc=piece('tf','Coil at '+deg+'°',deg,{dx:330,out:40,front:zone(deg),best:deg===90});
        add(pc,body,'steel','Case body');add(pc,lid,'steel','Case cover',{ex:[0,210,0]});
        plates.forEach((g,i)=>{const ex=[0,12+i*10,0];add(pc,g,'steel2','Radial plates',{ex});add(pc,tapes[i],'copper','REBCO turns',{ex})});
      }
    }

    // ---------- Central solenoid, poloidal, divertor and stability coils ----------
    const surface=(r,top)=>{let z=0;for(const [x,y] of reach)if(y>0&&Math.abs(x-r)<3.2)z=Math.max(z,y);return z};
    for(const [name,r0,r1,z0,z1] of D.cs)for(const s of [1,-1]){
      const pc=piece('cs',name+(s>0?' upper':' lower'),0,{dz:s*(230+z0*1.1),lift:s*20}),[a,b]=s>0?[z0,z1]:[-z1,-z0];
      add(pc,arc(rect(r0+.8,r1-.8,a+2.5,b-2.5),0,360,72),'bronze','Winding pack');
      add(pc,merge([arc(rect(r0,r1,a,a+2.4),0,360,72),arc(rect(r0,r1,b-2.4,b),0,360,72)]),'steel2','End plates');
    }
    for(const [i,[name,r0,r1,z0,z1]] of D.pf.entries())for(const s of [1,-1]){
      const pc=piece('pf',name+(s>0?' upper':' lower'),0,{dz:s*[330,260,220,150][i],lift:s*30}),[a,b]=s>0?[z0,z1]:[-z1,-z0];
      parted(pc,rect(r0,r1,a,b,2),'bronze','Winding pack');
      const seat=(poly)=>{const g=new THREE.ExtrudeGeometry(new THREE.Shape(poly.map(([x,y])=>new THREE.Vector2(x,y*s))),{depth:16,bevelEnabled:false});g.deleteAttribute('uv');
        return g.applyMatrix4(new THREE.Matrix4().makeBasis(V(1,0,0),V(0,0,1),V(0,-1,0)).setPosition(0,8,0))};
      const g=name==='PF4'?seat([[340,z0+8],[r0-.2,z0+8],[r0-.2,z1-12],[322,z1-12]])
        :(()=>{const [a0,a1]=[[92,104],[152,178],[250,272]][i];return seat([[a0,surface(a0)+.6],[a1,surface(a1)+.6],[a1,z0-.2],[a0,z0-.2]])})();
      partedAt(pc,g,'steel2',coilAngles,'Seats on the coils');
    }
    for(const [name,r0,r1,z0,z1] of D.div)for(const s of [1,-1]){
      const pc=piece('divCoils',name+(s>0?' upper':' lower'),0,{dz:s*160,lift:s*20}),[a,b]=s>0?[z0,z1]:[-z1,-z0],m=(a+b)/2,q=(r0+r1)/2;
      parted(pc,[[r0,q],[q,r1]].flatMap(([x,y])=>[[a,m],[m,b]].map(([u,v])=>rect(x+.35,y-.35,u+.35,v-.35,.6))),'copper','Copper blocks');
    }
    for(const s of [1,-1]){
      const [r0,r1,z0,z1]=D.vs,[a,b]=s>0?[z0,z1]:[-z1,-z0],pc=piece('stability','Coil VS1 '+(s>0?'upper':'lower'),0,{dz:s*95,lift:s*20});
      parted(pc,rect(r0,r1,a,b,1.2),'copper','Stability coil');
      partedAt(pc,box(r1+.1,260,-3,3,s*70-2,s*70+2),'steel2',coilAngles,'Coil brackets');
      const pl=piece('stability','Plate '+(s>0?'upper':'lower'),0,{dz:s*70,lift:s*20}),line=D.plate.map(([r,z])=>[r,z*s]);
      parted(pl,[...offset(line,s>0?1.1:-1.1,false).map((p,i)=>offset(line,s>0?-.4:.4,false)[i]),...offset(line,s>0?-3.6:3.6,false).reverse()],'coated','Stability plate');
    }
    // ---------- Error field correction coils ----------
    {
      const E=D.efcc,at=(r,deg,z)=>{const u=unit(deg);return [u.x*r,u.y*r,z]},q=E.s/2;
      const frame=(pts,turned)=>merge([...pts.map(([r,z])=>{
        const c=turned?[[1,0],[0,1],[-1,0],[0,-1]].map(([x,y])=>{const [u,v]=[(x*turned[0]-y*turned[1]),(x*turned[1]+y*turned[0])];return [r+u*q*1.414,z+v*q*1.414]}):rect(r-q,r+q,z-q,z+q,.8);
        return arc(c,-E.half,2*E.half)}),...[-1,1].map(e=>bar(at(pts[0][0],e*E.half,pts[0][1]),at(pts[1][0],e*E.half,pts[1][1]),E.s,E.s))]);
      const k=Math.cos(9.7*DEG),l=Math.sin(9.7*DEG); // turns the section parallel to the vessel wall
      const mid=frame([[E.mid[0],E.mid[1]],[E.mid[0],-E.mid[1]]]),up=frame(E.up,[k,l]),low=frame(mirror(E.up),[k,-l]);
      for(let i=0;i<6;i++){
        const deg=20+60*i,front=zone(deg);
        add(piece('efcc','Midplane, '+deg+'°',deg,{dx:215,out:30,front}),mid,'iron','Picture-frame coil');
        add(piece('efcc','Upper, '+deg+'°',deg,{dx:190,dz:80,out:30,front}),up,'iron','Picture-frame coil');
        add(piece('efcc','Lower, '+deg+'°',deg,{dx:190,dz:-80,out:30,front}),low,'iron','Picture-frame coil');
      }
    }

    // ---------- Vacuum vessel: one sector, repeated ----------
    const ringOf=(f)=>{const u=D.vessel.map(([o,i])=>[o[0]+(i[0]-o[0])*f,o[1]+(i[1]-o[1])*f]);return [...u,...mirror(u).reverse()]};
    const Q=D.port,S=D.slant;
    {
      const w=Math.asin((Q.hy+Q.t-.4)/272.5)/DEG,v=Math.asin((S.h+S.t-.3)/246.3)/DEG;
      const angles=[-10,-w,-v,0,v,w,10],n=2*D.vessel.length;
      const holes=[{t:[-w,w],j:n-1},{t:[-v,v],j:2},{t:[-v,v],j:n-4}];
      const outer=facets(ringOf(0),ringOf(.2),angles,holes),fill=facets(ringOf(.25),ringOf(.7),angles,holes),inner=facets(ringOf(.8),ringOf(1),angles,holes);
      for(let k=0;k<18;k++){
        const pc=piece('vessel','Sector '+(k+1),20*k,{dx:135,out:40,front:zone(20*k)});
        add(pc,outer,'steel','Outer wall');add(pc,fill,'blue','Shielding between the walls');add(pc,inner,'steel','Inner wall');
      }
    }
    // ---------- Neutron shielding between vessel and coils ----------
    {
      const near=[[196,170.6],[182,173.5],[162.6,171.5],[116.6,127.4]],far=[[107.3,124],[108.7,135.8],[112,147.5],[117.6,157.5],[125.5,166],[135,172.8],[147.8,179],[166.5,182.2],[182,181.4],[196,179.4]];
      const poly=[...near,...mirror(near).reverse(),...mirror(far).reverse(),...far],g=arc(poly,-9.95,19.9,6);
      for(let k=0;k<18;k++)add(piece('shield','Sector '+(k+1),20*k,{dx:235,out:40,front:zone(20*k)}),g,'graphite','Shielding blocks');
    }

    // ---------- Ports. The bolted cover is an illustrative flat seal ----------
    {
      const f=Q.face,g=f+Q.gasket,by=Q.fy-3.6,bz=Q.fz-3.6;
      const holes=[...seq(8,k=>[-1,1].map(s=>[s*by,-bz+2*bz*k/7])).flat(),...[-1,1].flatMap(s=>[-.5,0,.5].map(e=>[e*by,s*bz]))];
      const bored=holes.map(([y,z])=>[y,z,D.bolt.r+.12]);
      const neck=merge([duct([[Q.x0,Q.hy,Q.hz],[f-Q.ft,Q.hy,Q.hz]],Q.t),flange(f-Q.ft,Q.ft,Q.fy,Q.fz,[Q.hy,Q.hz],bored)]);
      const seal=flange(f,Q.gasket,Q.hy+4,Q.hz+4,[Q.hy+1.2,Q.hz+1.2]);
      const cover=merge([flange(g,Q.ft,Q.fy,Q.fz,null,bored),box(g+Q.ft,g+Q.ft+4,-2.5,2.5,-54,54),...[-36,0,36].map(z=>box(g+Q.ft,g+Q.ft+4,-26,26,z-2.5,z+2.5))]);
      const b=D.bolt,screw=merge([drum(b.af/Math.sqrt(3),b.head,6).translate(0,b.head/2,0),drum(b.r,b.len,12).translate(0,-b.len/2,0)]).rotateZ(-Math.PI/2);
      const nut=(()=>{const s=new THREE.Shape(seq(6,k=>new THREE.Vector2(b.af/Math.sqrt(3)*Math.cos(k*Math.PI/3),b.af/Math.sqrt(3)*Math.sin(k*Math.PI/3))));const h=new THREE.Path();h.absarc(0,0,b.r+.05,0,2*Math.PI,true);s.holes.push(h);const e=new THREE.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:10});e.deleteAttribute('uv');return e.rotateY(Math.PI/2)})();
      const slant=(s)=>{const m=shift(S.at[0],0,s*S.at[1]).multiply(new THREE.Matrix4().makeRotationY(-s*S.tilt*DEG));
        return [merge([duct([[-4,S.h,S.h],[S.len,S.h,S.h]],S.t),flange(S.len,2,S.h+5,S.h+5,[S.h,S.h])]).applyMatrix4(m),box(S.len+2.1,S.len+4.6,-S.h-5,S.h+5,-S.h-5,S.h+5).applyMatrix4(m)]};
      const [upDuct,upLid]=slant(1),[lowDuct,lowLid]=slant(-1);
      for(let k=0;k<18;k++){
        const deg=20*k,front=zone(deg),n=k+1,pc=piece('ports','Midplane port, sector '+n,deg,{dx:300,out:50,front,best:n===12});
        add(pc,neck,'steel2','Port duct');
        add(pc,cover,'steel','Cover plate',{ex:[40,0,0]});add(pc,seal,'copper','Gasket',{ex:[20,0,0]});
        inst(pc,screw,'bolt',holes.map(([y,z])=>shift(g+Q.ft,y,z)),'Bolts',{ex:[80,0,0]});
        inst(pc,nut,'bolt',holes.map(([y,z])=>shift(f-Q.ft-1.6,y,z)),'Nuts',{ex:[-20,0,0]});
        for(const [s,name,d,l] of [[1,'Upper',upDuct,upLid],[-1,'Lower',lowDuct,lowLid]]){
          const p=piece('ports',name+' port, sector '+n,deg,{dx:235,dz:s*130,out:40,lift:s*20,front});
          add(p,d,'steel2','Angled duct');add(p,l,'steel','Angled cover');
        }
      }
    }

    // ---------- First wall and limiters ----------
    // Cut a straight or bent line into tiles of nearly equal height.
    function tiles(line,rows,gap,t,half,cols,side=1){
      const len=[0];for(let i=1;i<line.length;i++)len.push(len[i-1]+Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]));
      const at=(s)=>{let i=1;while(i<line.length-1&&len[i]<s)i++;const k=(s-len[i-1])/(len[i]-len[i-1]);return [line[i-1][0]+(line[i][0]-line[i-1][0])*k,line[i-1][1]+(line[i][1]-line[i-1][1])*k]};
      const L=len.at(-1),w=2*half/cols,g=[];
      for(let r=0;r<rows;r++){const a=at(L*r/rows+gap/2),b=at(L*(r+1)/rows-gap/2),l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=side*(b[1]-a[1])/l*t,nz=-side*(b[0]-a[0])/l*t;
        for(let c=0;c<cols;c++)g.push(arc([a,b,[b[0]+nx,b[1]+nz],[a[0]+nx,a[1]+nz]],-half+c*w+.05,w-.1,2))}
      return merge(g);
    }
    {
      const W=D.wall,flat=[[126.9,-50],[126.9,50]],ramp=W.inner.slice(1);
      const inner=merge([tiles(flat,10,.4,1.9,10,4,-1),tiles(ramp,6,.4,1.9,10,4,-1),tiles(mirror(ramp),6,.4,1.9,10,4,1)]);
      const strut=(s)=>arc([[231.6,52.4*s],[265.7,54.4*s],[265.7,58.4*s],[228.8,57*s]],9,2,1);
      const shoulder=(s)=>tiles(W.shoulder.map(([r,z])=>[r,z*s]),8,.4,1.5,10,4,-s);
      for(let k=0;k<18;k++){
        const deg=20*k,front=zone(deg);
        add(piece('wall','Inner wall, sector '+(k+1),deg,{dx:135,out:25,front}),inner,'tungsten','Inner wall tiles');
        for(const s of [1,-1]){const pc=piece('wall',(s>0?'Upper':'Lower')+' shoulder, sector '+(k+1),deg,{dx:135,dz:s*30,out:-25,front});add(pc,shoulder(s),'tungsten','Shoulder tiles');add(pc,strut(s),'steel2','Wall struts')}
      }
      const face=[...W.limiter,...mirror(W.limiter).reverse().slice(1)].reverse();
      const lim=tiles(face,16,.4,2,1.9,2,1),back=merge([arc([...offset(face,2.3,false),...offset(face,12,false).reverse()],-1.1,2.2,1),...[-36,0,36].map(z=>arc(rect(248,265.8,z-2,z+2),-.8,1.6,1))]);
      for(const deg of coilAngles){const pc=piece('limiters','Limiter at '+deg+'°',deg,{dx:135,out:-30,front:zone(deg)});add(pc,lim,'tungsten','Limiter tiles');add(pc,back,'steel2','Limiter beam')}
    }

    // ---------- Divertor: tile surfaces from the S1 figure, split and carrier are drawing choices ----------
    {
      const t=2.4,slab=(a,b,s)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=s*(b[1]-a[1])/l*t,z=-s*(b[0]-a[0])/l*t;return [a,b,[b[0]+x,b[1]+z],[a[0]+x,a[1]+z]]};
      const shapes={
        'Inner target':[slab([143.4,111.9],[128.8,122.3],-1)],
        'Leg divider':[slab([129.4,123.4],[146.4,118.1],-1)],
        'Outer target':[slab([147.6,117.8],[174.8,151.9],-1)],
        'Leg pocket':[slab([175.2,152.4],[181.8,159.8],-1),slab([185,158],[185,143.6],-1),[[173.2,141],[185,141],[185,143.2],[174.2,143.2]]],
        'Baffle':[slab([172.4,139.8],[164.4,121.2],-1),[[164.2,120.6],[164.4,118.4],[165.7,116.4],[168.8,114.1],[170.4,116],[167.4,118.4],[166.6,120.2]]]
      };
      // The pocket roof and right side keep their tiles outside the channel.
      shapes['Leg pocket']=[slab([175.2,152.4],[181.8,159.8],-1),[[185,157.6],[185,143.6],[187.4,143.6],[187.4,157.6]],[[174.2,138.6],[185,138.6],[185,141],[173.2,141]]];
      const ex={'Inner target':[-6,0,-34],'Leg divider':[0,0,-52],'Outer target':[10,0,-76],'Leg pocket':[24,0,-100],'Baffle':[34,0,-44]};
      const carrier=[[[130.2,126.2],[147,121],[172.4,153.4],[170.4,155],[146.4,124.6],[130.8,128.8]]];
      const ribs=[[[131.2,129],[146.2,124.8],[170,155],[163.6,160.8],[126.6,126]],[[174.8,138.2],[168.8,122.4],[171,118.2],[189.4,112],[189.4,138.2]]];
      const M=18,span=360/M;
      const make=(poly,s,o)=>o.map(([a,w])=>arc(s>0?poly:mirror(poly),a,w,Math.max(1,Math.round(w/2.5))));
      const four=seq(4,i=>[-span/2+i*span/4+.06,span/4-.12]);
      for(const s of [1,-1]){
        const cut=Object.entries(shapes).map(([k,l])=>[k,merge(l.flatMap(p=>make(p,s,four)))]);
        const base=merge([...carrier.flatMap(p=>make(p,s,[[-span/2+.04,span-.08]])),...ribs.flatMap(p=>make(p,s,[[-5.4,.8],[4.6,.8]]))]);
        for(let k=0;k<M;k++){
          const deg=20*k,pc=piece('divertor',(s>0?'Upper':'Lower')+' divertor, sector '+(k+1),deg,{dx:135,dz:s*75,lift:-s*30,front:zone(deg),best:s>0&&k===3});
          for(const [sub,g] of cut)add(pc,g,'coated',sub,{ex:[ex[sub][0],0,ex[sub][2]*s]});
          add(pc,base,'steel2','Carrier and ribs');
        }
      }
    }

    // ---------- Ion cyclotron antennas: four straps, two per port, six ports (S5) ----------
    {
      const lim=D.wall.limiter,face=(z)=>{const q=Math.abs(z);for(let i=1;i<lim.length;i++)if(lim[i][1]<=q){const [a,b]=[lim[i-1],lim[i]];return a[0]+(b[0]-a[0])*(q-a[1])/(b[1]-a[1])}return 243};
      const hw=7.9,z0=3,z1=39,zc=21,zs=(n,a,b)=>seq(n+1,i=>a+(b-a)*i/n);
      const skin=(a,b,d0,d1)=>[...zs(6,a,b).map(z=>[face(z)+d0,z]),...zs(6,a,b).reverse().map(z=>[Math.min(262.6,face(z)+d1),z])];
      const bars=merge(seq(15,i=>{const z=z0+1.2+i*(z1-z0-2.4)/14;return arc([[face(z)+1,z-.7],[face(z)+2.4,z-.7],[face(z)+2.4,z+.7],[face(z)+1,z+.7]],-hw+.35,2*hw-.7,5)}));
      const strap=(c)=>{const n=8,pos=[],idx=[],hz=13.5;const at=(z,e,d)=>{const r=face(z)+d,q=(c+e*.92)*DEG+Math.tan(10*DEG)*(z-zc)/r;return [r*Math.cos(q),r*Math.sin(q),z]};
        const quad=(a,b,c1,d1)=>{const q=pos.length/3;pos.push(...a,...b,...c1,...d1);idx.push(q,q+1,q+2,q,q+2,q+3)};
        for(let i=0;i<n;i++){const a=zc-hz+2*hz*i/n,b=zc-hz+2*hz*(i+1)/n;
          quad(at(a,-1,5),at(b,-1,5),at(b,1,5),at(a,1,5));quad(at(a,1,6.5),at(b,1,6.5),at(b,-1,6.5),at(a,-1,6.5));
          quad(at(a,-1,6.5),at(b,-1,6.5),at(b,-1,5),at(a,-1,5));quad(at(a,1,5),at(b,1,5),at(b,1,6.5),at(a,1,6.5))}
        quad(at(zc-hz,-1,5),at(zc-hz,1,5),at(zc-hz,1,6.5),at(zc-hz,-1,6.5));quad(at(zc+hz,-1,6.5),at(zc+hz,1,6.5),at(zc+hz,1,5),at(zc+hz,-1,5));
        return geometry(pos,idx)};
      const straps=merge([-6.36,-2.12,2.12,6.36].map(strap));
      const box4=merge([arc(rect(259.6,262.6,z0,z1),-hw,2*hw,6),...[-hw,hw-.3].map(a=>arc(skin(z0,z1,.8,16),a,.3,1)),...[[z0,z0+1],[z1-1,z1]].map(([a,b])=>arc(skin(a,b,.8,30),-hw+.3,2*hw-.6,6))]);
      const flip=(g)=>g.clone().applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI));
      for(const [s,name] of [[1,'above'],[-1,'below']])for(const deg of seq(6,k=>60*k)){
        const pc=piece('icrh','Sector '+(deg/20+1)+', '+name+' the midplane',deg,{dx:135,out:-45,front:zone(deg),best:s>0&&deg===60}),g=(x)=>s>0?x:flip(x);
        add(pc,g(bars),'steel','Faraday screen',{ex:[-44,0,0]});add(pc,g(straps),'copper','Current straps',{ex:[-22,0,0]});add(pc,g(box4),'steel2','Antenna box');
      }
    }

    // ---------- Cryostat and supports: schematic ----------
    {
      const C=D.cryo,a=piece('cryostat','Base',0,{dz:-520,lift:-40});
      parted(a,rect(.01,C.base,C.z0,C.z0+14,1),'blue','Cryostat base');parted(a,rect(C.base+.3,C.R+14,C.z0,C.z0+10,1),'blue','Floor ring');
      const w=piece('cryostat','Side wall',0,{dz:-520,lift:40});
      parted(w,[rect(C.R,C.R+C.t,C.z0+10.4,C.z1-6)],'steel2','Cryostat wall');
      parted(w,[-200,-15,170].map(z=>rect(C.R+C.t+.2,C.R+C.t+9,z-3,z+3)),'steel2','Wall ribs');
      const l=piece('cryostat','Lid',0,{dz:480,lift:60});
      // A shallow dish: the slope grows towards the edge, so the light runs across it without a hard line.
      const dish=seq(13,i=>{const r=.01+(C.R-24)*i/12;return [r,C.z1+46-46*(r/(C.R-24))**2]});
      add(l,merge([arc([...dish,...offset(dish,-4,false).reverse()],0,360,120),arc(rect(C.R-26,C.R+14,C.z1-5.6,C.z1+3,1),0,360,96)]),'blue','Cryostat lid',{mode:'front'});
      const p=piece('supports','Under the coils',0,{dz:-380,lift:-30});
      parted(p,rect(170,232,C.z0+14.4,C.z0+30,2),'steel2','Support ring');
      const post=box(192,212,-9,9,C.z0+30.2,-surface(202)-.6);
      partedAt(p,post,'steel',coilAngles,'Coil posts');
    }

    // Drop triangles without area, once per shared buffer.
    const seen=new Set(),a=V(),b=V(),c=V();
    root3.traverse(m=>{
      if(!m.isMesh||seen.has(m.geometry))return;
      const g=m.geometry,p=g.attributes.position,ix=g.index?.array,n=ix?.length??p.count,keep=[];seen.add(g);
      for(let j=0;j<n;j+=3){
        const [x,y,z]=ix?[ix[j],ix[j+1],ix[j+2]]:[j,j+1,j+2];
        a.fromBufferAttribute(p,x);b.fromBufferAttribute(p,y).sub(a);c.fromBufferAttribute(p,z).sub(a);
        const s=b.lengthSq()*c.lengthSq();if(s-b.dot(c)**2>s*1e-9)keep.push(x,y,z);
      }
      if(keep.length!==n)g.setIndex(keep);
    });
    return {root:root3,pieces};
  }
  root.MachineGeometry={build,D};
})(globalThis);
