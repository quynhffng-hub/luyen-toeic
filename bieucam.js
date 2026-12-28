/* ---------- Biểu cảm của linh vật: thỏ và hải cẩu dùng chung một bộ, mỗi bạn chỉ khác chỗ đặt mắt, miệng và màu mực ----------
   MOODS[tên] = [tên gọi, khi nào hiện]. faceM trả về e: mắt và mày, m: miệng, x: hình bay quanh đầu, c: má [màu, cỡ] */
const MOODS={
hi:["Bình thường","Lúc chờ bạn vào học"],vui:["Vui vẻ","Hôm nay bạn đã học"],yay:["Reo hò","Đủ 20 lượt trong ngày"],tuhao:["Tự hào","Học liền từ 3 ngày"],
lim:["Lim dim","Vừa được vuốt ve"],yeu:["Yêu ơi là yêu","Được vuốt ve lâu"],cuoi:["Cười khúc khích","Bị cù vào bụng"],nguong:["Ngượng","Bị chạm vào má"],
nhay:["Nháy mắt","Đố bạn một từ"],le:["Lè lưỡi","Trêu bạn"],me:["Mắt sao","Thử món đồ quý"],ngac:["Ngạc nhiên","Bị chạm vào mũi"],
nghi:["Suy nghĩ","Khi đang nhớ từ"],chong:["Chóng mặt","Vuốt nhanh quá"],gian:["Dỗi","Bị chọc liên tục"],ngu:["Buồn ngủ","Sau 22 giờ"],
doi:["Đói bài","Bụng no dưới 45%"],buon:["Buồn","Mấy hôm học ít"],khoc:["Khóc","Nhiều ngày không gặp"],oops:["Tiếc quá","Bạn làm sai một câu"]};
const GX={tho:{a:82,b:118,y:98,r:6.400,q:.82,w:4,mx:100,my:114,ms:1,bw:3.200},hc:{a:71.800,b:126.400,y:112,r:10.300,q:1,w:3.600,mx:99.800,my:124,ms:.95,bw:3.600}};
const at=(x,y,s,v,r=0)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:""} scale(${s})">${v}</g>`,bay=(v,k=0)=>`<g class="bay" style="animation-delay:-${k}s">${v}</g>`;
const timP=(x,y,s,f="#ff8fb0")=>at(x,y,s,pa("M0 9C-15 0-9-11 0-4.500 9-11 15 0 0 9Z",f)+el(-4.500,-3.500,1.800,2.500,"#fff",30,'opacity=".6"'));
const tear=(x,y,s)=>at(x,y,s,pa("M0-7C4-1 5 1 5 3.500A5 5 0 0 1-5 3.500C-5 1-4-1 0-7Z","#a9dcf7",'stroke="#7cc0e8" stroke-width="1.2"')+ci(-1.800,3,1.300,"#fff"));
const faceM=(mood,kind,ink)=>{
  const o=GX[kind],{a,b,y,r,q,w,mx,my,ms,bw}=o,hc=kind=="hc",E=[[a,-1],[b,1]],L=(d,k=w)=>ln(d,ink,k),two=f=>E.map(([x,m])=>f(x,m)).join("");
  const open=(x,k=1,dx=0,dy=0)=>`<ellipse cx="${x}" cy="${y}" rx="${r*q*k}" ry="${r*k}" fill="${ink}"/>`+ci(x+r*(.26+dx),y-r*(.32-dy),r*.36,"#fff")+ci(x-r*(.34-dx),y+r*(.36+dy),r*.18,"#fff");
  const wet=(x,k=1.080)=>open(x,k)+el(x,y+r*.56,r*q*.62,r*.3,"#bfe4fa",0,'opacity=".85"'); // mắt rưng rưng
  const up=x=>L(`M${x-r*1.050} ${y+r*.25}q${r*1.050} ${-r*1.500} ${r*2.100} 0`),dn=x=>L(`M${x-r*1.050} ${y-r*.1}q${r*1.050} ${r*1.300} ${r*2.100} 0`);
  // mày: h độ cao, s độ dốc (dương là đầu trong nhướn lên, trông buồn; âm là cau lại)
  const brow=(h,s=0,c=0)=>two((x,m)=>{const t=y-r*h,l=r*.85;return L(`M${x-l} ${t+(m<0?s:-s)*r*.35}Q${x} ${t-c*r*.5} ${x+l} ${t-(m<0?s:-s)*r*.35}`,bw)});
  const mo=(k,v)=>at(mx,my,ms*k,v),st2=`stroke="${ink}" stroke-width="2" stroke-linejoin="round"`,laugh=pa("M-7-.500Q0 1.500 7-.500Q6.500 10 0 10T-7-.500Z","#ef7f9c",st2)+el(0,7.200,3.600,2,"#ffc0ce");
  const cat=hc?ln("M-7 0q3.500 4.500 7 0 3.500 4.500 7 0",ink,2.400):ln("M-9-1q5 6 9 0q4 6 9 0",ink,2.600),frown=ln("M-6 4q6-6.500 12 0",ink,2.600),tongue=pa("M-4 1.500V6A4 4 0 0 0 4 6V1.500Q0 3-4 1.500Z","#ff9db3",'stroke="#d9688a" stroke-width="1.4" stroke-linejoin="round"')+ln("M0 3v3","#d9688a",1.200);
  const P0="#ffb9cb",HOT="#ff9ab4",PAL="#ffd6df",spark=[bay(star5(24,64,.9),.3),bay(star5(178,58,.8),1),star5(186,92,.45),star5(14,98,.45)].join("");
  const M={
  hi:()=>[hc?"":two(x=>`<ellipse cx="${x}" cy="98" rx="5.200" ry="6.600" fill="${ink}"/>`+ci(x+2,95,2,"#fff")),hc?"":ln("M91 113q5 6 9 0q4 6 9 0",ink,2.600)],
  vui:()=>[two(x=>open(x,1.120))+brow(hc?1.750:1.900,0,1),mo(.8,laugh),"",[HOT,1.050]],
  yay:()=>[hc?two(up)+brow(1.500,0,.9):ln("M75 100q7-10 14 0M111 100q7-10 14 0",ink,4),hc?mo(.92,cat):ln("M91 113q5 6 9 0q4 6 9 0",ink,2.600)],
  tuhao:()=>[two(dn)+brow(1.600,-.25,1),mo(1,ln("M-6 1Q2 7 8-2",ink,2.600)),spark,[HOT,1.100]],
  lim:()=>[two(x=>L(`M${x-r} ${y}Q${x} ${y+r*.35} ${x+r} ${y}`))+brow(1.350,.3,1),mo(1,cat),bay(timP(168,70,.8),.2),[HOT,1.200]],
  yeu:()=>[two(up),mo(.95,laugh),bay(timP(170,66,1.150))+bay(timP(28,74,.85,"#ffaac4"),.9)+bay(timP(184,96,.6,"#ffc0d3"),1.500),[HOT,1.350]],
  cuoi:()=>[two((x,m)=>L(`M${x+m*r*.8} ${y-r*.8}L${x-m*r*.8} ${y}L${x+m*r*.8} ${y+r*.8}`)),mo(1.150,laugh),bay(ln("M22 82l-9-5M20 94h-10M178 82l9-5M180 94h10","#f3a9c3",3.500)),[HOT,1.350]],
  nguong:()=>[two((x,m)=>open(x,.86,-.12,.22))+brow(1.700,.9,.5),mo(1,ln("M-7 2q2.500-4 5 0t5 0 5 0",ink,2.400)),bay(timP(174,72,.7,"#ffaac4"),.4)+two((x,m)=>ln([0,1,2].map(i=>`M${x+m*r*.9+m*4-6+i*5} ${y+r*1.900}l-2 4`).join(""),"#f0708f",1.900)),["#ff8aa8",1.450]],
  nhay:()=>[open(a,1.100)+up(b)+brow(1.800,0,1),mo(.8,laugh),bay(star5(176,70,.9),.2),[HOT,1.150]],
  le:()=>[two(x=>open(x,1.050))+brow(1.750,-.3,.8),mo(1,ln("M-8 0Q0 4 8 0",ink,2.600)+tongue),"",[HOT,1.100]],
  me:()=>[two(x=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.200}" ry="${r*1.250}" fill="${ink}"/>`+star5(x,y,r*.1,"#ffd45e")+ci(x+r*.55,y-r*.75,r*.2,"#fff"))+brow(2,0,1),mo(1.100,laugh),spark,[HOT,1.250]],
  ngac:()=>[two(x=>`<ellipse cx="${x}" cy="${y}" rx="${r*q*1.200}" ry="${r*1.220}" fill="${ink}"/>`+ci(x+r*.25,y-r*.35,r*.48,"#fff")+ci(x-r*.35,y+r*.5,r*.24,"#fff"))+brow(2.050,0,1.500),mo(1,el(0,4.500,3.600,4.800,"#ef7f9c",0,st2)),bay(ln("M168 58l5-14M178 66l12-9M182 78l14-2","#ffc56e",4))],
  nghi:()=>[two(x=>open(x,1,.18,-.28))+L(`M${a-r*.9} ${y-r*1.500}Q${a} ${y-r*1.750} ${a+r*.9} ${y-r*1.500}`,bw)+L(`M${b-r*.9} ${y-r*1.850}Q${b} ${y-r*2.500} ${b+r*.9} ${y-r*1.900}`,bw),mo(1,ln("M-4 3q5-3 8 0",ink,2.600)),bay(ci(160,64,2.600,"#c9a6ee")+ci(168,54,4,"#c9a6ee"))+bay(ci(182,36,14,"#f0e4ff").replace("/>",' stroke="#c9a6ee" stroke-width="2"/>')+ln("M178 32q0-5 4.500-5t4.500 4.500q0 3-4.500 5v2","#9a72cf",2.800)+ci(182.500,43.500,1.700,"#9a72cf"),.3)],
  chong:()=>[two((x,m)=>ln(`M${x} ${y}a${r*.25} ${r*.25} 0 0 1 ${r*.5} 0a${r*.5} ${r*.5} 0 0 1-${r} 0a${r*.75} ${r*.75} 0 0 1 ${r*1.500} 0a${r} ${r} 0 0 1-${r*2} 0`,ink,2.400)),mo(1,ln("M-8 3q2-5 4 0t4 0 4 0 4 0",ink,2.400)),bay(star5(160,54,.6)+star5(182,64,.75)+star5(38,56,.65)),[P0,1]],
  gian:()=>[two((x,m)=>L(`M${x-r} ${y+(m<0?-1:1)*r*.2}Q${x} ${y+r*.45} ${x+r} ${y-(m<0?-1:1)*r*.2}`))+brow(1.150,-1.300,0),mo(1,ln("M-4 4q4-5 8 0",ink,2.800)),bay(ln("M166 62q-6-2-7-8M172 60q-1-6 4-10M176 66q6 0 8 6M168 70q4 5 1 9","#f27a98",3.600)),["#ff93ad",1.550]],
  ngu:()=>[two(dn),mo(.8,el(0,4,3.200,3.800,"#ef7f9c",0,st2)),[[158,72,.7,0],[170,56,.95,.6],[184,34,1.250,1.200]].map(([x,z,s,k])=>bay(at(x,z,s,ln("M-5-6H5L-5 6H5","#a98fd8",3.200)),k)).join("")],
  doi:()=>[two(x=>wet(x,1.100))+brow(1.800,.7,.4),mo(.9,laugh+pa("M5 5c3 4 3.500 6 2 8s-5 1-4-2z","#a9dcf7")),bay(ci(156,62,2.600,"#f3a9c3")+ci(163,53,4,"#f3a9c3"))+bay(el(180,34,19,16,"#fff6fa",0,'stroke="#f3a9c3" stroke-width="2"')+(hc?fishP(180,34,.8,"#8fc4ea",-10):at(180,35,.85,pa("M-10 10Q-12-6 2-9 12-6 6 2-2 8-10 10Z","#ff9f5a",'stroke="#e27e36" stroke-width="1.4"',0)+ln("M-3 0l4 3M0-4l4 3","#e27e36",1.500)+ln("M4-7q2-8 8-8M5-6q6-5 11-1","#7dbb7f",3))),.3),[PAL,.9]],
  buon:()=>[two(x=>wet(x))+brow(1.750,1.150,.2),mo(1,frown),`<g class="roi">${tear(b+r*.7,y+r*1.700,hc?.85:.7)}</g>`,[PAL,.9]],
  khoc:()=>[two(dn)+brow(1.300,1.300,.1),mo(1,pa("M-7 8Q-6-1 0-1T7 8Q0 4.500-7 8Z","#ef7f9c",st2)),two((x,m)=>`<g class="roi" style="animation-delay:${m>0?-.7:0}s">${tear(x+m*r*.35,y+r*1.500,hc?1:.8)}</g><g class="roi" style="animation-delay:${m>0?-1.300:-.5}s">${tear(x+m*r*.8,y+r*2.700,hc?.75:.6)}</g>`),[PAL,.9]],
  oops:()=>[hc?ln("M65 110q7 6 16 4M135 110q-7 6-16 4",ink,3.600)+ln("M64 103q8-2 14-7M136 103q-8-2-14-7",ink,3.400):ln("M76 96q6 6 13 4M124 96q-6 6-13 4",ink,4),hc?ln("M95 125q5-4 10 0",ink,2.200):ln("M94 120q6-5 12 0",ink,2.600)]};
  const[e,m,x="",c=[P0,1]]=(Object.hasOwn(M,mood)?M[mood]:M.hi)();return{e:mood=="hi"||mood=="vui"?`<g class="mat">${e}</g>`:e,m,x,c};
};
const UPM=["yay","me"]; // hai lúc giơ cao hai tay
// Món đồ mới dùng chung cho cả hai bạn: phần vẽ riêng của từng bạn nằm trong x.tho và x.hc
const itm=(id,kind)=>{const x=ITEMS[id];return x?.[kind]?{...x,...x[kind]}:x};
/* ---------- Được vuốt ve: lăn ra nằm ngửa phơi bụng. Áo và cánh tạm cởi cho lộ bụng, mũ và kính vẫn đội.
   Đầu là đúng cái đầu lúc đứng, chỉ xoay ngang; fit làm bụng xẹp hay tròn theo lượng bài học ---------- */
const petLie=(st,wear={},mood="yeu",kind=petKind(),fit=1)=>{
  const hc=kind=="hc",s=STAGES[st][2],id="nl"+ ++sealN,c=hc?NL:EDGE,f=hc?"#fff":FUR,o=`stroke="${c}" stroke-width="${hc?3:2.700}" stroke-linejoin="round" stroke-linecap="round"`,F=faceM(mood,kind,hc?ND:INK);
  const I=k=>{const x=itm(wear[k],kind);return x?.s==k&&fits(wear[k],kind)?x:null},D=(k,p="d")=>{const v=I(k)?.[p]||"";return typeof v=="function"?v(id+k):v};
  const t=(186-84*fit).toFixed(1),bung=pa(`M58 180C52 150 62 118 88 ${(+t+9).toFixed(1)} 112 ${t} 146 ${t} 162 ${(+t+22).toFixed(1)} 176 ${(+t+40).toFixed(1)} 180 164 168 180Q160 187 146 187H76Q62 187 58 180Z`,f,o);
  const by=(+t+186)/2-6,belly=el(124,by,35,27*fit,hc?"#fdeef0":"#fff1ea",-6)+el(112,by-13*fit,9,5*fit,"#fff",-24,'opacity=".9"')+ln(`M122 ${by+2}q3 4 6 0`,hc?"#d9a9ae":"#e3aebb",2.400);
  const F0=v=>`<g class="vay">${v}</g>`;
  let sau,dau,truoc;
  if(hc){
    sau=`<g class="duoi">${pa("M164 170C172 160 178 150 186 143 195 137 201 146 196 156 205 158 205 170 196 174 186 179 174 182 164 182Z","#fff",o)}${ln("M176 170Q184 163 189 158M178 175Q187 172 193 168","#e6d9dc",2.200)}</g>`;
    dau=`<g transform="translate(52 140) rotate(-66) scale(.76) translate(-100 -104)"><clipPath id="${id}d"><path d="${NET.dauF}"/></clipPath><radialGradient id="${id}m"><stop offset="0" stop-color="#ffb9c4"/><stop offset=".5" stop-color="#ffc9cd" stop-opacity=".75"/><stop offset="1" stop-color="#ffe1e2" stop-opacity="0"/></radialGradient>
    <g transform="${FIT.head}">${D("head","b")}</g>${net("dauF","#fff")}<g transform="${PX}">${el(350,692,140,128,`url(#${id}m)`)}${el(935,692,140,128,`url(#${id}m)`)}${ln("M356 714L350 737M386 715L388 737M901 715L902 737M932 714L939 737","#ffaab4",13)}</g>
    <g clip-path="url(#${id}d)"><g transform="${FIT.face}">${D("face","u")}</g><g transform="${FIT.head}">${D("head","u")}</g></g>${net("dauL",NL)}${["r1","r2","r3","r4"].map(k=>net(k,"#9c7476")).join("")}${I("face")?.hide?"":mood=="hi"?["mat1","mat2","may1","may2"].map(k=>net(k,ND)).join(""):F.e}${net("mui",ND)}<g transform="${PX}">${el(615,677,27,22,"#694949")}${el(676,677,27,22,"#694949")}</g>${net("ruoi",ND)}${F.m}
    <g transform="${FIT.face}">${D("face")}</g><g transform="${FIT[I("head")?.top?"hood":"head"]}">${D("head")}</g></g>`;
    truoc=F0(pa("M96 122C88 112 82 98 88 91 96 85 107 97 111 112 113 121 103 128 96 122Z","#fff",o))+pa("M92 158C84 163 79 173 84 180 91 186 104 178 108 167 109 158 100 153 92 158Z","#fff",o);
  }else{
    const r=[20,20,24,28,28][st],cy=70-r*.9;
    sau=ci(172,160,10,f).replace("/>",` ${o}/>`);
    dau=`<g transform="translate(54 142) rotate(-64) scale(.98) translate(-100 -100)">${D("head","b")}${st?`<g transform="rotate(-30 84 74)">${el(80,cy,11,r,FUR,-8,ol)+el(80,cy+3,5.5,r-8,"#ffc9d8",-8)}</g><g transform="rotate(16 116 74)">${el(119,cy+r*.1,11,r*.9,FUR,8,ol)+el(119,cy+r*.15,5.5,r*.6,"#ffc9d8",8)}</g>`:""}
    ${el(100,100,44,36,FUR,0,ol)}${st?"":el(60,92,10,24,FUR,24,ol)+el(140,92,10,24,FUR,-24,ol)}${el(70,112,8*F.c[1],5.5*F.c[1],F.c[0])}${el(130,112,8*F.c[1],5.5*F.c[1],F.c[0])}${I("face")&&wear.face=="ks"?"":F.e}${pa("M95.500 106h9l-4.500 5z","#e8839f")}${F.m}${st>2?ln("M58 104l-12-3M58 110l-12 2M142 104l12-3M142 110l12 2",EDGE,2):""}${D("face")}${D("head")}</g>`;
    truoc=`<g class="duoi">${el(168,132,9,15,FUR,28,o)+el(170,129,4,6,"#ffc9d8",28)}${el(182,152,9,15,FUR,52,o)+el(185,150,4,6,"#ffc9d8",52)}</g>`+F0(ln("M98 118L88 94",EDGE,15.500)+ln("M98 118L88 94",FUR,10.500))+ln("M98 158L90 174",EDGE,15.500)+ln("M98 158L90 174",FUR,10.500);
  }
  return`<svg viewBox="0 0 200 200" width="150" height="150" overflow="visible" aria-hidden="true">${el(112,188,82*s,6,hc?"#f0e7ea":"#e58fb0",0,hc?"":'opacity=".35"')}<g transform="translate(${100-100*s} ${190-190*s}) scale(${s})">${sau}<g class="bung">${bung}${belly}</g>${dau}${truoc}</g>
  ${mood=="ngu"?bay(at(58,58,1,ln("M-5-6H5L-5 6H5","#a98fd8",3.200))):bay(timP(96,62,1.200))+bay(timP(128,48,.85,"#ffaac4"),.8)+bay(timP(158,66,.65,"#ffc0d3"),1.500)}</svg>`;
};
