import * as THREE from 'three';

// The orthographic camera matches the original game's tile projection and hit areas.
const api = window.HayPremium;
if (api) {
  try { install(api); } catch (error) { console.warn('3D renderer unavailable. Using Canvas.', error); }
}
function install(api) {
  const canvas = document.createElement('canvas');
  canvas.id = 'premium-world';
  canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: false});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  api.canvas.before(canvas);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#c6e5d4');
  const camera = new THREE.OrthographicCamera();
  const elevation = Math.asin(23 / 45);
  camera.position.set(100, Math.tan(elevation) * Math.sqrt(20000), 100);
  camera.lookAt(0, 0, 0);
  camera.near = .1;
  camera.far = 500;
  scene.add(new THREE.HemisphereLight('#e2f7ff', '#b7bf75', 2.0));
  const sun = new THREE.DirectionalLight('#fff1ca', 2.5);
  sun.position.set(-8, 24, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, {left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 75});
  sun.shadow.normalBias = .035;
  sun.shadow.bias = -.0002;
  sun.shadow.radius = 3;
  sun.target.position.set(8,0,8);
  scene.add(sun, sun.target);
  const materials = new Map();
  function material(color, roughness = .82) {
    const key = color + '/' + roughness;
    if (!materials.has(key)) materials.set(key, new THREE.MeshStandardMaterial({color, roughness}));
    return materials.get(key);
  }
  const cube = new THREE.BoxGeometry(1,1,1);
  const ball = new THREE.SphereGeometry(1,12,9);
  const cylinder = new THREE.CylinderGeometry(1,1,1,10);
  function mesh(parent, geometry, color, position, size) {
    const node = new THREE.Mesh(geometry,material(color));
    node.position.set(...position);
    node.scale.set(...size);
    node.castShadow = true;
    node.receiveShadow = true;
    parent.add(node);
    return node;
  }
  const block = (p,x,y,z,w,h,d,col) => mesh(p,cube,col,[x,y+h/2,z],[w,h,d]);
  const sphere = (p,x,y,z,w,h,d,col) => mesh(p,ball,col,[x,y,z],[w,h,d]);
  const ground = block(scene,9,-.24,8,25,.2,23,'#acd66a');
  const entries = new Map();
  let serial = {}, time = 0;
  const seasonColors = {spring:'#acd66a',summer:'#c0d579',autumn:'#d6bb7e',winter:'#e8f1ec'};
  const grass = new THREE.InstancedMesh(new THREE.ConeGeometry(.032,.14,3), material('#7eaf47'), 1100);
  const matrix = new THREE.Matrix4();
  let seed=619;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(let i=0;i<1100;i++) {
    let x=-3+random()*25, z=-3+random()*23;
    if ((x>=15&&z>=10)||(x<1&&z>=14)||(x>=18&&z<3)||(z>=5&&z<7)||(x>=4&&x<5)) { x=-100; }
    matrix.makeTranslation(x,-.07,z);
    grass.setMatrixAt(i,matrix);
  }
  grass.receiveShadow=true;
  scene.add(grass);
  function cached(type, signature, create) {
    const key=type+':'+(serial[type]=(serial[type]||0)+1);
    let entry=entries.get(key);
    if(entry?.signature!==signature) {
      if(entry) {
        scene.remove(entry.node);
        entry.node.traverse(n=>{if(n.geometry && ![cube,ball,cylinder].includes(n.geometry))n.geometry.dispose()});
      }
      const node = new THREE.Group();
      create(node);
      scene.add(node);
      entry={node,signature};
      entries.set(key,entry);
    }
    entry.used=true;
    entry.node.visible=true;
    return entry.node;
  }
  const heightScale=1/(Math.sqrt(2)*45*Math.cos(elevation));
  function box(x,y,w,d,h,col,side,top) {
    cached('box',[x,y,w,d,h,col].join(),p=>{
      block(p,x+w/2,0,y+d/2,w,h*heightScale,d,col);
      if(col==='#e84e38') {
        const H=h*heightScale;
        // Windshield on the forward face, with a central frame and wipers.
        block(p,x+w+.022,H*.43,y+d*.5,.045,H*.43,d*.8,'#fff1d2');
        block(p,x+w+.048,H*.47,y+d*.5,.023,H*.33,d*.69,'#83cce2');
        block(p,x+w+.064,H*.46,y+d*.5,.014,H*.35,.025,'#fbe4ba');
        // Side window, painted door, handle and mirror.
        block(p,x+w*.48,H*.46,y+d+.023,w*.7,H*.4,.045,'#ffe9c4');
        block(p,x+w*.48,H*.5,y+d+.052,w*.56,H*.29,.023,'#a3e0eb');
        block(p,x+w*.48,H*.52,y+d+.068,.025,H*.29,.012,'#f5ead2');
        block(p,x+w*.32,H*.25,y+d+.04,w*.16,.025,.04,'#ffe2b8');
        block(p,x+w*.94,H*.38,y+d+.12,.06,.025,.16,'#5b6663');
        block(p,x+w*.98,H*.4,y+d+.19,.08,.1,.04,'#d4eced');
        // Pale bumper and a pair of headlights.
        block(p,x+w+.05,.08,y+d*.5,.1,.07,d*.93,'#f9dfb7');
        for(const dz of [.17,.83])block(p,x+w+.064,H*.19,y+d*dz,.03,.07,.12,'#fff5c3');
      }
      // Catch light along the top edges of piers, crates and fence posts.
      if(h>12)block(p,x+w/2,h*heightScale-.025,y+d/2,w+.025,.035,d+.025,top||'#ffe7b5');
    });
  }
  function tile(x,y,col) {
    if(['#82d44d','#8cde55','#a6c956','#b6d36b','#bc9856','#d4b46d','#dceaf1','#f0f6fa'].includes(col)) return;
    const water=['#209fd9','#35b9ed'].includes(col);
    cached('tile',[x,y,col].join(),p=>{
      if(water) {
        const n=block(p,x+.5,-.035,y+.5,1,.09,1,'#5dc7d5');
        n.material=material('#55c4d8',.21);
        const wave=block(p,x+.5,.064,y+.44,.3,.007,.018,'#b6eef0');
        wave.castShadow=false;
      } else {
        const dirt=['#946039','#6e482c'].includes(col);
        block(p,x+.5,-.09,y+.5,.99,.1,.99,dirt?'#c49362':col);
        if(dirt)for(let r=0;r<4;r++)block(p,x+.5,.015,y+.12+r*.24,.88,.025,.075,'#dbac7b');
      }
    });
  }
  function barn(x,y,w,d,h,color) {
    cached('barn',[x,y,w,d,h,color].join(),p=>{
      const H=h*heightScale;
      const roofH=.45;
      block(p,x+w/2,-.03,y+d/2,w+.2,.16,d+.2,'#d5cbb5');
      block(p,x+w/2,.08,y+d/2,w,H,d,color);
      const geometry=new THREE.BufferGeometry();
      const x0=x-.16,x1=x+w+.16,xm=x+w/2,z0=y-.18,z1=y+d+.18,base=H+.1,tip=base+roofH;
      const verts=[
        x0,base,z0,xm,tip,z0,x0,base,z1, xm,tip,z0,xm,tip,z1,x0,base,z1,
        xm,tip,z0,x1,base,z0,x1,base,z1,xm,tip,z0,x1,base,z1,xm,tip,z1,
        x0,base,z1,xm,tip,z1,x1,base,z1,x0,base,z0,x1,base,z0,xm,tip,z0];
      geometry.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
      geometry.computeVertexNormals();
      const roof=new THREE.Mesh(geometry,material('#c96943'));
      roof.material.side=THREE.DoubleSide;roof.castShadow=true;roof.receiveShadow=true;p.add(roof);
      for(let i=0;i<=Math.ceil(d/.23);i++){
        const z=y-.12+i*.23;
        for(const direction of [-1,1]) {
          const beam=block(p,xm+direction*w/4,base+roofH/2,z,Math.hypot(w/2+.16,roofH),.026,.035,'#df8d5a');
          beam.rotation.z=direction*-Math.atan2(roofH,w/2+.16);
        }
      }
      block(p,x+w/2,base+roofH-.015,y+d/2,.09,.09,d+.4,'#e9aa78');
      block(p,x+w*.5,.08,y+d+.025,w*.29,H*.7,.045,'#7e573a');
      for(const dx of [-.17,.17])block(p,x+w*.5+dx,.11,y+d+.055,.025,H*.6,.014,'#d5a86d');
      block(p,x+w*.5,.08,y+d+.065,w*.32,.045,.03,'#efe2ba');
      for(const wx of [x+w*.16,x+w*.84]) {
        block(p,wx,H*.4,y+d+.03,w*.16,H*.32,.04,'#fff0cc');
        block(p,wx,H*.43,y+d+.056,w*.12,H*.24,.025,'#92dce4');
        block(p,wx,H*.42,y+d+.08,.022,H*.27,.015,'#fff3d8');
        block(p,wx,H*.54,y+d+.08,w*.15,.022,.015,'#fff3d8');
        block(p,wx,H*.38,y+d+.07,w*.2,.04,.09,'#e3c490');
      }
      // Timber corner posts and pale plinths give every building readable depth.
      for(const px of [x+.025,x+w-.025])block(p,px,.07,y+d+.03,.06,H,.07,'#f6dfb6');
      block(p,x+w+.02,H*.4,y+d*.45,.04,H*.3,d*.25,'#a5dce3');
      block(p,x+w*.8,H+.08,y+d*.22,.18,.42,.18,'#d5b68c');
      block(p,x+w*.8,H+.48,y+d*.22,.23,.06,.23,'#f4d9a6');
    });
  }
  function tree(x,y) {
    const p=cached('tree',[x,y].join(),p=>{
      block(p,x,0,y,.13,.8,.13,'#a77b45');
      for(let j=0;j<7;j++){
        const a=j*2.4,r=j===0?0:.23;
        sphere(p,x+Math.sin(a)*r,.76+(j%3)*.17,y+Math.cos(a)*r,.33,.36,.32,['#86b749','#a9ce61','#6da34b'][j%3]);
      }
      for(let j=0;j<5;j++) {
        const a=j*1.9;
        sphere(p,x+Math.sin(a)*.31,.85+(j%2)*.2,y+Math.cos(a)*.31,.055,.062,.055,'#ed7952');
      }
    });
    p.rotation.z=Math.sin(time*.0007+x)*.007;
  }
  function animal(x,y,i,t) {
    const p=cached('animal',[x,y,i].join(),p=>{
      p.position.set(x,0,y);
      const col=['#fff6d8','#fff7e6','#faf1df','#f4b9ae'][i];
      const body=i===0?.18:.29;
      sphere(p,0,.27,0,body,.2,.18,col);
      sphere(p,.22,.4,0,.13,.14,.13,col);
      for(const a of [-1,1])for(const b of [-1,1])block(p,a*body*.65,.015,b*.1,.045,.16,.05,i===0?'#eab053':'#a28262');
      sphere(p,.32,.39,.07,.022,.028,.018,'#3c4339');
      if(i===0){
        sphere(p,.25,.54,0,.055,.07,.04,'#e87756');
        block(p,.35,.35,0,.1,.05,.07,'#f6c35b');
      }else{
        sphere(p,.35,.32,0,.065,.05,.09,i===3?'#eaa093':'#d7c4a1');
        for(const a of [-1,1])sphere(p,.21,.51,a*.13,.07,.025,.055,col);
      }
      if(i===1)for(let j=0;j<3;j++)sphere(p,-.12+j*.1,.37,.13,.07,.07,.025,'#5a5c4c');
      if(i===2)for(let j=0;j<8;j++)sphere(p,Math.sin(j*2.3)*.18,.3+(j%3)*.055,Math.cos(j*2.3)*.12,.11,.1,.1,col);
    });
    p.position.x=x+Math.sin(t/900+i)*.11;
    p.position.y=Math.abs(Math.sin(t/340))*.012;
  }
  // Use raised soil furrows instead of the old dark flat stripe polygons.
  const originalFace=api.face;
  function face(coords,col) {
    if(col==='#6e482c')return;
    originalFace(coords,col);
  }
  let lastWidth=0,lastHeight=0;
  const original=api.install({
    box,tile,barn,tree,animal,face,
    begin(t) {
      time=t;serial={};
      for(const entry of entries.values())entry.used=false;
    },
    end() {
      const f=api.frame(),W=f.width,H=f.height;
      for (let i=0;i<f.fields.length;i++) {
        const field=f.fields[i];
        if(!field)continue;
        const x=5+i%7*1.1,y=8+Math.floor(i/7)*1.1;
        cached('crop',[i,field.seed,field.end<=Date.now()].join(),p=>{
          const mature=field.end<=Date.now();
          for(let a=0;a<3;a++)for(let b=0;b<3;b++) {
            const px=x+.18+a*.3,pz=y+.18+b*.3,h=mature?.3:.18;
            block(p,px,0,pz,.018,h,.018,'#64984b');
            const leaf=sphere(p,px-.045,h*.5,pz,.075,.025,.035,'#7ab555');
            leaf.rotation.z=-.45;
            sphere(p,px,h,pz,.048,mature?.095:.05,.048,f.seedColors[field.seed]||'#e8c365');
          }
        });
      }
      if(W!==lastWidth||H!==lastHeight){renderer.setSize(W,H,false);lastWidth=W;lastHeight=H;}
      ground.material.color.set(seasonColors[f.season]||seasonColors.spring);
      grass.visible=f.season!=='winter';
      const k=Math.sqrt(2)*45*f.zoom;
      camera.left=(-W/2-f.panX)/k;camera.right=(W/2-f.panX)/k;
      camera.top=(H*.16+f.panY)/k;camera.bottom=camera.top-H/k;
      camera.updateProjectionMatrix();
      for(const entry of entries.values())entry.node.visible=entry.used;
      renderer.render(scene,camera);
    }
  });
  document.documentElement.classList.add('premium-3d');
  // A lost WebGL context immediately restores the original, playable Canvas scene.
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();original();canvas.remove();
    document.documentElement.classList.remove('premium-3d');
  });
}
