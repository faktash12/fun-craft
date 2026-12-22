type Brush = CanvasRenderingContext2D;

// Small world-space tiles keep the detail fixed during zoom and pan.
export function farmTextures(ctx: Brush) {
  let seed = 811;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  function tile(w: number, h: number, paint: (c: Brush) => void) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    paint(canvas.getContext('2d')!);
    return canvas;
  }
  function oval(c: Brush, x: number, y: number, w: number, h: number, color: string | CanvasGradient) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    c.fill();
  }
  const grass = ctx.createPattern(tile(384, 384, c => {
    for (let i = 0; i < 65; i++) {
      const x = random()*384, y = random()*384;
      const shade = c.createRadialGradient(x,y,0,x,y,55);
      shade.addColorStop(0, i%2 ? '#fff39d29' : '#214d311a');
      shade.addColorStop(1, i%2 ? '#fff39d00' : '#214d3100');
      for (const dx of [-384,0,384]) for (const dy of [-384,0,384]) {
        c.save();
        c.translate(dx,dy);
        c.fillStyle = shade;
        c.fillRect(x-55,y-55,110,110);
        c.restore();
      }
    }
    for (let i = 0; i < 520; i++) {
      const x = random()*384, y = random()*384;
      c.strokeStyle = i%3 ? '#23492042' : '#ffef9b55';
      c.beginPath();
      c.moveTo(x-3,y-3);
      c.lineTo(x,y);
      c.lineTo(x+2,y-2-random()*4);
      c.stroke();
      if (i%43 === 0) oval(c,x,y-4,1.8,1.5,i%2 ? '#fff6d6' : '#ffcd56');
    }
  }), 'repeat')!;
  const earth = tile(120,88,c => {
    const g = c.createLinearGradient(0,0,0,88);
    for (let i=0;i<4;i++) {
      g.addColorStop(i/4,'#452819');
      g.addColorStop((i+.28)/4,'#a66c43');
      g.addColorStop((i+.5)/4,'#945635');
      g.addColorStop((i+.96)/4,'#55301e');
    }
    c.fillStyle = g;
    c.fillRect(0,0,120,88);
    for (let i=0;i<560;i++) {
      oval(c,random()*120,random()*88,random()*2+.4,random()+.3,i%2 ? '#351c1660' : '#ffc88852');
    }
    const rim = c.createLinearGradient(0,0,120,0);
    rim.addColorStop(0,'#301a11ac');
    rim.addColorStop(.14,'transparent');
    rim.addColorStop(.86,'transparent');
    rim.addColorStop(1,'#301a11ac');
    c.fillStyle = rim;
    c.fillRect(0,0,120,88);
  });
  const appleTree = tile(280,240,c => {
    c.scale(2,2);
    c.translate(70,60);
    oval(c,-14,41,42,10,'#20392442');
    oval(c,-4,41,19,5,'#19261955');
    const bark = c.createLinearGradient(-9,0,9,0);
    bark.addColorStop(0,'#412a1c');
    bark.addColorStop(.65,'#85502e');
    bark.addColorStop(1,'#bd8450');
    c.fillStyle = bark;
    c.fill(new Path2D('M-14 42 Q-3 30 -9 15 L-24 2 L-4 12 L6 3 Q4 29 13 42 Z'));
    for (const [x,y,r] of [[-21,0,24],[17,3,26],[0,-19,29],[-6,5,21],[24,-13,19]]) {
      const crown = c.createRadialGradient(x+6,y-10,1,x,y,r);
      crown.addColorStop(0,'#a4c950');
      crown.addColorStop(.56,'#568634');
      crown.addColorStop(1,'#235332');
      oval(c,x,y,r,r,crown);
      for (let i=0;i<95;i++) {
        const a=random()*Math.PI*2, d=Math.sqrt(random())*r;
        const lx=Math.cos(a)*d, ly=Math.sin(a)*d;
        oval(c,x+lx,y+ly,1+random()*3,1+random()*2,
          lx-ly>6 ? '#dbea7188' : i%2 ? '#163a2466' : '#79a83e99');
      }
    }
    for (const [x,y] of [[-27,3],[-14,-18],[8,-30],[24,-4],[2,10],[-3,-6]]) {
      oval(c,x-1,y+2,5,4,'#20382180');
      oval(c,x,y,4,4.4,'#bd3631');
      oval(c,x+1,y-1,3,3,'#f25a32');
      oval(c,x+2,y-2,1,1,'#ffdf9e');
    }
  });
  const pond = tile(430,152,c => {
    const g = c.createLinearGradient(0,0,0,152);
    g.addColorStop(0,'#346663');
    g.addColorStop(.22,'#468b98');
    g.addColorStop(.57,'#388ba6');
    g.addColorStop(.92,'#64bfb6');
    g.addColorStop(1,'#b4d59a');
    oval(c,215,76,215,76,g);
    c.globalCompositeOperation = 'source-atop';
    for (let i=0;i<340;i++) {
      oval(c,random()*430,random()*152,2+random()*12,.4+random(),i%3 ? '#e1ffff44' : '#164d662f');
    }
  });
  return {grass,earth,appleTree,pond};
}
