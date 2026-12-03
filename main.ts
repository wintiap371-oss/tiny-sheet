import fs from'node:fs'
const V='#VALUE!',D='#DIV/0!',U='#NUM!',F='#REF!',H='#N/A',Y='#NAME?',G='#CIRC!'
const E=e=>{throw e},I=isFinite,T=v=>typeof v=='number'?0:typeof v=='string'?1:2
const n=v=>v==null?0:T(v)?T(v)==2?+v:/^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?\s*$/.test(v)?parseFloat(v)/(/%\s*$/.test(v)?100:1):E(V):v
const tt=v=>v==null?'':T(v)==1?v:T(v)==2?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15))
const bb=v=>v==null?false:T(v)==2?v:T(v)==0?v!=0:(v=v.toLowerCase())=='true'?true:v=='false'?false:E(V)
const qq=(a,b)=>T(a)?T(a)==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):(a?1:0)-(b?1:0):a<b?-1:a>b?1:0
const cp=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=T(b)?T(b)==1?'':false:0;if(b==null)b=T(a)?T(a)==1?'':false:0;let x=T(a),y=T(b);return x==y?qq(a,b):x<y?-1:1}
const kk=(c,r)=>'ABCDEFGHIJKLMNOP'[c]+r
const B0=Date.UTC(1899,11,30)
function lk(v,L,ty){let bi=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c==null||c.e||T(c)!=T(v))continue;let r=cp(c,v);if(ty==0){if(r==0)return i}else{if(r>0)break;bi=i}}return bi}
function TK(s){let o=[],m,r=/(\d+(?:\.\d+)?)|("[^"]*")|\$?([A-Za-z])\$?(\d+)|([A-Za-z]+)|(<>|<=|>=|[(),:+\-*/^%&=<>])/g;while((m=r.exec(s))){if(m[1])o.push(['n',+m[1]]);else if(m[2])o.push(['s',m[2].slice(1,-1)]);else if(m[3])o.push(['r',m[3].charCodeAt(0)-65,+m[4]]);else if(m[5])o.push(['w',m[5]]);else if(m[6])o.push(['o',m[6]])}return o}
let C,fm,u
const ks=g=>{let o=[];for(let r=g[2];r<=g[3];r++)for(let c=g[0];c<=g[1];c++)o.push(kk(c,r));return o}
function P(t){let i=0;const pk=()=>t[i],nx=()=>t[i++],J=o=>pk()&&pk()[0]=='o'&&pk()[1]==o,B={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'%':7}
function e(p){let l=D();for(;;){let k=pk();if(!k||k[0]!='o')break;let o=k[1],b=B[o];if(b==null||b<p)break;nx();if(o=='%'){let a=l;l=()=>n(a())/100;continue}let a=l,r=e(b+1);l=()=>bo(o,a,r)}return l}
function D(){let k=nx();if(k[0]=='n'||k[0]=='s')return()=>k[1];if(k[0]=='r'){let K=kk(k[1],k[2]);if(J(':')){nx();let q=nx(),g=[k[1],q[1],k[2],q[2]],cs=ks(g);u.push(...cs);let f=()=>E(V);f.c=cs;f.g=g;return f}u.push(K);let f=()=>vv(K);f.c=[K];f.g=[k[1],k[1],k[2],k[2]];return f}if(k[0]=='o'&&k[1]=='-'){let a=e(6);return()=>-n(a())}if(k[0]=='o'&&k[1]=='('){let x=e(0);nx();return x}if(k[0]=='w'){if(k[1]=='TRUE')return()=>true;if(k[1]=='FALSE')return()=>false;if(J('(')){nx();let A=[];for(;!J(')');){A.push(e(0));if(J(','))nx()}nx();let nm=k[1];return()=>ff(nm,A)}return()=>E(Y)}return()=>0}
return e(0)}
function vv(k){let c=C.get(k);if(!c)return null;if(c.y)E(G);if('w'in c)return c.w;let v=c.f?c.f():c.v;return c.w=v}
function vg(k){try{return vv(k)}catch(e){return{e}}}
function ia(a){return n(a())|0}
function nz(a,f,s){if(a.c){for(let k of a.c){let v=vg(k);if(v.e)E(v.e);if(!T(v))f(v)}}else{try{f(n(a()))}catch(e){if(!s)throw e}}}
function bo(o,a,b){let x=a(),c=b();if(o=='&')return tt(x)+tt(c);if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){let r=cp(x,c);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}x=n(x);c=n(c);if(o=='^'){if(x==0)return c==0?E(U):c<0?E(D):0;let p=x**c;return I(p)?p:E(U)}if(o=='/'&&c==0)E(D);let r=o=='+'?x+c:o=='-'?x-c:o=='*'?x*c:x/c;return I(r)?r:E(U)}
function ff(nm,A){switch(nm){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{let s=0,ct=0,mn=0,mx=0,h=0;for(let a of A)nz(a,v=>{s+=v;ct++;if(!h||v<mn)mn=v;if(!h||v>mx)mx=v;h=1});if(nm=='SUM')return I(s)?s:E(U);if(nm=='AVERAGE'){if(!ct)E(D);let x=s/ct;return I(x)?x:E(U)}return nm=='MIN'?(h?mn:0):(h?mx:0)}
case 'COUNT':{let ct=0;for(let a of A)nz(a,()=>ct++,1);return ct}
case 'CONCAT':{let s='';for(let a of A){if(a.c){for(let k of a.c)s+=tt(vv(k))}else s+=tt(a())}return s}
case 'IF':{let c=bb(A[0]());return c?A[1]():A.length>2?A[2]():false}
case 'VLOOKUP':{let v=A[0]();if(v==null)E(H);let tb=A[1];if(!tb.g)E(V);let col=n(A[2]())|0;let ap=A.length>3?bb(A[3]()):true;if(col<1)E(V);let g=tb.g;if(col>g[1]-g[0]+1)E(F);let i=lk(v,tb.c.filter((_,j)=>!(j%(g[1]-g[0]+1))).map(vg),ap?1:0);if(i<0)E(H);return vv(kk(g[0]+col-1,g[2]+i))}
case 'INDEX':{let rg=A[0];if(!rg.g)E(V);let g=rg.g,h=g[3]-g[2]+1,w=g[1]-g[0]+1,row,col;if(A.length==2){let z=ia(A[1]);if(h==1&&w>1){row=1;col=z}else{row=z;col=1}}else{row=ia(A[1]);col=ia(A[2])}if(row<1||col<1)E(V);if(row>h||col>w)E(F);return vv(kk(g[0]+col-1,g[2]+row-1))}
case 'MATCH':{let v=A[0]();if(v==null)E(H);let rg=A[1];if(!rg.g)E(V);let ty=A.length>2?ia(A[2]):1;ty=ty>0?1:0;let g=rg.g;if(g[3]-g[2]>0&&g[1]-g[0]>0)E(H);let i=lk(v,rg.c.map(vg),ty);if(i<0)E(H);return i+1}
case 'LEFT':case 'RIGHT':{let s=tt(A[0]());let z=A.length>1?ia(A[1]):1;return nm=='LEFT'?s.slice(0,z):z==0?'':s.slice(-z)}
case 'LEN':{return tt(A[0]()).length}
case 'DATE':{let y=ia(A[0]),m=ia(A[1]),d=ia(A[2]);if(y<1900||y>9999)E(U);let s=Math.round((Date.UTC(y,m-1,d)-B0)/864e5);return!I(s)||s<61||s>2958465?E(U):s}
case 'YEAR':case 'MONTH':case 'DAY':{let s=n(A[0]())|0;if(s<61||s>2958465)E(U);let dt=new Date(B0+s*864e5);return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
default:return E(Y)}}
const fmt=v=>v==null?'0':T(v)==1?(v[0]=='#'?v:'"'+v+'"'):T(v)==2?(v?'TRUE':'FALSE'):''+v
for(let id of fs.readdirSync('/input')){C=new Map();fm=new Set();for(let ln of fs.readFileSync('/input/'+id+'/workbook.txt','utf8').split('\n').slice(0,-1)){let[rf,ct]=ln.split('\t');if(ct[0]=='='){u=[];let f=P(TK(ct.slice(1)));C.set(rf,{f,s:u});fm.add(rf)}else{let v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:ct==''||+ct!=+ct?ct:+ct;C.set(rf,{v})}}
for(let k of fm){let st=[k],sn=new Set();while(st.length){let x=st.pop();for(let z of C.get(x).s){if(z==k){C.get(k).y=1;st=[];break}if(fm.has(z)&&!sn.has(z)){sn.add(z);st.push(z)}}}}
let out='';for(let[rf,c]of C)if(c.f){let v;try{v=vv(rf)}catch(e){v=e}out+=rf+'\t'+fmt(v)+'\n'}fs.mkdirSync('/output/'+id,{recursive:true});fs.writeFileSync('/output/'+id+'/values.txt',out)}
