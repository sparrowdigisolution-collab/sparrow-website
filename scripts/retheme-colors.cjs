// One-off: remap blue hex literals to the Sparrow espresso / gold / cream palette.
const fs = require('fs'), path = require('path');
const toHsl = (h) => { let r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4,6),16)/255;
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn; let s=0,H=0;
  if(d){ s=d/(1-Math.abs(2*l-1)); H= mx===r?((g-b)/d)%6: mx===g?(b-r)/d+2:(r-g)/d+4; H=(H*60+360)%360; } return {H,s,l}; };
const fromHsl = (H,s,l) => { const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((H/60)%2-1)),m=l-c/2; let [r,g,b]=
  H<60?[c,x,0]:H<120?[x,c,0]:H<180?[0,c,x]:H<240?[0,x,c]:H<300?[x,0,c]:[c,0,x];
  return [r,g,b].map(v=>Math.round((v+m)*255).toString(16).padStart(2,'0')).join(''); };
const map = (hex) => { const {H,s,l}=toHsl(hex); if(H<185||H>250||s<0.25) return null;
  if(l<0.34) return '#'+fromHsl(28,0.45,Math.max(0.04,l*0.62));      // espresso
  if(l<0.75) return '#'+fromHsl(40,0.62,Math.min(0.55,0.30+l*0.45)); // gold
  return '#'+fromHsl(38,0.45,0.5+l*0.47); };                         // cream
const walk = (d) => fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
for (const f of [...walk('src').filter(f=>/\.(jsx|css)$/.test(f)), 'index.html']) {
  let t=fs.readFileSync(f,'utf8'), n=0;
  t=t.replace(/#([0-9a-fA-F]{6})\b/g,(m,h)=>{const r=map(h); if(r){n++;return r;} return m;});
  if(f.endsWith('index.css')) t=t.replace(/rgba\(0, 102, 255,/g,'rgba(184, 134, 43,');
  if(f.endsWith('OrbitalEcosystem.jsx')) t=t.replace(/rgba\(24,102,236,/g,'rgba(184,134,43,');
  if(n||f.endsWith('index.css')||f.endsWith('OrbitalEcosystem.jsx')) fs.writeFileSync(f,t);
  if(n) console.log(f,n);
}
