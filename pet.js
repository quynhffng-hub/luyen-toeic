/* ---------- Linh vật. Thỏ Trắng: hình tự vẽ, lấy ý từ con thỏ xem đồng hồ trong truyện Alice (1865) ---------- */
const FUR="#fffdf9",EDGE="#dba5b8",INK="#6b3a50",ol=`stroke="${EDGE}" stroke-width="2.5"`;
const STAGES=[[0,"Thỏ sơ sinh",.72],[80,"Thỏ nhí",.82],[300,"Thỏ học trò",.91],[800,"Thỏ lớn",1],[1800,"Thỏ bậc thầy",1]];
const el=(x,y,a,b,f,r=0,o="")=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${r?`transform="rotate(${r} ${x} ${y})"`:""} ${o}/>`;
const pa=(d,f,o="")=>`<path d="${d}" fill="${f}" ${o}/>`;
const star5=(x,y,s,f="#ffd874")=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10l3 6.500 7 .8-5.200 4.700 1.400 7L0 5.500-6.200 9l1.400-7L-10-2.700l7-.8z" fill="${f}"/>`;
const flo=(x,y,r,f="#ff9dbd")=>[0,72,144,216,288].map(a=>ci((x+r*Math.sin(a*Math.PI/180)).toFixed(1),(y-r*Math.cos(a*Math.PI/180)).toFixed(1),r*.72,f)).join("")+ci(x,y,r*.55,"#ffe08a");
const top5=(f,s)=>pa("M77 134Q100 128 123 134L129 170Q100 180 71 170Z",f,`stroke="${s}" stroke-width="2"`); // thân áo
const watch=`${ln("M0 6Q-8 16-20 14","#e0b04e",2.5)}${ci(0,14,11,"#ffd874")}${ci(0,14,8,"#fffdf4")}${bx(-2.5,-1,5,5,"#e0b04e",2)}${ln("M0 9v5l4 2",INK,1.8)}`;
const SLOTS={head:"Đội đầu",face:"Kính",neck:"Cổ",body:"Quần áo",hand:"Cầm tay",room:"Phòng"};
// s: chỗ mặc, p: số điểm, d: hình vẽ, c: màu tay áo. Đồ cầm tay vẽ quanh gốc (0,0) là bàn tay.
const ITEMS={
no:{s:"head",n:"Nơ tím",p:10,d:pa("M100 64L82 54v20zM100 64l18-10v20z","#c9a6ee")+ci(100,64,5,"#a97fd8")},
hoa:{s:"head",n:"Vòng hoa",p:50,d:ln("M66 72Q100 48 134 72","#9ccfa0",5)+flo(72,67,5.5)+flo(86,60,6,"#ffc56e")+flo(100,57,6.5)+flo(114,60,6,"#ffc56e")+flo(128,67,5.5)},
dau:{s:"head",n:"Mũ dâu tây",p:80,d:pa("M66 74Q68 42 100 40Q132 42 134 74Q100 62 66 74Z","#f4708c")+pa("M100 44l-16-3 11-3-3-8 8 5 8-5-3 8 11 3z","#7dbb7f")+[[82,58],[98,56],[114,58],[74,67],[126,67]].map(a=>el(...a,1.6,2.6,"#ffe9b0")).join("")},
len:{s:"head",n:"Mũ len",p:110,d:pa("M66 72Q68 40 100 39Q132 40 134 72Z","#8fc1ea")+bx(62,64,76,13,"#fff",6.5)+ln("M72 70h56","#cfe3f5",2)+ci(100,37,8,"#fff")},
bep:{s:"head",n:"Mũ đầu bếp",p:160,d:`<g stroke="#e3cfd7" stroke-width="2">${ci(84,42,13,"#fff")}${ci(116,42,13,"#fff")}${ci(100,36,15,"#fff")}</g>`+bx(76,46,48,24,"#fff",4)+ln("M76 66h48","#f3a9c3",3)},
cn:{s:"head",n:"Mũ cử nhân",p:260,d:pa("M76 56h48v14Q100 62 76 70Z","#4d4a7c")+pa("M100 36l42 15-42 15-42-15z","#5f5b98")+ln("M100 51L134 57v14","#ffd874",2.5)+ci(134,73,4,"#ffd874")},
vm:{s:"head",n:"Vương miện",p:450,d:pa("M74 68L70 42l16 12 14-20 14 20 16-12-4 26Q100 60 74 68Z","#ffd874",'stroke="#e0b04e" stroke-width="2"')+ci(100,55,4,"#f4708c")+ci(84,59,3,"#8fc1ea")+ci(116,59,3,"#8fc1ea")},
tt:{s:"head",n:"Mũ thám tử",p:70,d:el(100,68,48,9,"#5a4632")+pa("M70 68Q70 38 84 36q16 10 32 0 14 2 14 32-30 8-60 0z","#6e5740")+pa("M70 58q30 9 60 0v9q-30 8-60 0z","#b8433f")},
kt:{s:"face",n:"Kính tròn",p:30,d:`<g fill="#fff" fill-opacity=".25" stroke="#8a5a3c" stroke-width="3"><circle cx="82" cy="98" r="12"/><circle cx="118" cy="98" r="12"/><path d="M94 97q6-4 12 0" fill="none"/></g>`},
kr:{s:"face",n:"Kính râm",p:90,d:bx(68,89,27,18,"#4a3550",8)+bx(105,89,27,18,"#4a3550",8)+ln("M94 95h12","#4a3550",4)+ln("M75 94l5-2M112 94l5-2","#fff",2)},
ks:{s:"face",n:"Kính ngôi sao",p:140,d:star5(82,98,1.6,"#ffb84d")+star5(118,98,1.6,"#ffb84d")+ln("M95 96h10","#ffb84d",4)+ci(82,98,5,INK)+ci(118,98,5,INK)},
kq:{s:"neck",n:"Khăn len",p:40,d:bx(73,127,54,13,"#ff8f8f",6.5)+bx(108,133,13,30,"#ff8f8f",4)+ln("M108 154h13M108 147h13","#fff",3)},
nb:{s:"neck",n:"Nơ bướm",p:60,d:pa("M100 136L84 127v18zM100 136l16-9v18z","#6f8fd8")+ci(100,136,4.5,"#4d6cb5")},
ch:{s:"neck",n:"Chuông vàng",p:120,d:ln("M76 131Q100 144 124 131","#f4708c",5)+ci(100,144,8,"#ffd874")+ln("M95 146h10","#c08e2d",2)+ci(100,149,1.8,"#8a5a1c")},
gi:{s:"body",n:"Áo gi-lê",p:0,d:top5("#c65a86","#a94470")+pa("M90 131h20l-10 26z",FUR)+ci(100,162,2.4,"#ffd874")+ci(100,169,2.4,"#ffd874")},
ke:{s:"body",n:"Áo thun kẻ",p:60,c:"#8fd0c0",d:top5("#fff","#8fd0c0")+ln("M76 143Q100 137 124 143M74 153Q100 148 126 153M72 163Q100 160 128 163","#8fd0c0",5)},
ye:{s:"body",n:"Váy yếm",p:100,c:"#fff6d8",d:top5("#fff6d8","#ecd9a0")+pa("M82 146h36l16 32Q100 188 66 178Z","#8fb4ea")+ln("M84 147l-3-14M116 147l3-14","#8fb4ea",5)+flo(100,160,4,"#fff")},
mu:{s:"body",n:"Áo mưa",p:150,c:"#ffd45e",d:pa("M76 133Q100 127 124 133L134 176Q100 185 66 176Z","#ffd45e",'stroke="#e5b53a" stroke-width="2"')+ln("M100 131v50","#e5b53a",2)+ci(105,146,2.5,"#fff")+ci(105,158,2.5,"#fff")+ci(105,170,2.5,"#fff")},
ve:{s:"body",n:"Vest đi làm",p:240,c:"#59648f",d:top5("#59648f","#454f75")+pa("M88 131h24l-12 28z","#fff")+pa("M97 135h6l2 14-5 6-5-6z","#f4708c")+ci(100,166,2.2,"#ffd874")},
da:{s:"body",n:"Váy dạ hội",p:380,c:"#e3c8ff",d:pa("M80 132Q100 127 120 132L118 148Q146 166 142 184Q100 196 58 184Q54 166 82 148Z","#d9b8fb",'stroke="#b98fe6" stroke-width="2"')+ln("M62 178q9 7 19 0 9 7 19 0 9 7 19 0 9 7 19 0","#fff",3)+ln("M82 148Q100 154 118 148","#ffd874",4)+[[84,164],[114,162],[100,170]].map(a=>star5(...a,.4)).join("")},
kc:{s:"body",n:"Áo choàng đêm",p:130,c:"#4a3b69",d:pa("M78 131Q100 127 122 131L138 178Q100 190 62 178Z","#4a3b69",'stroke="#372b52" stroke-width="2"')+pa("M84 132h32l-16 26z","#ffdf8f")+ln("M100 158v24","#372b52",2)+ci(100,136,4,"#e6b94f")},
bc:{s:"hand",n:"Bút chì",p:20,d:`<g transform="rotate(18)">${bx(-6,-42,12,56,"#ffd874",2)}${bx(-6,-49,12,9,"#f58fb3",3)}${pa("M-6 14h12L0 26z","#f6cdb8")}${pa("M-2 22h4l-2 4z",INK)}</g>`},
kl:{s:"hand",n:"Kính lúp",p:60,d:ln("M-3 12L6-10","#a8713f",6)+`<circle cx="12" cy="-24" r="15" fill="#bfe0ea" fill-opacity=".7" stroke="#e0b04e" stroke-width="4"/>`+ln("M4-26q2-7 8-8","#fff",2.5)},
tr:{s:"hand",n:"Trà sữa",p:70,d:ln("M4-22l5-16","#f4708c",4)+pa("M-12-20h26l-4 34h-18z","#f1d3b0",'stroke="#d3a878" stroke-width="2"')+bx(-14,-24,30,6,"#fff",3)+[[-4,8],[2,4],[6,9],[-1,11]].map(a=>ci(...a,2.4,"#6b3a2c")).join("")},
den:{s:"hand",n:"Đèn lồng",p:40,d:ci(4,8,24,"#ffdf8f").replace("/>",' opacity=".28"/>')+ln("M0-2L4-6M-5-6q9-11 18 0","#c79a4b",2.6)+bx(-6,-7,20,5,"#8d6430",2)+bx(-4,-2,16,21,"#ffdf8f",2)+pa("M4 1q6 7 0 13-6-6 0-13z","#ff9d42")+ln("M-4-2v21M12-2v21","#8d6430",2.4)+bx(-7,18,22,5,"#8d6430",2)},
bb:{s:"hand",n:"Bóng bay",p:90,d:ln("M0 0Q8-20 8-44","#c08ea0",1.8)+el(8,-64,17,21,"#ff9dbd")+pa("M8-45l-4 5h8z","#ff9dbd")+el(2,-71,4,7,"#fff",20,'opacity=".7"')},
sa:{s:"hand",n:"Sách tiếng Anh",p:120,d:`<g transform="rotate(-8)">${bx(-16,-20,32,38,"#6fae9a",3)}${bx(-12,-16,24,30,"#8fd0c0",2)}${ln("M-6-6h12M-6 1h12","#fff",3)}</g>`},
tu:{s:"hand",n:"Túi ngôi sao",p:180,d:ln("M-10 6Q0-22 10 6","#b9774a",3.5)+star5(0,18,2,"#ffc84d")+ci(-4,17,1.6,INK)+ci(4,17,1.6,INK)},
du:{s:"hand",n:"Đũa phép",p:300,d:ln("M-4 14L8-24","#b98fe6",5)+star5(10,-34,1.7)+star5(26,-48,.5)+star5(-8,-44,.4)},
r0:{s:"room",n:"Đồng cỏ",p:0,d:bx(0,0,320,220,"#e4f4ff",0)+ci(270,42,20,"#ffe9a8")+el(70,44,30,12,"#fff")+el(94,38,20,12,"#fff")+el(80,214,190,56,"#cfecc6")+el(270,216,150,46,"#bfe3b6")+flo(34,184,5)+flo(284,188,6,"#fff")+flo(62,204,4,"#ffc56e")},
r1:{s:"room",n:"Phòng học",p:120,d:bx(0,0,320,220,"#ffe9f0",0)+bx(0,172,320,48,"#e9c6a8",0)+bx(24,34,70,62,"#cfe9fb",6)+ln("M59 34v62M24 65h70","#fff",5)+bx(226,56,78,6,"#c98f6b",2)+[["#8fb4ea",232,30],["#f58fb3",243,34],["#ffd874",254,28],["#8fd0c0",265,32]].map(([c,x,h])=>bx(x,56-h,10,h,c,2)).join("")+flo(290,46,6)+el(160,198,96,14,"#ffc6da")},
r2:{s:"room",n:"Bãi biển",p:200,d:bx(0,0,320,220,"#d5f0fb",0)+ci(52,46,22,"#ffdf8f")+bx(0,112,320,60,"#8ed0e6",0)+ln("M20 130q12-8 24 0t24 0M230 140q12-8 24 0t24 0","#fff",3)+bx(0,162,320,58,"#ffe7bd",0)+ln("M278 186L262 84","#fff",4)+pa("M216 100Q250 52 304 84Z","#ff9dbd")+pa("M240 92Q254 66 270 74L272 87Z","#fff")+star5(40,196,.9,"#ffab7a")},
r3:{s:"room",n:"Đêm trăng",p:280,d:bx(0,0,320,220,"#4c4a80",0)+ci(262,48,26,"#fff3c4")+ci(273,42,22,"#4c4a80")+[[30,30,.6],[70,70,.4],[110,26,.4],[200,30,.5],[296,96,.5],[24,110,.4]].map(a=>star5(...a)).join("")+el(100,216,200,46,"#6f6bab")+el(290,220,130,40,"#5f5b98")},
r4:{s:"room",n:"Tiệc trà",p:400,d:bx(0,0,320,220,"#f3e8ff",0)+el(160,214,220,52,"#cfe8c4")+ln("M0 20Q80 58 160 24T320 20","#c9a6ee",2.5)+[[30,34],[80,42],[128,36],[196,26],[246,34],[292,28]].map(([x,y],i)=>pa(`M${x-9} ${y}h18l-9 18z`,["#ff9dbd","#ffd874","#8fd0c0"][i%3])).join("")+bx(12,160,62,8,"#c98f6b",3)+bx(38,166,8,34,"#c98f6b",2)+el(34,151,14,10,"#fff",0,ol)+ln("M47 150l9-7","#fff",4)+pa("M56 150h14l-2 10h-10z","#ff9dbd")+flo(288,190,6)+flo(262,206,5,"#ffc56e")}
};
/* Hai bạn đồng hành: thỏ và hải cẩu dùng chung khung người nên mặc vừa mọi món đồ. app.js cho biết người chơi đang chọn ai qua petKind */
const PETS={tho:{n:"Thỏ Trắng",s:"Thỏ",name:"Bông",say:"Mỗi ngày một chút, tai mình cũng dài ra từng chút."},hc:{n:"Hải Cẩu Trắng",s:"Hải cẩu",name:"Sữa",say:"Mỗi ngày một chút, mình cũng tròn thêm từng chút."}};
let petKind=()=>"tho";
const stageN=(i,k=petKind())=>STAGES[i][1].replace("Thỏ",PETS[k].s);
/* Hải Cẩu Trắng: hình tự vẽ, ngồi thẳng, có chỏm lông tơ và vỏ sò */
const SFUR="#fcfcff",SEDGE="#a9a3d0",so=`stroke="${SEDGE}" stroke-width="2.5"`;
const shell=`<g transform="translate(0 4)">${pa("M-15 6Q-20-12 0-17 20-12 15 6L5 13h-10z","#ffc4b0",'stroke="#e08f7d" stroke-width="2"')}${ln("M0-14v24M-8-11l4 20M8-11l-4 20","#e08f7d",1.8)}</g>`;
const sealSvg=(st,wear={},mood="hi",w=150,label="")=>{
  const I=s=>ITEMS[wear[s]]?.s==s?ITEMS[wear[s]]:null,b=I("body"),h=I("hand"),yay=mood=="yay",s=STAGES[st][2],hand=h?h.d:st>1?shell:"";
  const eye=I("face")&&wear.face=="ks"?"":{hi:el(79,98,5.6,6.4,INK)+el(121,98,5.6,6.4,INK)+ci(81,95.500,2.1,"#fff")+ci(123,95.500,2.1,"#fff"),yay:ln("M72 100q7-10 14 0M114 100q7-10 14 0",INK,4),oops:ln("M73 96q6 6 13 4M127 96q-6 6-13 4",INK,4)}[mood];
  const flip=(x1,y1,x2,y2)=>{const mx=(x1+x2)/2,my=(y1+y2)/2,a=Math.atan2(y2-y1,x2-x1)*180/Math.PI,l=Math.hypot(x2-x1,y2-y1)/2;return el(mx,my,l+9,8.5,SFUR,a.toFixed(1),so)+(b?.c?ln(`M${x1} ${y1}L${mx} ${my}`,b.c,14):"")+`<g transform="translate(${x2} ${y2}) rotate(${a.toFixed(1)})">${ln("M2-2.500l4 0M2 2.500l4 0",SEDGE,1.8)}</g>`};
  const hx=yay?160:148,hy=yay?124:152;
  return`<svg viewBox="0 0 200 200" width="${w}" height="${w}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${el(100,191,56*s,5,"#8f8ac0",0,'opacity=".3"')}
  <g transform="translate(${100-100*s} ${190-190*s}) scale(${s})">${pa("M124 172Q146 174 156 156q4-14 16-16 6 10-2 22 12-4 20 4-4 14-22 14-20 14-46 10z",SFUR,so)}${ln("M172 150l-6 9M180 172l-9-1",SEDGE,1.8)}
  ${pa("M70 126Q46 152 50 176 62 191 100 191 138 191 150 176 154 152 130 126z",SFUR,so)}${el(100,172,30,15,"#eceafa")}${b?b.d:""}
  ${st<2?ln("M94 66q-2-9-9-10M100 64q0-10 2-13M106 66q3-8 9-8",SEDGE,3):ln("M97 65q-3-8-8-8M102 65q1-8 6-10",SEDGE,3)}${pa("M51 106Q52 64 100 64T149 106Q148 139 100 139T51 106z",SFUR,so)}
  ${el(66,113,8.500,5.500,"#ffc3cf")}${el(134,113,8.500,5.500,"#ffc3cf")}${ci(81,82,2.600,SEDGE)}${ci(119,82,2.600,SEDGE)}${eye}
  ${el(91,113,11,8.500,"#eceafa")}${el(109,113,11,8.500,"#eceafa")}${el(100,105,6.500,4.600,INK)}${ci(98,103.700,1.300,"#fff")}${[[86,112],[89,116.500],[114,112],[111,116.500]].map(a=>ci(...a,1.1,SEDGE)).join("")}${mood=="oops"?ln("M94 126q6-5 12 0",INK,2.6):ln("M100 110v3M92 116q4 6 8 0 4 6 8 0",INK,2.4)}
  ${ln("M78 110l-15-4M78 115l-15 2M122 110l15-4M122 115l15 2",SEDGE,1.8)}${["neck","face","head"].map(k=>I(k)?.d||"").join("")}
  ${yay?flip(74,146,44,124):flip(74,146,58,166)}${hand?`<g transform="translate(${hx} ${hy})">${hand}</g>`:""}${flip(126,yay?144:146,yay?156:143,yay?127:155)}</g>
  ${yay||st==4?star5(24,60,1)+star5(178,54,.9)+(st==4?star5(16,112,.6)+star5(186,110,.6):""):""}</svg>`;
};
const petSvg=(st,wear={},mood="hi",w=150,label="",kind=petKind())=>{if(kind=="hc")return sealSvg(st,wear,mood,w,label);
  const I=s=>ITEMS[wear[s]]?.s==s?ITEMS[wear[s]]:null,b=I("body"),h=I("hand"),r=[20,20,24,28,28][st],cy=70-r*.9,ty=cy-r,yay=mood=="yay";
  const eye=I("face")&&wear.face=="ks"?"":{hi:el(82,98,5.2,6.6,INK)+el(118,98,5.2,6.6,INK)+ci(84,95,2,"#fff")+ci(120,95,2,"#fff"),yay:ln("M75 100q7-10 14 0M111 100q7-10 14 0",INK,4),oops:ln("M76 96q6 6 13 4M124 96q-6 6-13 4",INK,4)}[mood];
  const ears=st?el(80,cy,11,r,FUR,-8,ol)+el(80,cy+3,5.5,r-8,"#ffc9d8",-8)+el(119,cy+r*.25,11,r*.75,FUR,8,ol)+el(119,cy+r*.3,5.5,r*.5,"#ffc9d8",8)+el(133,ty+r*.62,r*.62,9.5,FUR,28,ol)
    :el(60,92,10,24,FUR,24,ol)+el(140,92,10,24,FUR,-24,ol);
  const arm=(x1,y1,x2,y2)=>ln(`M${x1} ${y1}L${x2} ${y2}`,EDGE,15)+ln(`M${x1} ${y1}L${x2} ${y2}`,FUR,10.5)+(b?.c?ln(`M${x1} ${y1}L${(x1+x2)/2} ${(y1+y2)/2}`,b.c,14):"");
  const hx=yay?160:148,hy=yay?124:152,s=STAGES[st][2],hand=h?h.d:st>1?watch:"";
  return`<svg viewBox="0 0 200 200" width="${w}" height="${w}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${el(100,191,50*s,5,"#e58fb0",0,'opacity=".35"')}
  <g transform="translate(${100-100*s} ${190-190*s}) scale(${s})">${st?ears:""}${ci(134,166,10,FUR).replace("/>",` ${ol}/>`)}
  ${el(84,184,14,8,FUR,0,ol)}${el(116,184,14,8,FUR,0,ol)}${el(100,156,29,28,FUR,0,ol)}${el(84,185,6,3.5,"#ffd3df")}${el(116,185,6,3.5,"#ffd3df")}${b?b.d:""}
  ${el(100,100,44,36,FUR,0,ol)}${st?"":ears}${el(70,112,8,5.5,"#ffb9cb")}${el(130,112,8,5.5,"#ffb9cb")}${eye}
  ${pa("M95.500 106h9l-4.500 5z","#e8839f")}${ln(mood=="oops"?"M94 120q6-5 12 0":"M91 113q5 6 9 0q4 6 9 0",INK,2.6)}${st>2?ln("M58 104l-12-3M58 110l-12 2M142 104l12-3M142 110l12 2",EDGE,2):""}
  ${["neck","face","head"].map(k=>I(k)?.d||"").join("")}
  ${yay?arm(76,144,42,124):arm(76,146,60,162)}${hand?`<g transform="translate(${hx} ${hy})">${hand}</g>`:""}${arm(124,yay?144:146,yay?158:144,yay?126:154)}</g>
  ${yay||st==4?star5(24,60,1)+star5(178,54,.9)+(st==4?star5(16,112,.6)+star5(186,110,.6):""):""}</svg>`;
};
const petFace=(st,wear,w,kind=petKind())=>petSvg(st,wear&&{head:wear.head,face:wear.face},"hi",w,"",kind).replace('viewBox="0 0 200 200"',`viewBox="${(p=>kind=="hc"?`${100-59*p} ${190-168*p} ${118*p} ${122*p}`:`${100-62*p} ${190-184*p} ${124*p} ${136*p}`)(STAGES[st][2])}"`);
