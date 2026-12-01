import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const S={},E=c=>({e:c}),V=()=>E('#VALUE!'),M=()=>E('#NUM!');
const isE=v=>v&&v.e!==undefined,isR=v=>v&&v.r!==undefined;
function toN(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;
if(typeof v=='string'){let s=v.trim(),d=1;if(s.endsWith('%')){d=100;s=s.slice(0,-1)}
if(!s||/^0[xXbBoO]/.test(s))return V();const n=Number(s);if(!isFinite(n))return V();return n/d}
return V()}
function toT(v){if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';
if(typeof v=='number')return String(Number(v.toPrecision(15)));return V()}
function toB(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;
if(typeof v=='string'){const s=v.toLowerCase();if(s=='true')return true;if(s=='false')return false}
return V()}
function cv(a,b){const t=v=>typeof v=='number'?0:typeof v=='string'?1:2;
if(a===null)a=t(b)==0?0:t(b)==1?'':false;
if(b===null)b=t(a)==0?0:t(a)==1?'':false;
const x=t(a),y=t(b);
if(x!==y)return x<y?-1:1;
if(!x)return a<b?-1:a>b?1:0;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
return a===b?0:a?1:-1}
function lk(v,L,t){let b=-1;for(let i=0;i<L.length;i++){const c=L[i];
if(c===null||isE(c)||typeof c!==typeof v)continue;const k=cv(c,v);
if(!t){if(!k)return i}else if(t>0){if(k>0)break;b=i}else{if(k<0)break;b=i}}return b}
function bi(o,l,r){if(isE(l))return l;if(isR(l))return V();if(isE(r))return r;if(isR(r))return V();
if(o=='&'){const a=toT(l),b=toT(r);if(isE(a))return a;if(isE(b))return b;return a+b}
const z=cv(l,r),C={'=':z===0,'<>':z!==0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0};
if(o in C)return C[o];
const a=toN(l),b=toN(r);if(isE(a))return a;if(isE(b))return b;
if(o=='/'){if(b===0)return E('#DIV/0!');const x=a/b;return isFinite(x)?x:M()}
if(o=='^'){if(a===0&&b===0)return M();if(a===0&&b<0)return E('#DIV/0!');const p=Math.pow(a,b);return Number.isNaN(p)||!isFinite(p)?M():p}
const x=o=='+'?a+b:o=='-'?a-b:a*b;return isFinite(x)?x:M()}
function run(id){let cells;const memo=new Map();
function val(k){if(memo.has(k)){const v=memo.get(k);return v===S?E('#CIRC!'):v}
const c=cells.get(k);if(!c)return null;if(c.s===undefined)return c.v;
memo.set(k,S);let v;try{v=ps(c.s)}catch(e){v=E('#NAME?')}
if(isR(v))v=V();memo.set(k,v);return v}
function dv(v){return v&&typeof v=='object'&&v.k!==undefined?val(v.k):v}
function cc(a){if(a&&typeof a=='object'){if(a.k!==undefined)return[val(a.k)];
if(a.r!==undefined){const[[x0,y0],[x1,y1]]=a.r,o=[];for(let r=y0;r<=y1;r++)for(let c=x0;c<=x1;c++)o.push(val(c*1000+r));return o}}return null}
function gg(a){if(a&&a.k!==undefined)return[[a.k/1000|0,a.k%1000],[a.k/1000|0,a.k%1000]];
const v=dv(a);if(isE(v))return v;if(!isR(v))return V();return v.r}
function na(a){const v=dv(a);if(isE(v))return v;if(isR(v))return V();const x=toN(v);if(isE(x))return x;return Math.trunc(x)}
function ba(a){const v=dv(a);if(isE(v))return v;if(isR(v))return V();return toB(v)}
function fv(a){const v=dv(a);if(isE(v))return v;if(v===null)return E('#N/A');return v}
function tx(a){const v=dv(a);if(isE(v))return v;if(isR(v))return V();return toT(v)}
function ser(a){const v=dv(a);if(isE(v))return v;if(isR(v))return V();const n=toN(v);if(isE(n))return n;
const s=Math.floor(n);if(s<61||s>2958465)return M();return s}
function agg(A,m){let s=0,n=0,mn=Infinity,mx=-Infinity;
const ac=x=>{s+=x;n++;if(x<mn)mn=x;if(x>mx)mx=x};
for(const a of A){const c=cc(a);
if(c){for(const v of c){if(isE(v))return v;if(typeof v=='number')ac(v)}}
else{const v=dv(a);if(isE(v))return v;if(isR(v))return V();const x=toN(v);if(isE(x))return x;ac(x)}}
if(!m)return isFinite(s)?s:M();
if(m==1){if(!isFinite(s))return M();return n?s/n:E('#DIV/0!')}
return n?(m==2?mn:mx):0}
function lr(a,d){const s=tx(a[0]);if(isE(s))return s;let n=1;
if(a[1]!==undefined){n=na(a[1]);if(isE(n))return n}
if(n<0)return V();return d?(n>=s.length?s:s.slice(s.length-n)):s.slice(0,n)}
function ymd(a,m){const s=ser(a[0]);if(isE(s))return s;const d=new Date(Date.UTC(1899,11,30)+s*86400000);
return m==0?d.getUTCFullYear():m==1?d.getUTCMonth()+1:d.getUTCDate()}
function fmt(v){if(isE(v))return v.e;if(v===null)return'0';
if(typeof v=='number')return String(v||0);
if(typeof v=='boolean')return v?'TRUE':'FALSE';return JSON.stringify(v)}
function F(name,A){const D={
SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),
COUNT:a=>{let n=0;
for(const x of a){const c=cc(x);
if(c){for(const v of c)if(typeof v=='number')n++}
else{const v=dv(x);if(isE(v)||isR(v))continue;
if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!isE(toN(v)))n++}}return n},
IF:a=>{const b=ba(a[0]);if(isE(b))return b;
return b?dv(a[1]):(a[2]!==undefined?dv(a[2]):false)},
VLOOKUP:a=>{const v=fv(a[0]);if(isE(v))return v;
const g=gg(a[1]);if(isE(g))return g;const c=na(a[2]);if(isE(c))return c;
let ap=true;if(a[3]!==undefined){ap=ba(a[3]);if(isE(ap))return ap}
const[[x0,y0],[x1,y1]]=g;
if(c<1)return V();if(x0+c-1>x1)return E('#REF!');
const L=[];for(let r=y0;r<=y1;r++)L.push(val(x0*1000+r));
const i=lk(v,L,ap?1:0);if(i<0)return E('#N/A');
return val((x0+c-1)*1000+y0+i)},
INDEX:a=>{const g=gg(a[0]);if(isE(g))return g;
const[[x0,y0],[x1,y1]]=g,W=x1-x0+1,H=y1-y0+1;
let r,c;if(a.length==2){const q=na(a[1]);if(isE(q))return q;
if(H==1&&W>1){r=1;c=q}else{r=q;c=1}}
else{const q=na(a[1]);if(isE(q))return q;r=q;const s=na(a[2]);if(isE(s))return s;c=s}
if(r<1||c<1)return V();if(r>H||c>W)return E('#REF!');
return val((x0+c-1)*1000+y0+r-1)},
MATCH:a=>{const v=fv(a[0]);if(isE(v))return v;
const g=gg(a[1]);if(isE(g))return g;let t=1;
if(a[2]!==undefined){t=na(a[2]);if(isE(t))return t;t=t===0?0:t>0?1:-1}
const[[x0,y0],[x1,y1]]=g;
if(x1>x0&&y1>y0)return E('#N/A');
const L=[];if(y1>y0)for(let r=y0;r<=y1;r++)L.push(val(x0*1000+r));
else for(let c=x0;c<=x1;c++)L.push(val(c*1000+y0));
const i=lk(v,L,t);return i<0?E('#N/A'):i+1},
CONCAT:a=>{let o='';
const put=v=>{if(isE(v))return v;if(isR(v))return V();const t=toT(v);if(isE(t))return t;o+=t;return 0};
for(const x of a){const c=cc(x);
if(c){for(const v of c){const e=put(v);if(e)return e}}
else{const v=dv(x);if(isE(v))return v;if(isR(v))return V();const e=put(v);if(e)return e}}return o},
LEFT:a=>lr(a,0),RIGHT:a=>lr(a,1),
LEN:a=>{const s=tx(a[0]);if(isE(s))return s;return s.length},
DATE:a=>{const n=[];
for(let i=0;i<3;i++){const q=na(a[i]);if(isE(q))return q;n.push(q)}
if(n[0]<1900||n[0]>9999)return M();
const d=new Date(Date.UTC(n[0],n[1]-1,n[2]));
const s=Math.round((d.getTime()-Date.UTC(1899,11,30))/86400000);
return s<61||s>2958465?M():s},
YEAR:a=>ymd(a,0),MONTH:a=>ymd(a,1),DAY:a=>ymd(a,2)};
return(D[name]||(()=>E('#NAME?')))(A)}
function ps(s){let p=0;
const ws=()=>{while(s[p]==' '||s[p]=='\t')p++};
const rf=w=>{const m=/^(\$?)([A-Z])(\$?)(\d+)$/.exec(w);return m?{c:m[2].charCodeAt(0)-65,r:+m[4]-1}:null};
function ar(){ws();
if(!/^\$?[A-Za-z]\$?\d+/.test(s.slice(p)))return ex(1);
const s0=p,v=pr();ws();
if(v&&typeof v=='object'&&(v.k!==undefined||v.r!==undefined)&&(s[p]==','||s[p]==')'))return v;
p=s0;return ex(1)}
function pr(){ws();const c=s[p];
if(c>='0'&&c<='9'){const m=/^\d+(\.\d+)?/.exec(s.slice(p));p+=m[0].length;return+m[0]}
if(c=='"'){const m=/^"((?:[^"]|"")*)"/.exec(s.slice(p));p+=m[0].length;return m[1].replace(/""/g,'"')}
if(c=='('){p++;const e=ex(1);ws();if(s[p]!=')')throw 0;p++;return e}
if(/[A-Za-z_$]/.test(c)){const m=/^[A-Za-z_$][A-Za-z0-9_$]*/.exec(s.slice(p));const w=m[0].toUpperCase();p+=m[0].length;
if(w=='TRUE')return true;if(w=='FALSE')return false;
const Q=rf(w);
if(Q){const k=Q.c*1000+Q.r;ws();
if(s[p]==':'){p++;ws();const m2=/^\$?[A-Za-z]\$?\d+/.exec(s.slice(p));if(!m2)throw 0;const G=rf(m2[0].toUpperCase());p+=m2[0].length;
const a=Math.min(Q.c,G.c),b=Math.min(Q.r,G.r),d=Math.max(Q.c,G.c),e=Math.max(Q.r,G.r);
return{r:[[a,b],[d,e]]}}
return{k}}
ws();if(s[p]=='('){p++;const A=[];ws();
if(s[p]!=')'){for(;;){A.push(ar());ws();if(s[p]==','){p++;continue}break}}
ws();if(s[p]!=')')throw 0;p++;return F(w,A)}
return E('#NAME?')}throw 0}
function ex(m){let l=un();
for(;;){ws();const c=s[p];
if(c=='%'){p++;l=pct(dv(l));continue}
const q=c=='='||c=='<'||c=='>'?1:c=='&'?2:c=='+'||c=='-'?3:c=='*'||c=='/'?4:c=='^'?5:0;
if(!q||q<m)break;let o=c;p++;
if((c=='<'||c=='>')&&s[p]=='=')o+=s[p++];else if(c=='<'&&s[p]=='>'){o='<>';p++}
const r=ex(q+1);l=bi(o,dv(l),dv(r))}return l}
function un(){ws();if(s[p]=='-'||s[p]=='+'){const o=s[p++],v=dv(un());
if(isE(v))return v;if(isR(v))return V();
if(o=='+')return v;const x=toN(v);if(isE(x))return x;return x===0?0:-x}
return pr()}
function pct(v){if(isE(v))return v;if(isR(v))return V();const x=toN(v);if(isE(x))return x;const r=x/100;return isFinite(r)?r:M()}
const a=ex(1);ws();if(p<s.length)throw 0;return dv(a)}
cells=new Map();
for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!ln)continue;const[t,ct]=ln.split('\t');const m=/^(\$?)([A-Z])(\$?)(\d+)$/.exec(t);if(!m)continue;
const c=m[2].charCodeAt(0)-65,r=+m[4]-1,k=c*1000+r;
if(ct===undefined||ct===''){cells.set(k,{v:null});continue}
if(ct[0]=="'"){cells.set(k,{v:ct.slice(1)});continue}
if(ct==='TRUE'||ct==='FALSE'){cells.set(k,{v:ct==='TRUE'});continue}
if(/^-?\d+(\.\d+)?$/.test(ct)){cells.set(k,{v:+ct});continue}
if(ct[0]=='='){cells.set(k,{s:ct.slice(1),ref:t});continue}
cells.set(k,{v:ct})}
const out=[];
for(const[k,c]of cells)if(c.s!==undefined)out.push(c.ref+'\t'+fmt(val(k))+'\n');
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',out.join(''))}
for(const id of fs.readdirSync(I).sort())run(id)
