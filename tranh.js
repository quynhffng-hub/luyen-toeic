/* ---------- Kho bài tập: tranh mới cho Part 1, Nói câu 3-4 và Viết câu 1-5. Tranh tự vẽ.
   Câu hỏi: đáp án đúng viết đầu tiên. Chỉ thêm vào cuối để giữ id ---------- */
{
const pa=(d,f,w=2.5)=>`<path d="${d}" fill="${f}" ${st(w)}/>`,rb=(x,y,w,h,f,r=4)=>bx(x,y,w,h,f,r,st()),el=(x,y,a,b,f,t="")=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${st()} ${t}/>`,cb=(x,y,r,f)=>el(x,y,r,r,f);
const tx=(x,y,t,z=24,f="#4a3440",a="middle")=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="700" font-family="Arial,sans-serif" fill="${f}" text-anchor="${a}">${t}</text>`;
const win=(x,y,w,h)=>bx(x,y,w,h,"#bfe6f5",4,'stroke="#fff" stroke-width="10"')+ln(`M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}`,"#fff",6)+bx(x-5,y-5,w+10,h+10,"none",6,st(2));
const pot=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${pa("M0 -36q-46-16-42-66 34 14 42 66q0-62 22-86 26 40-18 86 26-36 48-30-4 32-48 34z","#58a05b")}${pa("M-24 -38h52l-8 38h-36z","#d2643a")}</g>`;
const flower=(x,y,c,r=9)=>[0,72,144,216,288].map(a=>`<circle cx="${x+r*.85*Math.cos(a*.01745)}" cy="${y+r*.85*Math.sin(a*.01745)}" r="${r*.62}" fill="${c}" ${st(1.5)}/>`).join("")+ci(x,y,r*.5,"#ffcb2e");
const bike=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[-46,46].map(k=>`<circle cx="${k}" cy="0" r="33" fill="none" stroke="#2b2f36" stroke-width="6"/>`+ln(`M${k-30} 0h60M${k} -30v60M${k-21} -21l42 42M${k+21} -21l-42 42`,"#9aa1a8",1.5)).join("")}${ln("M-46 0L-22 -50H30L46 0M-22 -50L-4 0H-46M-4 0L30 -50M30 -50l-5-20h18",OL,9)}${ln("M-46 0L-22 -50H30L46 0M-22 -50L-4 0H-46M-4 0L30 -50",c,5)}${ln("M30 -50l-5-20h18","#59626e",5)}${pa("M-36 -60h28q4 8-6 9h-16z","#2b2f36",1)}${cb(-4,0,7,"#aab0b6")}</g>`;
const seat=(x,y,c)=>rb(x-20,y-40,40,40,c,7)+rb(x-23,y,46,11,"#59626e",3)+ln(`M${x-16} ${y+11}v24M${x+16} ${y+11}v24`,"#59626e",5);
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 14q-22-2-16-20 6-14 22-10 8-24 34-18 20 4 22 20 24-6 28 12 0 16-18 16z" fill="#fff"/></g>`;
const roomy=(a,b)=>wall(a,b,350)+bx(0,344,800,9,"#fff");
Object.assign(SCENES,{
laundry:{vi:"Tranh một tiệm giặt",desc:"In a laundromat, a woman with long hair puts clothes into a washing machine. The door of the machine is open. Two other machines are closed. There is a basket full of clothes on the floor, and bottles of detergent stand on a shelf.",
 art:()=>roomy("#e3f1f2","#c5cdd2")+rb(440,128,300,11,"#a06a43",3)+["#f28bb1","#5a86b8","#ffcb2e","#58a05b","#7b4fa0"].map((c,i)=>rb(462+i*54,82,32,46,c,6)+rb(470+i*54,70,16,13,"#fff",3)+bx(467+i*54,98,22,14,"#fff",2)).join("")
 +[350,490,630].map((x,i)=>rb(x,220,126,170,"#fff",8)+rb(x,220,126,34,"#d5dde2",8)+cb(x+24,237,9,"#59626e")+bx(x+46,229,44,16,"#2f5d4a",3)+cb(x+106,237,6,"#e0483c")+(i?cb(x+63,320,44,"#aab4bc")+cb(x+63,320,33,"#7fb4d8")+pa(`M${x+38} 332q14-12 26 0t24-2q-6 18-24 20-18 0-26-18z`,["","#ffcb2e","#f28bb1"][i],1.5):cb(x+63,320,44,"#aab4bc")+cb(x+63,320,35,"#3f464e"))).join("")
 +el(484,322,14,44,"#aab4bc")+el(484,322,8,33,"#7fb4d8")
 +rb(56,362,136,58,"#e9bd8c",8)+ln("M64 380h120M64 398h120M84 364v52M108 364v52M132 364v52M156 364v52","#a5744d",3)+pa("M60 364q8-34 40-24 10-20 36-10 34-4 50 34z","#f28bb1")+pa("M96 364q8-24 34-16 14 4 14 16z","#5a86b8")
 +man({x:262,y:312,long:1,top:"#e0a526",lean:20,down:1,arms:[[42,40,104,78],[34,46,82,84]]})+pa("M366 296q22-14 44 4l6 30q-24 14-46 0z","#4a78b0")+ln("M380 300l6 24M396 298l4 24","#fff",3)},
copier:{vi:"Tranh một góc văn phòng có máy photocopy",desc:"In an office, a man wearing glasses presses a button on a photocopier. A woman next to the machine holds a stack of papers. There is a bulletin board on the wall and a potted plant in the corner.",
 art:()=>roomy("#e9edf5","#b9a08c")+rb(50,50,190,120,"#d9a566",4)+[[66,64,"#fff"],[122,70,"#ffe08a"],[178,62,"#fff"],[70,118,"#f9b9cd"],[126,120,"#fff"],[180,116,"#bfe6f5"]].map(([x,y,c])=>rb(x,y,44,40,c,1)+ln(`M${x+8} ${y+16}h28M${x+8} ${y+26}h20`,"#8b95a0",3)+cb(x+22,y+4,4,"#e0483c")).join("")+win(480,60,200,120)
 +rb(320,268,170,142,"#dfe4e8",8)+rb(332,320,146,32,"#fff",3)+rb(332,360,146,32,"#fff",3)+rb(388,330,34,8,"#59626e",3)+rb(388,370,34,8,"#59626e",3)+rb(312,244,186,26,"#59626e",6)+pa("M326 244l8-22h150l6 22z","#aab4bc")+rb(320,248,58,15,"#bfe6f5",3)+[388,402,416].map((x,i)=>cb(x,256,5,["#58a05b","#ffcb2e","#e0483c"][i])).join("")+pa("M490 290h44l8 14h-52z","#aab4bc")+rb(494,281,38,9,"#fff",1)
 +man({x:236,y:314,top:"#4a78b0",glasses:1,down:1,arms:[[40,30,104,14],[-12,38,14,70]]})
 +man({x:640,y:314,long:1,hair:"#8a4b25",top:"#f28bb1",skirt:"#7b4fa0",arms:[[-26,34,-58,24],[-18,40,-34,36]],face:-1})+[0,1,2,3].map(i=>rb(564-i,236-i*6,58,8,"#fff",1)).join("")+pot(735,412)},
salon:{vi:"Tranh một tiệm cắt tóc",desc:"In a hair salon, a stylist in an apron cuts a customer's hair with scissors. The customer sits in a chair in front of a large mirror and wears a pink cape. Bottles are lined up on a shelf below the mirror.",
 art:()=>roomy("#fbeef3","#c79f7d")+rb(550,50,180,210,"#a06a43",12)+rb(562,62,156,186,"#d8eef5",8)+ln("M584 120l40-44M590 160l84-90","#fff",7)+rb(530,290,230,14,"#a06a43",3)+rb(546,304,198,56,"#e9bd8c",4)+cb(646,332,5,"#6f452b")+["#f28bb1","#5a86b8","#ffcb2e","#58a05b","#fff"].map((c,i)=>rb(556+i*36,250,24,40,c,5)+rb(563+i*36,238,10,13,"#59626e",2)).join("")
 +rb(60,70,130,150,"#fff",4)+tx(125,102,"MENU",22,"#c23b5e")+ln("M78 126h60M78 148h70M78 170h54M78 192h64","#8b95a0",5)+ln("M156 126h16M156 148h16M156 170h16M156 192h16","#c23b5e",5)
 +rb(376,262,16,92,"#c23b5e",6)+rb(380,346,104,18,"#c23b5e",7)+rb(424,364,14,36,"#aab4bc",2)+el(431,404,42,9,"#59626e")+ln("M470 398h40","#59626e",7)
 +man({x:430,y:340,top:"#fff",hair:"#6b3a1f",legs:[[40,6,42,56],[30,10,30,58]]})+pa("M414 246q16 10 32 0 38 14 48 100-62 22-120 0 6-82 40-100z","#f9b9cd")+ln("M410 280q-10 30-12 62M450 280q10 30 14 62","#e0829f",3)
 +man({x:276,y:312,long:1,bun:1,hair:"#2c2024",top:"#2f7f86",apron:"#59626e",arms:[[40,8,92,-22],[34,28,88,12]]})+ln("M368 212l30-14M368 204l30 14","#7b828a",5)+el(362,214,6,5,"none")+el(362,203,6,5,"none")+rb(362,232,34,8,"#2b2f36",2)+ln("M368 240v7M374 240v7M380 240v7M386 240v7M392 240v7","#2b2f36",2)
 +[[330,412],[350,420],[372,416],[300,418]].map(([x,y])=>ln(`M${x} ${y}q6-6 12 0`,"#6b3a1f",4)).join("")},
crosswalk:{vi:"Tranh người đi bộ qua đường",desc:"On a sunny day, three people walk across a street at a crosswalk. A woman carries shopping bags, and a man has a backpack. A blue car has stopped and is waiting. The pedestrian light is green.",
 art:()=>bx(0,0,800,250,"#bfe6f5")+cloud(120,60)+cloud(700,50,.8)+[[0,90,170,"#f0d3b4"],[175,50,150,"#e8b4a0"],[330,100,190,"#d6c2e8"],[640,70,160,"#b9d6c2"]].map(([x,y,w,c])=>rb(x,y,w,170,c,2)+[0,1,2].map(r=>[0,1,2].map(k=>bx(x+18+k*(w/3-4),y+18+r*48,22,28,"#fff7d6",2)).join("")).join("")).join("")
 +bx(0,250,800,40,"#d9d3ca")+bx(0,286,800,7,"#f1ede6")+bx(0,293,800,157,"#6d7880")+[0,1,2,3,4,5,6,7,8].map(i=>bx(24+i*62,330,38,104,"#fff",2)).join("")
 +rb(570,150,10,140,"#59626e",2)+rb(550,84,50,72,"#2b2f36",8)+cb(575,102,11,"#6b3030")+cb(575,136,15,"#4ed07a")+cb(575,129,3,"#fff")+ln("M575 133v7l-4 6M575 140l4 6M570 136h10","#fff",2.5)
 +car(690,390,"#4a78b0",1.45,-1)
 +rb(94,238,26,56,"#58a05b",9)+man({x:136,y:316,top:"#e0672a",arms:[[20,36,34,62],[-20,34,-28,60]],legs:[[22,48,36,98],[-16,50,-38,94]]})
 +man({x:300,y:314,long:1,top:"#f28bb1",skirt:"#7b4fa0",arms:[[22,38,46,66],[-20,36,-34,62]],legs:[[20,54,30,100],[-12,54,-26,98]]})+pa("M328 304h40l5 48h-50z","#ffcb2e")+ln("M336 304q12-26 24 0","#8d6430",4)
 +man({x:436,y:314,hair:"#e8e4e0",glasses:1,beard:1,top:"#33465e",leg:"#8b7a66",arms:[[20,34,40,56],[-16,38,-12,68]],legs:[[16,52,24,102],[-10,54,-20,100]]})+ln("M480 294v124M480 294q-2-14-14-10","#8d6430",6)},
construct:{vi:"Tranh một công trường",desc:"At a construction site, two workers in yellow helmets and orange vests carry a long wooden board. A crane and an unfinished building are behind them. There is a pile of bricks and a traffic cone on the ground.",
 art:()=>bx(0,0,800,320,"#cfe7f2")+cloud(420,60)+[20,110,200,290].map(x=>rb(x,60,12,260,"#b4583a",1)).join("")+[60,140,220].map(y=>rb(14,y,296,13,"#c96a48",1)).join("")+rb(20,153,102,67,"#e5dccf",1)+rb(110,233,102,87,"#e5dccf",1)
 +rb(610,40,16,280,"#ffcb2e",1)+rb(440,40,330,16,"#ffcb2e",1)+[...Array(9)].map((_,i)=>ln(`M612 ${64+i*28}l12 24`,OL,2)).join("")+ln("M620 14L450 42M620 14L764 42","#59626e",3)+pa("M612 40l8-28 8 28z","#ffcb2e")+rb(728,56,34,30,"#8b929a",2)+ln("M480 56v70","#59626e",3)+rb(456,126,48,16,"#b4583a",1)
 +bx(0,312,800,138,"#d8bd94")+[[60,330],[380,345],[520,430],[300,436]].map(([x,y])=>ln(`M${x} ${y}h30`,"#c2a273",5)).join("")
 +man({x:216,y:312,top:"#4a78b0",cap:"#ffcb2e",helmet:1,vest:"#ff8a3c",arms:[[26,22,28,-4],[-16,24,14,2]],legs:[[20,50,30,102],[-14,52,-34,98]]})+man({x:510,y:312,top:"#58a05b",skin:SK2,cap:"#ffcb2e",helmet:1,vest:"#ff8a3c",arms:[[26,22,28,-4],[-16,24,14,2]],legs:[[20,50,30,102],[-14,52,-34,98]]})
 +rb(120,214,520,20,"#d9a566",2)+ln("M140 221h120M290 227h160M480 221h130","#b07a42",2)+[[246,234],[540,234]].map(([x,y])=>cb(x,y,9,x<300?SKIN:SK2)).join("")
 +[0,1,2,3].map(r=>[...Array(5-r)].map((_,i)=>rb(610+r*16+i*33,402-r*17,32,16,(i+r)%2?"#c9573f":"#b4482f",1)).join("")).join("")+rb(48,414,64,10,"#ff7a2e",3)+pa("M64 414l12-62h8l12 62z","#ff7a2e")+bx(70,376,20,10,"#fff")+bx(66,396,28,9,"#fff")},
classroom:{vi:"Tranh một lớp học",desc:"In a classroom, a teacher with glasses writes numbers on the board. Three students sit at desks, and two of them raise their hands. There is a globe on the teacher's desk.",
 art:()=>roomy("#fdf1dc","#c9a487")+rb(60,40,350,190,"#8d6430",5)+rb(72,52,326,166,"#2f5d4a",2)+tx(200,116,"12 + 8 = 20",38,"#fff")+tx(180,176,"30 − 6 =",38,"#fff")+rb(80,216,60,7,"#fff",2)+cb(688,70,32,"#fff")+ln("M688 70V48M688 70l14 8",OL,4)
 +man({x:460,y:300,long:1,bun:1,hair:"#8a4b25",glasses:1,top:"#c23b5e",skirt:"#33465e",arms:[[-44,-8,-114,-42],[14,38,2,66]],face:-1})+rb(332,171,16,6,"#fff",2)
 +rb(590,272,190,16,"#a06a43",3)+rb(606,288,158,80,"#c08a52",3)+rb(700,252,54,10,"#5a86b8",2)+rb(696,262,62,10,"#e0483c",2)+el(660,268,20,5,"#6f452b")+rb(657,250,6,18,"#6f452b",1)+cb(660,226,27,"#7fc4e8")+pa("M642 214q12-12 20-2 8 8-4 14-12 6-16-12zM664 232q12-6 16 2-6 14-14 12z","#58a05b",1.5)
 +[[150,"#4a78b0","#2c2024",1],[400,"#58a05b","#8a4b25",0],[640,"#f0a02e","#2c2024",1]].map(([x,c,hr,up])=>(up?limb(`M${x+30} 372L${x+44} 330L${x+34} 290`,c,15)+cb(x+34,282,10,SKIN)+ln(`M${x+30} 274v-9M${x+35} 273v-11M${x+40} 275v-8`,SKIN,4):"")+pa(`M${x-44} 450v-62q2-26 28-28h32q26 2 28 28v62z`,c)+rb(x-8,344,16,20,SKIN,3)+cb(x-25,326,6,SKIN)+cb(x+25,326,6,SKIN)+cb(x,322,27,hr)+rb(x-78,412,156,14,"#d9a566",3)+rb(x-66,404,40,8,"#fff",1)).join("")},
clinic:{vi:"Tranh một phòng khám",desc:"In a clinic, a doctor in a white coat listens to a patient's heart with a stethoscope. The patient sits on an examination table. There is an eye chart on the wall and a cabinet with medicine bottles.",
 art:()=>roomy("#e6f4f1","#c4d2d0")+rb(95,50,120,170,"#fff",3)+tx(155,96,"E",44)+tx(155,130,"F P",30)+tx(155,160,"T O Z",22)+tx(155,184,"L P E D",16)+tx(155,204,"P E C F D",12)
 +rb(610,50,160,150,"#fff",5)+rb(620,60,140,130,"#d8eef5",3)+ln("M620 124h140","#8b95a0",5)+[["#e0483c",632],["#ffcb2e",664],["#5a86b8",696],["#58a05b",728]].map(([c,x],i)=>rb(x,90,22,32,c,4)+rb(x+4,81,14,10,"#fff",2)+rb(x,154,22,34,["#58a05b","#fff","#f28bb1","#ffcb2e"][i],4)+rb(x+4,146,14,9,"#59626e",2)).join("")
 +rb(430,318,260,24,"#7fc4c0",7)+rb(640,296,48,24,"#fff",9)+rb(446,342,14,78,"#8b95a0",2)+rb(660,342,14,78,"#8b95a0",2)
 +man({x:510,y:318,top:"#ffd98a",leg:"#4a78b0",hair:"#8a4b25",arms:[[-10,40,-28,72],[16,40,30,74]],legs:[[-42,6,-44,58],[-28,12,-24,64]],face:-1})
 +man({x:350,y:312,top:"#5a86b8",coat:"#fff",glasses:1,skin:SK2,arms:[[48,12,116,12],[-14,38,-6,70]]})+ln("M338 226q0 34 22 34 18 0 20-34M362 260q50 40 96-14","#2b2f36",4)+cb(470,246,9,"#c9ced4")},
gym:{vi:"Tranh một phòng tập",desc:"In a gym, a man runs on a treadmill. A woman lifts two dumbbells above her head. There is a large ball on the floor, a water bottle next to the treadmill, and more weights on a rack.",
 art:()=>roomy("#e8e6f7","#8d8aa8")+rb(60,40,330,130,"#cfe3ec",4)+ln("M90 140l70-84M130 148l80-94","#fff",7)
 +rb(590,170,190,10,"#59626e",2)+rb(590,240,190,10,"#59626e",2)+rb(596,160,8,190,"#3f464e",1)+rb(766,160,8,190,"#3f464e",1)+[170,240].map((y,r)=>[0,1,2].map(i=>rb(612+i*52,y-18,10,18,["#e0483c","#5a86b8"][r],2)+rb(622+i*52,y-12,16,6,"#c9ced4",1)+rb(638+i*52,y-18,10,18,["#e0483c","#5a86b8"][r],2)).join("")).join("")
 +pa("M96 404h260l16 22H84z","#3f464e")+rb(100,396,240,10,"#59626e",4)+ln("M340 398L372 230",OL,15)+ln("M340 398L372 230","#aab4bc",9)+rb(336,204,64,34,"#2b2f36",6)+rb(344,210,40,18,"#7fe0a8",2)+ln("M344 242h-34","#59626e",8)
 +rb(50,368,24,52,"#7fc4e8",6)+rb(55,356,14,13,"#e0483c",3)
 +man({x:216,y:292,top:"#e0483c",leg:"#33465e",shoe:"#fff",skin:SK2,lean:12,arms:[[24,34,56,16],[-28,30,-44,58]],legs:[[34,38,28,88],[-20,46,-62,66]]})
 +man({x:500,y:312,long:1,bun:1,top:"#f28bb1",leg:"#7b4fa0",shoe:"#fff",arms:[[36,-34,44,-92],[-36,-34,-44,-92]]})+[[456,142],[544,142]].map(([x,y])=>rb(x-15,y-4,30,8,"#c9ced4",2)+rb(x-31,y-14,17,28,"#3f464e",4)+rb(x+14,y-14,17,28,"#3f464e",4)).join("")
 +cb(690,376,46,"#7fc4c0")+ln("M654 350q36 22 72 0M646 380q44 20 88 0","#4f9d98",3)},
platform:{vi:"Tranh một sân ga",desc:"At a train station, a train has stopped next to the platform. A man with a suitcase looks at his watch, and a woman with a backpack reads something on her phone. An empty bench stands on the platform, and a clock hangs from the roof.",
 art:()=>bx(0,0,800,300,"#dfe9ee")+rb(-10,0,820,26,"#59626e",0)+rb(20,90,800,190,"#fff",18)+rb(20,220,800,22,"#c23b5e",0)+[60,200,480,620].map(x=>rb(x,122,100,66,"#8fc3e0",7)+ln(`M${x+16} 176l34-44`,"#fff",5)).join("")+rb(330,116,110,164,"#e6ebee",4)+rb(338,126,44,90,"#8fc3e0",4)+rb(388,126,44,90,"#8fc3e0",4)+ln("M385 118v160",OL,3)+[110,250,560,700].map(x=>cb(x,288,16,"#3f464e")).join("")
 +bx(0,296,800,154,"#cfc9c0")+bx(0,296,800,12,"#ffcb2e")+ln("M0 352h800M0 404h800","#bdb6ab",2)+ln("M330 26v14","#3f464e",6)+cb(330,60,24,"#fff")+ln("M330 60V44M330 60l11 5",OL,3.5)+rb(560,40,170,38,"#2f3a56",5)+tx(645,67,"Platform 2",22,"#fff")
 +rb(560,322,180,12,"#a06a43",3)+rb(560,342,180,14,"#c08a52",3)+rb(576,322,10,86,"#59626e",1)+rb(714,322,10,86,"#59626e",1)
 +man({x:270,y:312,top:"#33465e",beard:1,hair:"#6b3a1f",down:1,arms:[[30,32,44,2],[-22,36,-44,64]]})+rb(302,226,13,11,"#ffcb2e",3)+suitcase(202,340,"#e0483c")
 +rb(476,236,28,62,"#58a05b",10)+man({x:466,y:312,long:1,top:"#e0a526",down:1,arms:[[-22,36,-40,12],[-14,40,-34,26]],face:-1})+rb(416,222,14,26,"#2b2f36",3)},
fishing:{vi:"Tranh một hồ nước",desc:"A man in a hat sits at the end of a wooden dock and fishes in a lake. There is a bucket with a fish in it beside him. Two ducks swim on the water, and there are mountains in the distance.",
 art:()=>bx(0,0,800,230,"#cdeaf6")+cb(110,60,28,"#ffe08a")+cloud(300,60)+pa("M-10 232L120 110 220 190 330 90 450 200 560 80 690 190 810 120V232z","#9db7a8")+pa("M330 90l-30 34 18-4 12 12 14-14 18 6zM560 80l-32 34 18-4 14 12 14-14 20 4z","#fff",1.5)+bx(0,228,800,222,"#6bb8d8")+[[430,270],[560,300],[480,400],[690,410],[620,260]].map(([x,y])=>ln(`M${x} ${y}q14-6 28 0t28 0`,"#b9e2f2",4)).join("")+tree(60,268,.9)
 +rb(-10,322,390,22,"#c08a52",2)+[40,90,140,190,240,290,340].map(x=>ln(`M${x} 324v18`,"#8d6430",2.5)).join("")+[70,210,350].map(x=>rb(x,344,16,90,"#8d6430",2)).join("")
 +rb(232,282,48,40,"#7fa9d6",4)+el(256,283,24,7,"#dff1f8")+ln("M234 284q22-36 44 0","#59626e",4)+pa("M250 280q-2-26 12-34l10-8 0 12 8 6-10 2q2 14-6 24z","#f08a2e",2)+ci(258,264,2.5,"#2a1a20")
 +ln("M398 246L610 128","#6f452b",6)+ln("M610 128V372","#fff",2)+cb(610,366,8,"#e0483c")+man({x:332,y:318,top:"#58a05b",leg:"#4a5a78",cap:"#e6c98a",arms:[[34,28,68,6],[26,36,52,16]],legs:[[44,4,48,62],[34,10,34,66]]})
 +[[650,330,1],[730,350,.85]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${pa("M-34 -4q-8-14-14-18 2 34 30 36h26q26-4 26-26-18 6-30 2-20-8-38 6z","#8a6a4a")}${cb(22,-26,14,"#3f8f5a")}${pa("M34 -28l18 4-16 8z","#f0a02e")}${ci(26,-29,2.6,"#fff")}</g>`+ln(`M${x-40*s} ${y+22*s}h${80*s}`,"#b9e2f2",4)).join("")},
picnic:{vi:"Tranh một buổi dã ngoại",desc:"Three people sit on a checked blanket in a park and have a picnic. A woman pours juice into a cup, and a man eats a sandwich. There is a basket with bread and some fruit on the blanket.",
 art:()=>bx(0,0,800,230,"#bfe6f5")+cloud(400,70)+cloud(640,50,.8)+`<path d="M0 220q220-50 430-6t370-10v246H0z" fill="#9ccc84"/>`+tree(90,280,1.3)+tree(730,240,.9)
 +pa("M120 360h560l70 78H50z","#f9d5df")+[0,1,2,3,4,5,6].map(i=>ln(`M${160+i*80} 361l${(i-3)*22} 76`,"#e0607f",9)).join("")+ln("M104 380h592M84 402h632M64 424h672","#e0607f",8)
 +man({x:180,y:352,long:1,top:"#f28bb1",arms:[[40,22,108,8],[28,36,64,50]],legs:[[44,-2,94,26],[34,10,80,34]]})+pa("M298 306l0-12 4-16 24-24 20 18-20 24-16 10z","#ffb347")+pa("M298 306v-9l8 0 6 9z","#fff",2)+ln("M304 310V352","#ffb347",6)
 +pa("M289 338h30l-4 36h-22z","#fff")+pa("M291 352h26l-3 20h-20z","#ffb347",1)
 +rb(340,330,92,52,"#c08a52",7)+ln("M346 346h80M346 362h80M362 332v48M386 332v48M410 332v48","#8d6430",3)+ln("M350 332q36-70 72 0","#8d6430",8)+pa("M350 332q-4-26 14-34 14 6 12 34z","#e9bd8c")+pa("M380 332q0-30 16-36 14 8 12 36z","#d9964f")
 +pa("M446 392q34 26 72-6l-8-8q-30 22-58 6z","#3f8f5a")+pa("M452 384q26 18 58-6l-34-34z","#f0596a")+[[474,372],[488,374],[478,360]].map(([x,y])=>ci(x,y,2.6,"#2a1a20")).join("")+[[540,396],[560,392],[552,406]].map(([x,y])=>cb(x,y,10,"#7b4fa0")).join("")
 +man({x:470,y:328,s:.85,top:"#ffcb2e",hair:"#8a4b25",arms:[[-18,38,-34,62],[18,38,30,62]],legs:[[-38,8,-6,24],[38,8,8,28]],face:-1})
 +man({x:640,y:350,top:"#4a78b0",skin:SK2,arms:[[-32,24,-34,-18],[-24,36,-46,60]],legs:[[-44,-2,-94,26],[-34,10,-80,34]],face:-1})+pa("M586 250l26-14 10 14-28 14z","#e9bd8c")+ln("M590 257l28-14","#58a05b",4)},
garage:{vi:"Tranh một xưởng sửa xe",desc:"In a garage, a mechanic in overalls leans over the engine of a red car and holds a wrench. The hood of the car is open. Tires are stacked against the wall, and tools hang on a board.",
 art:()=>roomy("#dde3e6","#9aa3a5")+rb(60,40,260,130,"#c9a06a",4)+ln("M90 70v64M90 70l-10-14M90 70l10-14","#59626e",8)+ln("M134 60v44","#59626e",7)+rb(128,100,12,46,"#e0483c",4)+rb(166,58,44,16,"#59626e",3)+rb(183,72,10,72,"#a06a43",3)+ln("M236 60v80M226 60h20","#59626e",7)+rb(276,60,16,48,"#ffcb2e",4)+ln("M284 108v36","#59626e",5)+win(420,46,180,110)
 +[0,1,2,3].map(i=>rb(24,388-i*36,104,34,"#3f464e",14)+ln(`M38 ${405-i*36}h76`,"#6d7780",4)+ln(`M44 ${396-i*36}l8 16M66 ${396-i*36}l8 16M88 ${396-i*36}l8 16`,"#6d7780",3)).join("")
 +pa("M494 316L556 190l14 6-40 122z","#e0483c")+ln("M546 236l-6 70","#8b95a0",5)+car(350,392,"#e0483c",2.55)+pa("M470 326q40-14 78 0l-4 14h-70z","#59626e")+rb(486,312,24,16,"#8b95a0",2)+rb(516,314,18,14,"#ffcb2e",2)
 +man({x:660,y:312,top:"#5a86b8",leg:"#5a86b8",lean:-26,down:1,cap:"#33465e",arms:[[-36,34,-78,66],[-26,44,-58,74]],face:-1})+pa("M544 292l34 6 2 9-34-5q-8 8-16 2l8-6-6-8q6-4 12 2z","#c9ced4")
 +rb(676,392,96,42,"#4a78b0",5)+rb(672,382,104,14,"#33465e",4)+ln("M704 382q20-26 40 0","#33465e",6)},
florist:{vi:"Tranh một tiệm hoa",desc:"In a flower shop, a florist in a green apron hands a bouquet to a customer across the counter. Buckets of colorful flowers are displayed on shelves. A cash register is on the counter.",
 art:()=>roomy("#eef6e6","#c9a487")+rb(280,24,240,46,"#c23b5e",8)+tx(400,56,"FLOWERS",28,"#fff")
 +[[40,130],[600,130]].map(([x,y])=>rb(x-10,y,180,10,"#a06a43",2)+[0,1,2].map(i=>pa(`M${x+4+i*54} ${y-38}h42l-6 38h-30z`,"#aab4bc")+[[-12,-54],[4,-66],[18,-54],[2,-46]].map(([a,b],k)=>ln(`M${x+25+i*54} ${y-36}L${x+22+i*54+a} ${y+b}`,"#58a05b",3)).join("")+[[-12,-54],[4,-66],[18,-54]].map(([a,b],k)=>flower(x+22+i*54+a,y+b,["#f28bb1","#fff","#e0483c","#b18be0","#ff9f4a","#ffe08a"][(i*2+k+(x>300?3:0))%6],10)).join("")).join("")).join("")
 +man({x:286,y:300,long:1,bun:1,hair:"#8a4b25",top:"#fff",apron:"#58a05b",arms:[[38,24,96,8],[30,38,84,24]],legs:[]})
 +rb(90,288,380,22,"#a06a43",4)+rb(100,310,360,112,"#d9a566",4)+ln("M220 312v108M340 312v108","#a06a43",3)+pa("M112 288v-28l16-20h56l12 48z","#59626e")+rb(130,222,44,24,"#bfe6f5",3)+[0,1,2].map(i=>[0,1,2].map(k=>ci(136+i*16,256+k*10,3.6,"#fff")).join("")).join("")
 +man({x:566,y:312,top:"#4a78b0",arms:[[-40,28,-104,8],[14,38,20,68]],face:-1})
 +pa("M396 218h56l-18 62h-20z","#ffe3ec")+rb(410,252,28,9,"#c23b5e",3)+[[404,206,"#f28bb1"],[424,192,"#e0483c"],[444,206,"#ffe08a"],[414,218,"#fff"],[436,220,"#b18be0"]].map(([x,y,c])=>flower(x,y,c,12)).join("")},
living:{vi:"Tranh một phòng khách",desc:"In a living room, a woman vacuums the carpet while a man sits on a sofa and reads a newspaper. A cat sleeps next to him. There is a lamp beside the sofa and a painting on the wall.",
 art:()=>roomy("#fdf0e0","#c9a487")+rb(560,40,150,100,"#a06a43",3)+rb(570,50,130,80,"#cdeaf6",1)+pa("M570 130l36-46 26 28 20-22 48 40z","#58a05b",1.5)+cb(676,68,10,"#ffcb2e")+win(120,50,170,130)
 +rb(452,170,9,210,"#8d6430",2)+el(456,384,28,7,"#8d6430")+pa("M424 172l14-52h36l14 52z","#ffe08a")+el(260,412,230,26,"#e8a9b9")+el(260,412,200,19,"#f9d5df")
 +rb(520,230,250,110,"#5a86b8",22)+rb(536,308,220,54,"#7fa9d6",10)+rb(506,280,36,90,"#5a86b8",14)+rb(750,280,36,90,"#5a86b8",14)+ln("M646 312v46","#3c5a86",3)
 +man({x:600,y:318,top:"#58a05b",glasses:1,arms:[[-26,34,-50,6],[8,38,22,10]],legs:[[-10,10,-12,72],[10,10,10,74]],face:-1})+pa("M536 214l42 8 40-8v66l-40 8-42-8z","#fff")+ln("M578 222v66",OL,2)+ln("M544 230l26 5M544 242l26 5M544 254l26 5M586 235l26-5M586 247l26-5M586 259l26-5","#8b95a0",3)+rb(544,262,22,12,"#8b95a0",1)
 +el(704,300,40,18,"#e0a526")+cb(738,292,15,"#e0a526")+pa("M728 282l0-14 10 8zM742 277l12-8 0 14z","#e0a526",2)+ln("M732 293h6M742 293h6",OL,2.2)+ln("M668 304q-16-2-10 12","#e0a526",7)+ln("M692 286q4 8 2 14M706 284q4 8 2 14","#b9791b",3)
 +ln("M240 256L330 390",OL,12)+ln("M240 256L330 390","#c9ced4",7)+pa("M302 386h70l10 20h-84z","#e0483c")+man({x:180,y:312,long:1,top:"#b18be0",lean:8,arms:[[24,30,58,22],[20,40,78,50]]})+rb(76,366,62,42,"#e0483c",16)+cb(90,412,9,"#2b2f36")+cb(124,412,9,"#2b2f36")+ln("M106 366q30-90 128-108","#59626e",6)},
moving:{vi:"Tranh một buổi chuyển nhà",desc:"Two men carry a sofa toward a house. A moving van with its back doors open is parked on the left. Several cardboard boxes and a floor lamp are on the grass.",
 art:()=>bx(0,0,800,280,"#cdeaf6")+cloud(330,60)+bx(0,270,800,180,"#9ccc84")+pa("M500 290L620 270h180v40H470z","#e0d6c6",1)+rb(570,130,250,160,"#fff3dc",2)+pa("M545 134L690 40l140 94z","#c9573f")+rb(660,190,58,100,"#3f7f86",3)+cb(706,244,4,"#ffcb2e")+rb(596,170,44,44,"#bfe6f5",2)+rb(740,170,44,44,"#bfe6f5",2)+ln("M618 170v44M596 192h44M762 170v44M740 192h44",OL,2.5)
 +rb(-20,90,230,200,"#fff",8)+rb(120,106,80,170,"#3f464e",2)+box(130,226,58,48)+box(134,180,48,44)+rb(202,100,16,184,"#e6ebee",2)+tx(56,190,"MOVE",30,"#c23b5e")+cb(40,296,26,"#2b2f36")+cb(40,296,11,"#c9ced4")+cb(170,296,26,"#2b2f36")+cb(170,296,11,"#c9ced4")
 +man({x:262,y:314,top:"#e0672a",cap:"#33465e",arms:[[24,40,62,54],[18,46,52,62]],legs:[[20,50,30,100],[-14,52,-32,96]]})+man({x:548,y:314,top:"#2f7f86",cap:"#33465e",skin:SK2,arms:[[-24,40,-62,54],[-18,46,-52,62]],legs:[[-12,52,-24,100],[14,50,30,98]],face:-1})
 +rb(314,214,176,66,"#b18be0",14)+rb(326,256,152,40,"#d3bdf0",8)+rb(300,240,32,66,"#b18be0",11)+rb(472,240,32,66,"#b18be0",11)+ln("M402 260v32","#7b4fa0",3)+ln("M322 306v10M482 306v10","#6f452b",7)
 +box(60,364,84,66)+box(150,384,60,46)+box(72,318,58,46)+rb(636,320,7,96,"#8d6430",1)+el(640,418,22,6,"#8d6430")+pa("M616 322l10-34h28l10 34z","#ffe08a")},
beach:{vi:"Tranh một bãi biển",desc:"Two empty beach chairs stand on the sand under a large striped umbrella. There is a small table with a drink between the chairs. A sailboat is on the sea, and there are no people on the beach.",
 art:()=>bx(0,0,800,190,"#bfe6f5")+cb(90,60,34,"#ffd95a")+cloud(280,50)+bx(0,186,800,110,"#5fb8d8")+[[40,215],[200,240],[500,230],[700,255]].map(([x,y])=>ln(`M${x} ${y}q14-7 28 0t28 0`,"#d3f0fa",4)).join("")+`<path d="M0 290q100-18 200 0t200 0 200 0 200 0v160H0z" fill="#f3dba7"/>`+ln("M0 290q100-18 200 0t200 0 200 0 200 0","#fff",7)
 +pa("M610 212h110l-20 26h-74z","#e0483c")+ln("M664 212V96",OL,5)+pa("M670 100l46 100h-46z","#fff")+pa("M658 112l-36 88h36z","#ffcb2e")
 +ln("M400 398V120",OL,12)+ln("M400 398V120","#fff",7)+["#e0483c","#fff","#e0483c","#fff","#e0483c"].map((c,i)=>{const a=[210,290,365,435,510,590];return pa(`M400 66Q${(a[i]+400)/2-(i<2?24:0)+(i>2?24:0)} 80 ${a[i]} 172q${(a[i+1]-a[i])/2} -18 ${a[i+1]-a[i]} 0Q${(a[i+1]+400)/2-(i<1?24:0)+(i>1&&i<4?0:0)+(i>=2?24:0)} 80 400 66z`,c)}).join("")+cb(400,64,7,"#ffcb2e")
 +[[250,1],[550,-1]].map(([x,f])=>`<g transform="translate(${x} 0) scale(${f} 1)">${ln("M-60 412L-30 340M50 412L30 350M-90 300L30 350H70",OL,13)}${ln("M-60 412L-30 340M50 412L30 350M-90 300L30 350H70","#c08a52",8)}${pa("M-96 282l106 50h62v18H4l-108-50z",f>0?"#5a86b8":"#f28bb1")}${ln("M-70 300l10-14M-44 312l10-14M-18 324l10-14","#fff",5)}</g>`).join("")
 +rb(366,350,68,10,"#c08a52",3)+ln("M378 360l-6 46M422 360l6 46","#8d6430",6)+pa("M388 314h26l-5 36h-16z","#ffb347")+ln("M406 314l8-24","#e0483c",4)+cb(390,312,8,"#ffe08a")
 +cb(110,412,28,"#fff")+pa("M110 384q-18 28 0 56 18-28 0-56z","#e0483c",2)+pa("M84 402q-4 18 8 30l6-14zM136 402q4 18-8 30l-6-14z","#5a86b8",2)
 +pa("M590 428v-44h14v10h10v-10h12v10h10v-38h12v10h10v-10h12v38h10v-10h12v10h10v-10h10v44z","#dfb871")+pa("M640 428v-20q10-12 20 0v20z","#a8803e")+ln("M654 356v-26",OL,3)+pa("M654 330l22 8-22 8z","#e0483c",2)},
seminar:{vi:"Tranh một phòng hội thảo trống",desc:"In an empty seminar room, chairs are arranged in rows facing a large screen. A lectern with a microphone stands on the left. A projector hangs from the ceiling. There are no people in the room.",
 art:()=>wall("#ece7f3","#a58f9d",300)+bx(0,294,800,8,"#fff")+rb(250,46,360,190,"#fff",3)+tx(430,110,"WELCOME",34,"#4a78b0")+[60,95,75,115].map((h,i)=>rb(330+i*54,226-h*.8,32,h*.8,["#5a86b8","#f28bb1","#ffcb2e","#58a05b"][i],1)).join("")+rb(400,-4,60,26,"#59626e",5)+cb(430,22,8,"#bfe6f5")
 +rb(676,110,92,186,"#a06a43",3)+rb(690,124,64,70,"#c08a52",2)+cb(752,212,5,"#ffcb2e")+pa("M96 222h92l-10 100h-72z","#a06a43")+pa("M86 208h112l-8 18h-96z","#c08a52")+ln("M150 208q-2-22 10-26","#2b2f36",4)+cb(162,180,7,"#2b2f36")
 +[[312,.78,7,88,136],[368,1,6,112,120],[434,1.25,5,146,108]].map(([y,s,n,g,x0])=>[...Array(n)].map((_,i)=>`<g transform="translate(${400+(i-(n-1)/2)*g} ${y}) scale(${s})">${seat(0,0,["#5a86b8","#4a78b0"][i%2])}</g>`).join("")).join("")},
bikes:{vi:"Tranh những chiếc xe đạp dựng cạnh tường",desc:"Four bicycles are parked in a row next to a brick wall. One of them has a basket full of flowers. A sign that says 'Bike Parking' is on the wall, and there are two windows with flower boxes above.",
 art:()=>bx(0,0,800,330,"#e2a58c")+[...Array(11)].map((_,r)=>[...Array(11)].map((_,i)=>ln(`M${i*80+(r%2)*40} ${r*30}v30`,"#cb8a70",2)).join("")+ln(`M0 ${r*30}h800`,"#cb8a70",2)).join("")+bx(0,326,800,124,"#cfc9c0")+ln("M0 330h800","#8b8580",5)+ln("M130 332l-30 118M400 332v118M670 332l30 118","#b8b1a6",3)
 +[80,560].map(x=>rb(x,40,160,120,"#fff",3)+rb(x+10,50,64,100,"#bfe6f5",2)+rb(x+86,50,64,100,"#bfe6f5",2)+[0,1,2,3,4,5].map(i=>flower(x+18+i*25,166+(i%2)*6,["#f28bb1","#ffe08a","#fff"][i%3],11)).join("")+rb(x,174,160,24,"#8d6430",3)).join("")
 +rb(300,34,200,86,"#33658a",8)+tx(400,70,"BIKE",28,"#fff")+tx(400,102,"PARKING",28,"#fff")
 +[["#e0483c",110],["#ffcb2e",300],["#58a05b",490],["#f28bb1",680]].map(([c,x])=>bike(x,366,c,1.15)).join("")+pa("M716 278h48l-6 36h-36z","#d9a566")+ln("M722 290h36M724 302h32","#8d6430",2.5)+[[724,270,"#e0483c"],[740,262,"#fff"],[756,270,"#b18be0"]].map(([x,y,c])=>flower(x,y,c,11)).join("")},
delivery:{vi:"Tranh giao hàng tận nhà",desc:"A delivery man in a red cap hands a package to a woman at the front door of her house. A white van is parked on the street behind him. There is a mailbox by the path and a doormat in front of the door.",
 art:()=>bx(0,0,800,290,"#cdeaf6")+cloud(130,70)+bx(0,280,800,170,"#9ccc84")+bx(0,270,430,36,"#8b929a")+pa("M200 450l120-60h330v60z","#e0d6c6",1)
 +rb(20,170,170,104,"#fff",8)+pa("M190 200h34l26 34v40h-60z","#fff")+pa("M198 208h22l18 26h-40z","#bfe6f5",2)+tx(104,232,"EXPRESS",28,"#c23b5e")+[60,206].map(x=>cb(x,278,20,"#2b2f36")+cb(x,278,8,"#c9ced4")).join("")
 +rb(440,20,380,390,"#fff3dc",2)+pa("M410 30L620 -60 830 30z","#c9573f")+rb(476,120,130,290,"#6f452b",3)+rb(486,130,110,280,"#ffe9c4",2)+pa("M606 120l40 18v262l-40 10z","#3f7f86")+cb(636,270,5,"#ffcb2e")+rb(680,130,84,90,"#bfe6f5",3)+ln("M722 130v90M680 175h84",OL,3)+pot(724,410,1.05)+cb(452,170,10,"#ffe08a")
 +rb(208,310,9,100,"#8d6430",1)+rb(188,280,52,34,"#e0483c",10)+rb(238,276,5,18,"#ffcb2e",1)+rb(486,412,120,16,"#a06a43",4)+ln("M498 420h96","#d9a566",4)
 +man({x:330,y:314,top:"#e0483c",cap:"#e0483c",arms:[[34,32,84,20],[28,40,80,34]]})+man({x:548,y:310,long:1,top:"#b18be0",leg:"#4a78b0",arms:[[-32,32,-76,20],[-24,40,-70,34]],face:-1})+box(412,216,64,54)},
orchard:{vi:"Tranh một vườn táo",desc:"In an orchard, a woman stands on a ladder and picks apples from a tree. A man stands below and holds a basket. Wooden crates full of apples are on the grass.",
 art:()=>bx(0,0,800,290,"#cdeaf6")+cloud(90,60)+[[60,.55],[700,.6],[770,.5]].map(([x,s])=>tree(x,300,s)).join("")+bx(0,284,800,166,"#9ccc84")
 +pa("M426 420q18-90 2-220h40q-10 130 20 220z","#8a5a3c")+pa("M330 190q-40-40 0-80 10-60 80-64 60-40 120 4 66 0 76 62 40 44-2 86-36 34-84 14-50 26-94 4-60 14-96-26z","#58a05b")+[[372,140],[420,90],[470,150],[520,86],[560,150],[430,190],[510,196],[590,120],[350,176]].map(([x,y])=>cb(x,y,11,"#e0483c")+ln(`M${x} ${y-11}l3-6`,"#6f452b",3)).join("")
 +ln("M276 430L336 150M350 430L352 150",OL,13)+ln("M276 430L336 150M350 430L352 150","#d9a566",8)+[190,230,270,310,350,390].map(y=>ln(`M${336-(y-150)*.214} ${y}h${16+(y-150)*.205}`,"#c08a52",8)).join("")
 +man({x:318,y:262,s:.95,long:1,top:"#ffcb2e",leg:"#4a78b0",arms:[[34,-16,62,-40],[26,30,44,8]],legs:[[-4,42,-2,88],[14,40,18,48]]})
 +man({x:618,y:314,top:"#e0672a",cap:"#e6c98a",beard:1,hair:"#6b3a1f",arms:[[-28,34,-62,44],[-18,42,-34,54]],face:-1})+pa("M520 280h72l-10 46h-52z","#c08a52")+ln("M524 294h64M528 308h56","#8d6430",3)+[[534,274],[554,268],[576,274]].map(([x,y])=>cb(x,y,11,"#e0483c")).join("")
 +[[60,372],[170,372],[114,318]].map(([x,y])=>[0,1,2,3].map(i=>cb(x+16+i*24,y,12,i%2?"#e0483c":"#c9d85a")).join("")+rb(x,y,104,50,"#d9a566",2)+ln(`M${x+2} ${y+17}h100M${x+2} ${y+34}h100`,"#8d6430",3)).join("")}
});
}
rowsOf(`
meeting|Some people are seated at a table.|A laptop is being put in a bag.|A woman is erasing a whiteboard.|They are looking out of the window.|Hai người ngồi ở bàn: "are seated". Người phụ nữ chỉ vào bảng chứ không xóa bảng.
cafe|Some baked goods are displayed in a case.|The customer is drinking from a cup.|Some lamps are on the floor.|A sign is being painted.|Bánh được bày trong tủ kính. Khách đang nhận cốc, chưa uống.
warehouse|Boxes are stacked on the shelves.|Boxes are being unloaded from a truck.|The workers are assembling the shelves.|A man is taping a box shut.|Thùng hàng xếp trên kệ: "are stacked". Trong tranh không có xe tải.
busstop|A woman is holding an umbrella.|A man is boarding a bus.|Some people are crossing the street.|The bench is unoccupied.|Người phụ nữ cầm ô. Có người ngồi trên ghế nên "unoccupied" (bỏ trống) sai.
park|A dog is sitting next to a man.|A man is feeding some birds.|A woman is walking beside a bicycle.|Some trees are being cut down.|Con chó ngồi cạnh người đàn ông. Người phụ nữ đang đạp xe, không dắt bộ.
desk|Some binders are arranged on a shelf.|A clock is lying on the desk.|A man is turning off a lamp.|A plant is being moved.|Các bìa hồ sơ xếp trên kệ. Đồng hồ treo tường chứ không nằm trên bàn.
kitchen|Some pans are hanging on the wall.|A man is washing some vegetables.|A pot is being placed in a sink.|A man is taking off his apron.|Mấy chiếc chảo treo trên tường. Có rau củ nhưng không ai rửa.
ladder|A woman is holding a ladder.|A ladder is lying on the floor.|A man is opening a can of paint.|They are hanging a picture.|Người phụ nữ giữ thang cho chắc. Thang đang dựng đứng.
sweep|Some flower pots are near a door.|A woman is entering a shop.|Some leaves are being put in a bag.|A woman is cleaning a window.|Chậu hoa đặt gần cửa. Người phụ nữ quét lá, chưa cho lá vào túi.
harbor|There is a lighthouse in the distance.|People are fishing from a dock.|A boat is being pulled onto the beach.|Some boats are passing under a bridge.|Ngọn hải đăng ở phía xa. Tranh không có người nên các câu có hành động đều sai.
market|A woman is reaching for an item on a shelf.|A woman is pushing a cart to her car.|A man is weighing some fruit.|The shelves are empty.|Người phụ nữ với tay lấy hàng: "is reaching for". Người đàn ông chỉ cầm quả lên xem.
garden|A man is watering some flowers.|A man is cutting the grass.|A woman is picking some flowers.|They are painting a house.|Người đàn ông cầm bình tưới hoa. Người phụ nữ đang trồng cây.
library|They are sitting across from each other.|They are putting books on a shelf.|A man is turning on a lamp.|They are standing in line.|"across from each other" = ngồi đối diện nhau.
airport|Some travelers are waiting in line.|A suitcase is being opened.|Passengers are boarding an airplane.|A man is sitting on his suitcase.|Hành khách xếp hàng ở quầy. Máy bay ở ngoài cửa sổ, chưa ai lên.
diner|The tables have been set.|Some food is being served.|The chairs are stacked in a corner.|A waiter is clearing a table.|"have been set" = bàn đã được dọn sẵn. Không có người nên không ai phục vụ.
shake|A woman is holding a folder.|They are sitting on a sofa.|A man is signing a document.|A woman is opening a window.|Người phụ nữ đứng phía sau ôm một tập hồ sơ. Ghế sofa không có ai ngồi.
truck|Some boxes are being loaded into a truck.|A truck is being repaired.|The workers are climbing a ladder.|Some boxes are being opened.|"are being loaded" = đang được chất lên xe.
street|The street is lined with trees.|Some people are getting into a car.|Some workers are repairing a road.|A car is being towed away.|"is lined with trees" = hai bên có hàng cây. Tranh không có người.
artist|A cat is resting on a stool.|A woman is framing a picture.|A cat is being fed.|Some paintings are stacked on the floor.|Con mèo nằm ngủ trên ghế đẩu. Tranh treo trên tường, không xếp dưới sàn.
music|Some people are watching a performance.|Some musicians are carrying their instruments.|People are dancing on the stage.|Some seats are arranged in rows.|Ba người ngồi trên cỏ xem biểu diễn.
laundry|A woman is putting clothes into a machine.|A woman is folding some towels.|A basket is being carried.|A machine is being repaired.|Người phụ nữ cho quần áo vào máy giặt. Giỏ đồ nằm trên sàn.
laundry|Some bottles are lined up on a shelf.|Some clothes are hanging on a line.|All of the machine doors are open.|A woman is reaching for a bottle.|"are lined up" = xếp thành hàng. Chỉ một máy đang mở cửa.
copier|A man is using a photocopier.|A man is watering a plant.|A woman is typing on a keyboard.|Papers are scattered on the floor.|Người đàn ông bấm nút máy photocopy. Sàn nhà sạch, không có giấy rơi.
copier|A woman is holding some papers.|They are sitting at a desk.|A woman is putting up a notice.|A window is being cleaned.|Người phụ nữ cầm chồng giấy. Bảng thông báo có giấy nhưng không ai đang dán.
salon|A customer is having his hair cut.|A customer is looking at a menu.|A woman is washing a mirror.|A chair is being moved.|"have + hair + cut" = được cắt tóc.
salon|Some bottles are in front of a mirror.|A mirror is being hung on the wall.|A woman is sweeping the floor.|The chair is empty.|Các chai đứng trước gương. Có tóc rơi trên sàn nhưng không ai quét.
crosswalk|Some people are crossing the street.|Some people are waiting for a bus.|A man is getting out of a car.|They are running along a path.|Ba người đi bộ qua đường ở vạch kẻ.
crosswalk|A woman is carrying a bag.|A woman is pushing a cart.|A traffic light is being repaired.|A car is being washed.|Người phụ nữ xách túi mua sắm.
construct|The workers are carrying a board.|The workers are climbing a ladder.|They are taking off their helmets.|A board is being cut.|Hai công nhân khiêng tấm ván. Mũ bảo hộ vẫn đang đội.
construct|Some bricks have been piled up.|A wall is being painted.|A worker is driving a truck.|The building is surrounded by trees.|"have been piled up" = đã được xếp thành đống.
classroom|A teacher is writing on a board.|A teacher is handing out papers.|Some students are leaving the room.|A globe is on the floor.|Cô giáo viết lên bảng. Quả địa cầu ở trên bàn.
classroom|Some students are raising their hands.|Some students are standing at the board.|The desks are unoccupied.|A clock is being taken down.|Hai học sinh giơ tay. Các bàn đều có người ngồi.
clinic|A doctor is examining a patient.|A patient is lying on a bed.|A doctor is washing his hands.|Some medicine is being poured.|Bác sĩ dùng ống nghe khám bệnh. Bệnh nhân đang ngồi, không nằm.
clinic|There are some bottles in a cabinet.|A patient is reading an eye chart.|A doctor is closing a cabinet.|A pillow is on the floor.|Các lọ thuốc ở trong tủ. Bệnh nhân nhìn bác sĩ, không nhìn bảng đo mắt.
gym|A man is running on a machine.|A man is tying his shoes.|A man is drinking some water.|They are stretching on the floor.|Người đàn ông chạy trên máy. Chai nước nằm dưới sàn.
gym|A woman is lifting weights.|A woman is throwing a ball.|A mirror is being cleaned.|A woman is sitting on a bench.|Người phụ nữ nâng tạ qua đầu. Quả bóng nằm trên sàn.
platform|Some people are standing on a platform.|Passengers are getting off a train.|They are sitting on a bench.|A train is entering a tunnel.|Hai người đứng ở sân ga. Cửa tàu đang đóng.
platform|The bench is unoccupied.|A man is packing a suitcase.|A clock is being repaired.|A woman is buying a ticket.|"unoccupied" = không có ai ngồi.
fishing|A man is fishing from a dock.|A man is rowing a boat.|A man is swimming in a lake.|Some fish are being cooked.|Người đàn ông ngồi trên cầu gỗ câu cá.
fishing|Some ducks are floating on the water.|Some birds are flying over the mountains.|A bucket is being washed.|A boat is tied to a dock.|Hai con vịt nổi trên mặt nước. Tranh không có thuyền.
picnic|They are having a picnic on the grass.|They are folding a blanket.|They are setting up a tent.|They are eating at a restaurant.|Ba người ngồi trên tấm trải và ăn uống ngoài trời.
picnic|A woman is pouring a drink.|A woman is slicing some bread.|A man is climbing a tree.|The basket is empty.|Người phụ nữ rót nước vào cốc. Giỏ có bánh mì.
garage|A mechanic is working on a car.|A mechanic is driving a car.|A tire is being changed.|A car is being painted.|Thợ máy sửa động cơ. Lốp xe xếp cạnh tường, không ai thay.
garage|Some tools are hanging on a board.|Some tools are scattered on the floor.|Some tires are being loaded onto a truck.|The hood of the car is closed.|Dụng cụ treo trên bảng. Nắp ca-pô (hood) đang mở.
florist|A customer is receiving some flowers.|A customer is planting some flowers.|A worker is sweeping the floor.|Some flowers are being put into a vase.|Khách đang nhận bó hoa từ người bán.
florist|Some flowers are displayed on shelves.|Some shelves are being installed.|The counter is covered with a cloth.|A sign is being taken down.|"are displayed" = được trưng bày trên kệ.
living|A woman is vacuuming a carpet.|A woman is rolling up a carpet.|A woman is moving a sofa.|A lamp is being carried.|"vacuum" = hút bụi. Tấm thảm vẫn trải trên sàn.
living|A man is reading a newspaper.|A man is feeding a cat.|A man is lying on a sofa.|A picture is being painted.|Người đàn ông ngồi đọc báo. Con mèo đang ngủ.
moving|Two men are carrying a sofa.|Two men are sitting on a sofa.|Two men are closing the door of a van.|A house is being built.|Hai người khiêng ghế sofa.
moving|Some boxes have been left on the grass.|Some boxes are being opened.|A lamp is hanging from the ceiling.|A man is cutting the grass.|Mấy thùng giấy nằm trên cỏ. Chiếc đèn đứng ngoài sân.
beach|Some chairs have been set up on the beach.|Some people are lying in the sun.|An umbrella is being folded.|People are building a sandcastle.|"have been set up" = đã được bày ra. Bãi biển không có người.
beach|There is a sailboat on the water.|A boat is being pulled onto the sand.|Some people are swimming in the sea.|A drink has been spilled on the sand.|Chiếc thuyền buồm ở trên biển. Ly nước vẫn đứng trên bàn.
seminar|Some chairs are arranged in rows.|Some chairs are stacked against a wall.|People are taking their seats.|A speaker is standing at a lectern.|"are arranged in rows" = xếp thành hàng. Phòng không có ai.
seminar|A projector is hanging from the ceiling.|A screen is being lowered.|A microphone is on the floor.|The audience is clapping.|Máy chiếu treo trên trần. Mi-crô gắn trên bục.
bikes|Some bicycles are parked next to a wall.|Some bicycles are being repaired.|People are riding bicycles on the road.|A wall is being painted.|Xe đạp dựng cạnh tường và không có ai trong tranh.
bikes|There are some flowers in a basket.|Someone is watering the flowers.|A sign is lying on the ground.|A window is being opened.|Giỏ của chiếc xe hồng có hoa. Biển báo gắn trên tường.
delivery|A package is being delivered.|A package is being opened.|A man is getting into a van.|A woman is locking a door.|"is being delivered" = đang được giao. Hộp còn dán kín.
delivery|A van is parked on the street.|A mailbox is being painted.|A man is ringing a doorbell.|A doormat is being cleaned.|Chiếc xe đậu phía sau người giao hàng.
orchard|A woman is picking some fruit.|A woman is planting a tree.|A woman is folding a ladder.|Some fruit is being washed.|Người phụ nữ đứng trên thang hái táo.
orchard|Some crates are filled with apples.|Some crates are being loaded onto a truck.|A basket is lying on its side.|A man is climbing a tree.|"are filled with" = đựng đầy. Người đàn ông đứng dưới đất cầm giỏ.
`).forEach((a,i)=>{const u={id:`k1-${i+1}`,part:1,kho:1,scene:a[0],qs:[{q:"Chọn câu tả đúng bức tranh",o:a.slice(1,5),e:a[5],tag:"Tả tranh"}]};UNITS.push(u);prep(u)});

TASKS.push(...[
["laundry","This picture was taken in a laundromat. In the foreground, a woman with long black hair is putting some clothes into a washing machine. She is wearing a yellow sweater. On the left, there is a basket full of clothes on the floor. On the wall, I can see a shelf with some bottles on it. I think she is doing her weekly laundry."],
["salon","This picture was taken in a hair salon. On the left, a hairstylist in a gray apron is cutting a customer's hair. She is holding a pair of scissors and a comb. The customer is sitting in a chair, and he is wearing a pink cape. On the right, there is a large mirror with some bottles in front of it. The place looks clean and comfortable."],
["crosswalk","This picture was taken on a city street. In the foreground, three people are walking across the street. The woman in the middle is carrying a yellow shopping bag, and the man on the left has a green backpack. The older man is using a cane. On the right, a blue car is waiting for them. In the background, there are some colorful buildings."],
["construct","This picture was taken at a construction site. In the foreground, two workers are carrying a long wooden board. They are wearing yellow helmets and orange vests to stay safe. On the right, there is a pile of bricks, and on the left, I can see a traffic cone. In the background, there is a tall yellow crane. I think they are building a new office."],
["classroom","This picture was taken in a classroom. In the middle, a teacher with glasses is writing some numbers on the board. In the foreground, three students are sitting at their desks, and two of them are raising their hands. On the right, there is a globe on the teacher's desk. I think the students are having a math lesson."],
["clinic","This picture was taken in a clinic. In the middle, a doctor in a white coat is examining a patient. He is listening to the patient's heart with a stethoscope. The patient is sitting on a table and wearing a yellow shirt. On the left, there is an eye chart on the wall. On the right, I can see a cabinet with some medicine bottles."],
["gym","This picture was taken in a gym. On the left, a man in a red shirt is running on a treadmill. There is a water bottle on the floor behind him. In the middle, a woman is lifting some weights above her head. On the right, there is a large ball near a rack. Both of them look healthy and strong."],
["platform","This picture was taken at a train station. In the foreground, two people are standing on the platform. The man on the left has a red suitcase, and he is looking at his watch. The woman is wearing a green backpack and looking at her phone. In the background, there is a white train. I think they are going on a trip."],
["picnic","This picture was taken in a park on a sunny day. Three people are sitting on a blanket and having a picnic. On the left, a woman is pouring some juice into a cup. On the right, a man is eating a sandwich. There is a basket with some bread in the middle. They look relaxed, and I think they are a family."],
["garage","This picture was taken in a garage. On the right, a mechanic in blue clothes is repairing a red car. The hood of the car is open, and he is holding a wrench. On the left, there are some tires next to the wall. In the background, I can see some tools on a board. The mechanic looks very busy."],
["living","This picture was taken in a living room. On the left, a woman with long hair is vacuuming a pink carpet. On the right, a man with glasses is sitting on a blue sofa and reading a newspaper. An orange cat is sleeping next to him. There is a tall lamp in the middle. I think it is a weekend morning."],
["orchard","This picture was taken in an orchard. In the middle, a woman is standing on a ladder and picking some apples. She is wearing a yellow shirt. On the right, a man with a beard is holding a basket for her. On the left, there are three wooden crates full of apples. The weather looks nice, and they seem to work well together."]
].map(([s,m],i)=>({id:`s-pic-k${i+1}`,type:"pic",kho:1,title:picT(s),scene:s,model:[m]})),
...[
["laundry","clothes / machine","A woman is putting some clothes into a washing machine."],
["copier","use / photocopier","A man is using a photocopier while a woman is waiting with some papers."],
["salon","cut / hair","The hairstylist is cutting a customer's hair."],
["crosswalk","people / cross","Some people are crossing the street while a car is waiting."],
["construct","worker / carry","Two workers are carrying a long wooden board."],
["classroom","student / hand","Some students are raising their hands because they want to answer the question."],
["clinic","doctor / patient","The doctor is examining a patient who is sitting on a table."],
["gym","woman / lift","A woman is lifting weights next to a man who is running."],
["platform","wait / train","Two people are waiting on the platform next to a train."],
["fishing","man / dock","A man is sitting on a dock and fishing."],
["picnic","pour / drink","A woman is pouring a drink while a man is eating a sandwich."],
["garage","mechanic / car","The mechanic is repairing a car with a wrench."],
["florist","give / flowers","The shop worker is giving some flowers to a customer."],
["living","read / while","A man is reading a newspaper while a woman is cleaning the carpet."],
["moving","sofa / house","Two men are carrying a sofa into the house."],
["beach","chair / umbrella","There are two chairs under a large umbrella on the beach."],
["seminar","chair / row","The chairs are arranged in rows in front of a screen."],
["bikes","bicycle / wall","Four bicycles are parked in front of a brick wall."],
["delivery","package / door","A man is delivering a package to a woman at the door."],
["orchard","ladder / apple","A woman is standing on a ladder to pick some apples."]
].map(([s,w,m],i)=>({id:`w-sent-k${i+1}`,type:"sent",kho:1,title:picT(s),scene:s,words:w,ask:[`Viết MỘT câu tả tranh, dùng: ${w}`],model:[m]})));
