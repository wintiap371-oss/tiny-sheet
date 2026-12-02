import fs from"node:fs";
const IN=process.argv[2]||"/input",OU=process.argv[3]||"/output",Y="#VALUE!",U="#NUM!",K="#N/A",B=Date.UTC(1899,11,30);
const E=e=>({e}),I=v=>v&&typeof v=="object";
let V,F,C,D,G;
function tn(v){if(v==null)return 0;if(typeof v=="number")return v;if(typeof v=="boolean")return v?1:0;let s=v.trim(),p=s.endsWith("%");if(p)s=s.slice(0,-1);if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s))throw E(Y);return+s*(p?.01:1);}
function tt(v){if(v==null)return"";if(typeof v=="string")return v;if(typeof v=="boolean")return v?"TRUE":"FALSE";return""+(+v.toPrecision(15));}
function tb(v){if(typeof v=="boolean")return v;if(typeof v=="number")return v!==0;if(v==null)return false;let r={true:1,false:0}[v.toLowerCase()];if(r===undefined)throw E(Y);return r;}
function ti(v){return Math.trunc(tn(v));}
function nz(x){return x===0?0:isFinite(x)?x:E(U);}
function bl(v,o){return v==null?(typeof o=="number"?0:typeof o=="string"?"":false):v;}
function od(a,b){if(typeof a=="string"){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
function cp(o,a,b){a=bl(a,b);b=bl(b,a);let x="nsb".indexOf((typeof a)[0]),y="nsb".indexOf((typeof b)[0]),c=x!=y?x<y?-1:1:od(a,b);return{"=":c==0,"<>":c!=0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o];}
function bn(o,l,r){if(o=="&")return tt(l)+tt(r);if(o=="="||o[0]=="<"||o[0]==">")return cp(o,l,r);l=tn(l);r=tn(r);let x=o=="+"?l+r:o=="-"?l-r:o=="*"?l*r:o=="/"?r==0?E("#DIV/0!"):l/r:l==0&&r==0?E(U):l==0&&r<0?E("#DIV/0!"):Math.pow(l,r);return I(x)?x:nz(x);}
function nr(n){return n[0]=="r"?["R",n[1],n[2],n[1],n[2]]:n;}
function rg(n,f){for(let r=n[2];r<=n[4];r++)for(let x=n[1];x<=n[3];x++)f(x,r);}
function co(n){n=nr(n);if(n[0]!="R")return null;let a=[];rg(n,(c,r)=>a.push(cv(c,r)));return a;}
function lk(v,L,t){let b=-1;for(let i=0;i<L.length;i++){let c=L[i];if(typeof c!=typeof v)continue;let k=od(c,v);if(!k&&!t)return i;if(k*t>0)break;if(t)b=i;}return b;}
function W(a,R,V){for(let x of a){let c=co(x);c?c.forEach(R):V(ev(x));}}
function th(v){if(I(v))throw v;return v;}
function ev(n){if(!Array.isArray(n))return n;let t=n[0];if("nsb".includes(t))return n[1];if(t=="r")return th(cv(n[1],n[2]));if(t=="R")throw E(Y);if(t=="%"||t=="u"){let v=tn(ev(n[1]));return t=="%"?v/100:-v||0;}if(t=="o")return th(bn(n[1],ev(n[2]),ev(n[3])));return th(cl(n[1],n[2]));}
function cl(f,a){
if(f=="SUM"||f=="AVERAGE"||f=="MIN"||f=="MAX"){let s=0,n=0,mn=1/0,mx=-1/0,A=v=>{s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v;};W(a,v=>{th(v);if(typeof v=="number")A(v);},v=>A(tn(v)));if(f=="SUM")return nz(s);if(f=="AVERAGE")return n?nz(s/n):E("#DIV/0!");return f=="MIN"?n?mn:0:n?mx:0;}
if(f=="COUNT"){let n=0;W(a,v=>{if(typeof v=="number")n++;},v=>{if(v!=null)try{tn(v);n++}catch(e){}});return n;}
if(f=="IF"){let c=tb(ev(a[0]));return ev(c?a[1]:a[2]||["b",false]);}
if(f=="VLOOKUP"){let v=ev(a[0]);if(v==null)return E(K);let g=nr(a[1]);if(g[0]!="R")return E(Y);let c=ti(ev(a[2]));let p=a.length>3?tb(ev(a[3])):true;if(c<1)return E(Y);if(c>g[3]-g[1]+1)return E("#REF!");let q=lk(v,co(["R",g[1],g[2],g[1],g[4]]),p?1:0);if(q<0)return E(K);return cv(g[1]+c-1,g[2]+q);}
if(f=="INDEX"){let g=nr(a[0]);if(g[0]!="R")return E(Y);let h=g[4]-g[2]+1,w=g[3]-g[1]+1,r,c;if(a.length==2){let x=ti(ev(a[1]));let s=h==1&&w>1;r=s?1:x;c=s?x:1;}else{r=ti(ev(a[1]));c=ti(ev(a[2]));}if(r<1||c<1)return E(Y);if(r>h||c>w)return E("#REF!");return cv(g[1]+c-1,g[2]+r-1);}
if(f=="MATCH"){let v=ev(a[0]);if(v==null)return E(K);let g=nr(a[1]);if(g[0]!="R")return E(Y);let t=1;if(a.length>2)t=Math.sign(ti(ev(a[2])));if(g[4]!=g[2]&&g[3]!=g[1])return E(K);let q=lk(v,co(g),t);return q<0?E(K):q+1;}
if(f=="CONCAT"){let s="",g=v=>{th(v);s+=tt(v);};W(a,g,g);return s;}
if(f=="LEFT"||f=="RIGHT"){let t=tt(ev(a[0]));let n=1;if(a.length>1)n=ti(ev(a[1]));if(n<0)return E(Y);return f=="LEFT"?t.slice(0,n):t.slice(t.length-n);}
if(f=="LEN")return tt(ev(a[0])).length;
if(f=="DATE"||f=="YEAR"||f=="MONTH"||f=="DAY"){if(f=="DATE"){let y=ti(ev(a[0])),m=ti(ev(a[1])),d=ti(ev(a[2])),s=Math.round((Date.UTC(y,m-1,d)-B)/864e5);return y<1900||y>9999||s<61||s>2958465?E(U):s;}let s=Math.floor(tn(ev(a[0])));if(s<61||s>2958465)return E(U);let t=new Date(B+s*864e5);return{YEAR:t.getUTCFullYear(),MONTH:t.getUTCMonth()+1,DAY:t.getUTCDate()}[f];}
return E("#NAME?");}
function P(s){let i=0,T=[],p=0;
while(i<s.length){let c=s[i],m;
if(c==" "){i++;continue;}
m=/^\d*\.?\d+/.exec(s.slice(i));if(m){T.push(["n",+m[0]]);i+=m[0].length;continue;}
m=/^"((?:[^"]|"")*)"/.exec(s.slice(i));if(m){T.push(["s",m[1].replace(/""/g,'"')]);i+=m[0].length;continue;}
if(/[A-Za-z$]/.test(c)){m=/^\$?([A-Za-z]+)\$?(\d*)/.exec(s.slice(i));i+=m[0].length;if(m[2]&&m[1].length==1)T.push(["r",(m[1].charCodeAt(0)|32)-97,+m[2]]);else T.push(["w",m[0].toUpperCase()]);continue;}
if(c=="<"||c==">"){let t=s[i+1];if(t=="="||c=="<"&&t==">"){T.push(["o",c+t]);i+=2;continue;}}
T.push(["o",c]);i++;}
const LV=[["=","<>","<",">","<=",">="],["&"],["+","-"],["*","/"],["^"]];
function op(){return(T[p]||[])[0]=="o"?T[p][1]:0;}
function cm(d){let l=d>3?un():cm(d+1),t;while((t=op())&&LV[d].includes(t)){p++;let r=d>3?un():cm(d+1);l=["o",t,l,r];}return l;}
function un(){if(op()=="-"||op()=="+"){let o=op();p++;let x=un();return o=="-"?["u",x]:x;}let x=pr();while(op()=="%"){p++;x=["%",x];}return x;}
function pr(){let t=T[p++];
if("ns".includes(t[0]))return t;
if(t[0]=="r"){if(op()==":"){p++;let u=T[p++],g=["R",Math.min(t[1],u[1]),Math.min(t[2],u[2]),Math.max(t[1],u[1]),Math.max(t[2],u[2])];rg(g,(c,r)=>G.add(c*1000+r));return g;}G.add(t[1]*1000+t[2]);return t;}
if(t[0]=="w"){if(t[1]=="TRUE")return["b",true];if(t[1]=="FALSE")return["b",false];if(op()=="("){p++;let a=[];if(op()==")"){p++;return["f",t[1],a];}for(;;){a.push(cm(0));if(op()!=",")break;p++;}p++;return["f",t[1],a];}return E("#NAME?");}
let e=cm(0);p++;return e;}
return cm(0);}
function cv(c,r){let k=c*1000+r;if(C.has(k))return E("#CIRC!");if(F.has(k)){if(!D.has(k))try{D.set(k,ev(F.get(k)))}catch(e){D.set(k,e.e?e:E(Y))}return D.get(k);}return V.has(k)?V.get(k):null;}
function fm(v){return v==null?"0":I(v)?v.e:typeof v=="number"?""+(v||0):typeof v=="string"?'"'+v+'"':v?"TRUE":"FALSE";}
for(let id of fs.readdirSync(IN)){let w;try{w=fs.readFileSync(IN+"/"+id+"/workbook.txt","utf8")}catch{continue;}
V=new Map();F=new Map();D=new Map();let O=[],dp=new Map();
for(let ln of w.split("\n")){if(!ln)continue;let t=ln.indexOf("\t"),rf=ln.slice(0,t),ct=ln.slice(t+1),c=rf.charCodeAt(0)-65,r=+rf.slice(1),k=c*1000+r;
if(ct[0]=="="){G=new Set();F.set(k,P(ct.slice(1)));dp.set(k,G);O.push([rf,k]);}
else V.set(k,ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct);}
C=new Set();for(let k of F.keys()){let s=new Set([k]),q=[...dp.get(k)];while(q.length){let x=q.pop();if(x==k){C.add(k);break;}if(F.has(x)&&!s.has(x)){s.add(x);q.push(...dp.get(x));}}}
let ou="";for(let[rf,k]of O){let v=cv(k/1000|0,k%1000);ou+=rf+"\t"+fm(v)+"\n";}
fs.mkdirSync(OU+"/"+id,{recursive:true});fs.writeFileSync(OU+"/"+id+"/values.txt",ou);}
