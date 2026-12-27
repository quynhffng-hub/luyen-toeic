/* ---------- Chấm phát âm phần Nói: so từng từ máy nghe được với bài gốc, tìm âm bị sai, đo tốc độ, chỗ ngừng và độ lên xuống của giọng.
   Mọi thứ tính trên trình duyệt; bản ghi âm chỉ nằm trong bộ nhớ của trang, đóng trang là mất ---------- */
const PHAT=(()=>{
const toks=s=>String(s).split(/\s+/).filter(Boolean);
const ONE="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "),TEN="0 0 twenty thirty forty fifty sixty seventy eighty ninety".split(" "),ORD={one:"first",two:"second",three:"third",five:"fifth",eight:"eighth",nine:"ninth",twelve:"twelfth"};
const say=n=>n<20?ONE[n]:n<100?TEN[n/10|0]+(n%10?" "+ONE[n%10]:""):n<1000?ONE[n/100|0]+" hundred"+(n%100?" "+say(n%100):""):n<1e6?say(n/1000|0)+" thousand"+(n%1000?" "+say(n%1000):""):String(n).split("").map(d=>ONE[d]).join(" ");
const ord=s=>{const w=s.split(" "),l=w.pop();return[...w,ORD[l]||(/y$/.test(l)?l.slice(0,-1)+"ieth":l+"th")].join(" ")};
// Đưa chữ về cách đọc: 10:15 thành ten fifteen, 98.5 thành ninety eight point five, $40 thành forty dollars
const spoken=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/\b([ap])\.?\s?m\b\.?/g,(m,a)=>a+"m").replace(/(\d),(\d{3})\b/g,"$1$2").replace(/\$(\d+(?:\.\d+)?)/g,"$1 dollars").replace(/%/g," percent").replace(/&/g," and ")
  .replace(/\b(\d{1,2}):(\d\d)\b/g,(m,h,p)=>say(+h)+(+p?+p<10?" oh "+say(+p):" "+say(+p):"")).replace(/\b(\d+)(?:st|nd|rd|th)\b/g,(m,n)=>ord(say(+n))).replace(/\b(\d+)\.(\d+)\b/g,(m,a,b)=>say(+a)+" point "+[...b].map(d=>ONE[d]).join(" ")).replace(/\d+/g,m=>say(+m))
  .replace(/\bdr\b\.?/g,"doctor").replace(/\bmr\b\.?/g,"mister").replace(/\b(mrs)\b\.?/g,"missus").replace(/\bms\b\.?/g,"miss").replace(/\bmiz\b/g,"miss").replace(/é/g,"e").replace(/[-–/]/g," ").replace(/[^a-z' ]/g," ").split(/\s+/).map(w=>w.replace(/^'+|'+$/g,"")).filter(Boolean);
const HOMO={};for(const l of "their there they're;to too two;for four fore;by buy bye;our hour are;your you're;its it's;here hear;know no;new knew;right write;week weak;meet meat;sea see;son sun;one won;would wood;which witch;weather whether;where wear;sale sail;some sum;wait weight;whole hole;peace piece;road rode;ate eight;be bee;blue blew;break brake;fair fare;flour flower;mail male;main mane;pair pear;past passed;plain plane;principal principle;red read;role roll;sent cent scent;stationary stationery;steal steel;tail tale;through threw;wood would;aisle isle;allowed aloud;center centre;colour color;theatre theater;ok okay;gray grey;checkout check;an and;in inn;off of;a the;missus misses;and in;till until;cafe caffe;mister mr;guest guessed;cruise crews;board bored;higher hire;seen scene;floor flaw;I eye;aunt ant;let's lets;customer's customers customers';shoppers shopper's;closer close".split(";")){const g=l.toLowerCase().split(" ");g.forEach(x=>{HOMO[x]??=new Set();g.forEach(y=>HOMO[x].add(y))})}
["checkout","closer","close","check"].forEach(x=>delete HOMO[x]);
const same=(a,b)=>a==b||/^(a|an|the)$/.test(a)&&/^(a|an|the|uh)$/.test(b)||a.replace(/'/g,"")==b.replace(/'/g,"")||HOMO[a]?.has(b);
/* Mã âm gần đúng từ mặt chữ: T = th vô thanh, D = th hữu thanh, S = sh, C = ch, J = j, N = ng, nguyên âm viết thường */
const VTH=new Set("the this that these those they them their there then than though although other another mother father brother weather whether together rather either neither bother smooth clothing leather gather further northern southern without within".split(" "));
function code(w){
  let s=w.replace(/'s$/,"s").replace(/'/g,"");
  s=s.replace(/^kn/,"n").replace(/^wr/,"r").replace(/^wh/,"w").replace(/^ps/,"s").replace(/mb$/,"m").replace(/igh/g,"i").replace(/ough$/,"o").replace(/gh/g,"").replace(/tch/g,"C").replace(/sch/g,"sk").replace(/ch/g,"C").replace(/sh/g,"S").replace(/(ti|ci|ssi|si)(?=on|ous|al|an|en)/g,"S").replace(/ph/g,"f").replace(/th/g,VTH.has(w)?"D":"T").replace(/ck/g,"k").replace(/dge?/g,"J").replace(/ng(?=$|s$|ing)/g,"N").replace(/qu/g,"kw").replace(/x/g,"ks").replace(/g(?=e|i|y)(?!e?t|i[vfr])/g,"J").replace(/j/g,"J").replace(/c(?=[eiy])/g,"s").replace(/c/g,"k").replace(/([^aeiouy])\1/g,"$1").replace(/([^aeiouy])es$/,(m,a)=>/[sSCJz]/.test(a)?a+"is":a+"s").replace(/([^aeiouy])ed$/,(m,a)=>/[td]/.test(a)?a+"id":/[pkfsSCT]/.test(a)?a+"t":a+"d").replace(/([aeiouy][^aeiouy]+)e$/,"$1");
  return s.replace(/^y/,"Y").replace(/y/g,"i")}
const cons=c=>c.replace(/[aeiou]+/g,""),lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:/[aeiou]/.test(a[i-1])&&/[aeiou]/.test(b[j-1])?.4:1));p=q}return p[b.length]};
const sim=(a,b)=>{const x=code(a),y=code(b);return 1-lev(x,y)/Math.max(x.length,y.length,1)};
const K={
 s:["Âm cuối ‑s","Đọc /s/ sau p, t, k, f; đọc /z/ sau các âm rung và nguyên âm; đọc /ɪz/ sau s, sh, ch, x. Kéo nhẹ hơi ở cuối, đừng nuốt.","books, prices, customers"],
 ed:["Âm cuối ‑ed","Đọc /t/ sau p, k, f, s, sh, ch; đọc /ɪd/ sau t và d; còn lại đọc /d/.","worked, wanted, opened"],
 th:["Âm th /θ/ hoặc /ð/","Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi. Đừng đọc thành t, đ, d hay s.","think, three, weather"],
 fin:["Phụ âm cuối từ","Đọc rõ âm cuối. Tiếng Việt thường ngậm âm này lại, còn tiếng Anh phải bật nhẹ ra.","late, desk, food"],
 clu:["Cụm phụ âm","Đọc đủ từng phụ âm đứng liền nhau, không bỏ bớt và không chèn thêm ơ.","street, project, months"],
 sh:["Âm s và sh","Âm s: môi dẹt, lưỡi sát răng. Âm sh: môi tròn, lưỡi lùi lại.","sip, ship, shoe"],
 ch:["Âm ch, j, sh, z","Âm ch và j bắt đầu bằng cách chặn hơi rồi bật ra. Âm j và z phải rung cổ họng.","cheap, job, choose"],
 lr:["Âm l, r, n","Âm l: đầu lưỡi chạm lợi trên. Âm r: lưỡi cong, không chạm. Âm n: hơi ra mũi.","light, right, night"],
 vb:["Âm v, b, w, p, f","Âm v và f: răng trên chạm môi dưới. Âm b và p: hai môi khép rồi bật. Âm w: tròn môi.","very, berry, west"],
 dt:["Âm t và d, k và g","Âm d và g rung cổ họng. Âm t và k đầu từ có luồng hơi bật ra.","town, down, coat"],
 v:["Nguyên âm","Phân biệt âm dài và âm ngắn, ví dụ /iː/ kéo dài và cười nhẹ, /ɪ/ ngắn và thả lỏng.","seat, sit, full"],
 st:["Nhịp và trọng âm","Đọc đủ số âm tiết và nhấn đúng một âm tiết. Nghe mẫu rồi vỗ tay theo nhịp.","information, develop, comfortable"]};
const V2=(a,b,x)=>x.some(g=>g.includes(a)&&g.includes(b));
function why(w,h){ // w: từ trong bài, h: từ máy nghe được
  if(!h)return"";if(/^(has|is|was|this|his|as|us|yes|bus|its|does|goes)$/.test(w)&&h==w.slice(0,-1))return"fin";const a=code(w),b=code(h),x=cons(a),y=cons(b),W=w.replace(/'/g,""),H=h.replace(/'/g,"");
  if(W==H+"s"||W==H+"es"||W==H.replace(/y$/,"ies"))return"s";if(H==W+"s"||H==W+"es")return"s";
  if(/ed$/.test(W)&&(W==H+"ed"||W==H+"d"||W==H.replace(/y$/,"ied")||W.slice(0,-3)==H&&W.at(-3)==W.at(-4)||W==H.replace(/(s|ing)$/,"")+"ed"))return"ed";if(H==W+"ed"||H==W+"d")return"ed";
  if(x==y)return Math.abs((a.match(/[aeiou]+/g)||[]).length-(b.match(/[aeiou]+/g)||[]).length)>1?"st":"v";
  if(/[TD]/.test(x)&&!/[TD]/.test(y)&&(x.length-y.length<=1)&&lev(x,y)<=1)return"th";
  if(x.slice(0,-1)==y||x==y.slice(0,-1))return"fin";
  if(x.length==y.length&&lev(x,y)<=1){const i=[...x].findIndex((c,j)=>c!=y[j]),p=x[i],q=y[i];
    if(V2(p,q,["sS"]))return"sh";if(V2(p,q,["CJSzst"]))return"ch";if(V2(p,q,["lrn"]))return"lr";if(V2(p,q,["vbwpfY"]))return"vb";if(i==x.length-1)return"fin";if(V2(p,q,["td","kg"]))return"dt"}
  if(x.length-y.length==1&&lev(x,y)<=1)return"clu";
  return sim(w,h)>=.5?"st":""}
/* Ghép từng từ của bài gốc với từ máy nghe được */
function hear(target,said){
  const tk=toks(target),A=[],B=spoken(said);tk.forEach((w,i)=>spoken(w).forEach(x=>A.push({w:x,i,nm:/^[A-Z][a-z]/.test(w.replace(/^["“(]/,""))&&i&&!/[.?!:]["”]?$/.test(tk[i-1])&&!LEX.has(x.replace(/'s$/,""))})));
  const m=A.length,n=B.length,C=Array.from({length:m+1},()=>new Float32Array(n+1)),Q=Array.from({length:m+1},()=>new Uint8Array(n+1)),cm=new Map(),sc=(i,j)=>{const k=i*4096+j;let v=cm.get(k);if(v==null)cm.set(k,v=same(A[i].w,B[j])?1:Math.max(0,sim(A[i].w,B[j]))*.8);return v};
  for(let i=m;i>=0;i--)for(let j=n;j>=0;j--){if(i==m&&j==n)continue;let b=-1,q=0;const t=(v,k)=>{if(v>b){b=v;q=k}};
    if(i<m&&j<n){const s=sc(i,j);t(C[i+1][j+1]+(s==1?1:s>=.3?s-.15:-.05),1);if(j+1<n&&A[i].w==B[j]+B[j+1])t(C[i+1][j+2]+1,4);if(i+1<m&&A[i].w+A[i+1].w==B[j])t(C[i+2][j+1]+2,5)}if(i<m)t(C[i+1][j],2);if(j<n)t(C[i][j+1],3);C[i][j]=b;Q[i][j]=q}
  const miss=new Set(),ds=[];let i=0,j=0,pts=0;
  while(i<m){const q=j<=n?Q[i][j]:2;if(q==1){const a=A[i],b=B[j];if(same(a.w,b))pts++;else if(a.nm&&sim(a.w,b)>=.4)pts++;else{pts+=sim(a.w,b)>=.6?.4:0;miss.add(a.i);ds.push({w:a.w,h:sim(a.w,b)>=.3?b:"",k:sim(a.w,b)>=.3?why(a.w,b):""})}i++;j++}else if(q==4){pts++;i++;j+=2}else if(q==5){pts+=2;i+=2;j++}else if(q==2){if(!/^(a|an|the|oh|and)$/.test(A[i].w))miss.add(A[i].i),ds.push({w:A[i].w,h:"",k:""});else pts+=.5;i++}else if(q==3)j++;else break}
  const heard=ds.filter(d=>!d.h).length;return{miss:[...miss],ds,p:m?Math.round(100*pts/m):0,cov:m?1-heard/m:0}}
/* ---- Đo trong lúc nói ---- */
const phone=()=>/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform);
const URLS={};let M=null;
function pitch(b,sr){ // tự tương quan trên tín hiệu đã giảm mẫu
  const k=Math.max(1,Math.round(sr/11000)),n=b.length/k|0,x=new Float32Array(n);let e=0;for(let i=0;i<n;i++){let s=0;for(let j=0;j<k;j++)s+=b[i*k+j];x[i]=s/k;e+=x[i]*x[i]}
  const f=sr/k,lo=f/400|0,hi=Math.min(n/2|0,f/70|0),r=[];let best=0;for(let l=lo;l<=hi;l++){let s=0,p=0,q=0;for(let i=0;i<n-l;i++){s+=x[i]*x[i+l];p+=x[i]*x[i];q+=x[i+l]*x[i+l]}r[l]=s/(Math.sqrt(p*q)||1);if(r[l]>best)best=r[l]}
  if(best<.6||!e)return 0;for(let l=lo+1;l<hi;l++)if(r[l]>best*.88&&r[l]>=r[l-1]&&r[l]>=r[l+1])return f/l;return 0}
function begin(key){ // gọi ngay sau khi bộ nhận giọng đã chạy
  drop();const me=M={key,t0:performance.now(),n:0,at:[],said:"",cf:[],un:[],fr:[]};
  if(phone()||window.claude?.use||!window.isSecureContext||location.protocol=="file:"||!navigator.mediaDevices?.getUserMedia)return; // điện thoại chỉ cho một chỗ dùng mic
  navigator.mediaDevices.getUserMedia({audio:true}).then(st=>{if(M!==me)return st.getTracks().forEach(t=>t.stop());me.st=st;
    try{const ac=me.ac=new(window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser(),bf=new Float32Array(an.fftSize=2048);ac.resume?.();ac.createMediaStreamSource(st).connect(an);me.tm=setInterval(()=>{an.getFloatTimeDomainData(bf);let s=0;for(const v of bf)s+=v*v;s=Math.sqrt(s/bf.length);me.fr.push([performance.now(),s,s>.006?pitch(bf,ac.sampleRate):0])},50)}catch{}
    try{const mr=me.mr=new MediaRecorder(st),ch=[];mr.ondataavailable=e=>e.data.size&&ch.push(e.data);mr.onstop=()=>{if(ch.length&&me.keep){if(URLS[key])URL.revokeObjectURL(URLS[key]);URLS[key]=URL.createObjectURL(new Blob(ch,{type:mr.mimeType}));me.done?.()}};mr.start()}catch{}}).catch(()=>{})}
const cnt=s=>(String(s).match(/\S+/g)||[]).length;
function mark(t){if(!M)return;const n=cnt(M.said)+cnt(t);if(n>M.n){M.n=n;M.at.push([performance.now(),n])}}
const part=t=>mark(t);
function fin(e){if(!M)return;M.said=(M.said+" "+e.text).trim();mark("");const k=cnt(e.text);if(e.conf>0&&k)M.cf.push([e.conf,k]);
  if(e.alts?.length){const a=spoken(e.text),seen=new Set();for(const x of e.alts){const b=spoken(x);if(b.length!=a.length)continue;a.forEach((w,i)=>{if(!same(w,b[i])&&w.length>2&&!seen.has(w)){seen.add(w);M.un.push([w,b[i]])}})}}}
function free(m){clearInterval(m.tm);try{m.mr?.state!="inactive"&&m.mr?.stop()}catch{}m.st?.getTracks().forEach(t=>t.stop());m.ac?.close?.().catch(()=>{})}
function drop(){if(M){free(M);M=null}}
const med=a=>{const b=[...a].sort((x,y)=>x-y);return b.length?b[b.length>>1]:0};
function end(done){ // trả về số đo gọn để lưu cùng bài
  const m=M;if(!m)return null;M=null;m.keep=1;m.done=done;free(m);if(!m.said)return null;
  const o={said:m.said.slice(0,6000),n:cnt(m.said),un:m.un.slice(0,6)};if(m.cf.length){const s=m.cf.reduce((a,x)=>a+x[1],0);o.cf=+(m.cf.reduce((a,x)=>a+x[0]*x[1],0)/s).toFixed(3)}
  let ok=false;if(m.fr.length>30){const e=m.fr.map(f=>f[1]),so=[...e].sort((a,b)=>a-b),fl=so[so.length*.1|0],top=so[so.length*.9|0],th=Math.max(.006,Math.min(fl*3,fl+(top-fl)*.25)),on=m.fr.map(f=>f[1]>th);let a=on.indexOf(true),b=on.lastIndexOf(true);
    if(a>=0&&top>.012&&b-a>20){ok=true;o.d=+((m.fr[b][0]-m.fr[a][0])/1000).toFixed(1);o.ps=[];let s=0;for(let i=a;i<=b;i++){if(!on[i]){s||=m.fr[i][0]}else if(s){const g=(m.fr[i][0]-s)/1000;if(g>=.3)o.ps.push(+g.toFixed(1));s=0}}o.ps=o.ps.slice(0,60);
      const f=m.fr.slice(a,b+1).map(x=>x[2]).filter(Boolean),c=med(f),z=f.map(x=>12*Math.log2(x/c)).filter(x=>Math.abs(x)<10);if(z.length>25){z.sort((x,y)=>x-y);o.st=+(z[z.length*.9|0]-z[z.length*.1|0]).toFixed(1)}}}
  if(!ok&&m.at.length>1){const a=m.at;o.d=+Math.max(1,(a.at(-1)[0]-a[0][0])/1000+Math.min(1.2,a[0][1]*.4)).toFixed(1);o.lg=0;for(let i=1;i<a.length;i++)if(a[i][0]-a[i-1][0]>2200)o.lg++}
  if(o.lg==null)o.lg=(o.ps||[]).filter(x=>x>=1).length;return o}
/* ---- Chấm ---- */
const pts=(v,a,b,c)=>v>=a?3:v>=b?2:v>=c?1:0;
function flow(m,read){ // trôi chảy, nhịp và ngữ điệu
  if(!m?.d||m.n<5)return{fl:null,ck:[]};const wpm=Math.round(m.n/m.d*60),lp=m.lg/(m.d/30),ck=[];let s=wpm>=(read?100:85)&&wpm<=(read?185:200)?3:wpm>=(read?70:55)&&wpm<=230?2:1;
  ck.push({ok:s==3?1:0,t:`Tốc độ: ${wpm} từ mỗi phút${s==3?"":wpm<100?", hơi chậm, nên khoảng 110 đến 160":", hơi nhanh, nên khoảng 110 đến 160"}`});
  const lim=read?1:2;if(lp>lim*2.5)s=Math.min(s,1);else if(lp>lim)s=Math.min(s,2);ck.push({ok:lp<=lim?1:0,t:m.lg?`${m.lg} chỗ ngừng lâu`:"Nói liền mạch, không ngừng lâu"});
  if(m.st!=null){const g=m.st>=(read?4:3.2);if(!g)s=Math.min(s,2);ck.push({ok:g?1:0,t:g?"Giọng có lên xuống":"Giọng khá đều, hãy nhấn mạnh từ quan trọng và hạ giọng ở cuối câu"})}return{fl:s,ck,wpm}}
const nice=d=>({w:String(d.w||"").slice(0,40),h:String(d.h||"").slice(0,40),k:K[d.k]?d.k:""});
function text(target,said,m){ // đọc theo bài có sẵn
  const h=hear(target,said),f=flow(m,1);let p=pts(h.p,92,78,45);if(m?.cf&&m.cf<.68)p=Math.min(p,2);
  if(h.cov<.6&&f.fl!=null)f.fl=Math.min(f.fl,1);const seen=new Set(),ds=h.ds.filter(d=>!seen.has(d.w)&&seen.add(d.w)).sort((a,b)=>!!b.h-!!a.h||!!b.k-!!a.k);
  return{p:h.p,miss:h.miss,pr:{sc:[{p,f:f.fl}],ck:[{ok:p==3?1:0,t:`Máy nghe đúng ${h.p}% bài`,q:-1},...f.ck.map(c=>({...c,q:-1}))],ds:h.p<30?[]:ds.slice(0,10).map(nice),more:h.p<30?0:Math.max(0,ds.length-10)}}}
function talk(list){ // nói tự do: không có bài gốc nên dựa vào độ chắc chắn của máy nghe
  const sc=[],ck=[],ds=[],many=list.length>1;list.forEach((m,i)=>{const q=many?i:-1;if(!m){sc.push({p:null,f:null});return}const f=flow(m,0),p=m.cf&&m.n>1?Math.max(1,pts(m.cf,.86,.74,0)):null;sc.push({p,f:f.fl});
    if(p!=null)ck.push({ok:p==3?1:0,t:`Máy nhận ra lời bạn với độ chắc chắn ${Math.round(m.cf*100)}%`,q});ck.push(...f.ck.map(c=>({...c,q})));(m.un||[]).forEach(([w,h])=>ds.push({w,h,k:why(w,h),u:1}))});
  if(!sc.some(s=>s.p!=null||s.f!=null))return null;const seen=new Set();return{sc,ck,ds:ds.filter(d=>!seen.has(d.w)&&seen.add(d.w)).slice(0,8).map(nice),un:1,more:0}}
return{K,hear,text,talk,begin,part,fin,end,drop,why,spoken,url:k=>URLS[k]||""}})();
