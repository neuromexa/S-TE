// Re-renders public/renders/*.webp from the 3D models.
// Run `npm run dev` first, then: node scripts/render.cjs  (needs Playwright + Chromium)
const {chromium}=require('playwright'),fs=require('fs');
const OUT=require('path').join(__dirname,'..','public','renders')+'/';
const BASE=process.env.BASE||'http://127.0.0.1:5173';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:800,height:600}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(BASE+'/?render=1#iletisim');await p.waitForTimeout(4000);
const jobs=await p.evaluate(()=>__jobs());console.log(jobs.length,'jobs');
const conv=async(url,q,W,H)=>p.evaluate(async([u,q,W,H])=>{const im=new Image();im.src=u;await im.decode();
const a=document.createElement('canvas');a.width=im.width;a.height=im.height;const ax=a.getContext('2d');ax.drawImage(im,0,0);
let c=a;if(W){const d=ax.getImageData(0,0,a.width,a.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;
for(let y=0;y<a.height;y++)for(let x=0;x<a.width;x++)if(d[(y*a.width+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
const bw=x1-x0+1,bh=y1-y0+1,s=Math.min(W*.9/bw,H*.88/bh);c=document.createElement('canvas');c.width=W;c.height=H;const cx=c.getContext('2d');cx.imageSmoothingQuality='high';
cx.drawImage(a,0,0,a.width,a.height,(W-bw*s)/2-x0*s,(H-bh*s)/2-y0*s+H*.02,a.width*s,a.height*s);}
return c.toDataURL('image/webp',q).split(',')[1]},[url,q,W,H]);
for(const j of jobs){const [k,f]=j.split('|');
 const u=await p.evaluate(([k,f])=>__r(k,f,1600,1200),[k,f]);
 for(const [sfx,w,h,q] of [['',1100,825,.86],['-s',360,270,.82]])
  fs.writeFileSync(OUT+k+'-'+f+sfx+'.webp',Buffer.from(await conv(u,q,w,h),'base64'));
 process.stdout.write('.');}
for(const s of ['damask','paisley','striped']){const u=await p.evaluate(s=>__sw(s),s);fs.writeFileSync(OUT+'sw-'+s+'.webp',Buffer.from(await conv(u,.85,0,0),'base64'));}
console.log('\ndone');await b.close()})();
