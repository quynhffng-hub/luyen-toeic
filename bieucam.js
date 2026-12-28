/* ---------- Biểu cảm của linh vật: thỏ và hải cẩu dùng chung một bộ, mỗi bạn chỉ khác chỗ đặt mắt, miệng và màu mực ----------
   MOODS[tên] = [tên gọi, khi nào hiện, nhóm]. faceM trả về e: mắt và mày, m: miệng, x: hình bay quanh đầu, c: má [màu, cỡ] */
const MGR=["Khi học bài","Theo từng ngày","Khi vuốt ve, trêu đùa"];
const MOODS={
hoc:["Chăm chú","Đang học cùng bạn",0],vui:["Vui vẻ","Đúng một câu",0],nhay:["Nháy mắt","Đúng 2 câu liền",0],tuhao:["Tự hào","Đúng từ 3 câu liền, hoặc điểm cao hơn lần trước",0],me:["Mắt sao","Đúng từ 5 câu liền, hoặc đúng từ 90% cả bài",0],yeu:["Yêu ơi là yêu","Đúng 10 câu liền, hoặc được vuốt ve lâu",0],
yay:["Reo hò","Đúng từ 80% cả bài, gỡ lại được câu sai, đủ 20 lượt một ngày",0],tiec:["Mở tiệc","Đúng hết cả bài, hoặc qua mục tiêu",0],oops:["Tiếc quá","Sai một câu",0],nghi:["Suy nghĩ","Sai 2 câu liền, hoặc đúng khoảng một nửa",0],covu:["Cổ vũ","Sai từ 3 câu liền, linh vật cổ vũ bạn",0],ngac:["Ngạc nhiên","Đứt chuỗi đúng dài, hoặc bị chạm vào mũi",0],
hi:["Bình thường","Lúc chờ bạn vào học",1],ngu:["Buồn ngủ","Sau 22 giờ",1],doi:["Đói bài","Bụng no dưới 45%",1],buon:["Buồn","Mấy hôm học ít, hoặc bài quá khó",1],khoc:["Khóc","Nhiều ngày không gặp",1],
lim:["Lim dim","Vừa được vuốt ve",2],cuoi:["Cười khúc khích","Bị cù vào bụng",2],nguong:["Ngượng","Bị chạm vào má",2],le:["Lè lưỡi","Trêu bạn",2],chong:["Chóng mặt","Vuốt nhanh quá",2],gian:["Dỗi","Bị chọc liên tục",2]};
/* ---------- Phản ứng theo việc học. Trả về [biểu cảm, lời nói] ----------
   up, dn: số câu đúng, sai liền nhau tính cả câu này; cu: chuỗi đúng vừa bị đứt; go: số câu sai liền ngay trước; lai: câu này lần trước làm sai */
const mot=a=>a[Math.random()*a.length|0];
const phanUng=(ok,{up=0,dn=0,cu=0,go=0,lai=0,dv="câu"})=>ok?
  up&&up%10==0?["yeu",`${up} ${dv} liền không sai, mình mê bạn luôn!`]:up>=5?["me",`${up} ${dv} liền, đỉnh quá!`]:lai?["tuhao",dv=="từ"?"Từ này lúc nãy quên, giờ nhớ rồi. Mình tự hào ghê!":"Câu này lần trước sai, giờ đúng rồi. Mình tự hào ghê!"]:go>1?["yay","Gỡ lại được rồi, hoan hô!"]:up>=3?["tuhao",`${up} ${dv} liền rồi đó!`]:up==2?["nhay",`Hai ${dv} liền, giữ đà nhé!`]:["vui",mot(["Giỏi lắm!","Chuẩn luôn!","Mình biết bạn làm được mà."])]
  :dn>=3?["covu",mot(["Phần này khó thật. Mình đọc chậm lại cùng nhau nhé!","Cố lên! Sai lúc luyện thì lúc thi sẽ nhớ.","Đừng nản, mình vẫn ở đây với bạn!"])]:dn==2?["nghi",dv=="từ"?"Từ khó thì lát nữa mình gặp lại, đừng lo nhé.":"Hai câu rồi, mình chậm lại một nhịp nhé."]:cu>=5?["ngac",`Ơ, đứt chuỗi ${cu} ${dv} rồi. Mình làm chuỗi mới nào!`]:["oops",dv=="từ"?mot(["Không sao, từ này sẽ quay lại cho bạn nhớ.","Quên một chút thôi, lát mình ôn lại nhé."]):mot(["Tiếc quá, câu sau gỡ lại nhé.","Không sao, sai một câu là biết thêm một điều."])];
// Cuối bài: p tỉ lệ đúng từ 0 đến 1, n số câu, lam số câu đã làm, hon số điểm cao hơn lần trước, dich: vừa qua mục tiêu
const ketQua=(p,{n=9,lam=n,hon=0,dich=0,dv="câu"}={})=>!lam?["doi","Chưa có câu nào hết, mình vẫn ngồi chờ bạn đây."]:dich?["tiec",`Qua mục tiêu ${dich} rồi! Mở tiệc ăn mừng thôi!`]:p>=1&&n>2?["tiec",dv=="từ"?"Nhớ hết sạch! Mở tiệc ăn mừng thôi!":"Không sai câu nào! Mở tiệc ăn mừng thôi!"]:p>=.9?["me","Giỏi quá trời, mắt mình sáng rực luôn nè!"]:hon>0?["tuhao",`Cao hơn lần trước ${hon} điểm. Mình tự hào về bạn lắm!`]
  :p>=.8?["yay","Làm tốt lắm! Mình muốn nhảy cẫng lên đây."]:p>=.6?["vui",dv=="từ"?"Khá lắm! Ôn lại mấy từ còn quên là chắc ngay.":"Khá lắm! Xem lại vài câu sai là chắc ngay."]:p>=.4?["nghi",`Được khoảng một nửa. Mình cùng xem lại mấy ${dv} ${dv=="từ"?"còn quên":"sai"} nhé.`]:p>=.2?["covu",dv=="từ"?"Nhiều từ mới quá mà. Gặp thêm vài lần là nhớ, cố lên!":"Bài này khó thật. Xem lời giải rồi làm lại, lần sau sẽ khác. Cố lên!"]:["buon","Bài này hơi quá sức nhỉ. Không sao, mình ôn bài dễ hơn trước nhé."];
// Lúc rảnh, trong vòng nửa tiếng sau khi học: theo mười câu gần nhất
const ganDay=(ok,n)=>{const p=ok/n,t=`Nãy giờ đúng ${ok}/${n} câu`;return p>=.9?["tuhao",`${t}. Mình khoe với cả xóm đây!`]:p>=.8?["yay",`${t}, giỏi quá!`]:p>=.6?["vui",`${t}, mình vui lắm!`]:p>=.4?["nghi",`${t}. Mình đang nghĩ xem nên ôn lại phần nào.`]:["covu",`${t}. Phần đó khó thật, nhưng mình tin bạn. Cố lên!`]};
const GX={tho:{a:82,b:118,y:98,r:6.400,q:.82,w:4,mx:100,my:114,ms:1,bw:3.900},hc:{a:71.800,b:126.400,y:112,r:10.300,q:1,w:3.600,mx:99.800,my:124,ms:.95,bw:5.100}};
const at=(x,y,s,v,r=0)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:""} scale(${s})">${v}</g>`,bay=(v,k=0)=>`<g class="bay" style="animation-delay:-${k}s">${v}</g>`;
const timP=(x,y,s,f="#ff8fb0")=>at(x,y,s,pa("M0 9C-15 0-9-11 0-4.500 9-11 15 0 0 9Z",f)+el(-4.500,-3.500,1.800,2.500,"#fff",30,'opacity=".6"'));
const tear=(x,y,s)=>at(x,y,s,pa("M0-7C4-1 5 1 5 3.500A5 5 0 0 1-5 3.500C-5 1-4-1 0-7Z","#a9dcf7",'stroke="#7cc0e8" stroke-width="1.2"')+ci(-1.800,3,1.300,"#fff"));
let matNho=false; // mặt nhỏ trên đầu trang và thanh tiến độ: bỏ hình bay quanh đầu cho gọn
const faceM=(mood,kind,ink)=>{
  const o=GX[kind],{a,b,y,r,q,w,mx,my,ms,bw}=o,hc=kind=="hc",E=[[a,-1],[b,1]],L=(d,k=w)=>ln(d,ink,k),two=f=>E.map(([x,m])=>f(x,m)).join("");
  const open=(x,k=1,dx=0,dy=0)=>`<ellipse cx="${x}" cy="${y}" rx="${r*q*k}" ry="${r*k}" fill="${ink}"/>`+ci(x+r*(.26+dx),y-r*(.32-dy),r*.36,"#fff")+ci(x-r*(.34-dx),y+r*(.36+dy),r*.18,"#fff");
  const wet=(x,k=1.080)=>open(x,k)+el(x,y+r*.56,r*q*.62,r*.3,"#bfe4fa",0,'opacity=".85"'); // mắt rưng rưng
  const up=x=>L(`M${x-r*1.050} ${y+r*.25}q${r*1.050} ${-r*1.500} ${r*2.100} 0`),dn=x=>L(`M${x-r*1.050} ${y-r*.1}q${r*1.050} ${r*1.300} ${r*2.100} 0`);
  // mày: h độ cao, s độ dốc (dương là đầu trong nhướn lên, trông buồn; âm là cau lại)
  // Hải cẩu giữ đôi mày của hình gốc: dày hơn nét mắt, gần như thẳng
  const brow=(h,s=0,c=0)=>two((x,m)=>{const t=y-r*h,l=r*.87;if(hc)c*=.5;return L(`M${x-l} ${t+(m<0?s:-s)*r*.35}Q${x} ${t-c*r*.5} ${x+l} ${t-(m<0?s:-s)*r*.35}`,bw)});
  const browG=(...a)=>hc?brow(...a):"",mo=(k,v)=>at(mx,my,ms*k,v),st2=`stroke="${ink}" stroke-width="2" stroke-linejoin="round"`,laugh=pa("M-7-.500Q0 1.500 7-.500Q6.500 10 0 10T-7-.500Z","#ef7f9c",st2)+el(0,7.200,3.600,2,"#ffc0ce");
  const cat=hc?ln("M-7 0q3.500 4.500 7 0 3.500 4.500 7 0",ink,2.400):ln("M-9-1q5 6 9 0q4 6 9 0",ink,2.600),frown=ln("M-6 4q6-6.500 12 0",ink,2.600),tongue=pa("M-4 1.500V6A4 4 0 0 0 4 6V1.500Q0 3-4 1.500Z","#ff9db3",'stroke="#d9688a" stroke-width="1.4" stroke-linejoin="round"')+ln("M0 3v3","#d9688a",1.200);
  const P0="#ffb9cb",HOT="#ff9ab4",PAL="#ffd6df",spark=[bay(star5(24,64,.9),.3),bay(star5(178,58,.8),1),star5(186,92,.45),star5(14,98,.45)].join("");
  const M={
  hi:()=>[hc?"":two(x=>`<ellipse cx="${x}" cy="98" rx="5.200" ry="6.600" fill="${ink}"/>`+ci(x+2,95,2,"#fff")),hc?"":ln("M91 113q5 6 9 0q4 6 9 0",ink,2.600)],
  vui:()=>[two(x=>open(x,1.120))+brow(hc?1.750:1.900,0,1),mo(.8,laugh),"",[HOT,1.050]],
  yay:()=>[hc?two(up)+brow(1.500,0,.9):ln("M75 100q7-10 14 0M111 100q7-10 14 0",ink,4),hc?mo(.92,cat):ln("M91 113q5 6 9 0q4 6 9 0",ink,2.600)],
  tuhao:()=>[two(dn)+brow(1.600,-.25,1),mo(1,ln("M-6 1Q2 7 8-2",ink,2.600)),spark,[HOT,1.100]],
  lim:()=>[two(x=>L(`M${x-r} ${y}Q${x} ${y+r*.35} ${x+r} ${y}`))+brow(1.350,.3,1),mo(1,cat),bay(timP(168,70,.8),.2),[HOT,1.200]],
  yeu:()=>[two(up)+browG(1.700,.2,.8),mo(.95,laugh),bay(timP(170,66,1.150))+bay(timP(28,74,.85,"#ffaac4"),.9)+bay(timP(184,96,.6,"#ffc0d3"),1.500),[HOT,1.350]],
  cuoi:()=>[two((x,m)=>L(`M${x+m*r*.8} ${y-r*.8}L${x-m*r*.8} ${y}L${x+m*r*.8} ${y+r*.8}`))+browG(1.880,-.35,.4),mo(1.150,laugh),bay(ln("M22 82l-9-5M20 94h-10M178 82l9-5M180 94h10","#f3a9c3",3.500)),[HOT,1.350]],
  nguong:()=>[two((x,m)=>open(x,.86,-.12,.22))+brow(1.700,.9,.5),mo(1,ln("M-7 2q2.500-4 5 0t5 0 5 0",ink,2.400)),bay(timP(174,72,.7,"#ffaac4"),.4)+two((x,m)=>ln([0,1,2].map(i=>`M${x+m*r*.9+m*4-6+i*5} ${y+r*1.900}l-2 4`).join(""),"#f0708f",1.900)),["#ff8aa8",1.450]],
  nhay:()=>[open(a,1.100)+up(b)+brow(1.800,0,1),mo(.8,laugh),bay(star5(176,70,.9),.2),[HOT,1.150]],
  le:()=>[two(x=>open(x,1.050))+brow(1.750,-.3,.8),mo(1,ln("M-8 0Q0 4 8 0",ink,2.600)+tongue),"",[HOT,1.100]],
  me:()=>[two(x=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.200}" ry="${r*1.250}" fill="${ink}"/>`+star5(x,y,r*.1,"#ffd45e")+ci(x+r*.55,y-r*.75,r*.2,"#fff"))+brow(2,0,1),mo(1.100,laugh),spark,[HOT,1.250]],
  ngac:()=>[two(x=>`<ellipse cx="${x}" cy="${y}" rx="${r*q*1.200}" ry="${r*1.220}" fill="${ink}"/>`+ci(x+r*.25,y-r*.35,r*.48,"#fff")+ci(x-r*.35,y+r*.5,r*.24,"#fff"))+brow(2.050,0,1.500),mo(1,el(0,4.500,3.600,4.800,"#ef7f9c",0,st2)),bay(ln("M168 58l5-14M178 66l12-9M182 78l14-2","#ffc56e",4))],
  nghi:()=>[two(x=>open(x,1,.18,-.28))+L(`M${a-r*.9} ${y-r*1.500}Q${a} ${y-r*(hc?1.600:1.750)} ${a+r*.9} ${y-r*1.500}`,bw)+L(`M${b-r*.9} ${y-r*1.850}Q${b} ${y-r*(hc?2.350:2.500)} ${b+r*.9} ${y-r*1.900}`,bw),mo(1,ln("M-4 3q5-3 8 0",ink,2.600)),bay(ci(160,64,2.600,"#c9a6ee")+ci(168,54,4,"#c9a6ee"))+bay(ci(182,36,14,"#f0e4ff").replace("/>",' stroke="#c9a6ee" stroke-width="2"/>')+ln("M178 32q0-5 4.500-5t4.500 4.500q0 3-4.500 5v2","#9a72cf",2.800)+ci(182.500,43.500,1.700,"#9a72cf"),.3)],
  chong:()=>[two((x,m)=>ln(`M${x} ${y}a${r*.25} ${r*.25} 0 0 1 ${r*.5} 0a${r*.5} ${r*.5} 0 0 1-${r} 0a${r*.75} ${r*.75} 0 0 1 ${r*1.500} 0a${r} ${r} 0 0 1-${r*2} 0`,ink,2.400))+browG(1.800,.7,.2),mo(1,ln("M-8 3q2-5 4 0t4 0 4 0 4 0",ink,2.400)),bay(star5(160,54,.6)+star5(182,64,.75)+star5(38,56,.65)),[P0,1]],
  gian:()=>[two((x,m)=>L(`M${x-r} ${y+(m<0?-1:1)*r*.2}Q${x} ${y+r*.45} ${x+r} ${y-(m<0?-1:1)*r*.2}`))+brow(1.150,-1.300,0),mo(1,ln("M-4 4q4-5 8 0",ink,2.800)),bay(ln("M166 62q-6-2-7-8M172 60q-1-6 4-10M176 66q6 0 8 6M168 70q4 5 1 9","#f27a98",3.600)),["#ff93ad",1.550]],
  hoc:()=>[two(x=>open(x,1.040,.1,-.1))+brow(1.650,-.55,.4),mo(.95,ln("M-5 2Q0 5.500 5 2",ink,2.600)),bay(at(170,58,1,pa("M-20-9Q-10-15 0-8Q10-15 20-9V10Q10 4 0 11Q-10 4-20 10Z","#fff",'stroke="#8fb4ea" stroke-width="2.200" stroke-linejoin="round"')+ln("M0-8V10","#8fb4ea",1.800)+ln("M-15-4q5-3 10 0M-15 2q5-3 10 0M6-4q4-3 9 0","#c3d6f3",1.800)+ln("M9 4L21-13","#ffc56e",5)+ln("M8.200 5.200L7 7","#7a5a66",2.600)+ln("M20.200-11.800L21.400-13.600","#ff9db3",5)))],
  covu:()=>[two(x=>open(x,1.120))+brow(1.780,-.6,.5),mo(1,laugh),bay(at(168,64,1,ln("M-6 26L4-26","#c98f6b",3.800)+pa("M4-26Q14-33 27-25Q24-17 26-6Q13-13 0-5Z","#ff8fb0",'stroke="#e0708f" stroke-width="1.600" stroke-linejoin="round"')+star5(14,-17,.42,"#fff")))+bay(ln("M27 74l-10-4M24 87l-11 1M29 62l-8-7","#ffb3c7",3.600),.7),[HOT,1.200]],
  tiec:()=>[two(up)+browG(1.750,-.3,.8),mo(1.100,laugh),[["#ff8fb0",22,52,30],["#8fd0c0",12,78,-20],["#ffd45e",36,36,60],["#c9a6ee",166,42,-35],["#ff8fb0",186,60,20],["#8fb4ea",178,86,70],["#ffd45e",194,38,-15],["#8fd0c0",152,26,40]].map(([c,x,z,g],i)=>bay(`<rect x="${x-4}" y="${z-2.500}" width="8" height="5" rx="1.500" fill="${c}" transform="rotate(${g} ${x} ${z})"/>`,i*.37)).join("")+bay(ln("M8 60q5-5 1-10t2-10","#ff9dbd",3)+ln("M190 78q-5-5 0-10t-1-10","#c9a6ee",3),.5)+bay(star5(26,92,.55)+star5(172,66,.6),1),[HOT,1.300]],
  ngu:()=>[two(dn)+browG(1.200,.35,.6),mo(.8,el(0,4,3.200,3.800,"#ef7f9c",0,st2)),[[158,72,.7,0],[170,56,.95,.6],[184,34,1.250,1.200]].map(([x,z,s,k])=>bay(at(x,z,s,ln("M-5-6H5L-5 6H5","#a98fd8",3.200)),k)).join("")],
  doi:()=>[two(x=>wet(x,1.100))+brow(1.800,.7,.4),mo(.9,laugh+pa("M5 5c3 4 3.500 6 2 8s-5 1-4-2z","#a9dcf7")),bay(ci(156,62,2.600,"#f3a9c3")+ci(163,53,4,"#f3a9c3"))+bay(el(180,34,19,16,"#fff6fa",0,'stroke="#f3a9c3" stroke-width="2"')+(hc?fishP(180,34,.8,"#8fc4ea",-10):at(180,35,.85,pa("M-10 10Q-12-6 2-9 12-6 6 2-2 8-10 10Z","#ff9f5a",'stroke="#e27e36" stroke-width="1.4"',0)+ln("M-3 0l4 3M0-4l4 3","#e27e36",1.500)+ln("M4-7q2-8 8-8M5-6q6-5 11-1","#7dbb7f",3))),.3),[PAL,.9]],
  buon:()=>[two(x=>wet(x))+brow(1.750,1.150,.2),mo(1,frown),`<g class="roi">${tear(b+r*.7,y+r*1.700,hc?.85:.7)}</g>`,[PAL,.9]],
  khoc:()=>[two(dn)+brow(1.300,1.300,.1),mo(1,pa("M-7 8Q-6-1 0-1T7 8Q0 4.500-7 8Z","#ef7f9c",st2)),two((x,m)=>`<g class="roi" style="animation-delay:${m>0?-.7:0}s">${tear(x+m*r*.35,y+r*1.500,hc?1:.8)}</g><g class="roi" style="animation-delay:${m>0?-1.300:-.5}s">${tear(x+m*r*.8,y+r*2.700,hc?.75:.6)}</g>`),[PAL,.9]],
  oops:()=>[hc?ln("M65 110q7 6 16 4M135 110q-7 6-16 4",ink,3.600)+ln("M63 102.500q8-2 14.500-7M137 102.500q-8-2-14.500-7",ink,bw):ln("M76 96q6 6 13 4M124 96q-6 6-13 4",ink,4),hc?ln("M95 125q5-4 10 0",ink,2.200):ln("M94 120q6-5 12 0",ink,2.600)]};
  const[e,m,x="",c=[P0,1]]=(Object.hasOwn(M,mood)?M[mood]:M.hi)();return{e:mood=="hi"||mood=="vui"?`<g class="mat">${e}</g>`:e,m,x:matNho?"":x,c};
};
const UPM=["yay","me","tiec"]; // lúc giơ cao hai tay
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
