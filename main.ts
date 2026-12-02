import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const DV={e:'#DIV/0!'},VA={e:'#VALUE!'},RF={e:'#REF!'},NA={e:'#NAME?'},NAA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const isE=v=>!!(v&&v.e),fi=x=>Number.isFinite(x)?x:NU,MN=Math.min,MX=Math.max,bt=v=>v?'TRUE':'FALSE';
const ty=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const cd=x=>[x.charCodeAt(0)-64,+x.slice(1)];
const rc=s=>{const p=s.replaceAll('$','').split(':'),a=cd(p[0]);if(!p[1])return[a[0],a[1],a[0],a[1],1];const b=cd(p[1]);return[MN(a[0],b[0]),MN(a[1],b[1]),MX(a[0],b[0]),MX(a[1],b[1])]};
const lx=s=>[...s.matchAll(TR)].map(m=>m[1]!=null?[0,+m[1]]:m[2]!=null?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]!=null?[2,rc(m[3])]:m[4]!=null?[3,m[4].toUpperCase()]:[4,m[5]]);
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function sv(cs){
const at=new Map(),fm=[];
for(const c of cs){const f=c.t[0]=='=';const cell={...c,f,ds:new Set(),tk:f?lx(c.t.slice(1)):null,v:f?undefined:ty(c.t)};at.set(c.r*32+c.c,cell);if(f)fm.push(cell)}
for(const f of fm)for(const t of f.tk)if(t[0]==2){const q=t[1];if(q[4]){const g=at.get(q[1]*32+q[0]);if(g&&g.f)f.ds.add(g)}else for(const g of fm)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])f.ds.add(g)}
for(const f of fm){const sn=new Set(),sk=[...f.ds];while(sk.length){const w=sk.pop();if(w===f){f.v=CI;break}if(!sn.has(w)){sn.add(w);sk.push(...w.ds)}}}
const get=(c,r)=>{const x=at.get(r*32+c);return x?x.v??(x.v=vl(pf(x.tk))??0):null};
const vl=v=>Array.isArray(v)?(v[4]?get(v[0],v[1]):VA):v;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const nm=v=>{if(isE(v)||typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return+v;const m=NR.exec(v);return m===null?VA:m[2]?+m[1]/100:+m[1]};
const st=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?bt(v):''+Number(v.toPrecision(15));
const bl=v=>{if(typeof v=='boolean'||isE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:VA};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cp=(a,b)=>{const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;const p=x==1?a.toLowerCase():+a,q=x==1?b.toLowerCase():+b;return p<q?-1:p>q?1:0};
const rq=v=>Array.isArray(v)?v:null;
function*rv(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)yield get(c,r)}
const lk=(v,list,t)=>{let found=-1,k=0;for(const x of list){if(x!==null&&!isE(x)&&rk(x)==rk(v)){const o=cp(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)found=k;else break}k++}return found};
const tr=v=>isE(v)?v:Math.trunc(v),ac=(a,l,h)=>a.length>=l&&a.length<=h,ia=(a,k)=>tr(nm(vl(a[k])));
const ea=(a,f)=>{for(const x of a){const q=rq(x);for(const v of q?rv(q):[vl(x)]){const r=f(v,q);if(r!=null)return r}}};
const ag=(a,k)=>{let s=0,n=0;const e=ea(a,(v,q)=>{if(isE(v))return v;if(q&&typeof v!='number')return;const u=q?v:nm(v);if(isE(u))return u;s=n==0?u:k<2?s+u:k==2?MN(s,u):MX(s,u);n++});return e!=null?e:k==0?fi(s):k==1?(n?fi(s/n):DV):n?s:0};
function sd(a,L){if(!ac(a,1,L==2?1:2))return VA;const t=st(vl(a[0]));if(isE(t))return t;if(L==2)return t.length;const n=a.length==2?ia(a,1):1;if(isE(n))return n;if(n<0)return VA;return L?t.slice(0,n):t.slice(-n||t.length)}
function dp(a,k){if(!ac(a,1,1))return VA;let n=nm(vl(a[0]));if(isE(n))return n;n=Math.floor(n);if(!(n>=61&&n<=2958465))return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function lf(a,m){if(!ac(a,m==0?3:2,m==0?4:3))return VA;let v;
if(m<2){v=vl(a[0]);if(isE(v))return v;if(v===null)return NAA}
const q=rq(a[m<2?1:0]);if(!q)return VA;
if(m==2){let r=ia(a,1);if(isE(r))return r;const or=q[1]==q[3]&&q[2]>q[0];let c=a.length==3?ia(a,2):or?r:1;if(isE(c))return c;if(a.length<3&&or)r=1;if(r<1||c<1)return VA;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return get(q[0]+c-1,q[1]+r-1)}
let t=1,c;
if(m==0){c=ia(a,2);if(isE(c))return c;const ap=a.length==4?bl(vl(a[3])):true;if(isE(ap))return ap;if(c<1)return VA;if(c>q[2]-q[0]+1)return RF;t=ap?1:0}
else{if(a.length==3){t=ia(a,2);if(isE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return NAA}
const k=lk(v,rv(m==0?[q[0],q[1],q[0],q[3]]:q),t);return k<0?NAA:m==0?get(q[0]+c-1,q[1]+k):k+1}
const F={
COUNT:a=>{let n=0;ea(a,(v,q)=>{if(q?typeof v=='number':v!==null&&typeof v!='object'&&!isE(nm(v)))n++});return n},
IF:a=>{if(!ac(a,2,3))return VA;const c=bl(vl(a[0]));return isE(c)?c:vl(c?a[1]:a.length==3?a[2]:false)},
VLOOKUP:a=>lf(a,0),INDEX:a=>lf(a,2),MATCH:a=>lf(a,1),
CONCAT:a=>{let s='';const e=ea(a,v=>{const t=st(v);if(isE(t))return t;s+=t});return e!=null?e:s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>sd(a,2),
DATE:a=>{if(!ac(a,3,3))return VA;const y=ia(a,0),m=ia(a,1),d=ia(a,2),e=[y,m,d].find(isE);if(e)return e;if(y<1900||y>9999)return NU;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:NU},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2)};
['SUM','AVERAGE','MIN','MAX'].forEach((n,k)=>F[n]=a=>ag(a,k));
function pf(ts){let i=0;const io=v=>!!ts[i]&&ts[i][0]==4&&ts[i][1]==v;
function ex(mp){let l=px();
while(ts[i]&&ts[i][0]==4){const op=ts[i][1];
if(op=='%'){i++;const x=nm(vl(l));l=isE(x)?x:x/100;continue}
const p=PR[op]||0;if(!p||p<mp)break;i++;
const a=vl(l),b=vl(ex(p+1));
if(op=='='||op=='<>'||op=='<'||op=='>'||op=='<='||op=='>='){if(isE(a))l=a;else if(isE(b))l=b;else{const o=cp(a===null?[0,'',false][rk(b)]:a,b===null?[0,'',false][rk(a)]:b);l=op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}}
else if(op=='&'){const s=st(a);if(isE(s))l=s;else{const u=st(b);l=isE(u)?u:s+u}}
else{const x=nm(a);if(isE(x))l=x;else{const y=nm(b);if(isE(y))l=y;else if(op=='^')l=x==0?(y==0?NU:y<0?DV:0):fi(Math.pow(x,y));else l=op=='/'&&y===0?DV:fi(op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:x/y)}}}
return l}
function px(){
if(io('-')||io('+')){const neg=io('-');i++;const v=vl(ex(6));if(!neg)return v;const x=nm(v);return isE(x)?x:x===0?0:-x}
const t=ts[i++];
if(!t)return NA;
if(t[0]<3)return t[1];
if(t[0]==3){if(io('(')){i++;const ar=[];while(ts[i]&&!io(')')){ar.push(ex(0));if(io(','))i++}i++;const f=F[t[1]];return f?f(ar):NA}return t[1]=='TRUE'?true:t[1]=='FALSE'?false:NA}
if(t[1]=='('){const v=ex(0);i++;return v}
return NA}
return ex(0)}
return get}
const ft=v=>isE(v)?v.e:typeof v=='boolean'?bt(v):typeof v=='string'?JSON.stringify(v):''+v;
for(const id of fs.readdirSync(I)){const cs=[];for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;const b=ln.indexOf('\t'),ref=ln.slice(0,b),[c,r]=cd(ref);cs.push({ref,c,r,t:ln.slice(b+1)})}const get=sv(cs);fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',cs.filter(c=>c.t[0]=='=').map(c=>`${c.ref}\t${ft(get(c.c,c.r))}\n`).join(''))}
