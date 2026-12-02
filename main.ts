import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';const X=c=>({e:c}),I=v=>v&&typeof v.e==='string';
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;const N=v=>{if(I(v))throw v;if(typeof v!=='string')return typeof v==='number'?v:v===null?0:v?1:0;const m=NT.exec(v);if(!m)throw X('#VALUE!');return m[2]?+m[1]/100:+m[1];};
const T=v=>{if(I(v))throw v;return typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):+(v.toPrecision(15))+'';};const B=v=>typeof v==='boolean'?v:I(v)?v:v===null?false:typeof v==='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??X('#VALUE!');
const K=v=>typeof v==='number'?0:typeof v==='string'?1:2;const z=t=>typeof t==='number'?0:typeof t==='string'?'':false;
const O=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0;}return Math.sign(a-b);};
const F=x=>isFinite(x)?x:X('#NUM!');const G=a=>Math.trunc(N(V(a)));
const C=(A,l,h)=>{if(A.length<l||A.length>h)throw X('#VALUE!');};let M,CC;
const cv=(c,r)=>{const x=M[r*32+c];return!x?null:!x.f?x.v:CC.has(x)?X('#CIRC!'):x.v??(x.v=run(x.p));};const V=x=>Array.isArray(x)?x[0]-x[2]||x[1]-x[3]?X('#VALUE!'):cv(x[0],x[1]):x;
const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const nm=A=>{const o=[];for(const a of A){if(Array.isArray(a)){for(const v of cl(a)){if(I(v))throw v;if(typeof v==='number')o.push(v);}}else o.push(N(a));}return o;};
const L=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||I(x)||K(x)!==K(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const D0=Date.UTC(1899,11,30);function side(A,l){C(A,1,2);const t=T(V(A[0]));const n=A.length===2?G(A[1]):1;if(n<0)return X('#VALUE!');return l?t.slice(0,n):t.slice(t.length-n);}
function part(A,k){C(A,1,1);const n=G(A[0]);if(n<61||n>2958465)return X('#NUM!');const d=new Date(D0+n*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k===1);}
const Rs=x=>x.reduce((s,v)=>s+v,0);const mm=(A,f)=>{const x=nm(A);return x.length?f(...x):0;};
const FN={SUM:A=>F(Rs(nm(A))),AVERAGE:A=>{const x=nm(A);return x.length?F(Rs(x)/x.length):X('#DIV/0!');},MIN:A=>mm(A,Math.min),MAX:A=>mm(A,Math.max),
COUNT:A=>{let n=0;for(const a of A){if(Array.isArray(a)){for(const v of cl(a))if(typeof v==='number')n++;}else if(typeof a==='number'||typeof a==='boolean'||(typeof a==='string'&&NT.test(a)))n++;}return n;},
IF:A=>{C(A,2,3);const c=B(V(A[0]));if(I(c))return c;return c?A[1]:A.length===3?A[2]:false;},
VLOOKUP:A=>{C(A,3,4);const v=V(A[0]);if(I(v))return v;if(v===null)return X('#N/A');const q=A[1];if(!Array.isArray(q))return X('#VALUE!');const c=G(A[2]);const p=A.length===4?B(V(A[3])):true;if(I(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?X('#VALUE!'):X('#REF!');const k=L(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?X('#N/A'):cv(q[0]+c-1,q[1]+k);},
INDEX:A=>{C(A,2,3);const q=A[0];if(!Array.isArray(q))return X('#VALUE!');let r=G(A[1]),c=A.length===3?G(A[2]):1;if(A.length!==3&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?X('#VALUE!'):X('#REF!');return cv(q[0]+c-1,q[1]+r-1);},
MATCH:A=>{C(A,2,3);const v=V(A[0]);if(I(v))return v;if(v===null)return X('#N/A');const q=A[1];if(!Array.isArray(q))return X('#VALUE!');let t=A.length===3?Math.sign(G(A[2])):1;if(q[1]!==q[3]&&q[0]!==q[2])return X('#N/A');const k=L(v,cl(q),t);return k<0?X('#N/A'):k+1;},
CONCAT:A=>{let s='';for(const a of A)for(const v of Array.isArray(a)?cl(a):[a])s+=T(v);return s;},
LEFT:A=>side(A,1),RIGHT:A=>side(A,0),LEN:A=>{C(A,1,1);return T(V(A[0])).length;},
DATE:A=>{C(A,3,3);const y=G(A[0]),m=G(A[1]),d=G(A[2]);const s=(Date.UTC(y,m-1,d)-D0)/864e5;return s>=61&&s<=2958465?s:X('#NUM!');},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
function bin(o,a,b){if(o==='&')return T(a)+T(b);if(P[o]===2){if(I(a))return a;if(I(b))return b;const r=O(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];}const x=N(a),y=N(b);if(o==='+'||o==='-'||o==='*')return F(o==='+'?x+y:o==='-'?x-y:x*y);if(o==='/')return y===0?X('#DIV/0!'):F(x/y);const p=Math.pow(x,y);return Number.isNaN(p)||x===0&&y===0?X('#NUM!'):x===0&&y<0?X('#DIV/0!'):F(p);}
function run(p){const s=[];
for(const x of p){try{
if(Array.isArray(x)&&typeof x[0]==='string'){
if(x[0]==='F'){const a=s.splice(s.length-x[2]);s.push(V(FN[x[1]]?FN[x[1]](a):X('#NAME?')));}
else if(x[0][0]==='u'){const v=V(s.pop());s.push(x[0][1]==='-'?(n=>n===0?0:-n)(N(v)):v);}
else if(x[0]==='%'){const n=N(V(s.pop()));s.push(n/100);}
else{const b=V(s.pop()),a=V(s.pop());s.push(bin(x[0],a,b));}
}else s.push(x);}catch(e){s.push(e);}}
if(!s.length)return X('#VALUE!');return V(s[0])??0;}
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tok(s){const o=[];TR.lastIndex=0;
while(TR.lastIndex<s.length){const m=TR.exec(s);if(!m)break;
if(m[1])o.push(+m[1]);else if(m[2])o.push(m[2].slice(1,-1).replaceAll('""','"'));
else if(m[3]){const p=m[3].replaceAll('$','').split(':');const a=rc(p[0]),b=p[1]?rc(p[1]):a;o.push([Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]);}else if(m[4])o.push(['W',m[4].toUpperCase()]);else o.push(['O',m[5]]);}
return o;}
let TK,i,out,Q;const op=()=>TK[i]&&TK[i][0]==='O'?TK[i][1]:null;
const P={'=':2,'<>':2,'<':2,'>':2,'<=':2,'>=':2,'&':3,'+':4,'-':4,'*':5,'/':5,'^':6};
function e(p){const o=op();
if(o==='-'||o==='+'){i++;e(7);out.push(['u'+o]);}
else{const t=TK[i++];
if(typeof t==='number'||typeof t==='string')out.push(t);else if(Array.isArray(t)){
if(typeof t[0]==='number'){out.push(t);Q.push(t);}
else if(t[0]==='W'){
if(op()==='('){i++;const n=t[1];let a=0;if(op()!==')'){a=1;e(1);while(op()===','){i++;a++;e(1);}}if(op()===')')i++;out.push(['F',n,a]);}
else if(t[1]==='TRUE'||t[1]==='FALSE')out.push(t[1]==='TRUE');
else out.push(X('#NAME?'));}
else if(t[1]==='('){e(1);if(op()===')')i++;}}
while(op()==='%'){i++;out.push(['%']);}}
let q;while((q=op())&&P[q]>p){i++;e(P[q]);out.push([q]);}}
function prs(s){TK=tok(s);i=0;out=[];Q=[];e(1);return[out,Q];}const con=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fmt=v=>I(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;function solve(text){M=[];CC=new Set();const Fs=[];
for(const line of text.split('\n')){if(!line)continue;
const m=/^([A-Z])(\d+)\t(.*)$/.exec(line);const c=m[1].charCodeAt(0)-64,r=+m[2],ct=m[3];
const f=ct[0]==='=';const cell={c,r,f,q:[],n:m[1]+m[2]};
if(f){[cell.p,cell.q]=prs(ct.slice(1));Fs.push(cell);}else cell.v=con(ct);M[r*32+c]=cell;}
const dp=x=>{const s=[];for(const q of x.q)for(const g of Fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.push(g);return s;};
for(const x of Fs){const S=new Set([x]),st=dp(x);while(st.length){const w=st.pop();if(w===x){CC.add(x);break;}if(!S.has(w)){S.add(w);st.push(...dp(w));}}}
return Fs.map(x=>x.n+'\t'+fmt(cv(x.c,x.r))).join('\n')+(Fs[0]?'\n':'');}
const{MAKEFUN_INPUT_DIR:I0='/input',MAKEFUN_OUTPUT_DIR:O0='/output'}=process.env;for(const id of readdirSync(I0).sort()){const a=I0+'/'+id,b=O0+'/'+id;mkdirSync(b,{recursive:true});writeFileSync(b+'/values.txt',solve(readFileSync(a+'/workbook.txt','utf8')));}
