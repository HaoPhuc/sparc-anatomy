// How SPARC looks and opens. The shared viewer of the frame reads this.
(function(root) {
  // Oblique line drawing of the field coils, the ring coils and the solenoid, from the same numbers as machine.js, with the rear half faded.
  function drawing({tf, pf, cs}) {
   const elevation = 20 * Math.PI / 180, tilt = Math.sin(elevation), rise = Math.cos(elevation), rear = [], front = [];
   const at = (r, z, a) => (r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)*tilt - z*rise).toFixed(1);
   const step = tf.outline.filter((_,i) => i%3===0);
   for (let i=0; i<tf.n; i++) {
     const a = (tf.first+i*360/tf.n)*Math.PI/180;
     (Math.sin(a)<0 ? rear : front).push('<path d="M'+step.map(([r,z]) => at(r,z,a)).join('L')+'Z"/>');
   }
   const ring = (r, z) => '<ellipse cx="0" cy="'+(-z*rise).toFixed(1)+'" rx="'+r+'" ry="'+(r*tilt).toFixed(1)+'"/>';
   const rings = pf.slice(1).map(([,r0,r1,z0,z1]) => ring((r0+r1)/2,(z0+z1)/2));
   const below = pf.slice(1).map(([,r0,r1,z0,z1]) => ring((r0+r1)/2,-(z0+z1)/2)), top = cs.at(-1), w = top[2], h = top[4]*rise;
   return '<g opacity=".34">'+rear.join('')+'</g><g class="bands" opacity=".5">'+below.join('')+'</g><g class="stack"><path d="M'+[-w,-h]+'V'+h+'M'+[w,-h]+'V'+h+'"/>'+ring(w,top[4])+'</g><g opacity=".8">'+front.join('')+'</g><g class="bands">'+rings.join('')+'</g>';
  }

  // The glow follows the outline and the four legs of D.plasma in machine.js. A pink edge, brightest near the two X-points.
  // The colour is a drawing choice.
  function plasma(THREE, D) {
    const { edge, zx, w, legs } = D.plasma, a = 57;
    const segments = legs.flatMap((l) => l.slice(1).map((q, i) => [...l[i], ...q]));
    const reach = Math.max(...edge.map((q) => q[1])) + 1, top = Math.max(...legs.flat().map((q) => q[1])) + w;
    return {
      reach, top, bottom: -top, step: a / 15, gain: 1,
      edge: [0.92, 0.075, 0.61], core: [1.0, 0.27, 0.50], tint: [1.35, 0.62, 0.62],
      uniforms: {
        uEdge: { value: edge.map((q) => new THREE.Vector2(...q)) },
        uX: { value: zx },
        uA: { value: a },
        uLegs: { value: segments.map((q) => new THREE.Vector4(...q)) },
        uLegW: { value: w },
      },
      glsl: `
  uniform vec2 uEdge[${edge.length}];
  uniform vec4 uLegs[${segments.length}];
  uniform float uLegW, uX, uA;
  // Zero on the outline, close to one on the axis.
  float interior(float r, float h) {
    float k = abs(h) / uX * ${edge.length - 1}.0;
    if (k >= ${edge.length - 1}.0) return -1.0;
    vec2 e = mix(uEdge[int(k)], uEdge[int(k) + 1], fract(k));
    float m = 0.5 * (e.x + e.y), b = 0.5 * (e.y - e.x);
    return (b * b - (r - m) * (r - m)) / (uA * uA);
  }
  float leg(vec2 q) {
    float d = 1e6;
    for (int i = 0; i < ${segments.length}; ++i) {
      vec2 a = uLegs[i].xy, b = uLegs[i].zw - a, c = q - a;
      d = min(d, length(c - b * clamp(dot(c, b) / dot(b, b), 0.0, 1.0)));
    }
    return max(0.0, 1.0 - d / uLegW);
  }
  // Illustrative glow: a thin cooler edge, strongest near the two X-points and along the four legs. The hot core stays clear.
  vec2 glow(vec3 p) {
    float r = length(p.xy), d = interior(r, p.z), weight = 0.0;
    float ends = smoothstep(0.45, 1.05, abs(p.z) / uX);
    if (d > 0.0) weight = smoothstep(0.0, 0.10, d) * (1.0 - smoothstep(0.10, 0.46, d)) * (0.34 + 0.95 * ends) + 0.008;
    if (abs(p.z) > uX) { float l = leg(vec2(r, abs(p.z))); weight += 1.7 * l * l * (3.0 - 2.0 * l); }
    return vec2(weight, ends);
  }`,
    };
  }

  // The frame hides the pieces of the cut sectors until their part is selected. SPARC brings back only the chosen piece,
  // and leaves the cryostat out of the exploded view because it would hide the spread-out machine.
  function visible(mesh, state, iso) {
    if (iso.part) return true;
    const id = mesh.userData.part, piece = mesh.userData.piece;
    if (state.explode) return state.select === id || !root.MACHINE_DOCS.VESSEL_VIEW.parts.includes(id);
    if (!state.cut) return true;
    return piece.userData.front ? state.selPiece === piece : mesh.userData.mode !== 'front';
  }

  // Why the machine is small: SPARC and ITER plasma sections on one scale and one axis. Every number comes from DOCS.SIZE.
  function sizeDrawing(){
   const Z=root.MACHINE_DOCS.SIZE,ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
   const put=(tag,at,text)=>{const e=document.createElementNS(ns,tag);for(const k in at)e.setAttribute(k,at[k]);if(text!=null)e.textContent=text;svg.append(e);return e};
   svg.setAttribute('viewBox','-0.5 -4.35 9.6 9.1');svg.setAttribute('class','sizes');svg.setAttribute('role','img');
   svg.setAttribute('aria-label','Plasma cross-sections on one scale. '+Z.machines.map(m=>m.name+': major radius '+m.R+' m, minor radius '+m.a+' m, field '+m.B+' T').join('. ')+'.');
   put('line',{class:'axis',x1:0,x2:0,y1:-4.2,y2:4.2});
   for(const m of Z.machines){
    const pts=[];for(let i=0;i<72;i++){const t=i*5*Math.PI/180;pts.push((m.R+m.a*Math.cos(t+Math.asin(m.delta)*Math.sin(t))).toFixed(3)+' '+(-m.kappa*m.a*Math.sin(t)).toFixed(3))}
    put('path',{class:'section '+m.kind,d:'M'+pts.join('L')+'Z'});
    const y=m.kind==='own'?1.75:.15;
    put('text',{class:m.kind,x:m.R,y,'text-anchor':'middle'},m.name);put('text',{class:'field '+m.kind,x:m.R,y:y+.62,'text-anchor':'middle'},m.B+' T');
   }
   put('line',{class:'bar',x1:0,x2:2,y1:4.45,y2:4.45});put('text',{x:2.15,y:4.6},'2 m');
   return svg;
  }
  function whySmall(app){
   const Z=root.MACHINE_DOCS.SIZE,rows=Z.rows.map(([k,v,t])=>[k,v,t]),out=[sizeDrawing(),app.el('p','',Z.lead)];
   for(const [h,t,refs] of Z.steps){const p=app.withTerms(t);app.refLinks(p,refs);out.push(app.el('h3','',h),p)}
   app.openDialog(Z.title,...out,app.el('h3','','The numbers'),app.specTable(rows));
  }
  // The card in the Machine pane that opens the comparison.
  function overview(box, app) {
    const SIZE = root.MACHINE_DOCS.SIZE;
    const why = app.el('button', 'why'), text = app.el('span');
    why.type = 'button';
    why.onclick = () => whySmall(app);
    text.append(app.el('strong', '', SIZE.title), app.el('span', '', SIZE.short));
    why.append(sizeDrawing(), text);
    box.append(why);
  }

  root.MACHINE = {
    scale: { unit: 'cm', cmPerUnit: 1, line: 1.4, floorZ: -345, floorR: 640, dist: 3600, zMax: 335 },
    home: { az: -128, el: 24 },
    start: { cut: true },
    matte: ['iron', 'wrap', 'blue', 'graphite'],
    fine: ['beryllium', 'tungsten', 'coated', 'graphite'], // fasteners and wall tiles only clutter the ghost
    legend: [['steel', 'Steel'], ['bronze', 'Superconducting ring coils'], ['copper', 'Copper, and superconducting tape in the field coils'], ['iron', 'Error field coils'], ['blue', 'Shielding between the vessel walls'], ['graphite', 'Neutron shielding blocks'], ['tungsten', 'Wall and limiter tiles'], ['coated', 'Divertor tiles and stability plates'], ['plasma', 'Plasma']],
    draft: 'SPARC · V2 DESIGN, 2020',
    say: 'Inspect divertor',
    drawing, plasma, visible, overview,
    // A link that does not name the view opens in the cutaway, as the first visit does.
    fromLink: (query) => { if (!query.has('cut')) query.set('cut', '1'); },
  };
})(globalThis);
