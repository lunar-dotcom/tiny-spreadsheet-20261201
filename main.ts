import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const eV={e:'#VALUE!'},eA={e:'#N/A'},eR={e:'#REF!'},eU={e:'#NUM!'},eD={e:'#DIV/0!'},eN={e:'#NAME?'},eC={e:'#CIRC!'};
const isE=v=>v&&v.e;
const NR=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const DR=/(?<![A-Za-z0-9_.])\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?(?![A-Za-z0-9_.(])/g;
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const cof=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const F=x=>isFinite(x)?x:eU;
function Z(cells){
const at={},fs=[];
for(const x of cells){x.f=x.content[0]=='=';if(x.f)fs.push(x);else x.v=cof(x.content);at[x.r*32+x.c]=x;}
for(const f of fs){const s=new Set();
for(const m of f.content.matchAll(DR)){const p=m[0].replaceAll('$','').split(':'),A=cr(p[0]);
if(p.length==1){const g=at[A[1]*32+A[0]];if(g&&g.f)s.add(g);}
else{const B=cr(p[1]),c1=Math.min(A[0],B[0]),c2=Math.max(A[0],B[0]),r1=Math.min(A[1],B[1]),r2=Math.max(A[1],B[1]);
for(const g of fs)if(g.c>=c1&&g.c<=c2&&g.r>=r1&&g.r<=r2)s.add(g);}}
f.dp=[...s];}
const R2=(a,b,s)=>a===b||a.dp.some(y=>!s.has(y)&&s.add(y)&&R2(y,b,s));
const cc=new Set(fs.filter(f=>f.dp.some(y=>R2(y,f,new Set()))));
const val=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return eC;
if(x.v===undefined)x.v=norm(parse(x.content.slice(1)))??0;return x.v;};
const norm=v=>Array.isArray(v)?v[0]==v[2]&&v[1]==v[3]?val(v[0],v[1]):eV:v;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o;};
const N=v=>{v=norm(v);return typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:eV)(NR.exec(v));};
const T=v=>{v=norm(v);if(typeof v=='string')return v;if(v===null)return '';if(isE(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)));};
const U=v=>{v=norm(v);if(typeof v=='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??eV;};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const D=(a,b)=>{a=norm(a);b=norm(b);const z=(v,t)=>v??(typeof t=='number'?0:typeof t=='string'?'':false);a=z(a,b);b=z(b,a);
const x=R(a),y=R(b);if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;};
const K=v=>{const n=N(v);return isE(n)?n:Math.trunc(n);};
const argc=(a,l,h)=>a.length<l||a.length>h;
const M=a=>{const o=[];for(const x of a){if(Array.isArray(x)){for(const v of C(x)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(x);if(isE(v))return v;o.push(v);}}return o;};
const J=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||isE(x)||typeof x!=typeof v)continue;const o=D(x,v);
if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
function S(a,l){if(argc(a,1,2))return eV;const t=T(a[0]);if(isE(t))return t;
const n=a.length==2?K(a[1]):1;if(isE(n))return n;if(n<0)return eV;
return l?t.slice(0,n):n==0?'':t.slice(-n);}
function P(a,k){if(argc(a,1,1))return eV;const n=K(a[0]);if(isE(n))return n;
if(n<61||n>2958465)return eU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const FN={
SUM:a=>{const x=M(a);return isE(x)?x:F(x.reduce((s,v)=>s+v,0));},
AVERAGE:a=>{const x=M(a);return isE(x)?x:x.length?F(x.reduce((s,v)=>s+v,0)/x.length):eD;},
MIN:a=>{const x=M(a);return isE(x)?x:x.length?x.reduce((m,v)=>v<m?v:m):0;},
MAX:a=>{const x=M(a);return isE(x)?x:x.length?x.reduce((m,v)=>v>m?v:m):0;},
COUNT:a=>{let n=0;for(const x of a){if(Array.isArray(x)){for(const v of C(x))if(typeof v=='number')n++;continue;}
if(typeof x=='number')n++;else if(typeof x=='boolean'||(typeof x=='string'&&!isE(N(x))))n++;}return n;},
IF:a=>{if(argc(a,2,3))return eV;const c=U(a[0]);if(isE(c))return c;return c?norm(a[1]):a.length==3?norm(a[2]):false;},
VLOOKUP:a=>{if(argc(a,3,4))return eV;const v=norm(a[0]);if(isE(v))return v;if(v===null)return eA;
const q=Array.isArray(a[1])?a[1]:null;if(!q)return eV;const c=K(a[2]);if(isE(c))return c;
const p=a.length==4?U(a[3]):true;if(isE(p))return p;if(c<1)return eV;if(c>q[2]-q[0]+1)return eR;
const k=J(v,C([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?eA:val(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(argc(a,2,3))return eV;const q=Array.isArray(a[0])?a[0]:null;if(!q)return eV;
let r=K(a[1]);if(isE(r))return r;let c=1;
if(a.length==3){c=K(a[2]);if(isE(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}
if(r<1||c<1)return eV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return eR;return val(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(argc(a,2,3))return eV;const v=norm(a[0]);if(isE(v))return v;if(v===null)return eA;
const q=Array.isArray(a[1])?a[1]:null;if(!q)return eV;let t=1;
if(a.length==3){t=K(a[2]);if(isE(t))return t;t=Math.sign(t);}
if(q[1]!=q[3]&&q[0]!=q[2])return eA;const k=J(v,C(q),t);return k<0?eA:k+1;},
CONCAT:a=>{let s='';for(const x of a){for(const v of Array.isArray(x)?C(x):[x]){const t=T(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>S(a,1),RIGHT:a=>S(a,0),
LEN:a=>{if(argc(a,1,1))return eV;const t=T(a[0]);return isE(t)?t:t.length;},
DATE:a=>{if(argc(a,3,3))return eV;const p=a.map(K);for(const v of p)if(isE(v))return v;
const[y,m,d]=p;if(y<1900||y>9999)return eU;
const s=Math.floor(Date.UTC(y,m-1,d)/864e5)+25569;return s>=61&&s<=2958465?s:eU;},
YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2)};
function bn(op,a,b){a=norm(a);b=norm(b);
if(op=='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t;}
if('<><=>='.includes(op)){if(isE(a))return a;if(isE(b))return b;const o=D(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if(op=='^'){if(x==0&&y==0)return eU;if(x==0&&y<0)return eD;const p=Math.pow(x,y);return p!=p?eU:F(p);}
return op=='+'?F(x+y):op=='-'?F(x-y):op=='*'?F(x*y):y==0?eD:F(x/y);}
function parse(src){const ts=[];let i=0,j=0,m;TR.lastIndex=0;
while(j<src.length){TR.lastIndex=j;if(!(m=TR.exec(src)))break;j=TR.lastIndex;ts.push(m);}
const isO=v=>ts[i]&&ts[i][5]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5])){const o=ts[i++][5];a=bn(o,a,nx());}return a;};
const prim=()=>{const t=ts[i++];
if(t[1]!==undefined)return+t[1];
if(t[2]!==undefined)return t[2].slice(1,-1).replaceAll('""','"');
if(t[3]!==undefined){const p=t[3].replaceAll('$','').split(':'),A=cr(p[0]);if(p.length==1)return[A[0],A[1],A[0],A[1]];const B=cr(p[1]);return[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];}
if(t[4]!==undefined){const w=t[4].toUpperCase();
if(isO('(')){i++;const a=[];if(!isO(')')){a.push(cmp());while(isO(',')){i++;a.push(cmp());}}i++;return Object.hasOwn(FN,w)?FN[w](a):eN;}
return w=='TRUE'?true:w=='FALSE'?false:eN;}
const e=cmp();return i++,e;};
const un=()=>{if(isO('-')||isO('+')){const o=ts[i++][5],v=un();if(o=='+')return norm(v);const x=N(v);return isE(x)?x:x==0?0:-x;}return prim();};
const pc=()=>{let a=un();while(isO('%')){i++;const x=N(a);a=isE(x)?x:x/100;}return a;};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();}
return val;}
const f=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v==0?0:v);
for(const id of fs.readdirSync(I).sort()){const cells=[];
for(const line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;const t=line.indexOf('\t'),ref=line.slice(0,t);
cells.push({ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1),content:line.slice(t+1)});}
const val=Z(cells);fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',cells.filter(x=>x.content[0]=='=').map(x=>x.ref+'\t'+f(val(x.c,x.r))+'\n').join(''));}
