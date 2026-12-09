/* Lists, for each project, the photos in media/<id>/ that its page does not use anywhere,
   and writes them to extra.js (window.EXTRA). project.html adds them to the end of the photo slider.
   Run after changing a project's entry or its media:  node tools/leftover-photos.js */
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
global.window={};
require(path.join(root,'more.js'));require(path.join(root,'less.js'));
const page=fs.readFileSync(path.join(root,'project.html'),'utf8')+fs.readFileSync(path.join(root,'index.html'),'utf8');
/* photos left out on purpose: wrong project (Keramat photos filed under Wooden Joinery), or already shown in another form */
const SKIP={'wooden-joinery':/^p\d+$/,'forest-school':/^p0[012]$/,'urban-linear-park':/^d0[0-4]$/,
  hainan:/^(e01|e05|p04|p06|p07|k0)$/,'tan-kah-kee':/^d0[45]$/,'new-vernacular-ground':/^d00$/,
  'parking-day':/^p0[03]$/};  /* parking-day p00 is a Sasaran photo; p03 is the uncropped copy of ba0 */
/* optional: a file of "<path> <hash>" lines (image fingerprints); a leftover that looks like a photo already on the page is left out */
const H={};if(process.argv[2])fs.readFileSync(process.argv[2],'utf8').split('\n').forEach(l=>{const m=l.match(/media\/([^/]+)\/([^/.]+)\.jpe?g (\w+)/);if(m)(H[m[1]]=H[m[1]]||{})[m[2]]=BigInt('0x'+m[3])});
const dist=(a,b)=>{let x=a^b,n=0;while(x){n+=Number(x&1n);x>>=1n}return n};
const out={};let total=0;
for(const p of [...window.MORE,...window.LESS]){
  const dir=path.join(root,'media',p.id);if(!fs.existsSync(dir))continue;
  const files=fs.readdirSync(dir),has=new Set(files);
  const used=JSON.stringify(p);
  const left=files.filter(f=>/\.jpe?g$/i.test(f)).map(f=>f.replace(/\.jpe?g$/i,'')).filter(s=>{
    if(has.has(s+'.mp4'))return false;                       /* a film's poster */
    const q=new RegExp(`["'\`]${s}["'\`]`);
    if(q.test(used))return false;                             /* named in the entry */
    if(new RegExp(`['"]${p.id}['"][^\\n]{0,400}['"]${s}['"]`).test(page))return false; /* named for this project in the page code */
    if(p.ulpT&&/^t\d+$/.test(s))return false;                 /* Urban Linear Park's day frames */
    if(/^(sx|sxmap)/.test(s))return false;
    if(SKIP[p.id]&&SKIP[p.id].test(s))return false;
    return true}).sort();
  const h=H[p.id]||{},usedH=files.filter(f=>/\.jpe?g$/i.test(f)).map(f=>f.replace(/\.jpe?g$/i,'')).filter(x=>!left.includes(x)&&h[x]!=null).map(x=>h[x]);
  const keep=[];for(const s of left){if(h[s]==null){keep.push(s);continue}
    if(usedH.some(u=>dist(u,h[s])<=10))continue;            /* the same photo, already on the page */
    if(keep.some(k=>h[k]!=null&&dist(h[k],h[s])<=6))continue; /* the same photo twice among the leftovers */
    keep.push(s)}
  left.length=0;left.push(...keep);
  if(left.length){out[p.id]=left;total+=left.length}
}
fs.writeFileSync(path.join(root,'extra.js'),'/* photos not used elsewhere on each project page; written by tools/leftover-photos.js, shown at the end of the photo slider */\nwindow.EXTRA='+JSON.stringify(out)+';\n');
console.log(Object.entries(out).map(([k,v])=>k+': '+v.length+' ('+v.slice(0,8).join(' ')+(v.length>8?' …':'')+')').join('\n'));
console.log('total',total);
