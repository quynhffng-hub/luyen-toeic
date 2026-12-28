/* ---------- Kho bài nghe thêm: Part 1 (tranh tự vẽ), Part 2, 3, 4. Tranh, câu hỏi và lời thoại đều tự soạn.
   Đáp án đúng luôn viết đầu tiên. Chỉ thêm vào cuối để giữ id ---------- */
{
const pa=(d,f,w=2.5)=>`<path d="${d}" fill="${f}" ${st(w)}/>`,rb=(x,y,w,h,f,r=4)=>bx(x,y,w,h,f,r,st()),el=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${st()}/>`,cb=(x,y,r,f)=>el(x,y,r,r,f);
const room=(a,b)=>bx(0,0,800,350,a)+bx(0,350,800,100,b)+bx(0,344,800,9,"#fff");
const win=(x,y,w,h)=>rb(x-6,y-6,w+12,h+12,"#fff",6)+bx(x,y,w,h,"#bfe6f5",3)+ln(`M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}`,"#fff",6);
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 14q-22-2-16-20 6-14 22-10 8-24 34-18 20 4 22 20 24-6 28 12 0 16-18 16z" fill="#fff"/></g>`;
const vase=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${pa("M-10 -56h20l-3 12q20 12 17 28-3 14-14 16h-20q-11-2-14-16-3-16 17-28z",c)}${ln("M-21 -24q21 8 42 0","#fff",3)}</g>`;
const hen=(x,y,c,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)">${ln("M-4 0v12M6 0v12","#e08a1e",3.5)}${pa("M-26 -22q-6-16 4-18 8 14 22 12 8-2 8-14 0-12 10-12 11 0 11 12 2 28-10 38-14 10-30 2-12-6-15-20z",c)}${pa("M12 -54q2-9 6-3 4-7 6 0 5-4 4 4z","#e0483c",1.5)}${pa("M29 -44l11 4-11 4z","#ffb02e",1.5)}${ci(22,-43,2.4,"#2a1a20")}${ln("M-8 -18q8 8 16 0",OL,2)}</g>`;
const plate=(x,y)=>el(x,y,42,12,"#fff")+el(x,y-1,27,7,"#eef3f5");
const chairB=(x,y,c)=>rb(x-34,y-96,68,62,c,10)+ln(`M${x-14} ${y-86}v42M${x+14} ${y-86}v42`,OL,2)+rb(x-32,y-34,9,44,"#8d6430",2)+rb(x+23,y-34,9,44,"#8d6430",2);
Object.assign(SCENES,{
pottery:{vi:"Tranh một xưởng gốm",desc:"In a pottery studio, a woman in an apron sits at a pottery wheel and shapes a clay pot with both hands. A man carries a tray of cups. Vases are lined up on wall shelves, and there is a bucket on the floor.",
 art:()=>room("#f3ead9","#b98f6b")+rb(40,96,250,11,"#8d6430",3)+rb(40,196,250,11,"#8d6430",3)+["#5a86b8","#e08a5a","#58a05b","#7b4fa0"].map((c,i)=>vase(76+i*58,96,c,.95)).join("")+[["#e9bd8c",1],["#c86f4a",1],["#7fc4c0",1],["#ffcb2e",1]].map(([c],i)=>vase(76+i*58,196,c,.85)).join("")+win(420,60,150,120)
 +rb(262,330,64,12,"#8d6430",4)+ln("M274 342l-8 72M314 342l8 72","#8d6430",8)
 +rb(392,352,112,62,"#7b828a",8)+rb(404,366,44,10,"#59626e",3)+cb(486,372,6,"#e0483c")+el(448,350,58,12,"#c9ced4")+pa("M424 348q-10-26 4-46h40q14 20 4 46q-24 8-48 0z","#c98a5e")+el(448,302,20,6,"#9c6440")
 +man({x:300,y:324,long:1,bun:1,hair:"#6b3a1f",top:"#7fc4c0",apron:"#33465e",lean:14,down:1,legs:[[44,8,52,84],[36,14,30,84]],arms:[[52,34,108,70],[60,26,136,66]]})
 +pa("M150 372h62l-8 46h-46z","#5a86b8")+el(181,372,31,8,"#d9c2a6")+ln("M152 370q29-46 58 0","#59626e",3)
 +man({x:664,y:312,beard:1,glasses:1,top:"#e0a526",leg:"#4a5a78",face:-1,arms:[[-26,32,-74,22],[-20,36,-54,26]]})+rb(536,258,112,10,"#8d6430",3)+[552,580,608,634].map((x,i)=>rb(x-10,238,20,20,["#fff","#f28bb1","#fff","#7fc4c0"][i],4)+ln(`M${x-10} ${243}q-8 4 0 10`,OL,2.5)).join("")},
vet:{vi:"Tranh một phòng khám thú y",desc:"In an animal clinic, a veterinarian in a white coat examines a brown dog that is standing on a table. The dog's owner stands on the other side and has a hand on the dog's back. There is a pet carrier on the floor and a cabinet with bottles on the wall.",
 art:()=>room("#e2f2ea","#cbd5d8")+rb(60,56,190,110,"#fff",6)+ln("M155 58v106M62 112h186",OL,2.5)+[[82,"#5a86b8"],[108,"#f28bb1"],[134,"#ffcb2e"],[176,"#58a05b"],[202,"#e0483c"],[226,"#7b4fa0"]].map(([x,c])=>rb(x-8,80,16,30,c,3)+rb(x-5,73,10,8,"#fff",2)+rb(x-8,134,16,28,c,3)).join("")
 +rb(560,52,120,150,"#fff",6)+ci(620,140,24,"#e08a5a")+[[592,108],[611,92],[632,92],[650,108]].map(([x,y])=>ci(x,y,10,"#e08a5a")).join("")+ln("M584 182h72","#8b95a0",5)
 +rb(262,326,276,14,"#aab4bc",4)+rb(386,340,28,64,"#8b95a0",2)+rb(346,402,108,14,"#59626e",4)
 +ln("M356 322v-40M376 322v-38M446 322v-40M466 322v-42",OL,15)+ln("M356 322v-40M376 322v-38M446 322v-40M466 322v-42","#a5653a",10)+ln("M472 260q28-8 30-34",OL,13)+ln("M472 260q28-8 30-34","#a5653a",8)+el(414,266,66,28,"#b97646")+pa("M328 222q0-26 28-26 26 2 28 26 4 30-16 42-18 6-26-10l-22-4q-10-12 8-28z","#b97646")+pa("M366 198q22 2 22 34-2 14-14 10-12-18-8-44z","#7a4526")+ci(346,218,3.6,"#2a1a20")+el(319,234,6,5,"#2a1a20")+ln("M324 247q10 5 18 0",OL,2.5)+ln("M372 262q14 10 20-6","#e0483c",7)
 +man({x:232,y:312,long:1,top:"#7fc4e8",coat:"#fff",glasses:1,down:1,arms:[[38,36,100,40],[30,46,84,74]]})+ln("M222 226q8 40 34 22 40-6 74 24","#3f464e",4)+ci(344,274,7,"#8b95a0")
 +man({x:590,y:312,top:"#58a05b",hair:"#3a2a20",skin:SK2,face:-1,arms:[[-46,20,-124,18],[-14,42,-20,74]]})
 +rb(652,352,110,66,"#f28bb1",10)+rb(664,364,60,42,"#59626e",4)+ln("M676 364v42M688 364v42M700 364v42M712 364v42","#c9ced4",3)+ln("M690 352q18-20 36 0","#59626e",6)},
tailor:{vi:"Tranh một tiệm may",desc:"In a tailor's shop, a woman sits at a table and uses a sewing machine. Behind her, rolls of colorful cloth are stacked on shelves. A blue dress is displayed on a stand, and three shirts hang on a rail. A pair of scissors lies on the table.",
 art:()=>room("#fdf0e6","#bfa58a")+rb(40,50,250,170,"#a06a43",4)+[62,118,172].map((y,r)=>rb(50,y,230,46,"#7a4f30",2)+[0,1,2,3,4].map(i=>cb(73+i*46,y+24,20,["#f28bb1","#5a86b8","#ffcb2e","#58a05b","#e0483c","#7fc4c0","#7b4fa0"][(i+r*2)%7])+ci(73+i*46,y+24,6,"#fff")).join("")).join("")
 +ln("M560 74h200","#59626e",7)+[["#fff",590],["#ffe08a",660],["#cfe3f7",728]].map(([c,x])=>ln(`M${x} 74v16`,"#59626e",3)+pa(`M${x-12} 90l12 8 12-8 20 14-8 20-10-4v64h-28v-64l-10 4-8-20z`,c)+ln(`M${x} 100v84`,OL,1.5)).join("")
 +rb(622,392,76,12,"#8d6430",4)+rb(654,330,12,64,"#8d6430",2)+pa("M638 232q22 12 44 0l10 34-8 26 34 66q-58 20-116 0l34-66-8-26z","#5a86b8")+rb(652,214,16,20,"#e9bd8c",3)+cb(660,210,10,"#e9bd8c")+ln("M636 292h48","#ffcb2e",6)
 +man({x:288,y:326,long:1,hair:"#8a4b25",top:"#c23b5e",glasses:1,lean:10,down:1,legs:[[44,6,48,82],[36,12,28,82]],arms:[[48,32,112,48],[54,24,138,44]]})
 +rb(256,336,60,11,"#59626e",4)+ln("M266 347l-6 66M306 347l6 66","#59626e",7)
 +rb(352,322,226,13,"#c08a52",3)+rb(362,335,12,82,"#8d6430",2)+rb(556,335,12,82,"#8d6430",2)
 +pa("M392 322v-10h128v10z","#e6ebee")+pa("M498 312v-46h-60v18h-14v-38h96v66z","#2f3a56")+cb(530,268,12,"#aab4bc")+rb(440,232,10,14,"#e0483c",2)+ln("M430 284v26","#c9ced4",3.5)+pa("M352 322q2-14 26-12 30 4 54 0l2 12z","#ffcb2e",2)
 +ln("M542 316l26-12M542 304l26 12","#8b95a0",4)+el(538,302,6,5,"none")+el(538,318,6,5,"none")},
fence:{vi:"Tranh sơn hàng rào",desc:"In a yard, a man in a cap paints a wooden fence white with a brush. Part of the fence has not been painted yet. A woman walks across the grass carrying a can of paint. A black cat sits on top of the fence, and a ladder lies on the grass.",
 art:()=>bx(0,0,800,270,"#cdeaf6")+cloud(180,60)+cloud(560,44,.8)+tree(700,250,1.2)+bx(0,262,800,188,"#9ccb7d")+pa("M470 120l90-60 90 60v140H470z","#f3d9b8")+pa("M456 126l104-72 104 72-10 12-94-64-94 64z","#c23b5e")+rb(530,150,60,60,"#bfe6f5",3)+ln("M560 150v60M530 180h60","#fff",5)
 +rb(0,236,800,12,"#c08a52",1)+rb(0,300,800,12,"#c08a52",1)+[...Array(17)].map((_,i)=>{const x=6+i*47;return pa(`M${x} 344V214l18-16 18 16v130z`,i<6?"#fff":"#c08a52")+(i<6?"":ln(`M${x+12} 236v28M${x+24} 280v34`,"#8d6430",2))}).join("")
 +pa("M596 198q-6-44 10-52 2-16 6-22l10 8h10l10-8q6 10 4 24 4 10-6 16 12 16 8 34z","#2f2a35")+ci(620,142,2.6,"#ffe08a")+ci(634,142,2.6,"#ffe08a")+ln("M640 196q24 8 18-20","#2f2a35",7)
 +man({x:210,y:322,cap:"#5a86b8",top:"#ffcb2e",leg:"#5a86b8",beard:1,arms:[[42,18,92,2],[-14,40,-22,74]]})+ln("M296 242l22-14","#8d6430",7)+rb(312,214,17,24,"#e6ebee",3)
 +rb(96,392,48,38,"#aab4bc",4)+el(120,392,24,7,"#fff")+ln("M97 392q23-34 46 0","#59626e",3)
 +man({x:520,y:322,long:1,top:"#f28bb1",leg:"#33465e",face:-1,arms:[[-20,40,-26,82],[22,36,34,66]],legs:[[-18,52,-34,104],[14,52,26,102]]})+ln("M476 330q18-20 36 0","#59626e",3)+rb(474,332,40,38,"#e0483c",3)+rb(474,342,40,16,"#fff",0)
 +ln("M596 428l170-26M604 444l170-26","#a06a43",7)+[0,1,2,3,4].map(i=>ln(`M${614+i*34} ${426-i*5.2}l7 14`,"#a06a43",5)).join("")},
cabin:{vi:"Tranh trong khoang máy bay",desc:"Inside an airplane, a flight attendant stands in the aisle and pours a drink from a pot. There is a cart with bottles and cups in front of her. A man in a window seat reads a magazine, and a woman next to him sleeps with a blanket over her. The bins above the seats are closed.",
 art:()=>bx(0,0,800,450,"#eef2f5")+bx(0,360,800,90,"#6d7fa3")+rb(-10,0,820,74,"#fff",0)+[130,330,530,730].map(x=>ln(`M${x} 2v70`,OL,2.5)+rb(x-120,52,40,9,"#aab4bc",4)).join("")+ln("M0 86h800","#c9ced4",6)
 +[60,170,280,390,500,610,720].map(x=>rb(x-28,118,56,76,"#fff",24)+rb(x-20,126,40,60,"#8fd0ee",18)+cloud(x,168,.28)).join("")
 +[[96],[214]].map(([x])=>rb(x-46,206,92,170,"#33465e",18)+rb(x-36,196,72,46,"#5a86b8",12)).join("")+rb(-60,206,92,170,"#33465e",18)
 +man({x:104,y:332,top:"#58a05b",glasses:1,down:1,legs:[[44,8,46,70],[34,12,30,70]],arms:[[26,34,54,30],[34,28,72,28]]})+pa("M148 262l22 8 22-8v36l-22 8-22-8z","#ffcb2e")+ln("M170 270v36",OL,2)
 +man({x:222,y:332,long:1,hair:"#8a4b25",top:"#f28bb1",legs:[[44,8,46,70],[34,12,30,70]],arms:[]})+bx(216,205,24,12,SKIN,0,'stroke="none"')+ln("M220 212q4 3 8 0M234 212q4 3 8 0","#2a1a20",2.4)+pa("M186 276q40-14 80 4l22 40q4 40-6 62h-96q-10-60 0-106z","#b9d8ee")+ln("M196 310q40 12 88 0M196 344q40 12 88 0","#fff",4)
 +rb(412,268,150,130,"#aab4bc",6)+rb(424,284,126,46,"#c9ced4",4)+rb(424,338,126,46,"#c9ced4",4)+rb(472,300,30,8,"#59626e",3)+rb(472,354,30,8,"#59626e",3)+cb(432,404,10,"#2b2f36")+cb(542,404,10,"#2b2f36")
 +[["#e08a1e",428],["#e0483c",450],["#7fc4e8",540]].map(([c,x])=>rb(x-8,232,16,36,c,4)+rb(x-4,222,8,11,"#fff",1)).join("")+[476,496].map(x=>rb(x-8,250,16,18,"#fff",3)).join("")
 +man({x:622,y:312,long:1,bun:1,top:"#c23b5e",skirt:"#2f3a56",face:-1,arms:[[-44,16,-100,8],[-22,42,-56,58]]})+pa("M604 224q14 14 34 0l-4 14q-12 8-26 0z","#ffcb2e",2)
 +pa("M524 226h28l-4 32h-22z","#e6ebee")+ln("M552 232q14 8-3 20",OL,3.5)+pa("M526 232l-18-8 16 22z","#e6ebee",2)+ln("M509 228q-10 6-12 22","#8a4b25",3.5)
 +rb(712,206,110,170,"#33465e",18)+rb(722,196,100,46,"#5a86b8",12)},
stage:{vi:"Tranh một sân khấu trống",desc:"In an empty theater, red curtains are open on both sides of a stage. A black piano and a stool stand on the stage next to a microphone. Three lights hang above the stage. Rows of empty seats face the stage.",
 art:()=>bx(0,0,800,450,"#3a2b3f")+rb(120,40,560,232,"#f6e3c5",0)+pa("M400 60l-150 206h300z","#fff3d6",0)+rb(90,262,620,46,"#a06a43",3)+ln("M90 278h620","#c08a52",4)
 +rb(60,14,680,34,"#8f1f35",6)+[...Array(12)].map((_,i)=>pa(`M${64+i*56} 46h56q-4 26-28 26t-28-26z`,"#c22f4c")).join("")
 +[0,1,2,3].map(i=>pa(`M${66+i*27} 48h27v214q-14 8-27 0z`,i%2?"#a92640":"#c22f4c")+pa(`M${626+i*27} 48h27v214q-14 8-27 0z`,i%2?"#c22f4c":"#a92640")).join("")
 +[270,400,530].map(x=>ln(`M${x} 48v28`,"#59626e",5)+pa(`M${x-15} 76h30l6 24h-42z`,"#2b2f36")+el(x,100,20,6,"#ffe08a")).join("")
 +pa("M250 176q60-24 130 0l22 26v14H232v-30z","#26222b")+rb(226,206,60,12,"#fff",1)+ln("M236 206v7M246 206v7M256 206v7M266 206v7M276 206v7","#26222b",3)+rb(246,216,12,48,"#26222b",1)+rb(376,214,12,50,"#26222b",1)+rb(176,222,40,10,"#26222b",3)+ln("M184 232l-4 32M208 232l4 32","#26222b",5)
 +ln("M480 264V170l-14-12","#8b95a0",5)+el(480,264,22,5,"#59626e")+el(460,153,9,8,"#26222b")
 +[322,382].map((y,r)=>[...Array(r?8:9)].map((_,i)=>{const w=r?92:80,x=(r?32:40)+i*w;return rb(x,y,w-14,60,"#c22f4c",14)+rb(x+4,y+50,w-22,24,"#8f1f35",6)}).join("")).join("")},
farm:{vi:"Tranh một nông trại",desc:"On a farm, a woman in a straw hat throws food to some chickens from a bucket. A man is sitting on a green tractor in the background. There is a red barn on the left, and round bales of hay are stacked beside it.",
 art:()=>bx(0,0,800,240,"#cdeaf6")+cb(700,60,30,"#ffe08a")+cloud(430,56)+pa("M-10 240q160-60 330-20t490-20v60H-10z","#b9d98f")+bx(0,236,800,214,"#d9c08a")+ln("M330 262q240-14 470 6","#b89b5e",3)
 +pa("M50 250V130l80-64 80 64v120z","#c23b36")+pa("M36 138l94-78 94 78-9 12-85-70-85 70z","#8b95a0")+rb(96,166,68,84,"#fff",2)+ln("M96 166l68 84M164 166l-68 84","#c23b36",5)+rb(114,112,32,28,"#fff",2)
 +[[246,232],[290,232],[268,196]].map(([x,y])=>cb(x,y,23,"#e6b94a")+el(x,y,13,13,"#f3d27a")+cb(x,y,4,"#e6b94a")).join("")
 +cb(500,250,46,"#2b2f36")+cb(500,250,24,"#ffcb2e")+cb(638,268,28,"#2b2f36")+cb(638,268,13,"#ffcb2e")+man({x:528,y:212,s:.72,cap:"#5a86b8",top:"#e0483c",legs:[[34,8,40,38],[30,12,32,42]],arms:[[34,30,66,30],[28,34,58,38]]})+pa("M540 212h126q10 2 10 14v24h-62q-22-8-44 4h-26q-2-30-14-42z","#58a05b")+rb(640,166,8,46,"#59626e",2)+ln("M596 216l-14-22","#2b2f36",5)+cb(500,250,46,"#2b2f36")+cb(500,250,24,"#ffcb2e")
 +man({x:300,y:326,long:1,top:"#7fc4e8",leg:"#4a5a78",down:1,arms:[[42,22,92,36],[-18,40,-22,70]]})+pa("M254 192q46-14 94 0-4 9-47 9t-47-9z","#e6b94a")+pa("M278 188q0-26 23-26t23 26q-22 6-46 0z","#e6b94a")+ln("M279 186q22 7 44 0","#c23b5e",5)
 +pa("M256 330h44l-6 38h-32z","#8b95a0")+el(278,330,22,6,"#f3d27a")+[[408,304],[420,318],[404,330],[434,336],[418,350],[446,352],[430,372],[456,378]].map(([x,y])=>ci(x,y,3.6,"#a06a1e")).join("")
 +hen(470,404,"#fff",-1)+hen(560,420,"#b97646",-1)+hen(640,392,"#fff",-1)+hen(410,430,"#e9bd8c")+hen(730,424,"#fff",-1)},
dining:{vi:"Tranh một bàn tiệc đã bày sẵn",desc:"In a dining room, a long table has been set for a meal. There are plates, glasses, and folded napkins on a white tablecloth. A vase of flowers stands between two candles in the middle of the table. A large lamp hangs from the ceiling, and nobody is in the room.",
 art:()=>room("#f7e9ee","#a9784e")+win(70,70,150,170)+pa("M46 56h36q4 100-10 200H46z","#f28bb1")+pa("M244 56h-36q-4 100 10 200h26z","#f28bb1")+rb(36,48,218,10,"#8d6430",4)
 +rb(570,70,170,120,"#a06a43",4)+rb(582,82,146,96,"#cfe6d2",2)+pa("M582 178l44-52 30 30 26-40 46 62z","#58a05b",1.5)+ci(700,106,10,"#ffcb2e")
 +ln("M400 0v62","#59626e",5)+pa("M340 104q10-44 60-44t60 44z","#ffcb2e")+[360,400,440].map(x=>cb(x,110,8,"#fff3c4")).join("")
 +[190,330,470,610].map(x=>chairB(x,330,"#c08a52")).join("")
 +pa("M96 296h608l34 66H62z","#fff")+pa("M62 362h676v24q-20 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-22 14-42 0-4-6-4-10z","#fbdbe5")+rb(96,392,16,50,"#8d6430",2)+rb(688,392,16,50,"#8d6430",2)
 +[170,280,520,630].map(x=>plate(x,340)+pa(`M${x-12} 338l12-22 12 22z`,"#f28bb1",2)+pa(`M${x+46} 300h20q0 20-7 22v10h-6v-10q-7-2-7-22z`,"#d8eef5",2)+el(x+56,334,9,3,"#d8eef5")).join("")
 +[346,454].map(x=>rb(x-5,268,10,52,"#fff",2)+el(x,322,16,5,"#e6b94a")+pa(`M${x} 246q9 12 0 21-9-9 0-21z`,"#ffb02e",1.5)).join("")
 +pa("M382 280h36l-5 48h-26z","#7fc4c0")+ln("M392 280l-14-30M400 280v-38M408 280l14-30M396 280l-26-14M404 280l26-14","#3f8146",4)+[[378,246,"#f28bb1"],[400,236,"#ffcb2e"],[422,246,"#e0483c"],[368,264,"#7b4fa0"],[432,264,"#f28bb1"]].map(([x,y,c])=>cb(x,y,11,c)+ci(x,y,4,"#fff")).join("")}
});
const add=u=>{u.kho=1;UNITS.push(u);prep(u)},R=s=>s.trim().split("\n").map(l=>l.split("|"));
R(`
pottery|A woman is shaping some clay.|A woman is washing some cups.|A man is opening a window.|A man is painting a vase.|Người phụ nữ đang nặn bình trên bàn xoay: "shaping some clay". Người đàn ông chỉ bưng khay cốc.
pottery|Some vases have been placed on shelves.|A shelf is being repaired.|Some cups are lying on the floor.|A bucket is being filled with water.|Các bình xếp trên kệ: "have been placed on shelves". Cốc ở trên khay, không ở dưới sàn.
vet|A dog is standing on an examination table.|A dog is being washed in a sink.|A man is walking a dog.|A dog is sleeping in a basket.|Con chó đang đứng trên bàn khám. Không ai tắm hay dắt nó đi dạo.
vet|A man has his hand on an animal's back.|A man is feeding an animal.|A woman is taking off her glasses.|They are closing a cabinet.|Người chủ đặt tay lên lưng con chó. Bác sĩ vẫn đang đeo kính.
tailor|A woman is using a sewing machine.|A woman is trying on a dress.|A woman is folding some shirts.|A woman is paying for some cloth.|Cô ấy đang dùng máy may. Chiếc váy ở trên giá trưng bày, không ai mặc thử.
tailor|Some shirts are hanging from a rail.|Some shirts are being ironed.|Some clothes have been packed in a box.|A dress is lying on a table.|Ba chiếc áo treo trên thanh ngang. Váy đang được trưng trên giá đứng.
fence|A man is painting a fence.|A man is climbing a ladder.|A man is planting a tree.|A man is cutting some wood.|Người đàn ông cầm cọ sơn hàng rào. Cái thang nằm trên cỏ, không ai leo.
fence|A woman is carrying a can across the grass.|A woman is petting a cat.|A woman is leaning against a fence.|A woman is mowing the lawn.|Cô ấy xách hộp sơn đi qua bãi cỏ. Con mèo ngồi trên hàng rào, cô không chạm vào nó.
cabin|A flight attendant is pouring a drink.|A flight attendant is closing a bin.|A passenger is boarding an airplane.|A passenger is looking out of a window.|Tiếp viên đang rót đồ uống. Các ngăn hành lý đã đóng sẵn, không ai đang đóng.
cabin|One of the passengers is reading.|The passengers are fastening their seat belts.|A blanket is being folded.|A cart is being pushed down some stairs.|Người đàn ông đang đọc tạp chí. Tấm chăn đang đắp trên người phụ nữ, không ai gấp.
stage|The seats in a theater are unoccupied.|An audience is clapping.|A musician is playing the piano.|Some lights are being installed.|"Unoccupied" nghĩa là không có ai ngồi. Có đàn piano nhưng không có người chơi.
stage|A piano has been placed on a stage.|A curtain is being closed.|A microphone is lying on a chair.|Some people are leaving a theater.|Đàn piano ở trên sân khấu. Màn đang mở sẵn và không có người nào trong tranh.
farm|A woman is feeding some chickens.|A woman is collecting some eggs.|A woman is painting a barn.|A woman is riding a horse.|Cô ấy rải thức ăn cho gà. Không thấy trứng hay ngựa.
farm|A man is seated on a tractor.|A man is repairing a wheel.|A man is loading hay onto a truck.|A man is walking toward a barn.|"Is seated on" nghĩa là đang ngồi trên máy kéo. Rơm nằm cạnh chuồng, không ai bốc.
dining|A table has been set for a meal.|Some food is being served.|A tablecloth is being removed.|Some guests are taking their seats.|Bàn đã bày sẵn đĩa, ly, khăn ăn. Không có người và cũng chưa có món ăn.
dining|There are some flowers in the center of a table.|A lamp is standing on the floor.|A picture is leaning against a wall.|Some candles are being put in a drawer.|Bình hoa ở giữa bàn. Đèn treo từ trần nhà và bức tranh treo trên tường.
`).forEach((a,i)=>add({id:`n1-${i+1}`,part:1,scene:a[0],qs:[{q:"Chọn câu tả đúng bức tranh",o:a.slice(1,5),e:a[5],tag:"Tả tranh"}]}));
R(`
Who has the key to the storage room?|I think Bernard does.|On the second floor.|It's a large room.|Hỏi "ai": Bernard giữ. "room" chỉ lặp lại từ trong câu hỏi.
Who should sign this form?|Your supervisor.|By Friday at noon.|A new sign.|Hỏi "ai": người quản lý của bạn. "sign" (biển) là bẫy từ giống.
Whose car is blocking the gate?|Let me ask around.|It's a blue car.|The gate is locked.|Đáp gián tiếp: để tôi đi hỏi thử, tức là chưa biết của ai.
Who's responsible for updating the calendar?|That changed last week.|A calendar for next year.|Yes, I'm responsible.|Đáp gián tiếp: việc đó vừa đổi người tuần trước. Câu hỏi Who không trả lời bằng Yes.
When does the farmers' market start?|As soon as the road is closed.|Fresh vegetables and fruit.|It's right next to the city park.|"As soon as..." cho biết thời điểm: ngay khi đường được chặn lại.
When will the painters be finished?|They've hardly begun.|I'd like a lighter color.|They're in the living room.|Đáp gián tiếp: họ mới chỉ bắt đầu, nên còn lâu mới xong.
When did you last have your eyes checked?|About two years ago.|At the check-in desk.|They're brown.|Hỏi lần gần nhất: khoảng hai năm trước. "check-in" bẫy từ "checked".
When is the next shuttle to the airport?|You've just missed one.|It leaves from Terminal B.|It's only a short flight.|Đáp gián tiếp: bạn vừa lỡ một chuyến, tức là phải đợi thêm.
Where do we keep the visitors' badges?|In the top drawer.|About fifteen visitors.|You can keep it.|Hỏi nơi cất: ngăn kéo trên cùng. "keep" bị lặp lại với nghĩa khác.
Where did you hear about this apartment?|A friend used to live here.|It has two bedrooms and a balcony.|I can hear you well.|Đáp gián tiếp: bạn tôi từng ở đây, tức là biết qua bạn.
Where's the nearest gas station?|There isn't one for miles.|She's waiting at the train station.|It's quite expensive.|Đáp: nhiều dặm nữa cũng không có. "station" bẫy từ.
Where will the new employees sit?|We're still moving the desks.|There are six of them in total.|They started on Monday.|Đáp gián tiếp: bàn vẫn đang được chuyển, chưa sắp chỗ.
Why is there a line outside the bakery?|They're giving out free samples.|Two loaves of brown bread, please.|It's outside the city.|Hỏi lý do: họ phát bánh thử miễn phí.
Why did the client cancel the order?|She found a better price.|In alphabetical order.|Yes, they did.|Hỏi lý do: tìm được giá tốt hơn. "order" có nghĩa khác là thứ tự.
Why aren't the sprinklers working?|The city turned off the water.|In the garden shed.|He only works on weekends now.|Hỏi lý do: thành phố cắt nước. "works" bẫy từ "working".
Why was the conference held online this year?|To save on travel costs.|About two hundred people.|Hold the line, please.|"To + động từ" nêu mục đích: tiết kiệm chi phí đi lại.
How do I get reimbursed for the train ticket?|Give the receipt to Paula.|Platform six.|It was a comfortable trip.|Hỏi cách làm: đưa hóa đơn cho Paula.
How many pages is the new manual?|It hasn't been printed yet.|The answer is on page nine.|A user manual.|Đáp gián tiếp: chưa in nên chưa biết số trang.
How long is the lunch break?|Usually forty-five minutes.|It starts at a quarter to one.|It broke this morning.|"How long" hỏi khoảng thời gian, không hỏi giờ. "broke" bẫy âm "break".
How did you get here so quickly?|There was no traffic.|Here you are.|It'll be ready by next week.|Đáp gián tiếp: đường không đông xe nên đến nhanh.
How often is this machine cleaned?|After every use.|It's very clean.|With warm water.|Hỏi tần suất: sau mỗi lần dùng. "With warm water" trả lời cho câu hỏi bằng gì.
What's the password for the guest network?|It's written on that card.|Our guests arrive at six.|I work with a large network.|Đáp: ghi trên tấm thẻ kia.
What happened to the plant in the lobby?|Nobody was watering it.|The plant opens at seven.|Take a seat in the lobby.|Đáp gián tiếp: không ai tưới nên cây hỏng. "plant" còn có nghĩa là nhà máy.
What do you recommend for dessert?|The lemon tart is wonderful.|After the main course.|I recommended her for the job.|Hỏi món tráng miệng: bánh tart chanh.
What's the dress code for the ceremony?|Didn't you get the invitation?|She wore a long blue dress.|The code is 4412.|Đáp bằng câu hỏi: bạn chưa nhận thiệp à, tức là trong thiệp có ghi.
Which of the applicants did you like best?|The one from Toronto.|I'd like a coffee.|The application is online.|"Which of the applicants": người đến từ Toronto.
Which entrance should the delivery driver use?|The one behind the building.|At three o'clock.|She drives a white delivery van.|Hỏi lối vào nào: lối phía sau tòa nhà.
Did you get a chance to read my proposal?|I'm halfway through it.|There's a good chance of rain.|They got engaged.|Đáp: tôi đọc được một nửa rồi. "proposal" còn là lời cầu hôn nên có bẫy "engaged".
Has the plumber called back?|Not that I know of.|Put it back, please.|The sink is new.|"Not that I know of" = theo tôi biết thì chưa.
Are the conference rooms on this floor free?|All but one of them.|No, it costs ten dollars.|The floor is wet.|"free" ở đây là còn trống. Bẫy nghĩa "miễn phí" ở câu có giá tiền.
Do we need to bring our own laptops?|They'll be provided.|I need a haircut.|She brought her sister.|Đáp gián tiếp: sẽ có sẵn, tức là không cần mang.
Is it too late to change my order?|The kitchen has already started on it.|No, it's too heavy for me to carry.|I have some small change.|Đáp gián tiếp: bếp đã làm rồi, không đổi được. "change" còn nghĩa là tiền lẻ.
Didn't we already pay this bill?|No, that was last month's.|Bill is on vacation until Monday.|At the cash machine.|Câu hỏi phủ định: chưa, đó là hóa đơn tháng trước. "Bill" còn là tên người.
Could you show me how the scanner works?|Sure, give me two minutes.|He works downstairs.|The show starts at eight.|Nhận lời giúp: được, chờ tôi hai phút.
Would you like me to call you a taxi?|My brother's picking me up.|I called him yesterday.|The tax is already included.|Từ chối gián tiếp: anh tôi đến đón. "tax" bẫy âm "taxi".
Shall we put the sofa by the window?|The sun might damage it.|I'll close the window for you.|It seats three or four people.|Không đồng ý một cách gián tiếp: nắng có thể làm hỏng ghế.
Would you prefer an aisle seat or a window seat?|Whichever is closer to the front.|Yes, I would like that very much.|Please be seated.|Câu lựa chọn: ghế nào gần phía trước hơn. Không trả lời bằng Yes.
Is the package going to Lima or to Santiago?|Check the label.|It's quite heavy.|Yes, it's going well.|Đáp gián tiếp: hãy xem nhãn trên gói hàng.
You're coming to the farewell lunch, aren't you?|I wouldn't miss it.|He came by train.|It was delicious.|"I wouldn't miss it" = nhất định tôi sẽ đến.
The heater in my office keeps turning itself off.|I'll have someone take a look.|Turn left at the next corner.|He's off on Fridays.|Câu trần thuật nêu sự cố, đáp bằng cách xử lý: tôi sẽ cho người xem.
`).forEach((a,i)=>add({id:`n2-${i+1}`,part:2,ask:a[0],qs:[{q:"Chọn câu đáp phù hợp nhất",o:a.slice(1,4),e:a[4],tag:"Hỏi đáp"}]}));
[
{title:"Đặt tiệc ở lớp học làm gốm",script:[
["Owner","Clay Corner Studio, this is Bettina."],
["Caller","Hi. I'd like to book a class for my team at work. There are fourteen of us, and none of us has ever touched clay before."],
["Owner","That's no problem. We have a two-hour class for beginners. But we only have ten wheels, so four people would have to paint cups while the others work, and then you'd switch."],
["Caller","That sounds fun, actually. Can we take our pots home the same day?"],
["Owner","I'm afraid not. They need to dry and then go in the oven. You could pick them up ten days later, or we can ship them to your office for a small fee."],
["Caller","Shipping would be easier. Do you have anything open on the last Friday of the month?"]],
qs:[["What is the caller arranging?",["An activity for coworkers","A birthday party for a child","A sale of handmade cups","A visit to a museum"],"\"I'd like to book a class for my team at work\"."],
["What does the owner say about the studio?",["It has a limited number of wheels","It is closed on Fridays","It accepts only experienced students","It has recently moved"],"\"We only have ten wheels\" mà nhóm có mười bốn người."],
["How will the caller's group most likely receive its pots?",["They will be sent to an office","They will be taken home after class","They will be picked up by the owner","They will be displayed at the studio"],"Người gọi chọn gửi hàng: \"Shipping would be easier\"."]]},
{title:"Con chó không chịu ăn",script:[
["Vet","Good morning, Mr. Alden. What seems to be the trouble with Biscuit?"],
["Owner","He's hardly eaten since Sunday. Normally, he finishes his bowl in thirty seconds."],
["Vet","Let me have a look at his mouth. Ah, there it is. He has a broken tooth on the left side. It must hurt when he chews."],
["Owner","Poor thing. He did find an old bone at the beach on Saturday."],
["Vet","That would explain it. We'll have to take the tooth out. It's a short operation, and he can go home the same afternoon. I have an opening tomorrow at nine."],
["Owner","I start work at eight, but my daughter could bring him in. Should he have breakfast first?"],
["Vet","No, please don't give him anything after ten tonight. Water is fine."]],
qs:[["Why did the man bring his dog to the clinic?",["It has stopped eating normally","It has hurt one of its back legs","It needs a yearly checkup","It ran away from home"],"\"He's hardly eaten since Sunday\"."],
["What most likely caused the problem?",["A hard object the dog chewed","A change in the dog's food","A fall from a table","A fight with another dog"],"Con chó nhặt được cục xương cũ ngoài bãi biển nên gãy răng."],
["What does the vet tell the man to do?",["Avoid feeding the dog tonight","Come back in the evening","Give the dog cold water only","Call his daughter immediately"],"\"Please don't give him anything after ten tonight\"."]]},
{title:"Sửa bộ vest trước đám cưới",script:[
["Tailor","Hello again, Mr. Sorensen. Is something wrong with the suit?"],
["Customer","The jacket is perfect, but I've lost some weight since you measured me. Now the pants are too loose."],
["Tailor","I can take them in at the waist. When do you need them?"],
["Customer","My sister's wedding is this Saturday, and I'm flying out on Thursday night."],
["Tailor","That doesn't leave much time. I'm finishing six dresses for a school play this week. But if you can wait while I put in a few pins, I'll do it myself tomorrow evening."],
["Customer","You're saving my life. How much will it be?"],
["Tailor","It's normally twenty-five dollars, but you bought the suit here, so there's no charge."]],
qs:[["What is the problem?",["Some clothing no longer fits","A jacket has been damaged","A suit has not been delivered","Some measurements were lost"],"Khách sút cân nên quần bị rộng."],
["What will the customer do on Thursday?",["Leave on a trip","Attend a wedding","Watch a school play","Pick up a dress"],"\"I'm flying out on Thursday night\". Đám cưới là thứ Bảy."],
["Why will the customer NOT have to pay?",["He bought the item at the shop","He is a friend of the tailor","The tailor made a mistake","He has to wait too long"],"\"You bought the suit here, so there's no charge\"."]]},
{title:"Ba người chọn màu sơn hàng rào",script:[
["Marisol","The board has approved the money for the fence around the community garden. Now we have to pick a color."],
["Dev","White is the classic choice. It'd look lovely with the flowers."],
["Joyce","For about a month. The school is right next door, and the kids play football against that fence every day."],
["Dev","Good point. We'd be washing it every weekend. What about dark green, then?"],
["Marisol","Green would hide the dirt, and it's what the paint store has on sale this week."],
["Joyce","I'm happy with that. My nephew has a machine that sprays paint. I could ask to borrow it, and we'd be done in one afternoon."],
["Marisol","Please do. I'll write to the volunteers and find out who's free on the twelfth."]],
qs:[["What are the speakers discussing?",["Painting a fence","Planting some flowers","Raising money for a school","Organizing a football game"],"Họ chọn màu sơn cho hàng rào của khu vườn chung."],
["What does Joyce imply when she says, \"For about a month\"?",["A white fence would soon look dirty","The flowers do not bloom for long","The work will take several weeks","A sale is going to end soon"],"Trẻ con đá bóng vào hàng rào mỗi ngày, màu trắng sẽ nhanh bẩn."],
["What will Marisol do?",["Contact some volunteers","Borrow a machine","Go to a paint store","Speak with a school principal"],"\"I'll write to the volunteers\". Mượn máy là việc của Joyce."]]},
{title:"Đổi chỗ ngồi trên máy bay (có bảng)",text:`Flight 482: Seats still available

Seat     Location            Extra charge
9C       aisle, front        $40
14A      window, exit row    $55
22D      aisle, middle       $0
31F      window, back        $0`,script:[
["Agent","Good afternoon. How can I help?"],
["Passenger","I'm on flight 482 to Reykjavik, and I've been given a middle seat. Is there any chance of changing it?"],
["Agent","The flight is nearly full, but there are four seats left. Do you like the window or the aisle?"],
["Passenger","The aisle, please. I have a bad knee, so I need to stand up from time to time."],
["Agent","I have one near the front, but there's a charge for that. The other one is free. It's a bit farther back."],
["Passenger","I don't mind walking a little. I'll save my money for the gift shop. Oh, and could I also get on the plane early?"],
["Agent","Of course. Just show this card to the staff at the gate when they call for passengers who need extra time."]],
qs:[["Why does the passenger want to change seats?",["He needs to get up during the flight","He wants to sit with his family","He would like to see the mountains","He is afraid of flying"],"Ông đau đầu gối nên thỉnh thoảng phải đứng lên."],
["Look at the graphic. Which seat will the passenger most likely be given?",["22D","9C","14A","31F"],"Ghế cạnh lối đi và không mất thêm tiền: 22D."],
["What does the agent give the passenger?",["A card","A gift","A refund","A meal"],"\"Just show this card to the staff at the gate\"."]]},
{title:"Thuê nhà hát cho buổi biểu diễn",script:[
["Manager","Thanks for coming to see the theater, Ms. Adair. As you can see, there are three hundred and twenty seats, and the lights were replaced last spring."],
["Director","It's beautiful. We'd need it for three nights in May. Is the piano included in the rent?"],
["Manager","Yes, but you'd have to pay to have it tuned. It hasn't been played since the winter."],
["Director","That's fine. My real concern is the parking. Many of our regulars are over seventy, and I didn't see any spaces outside."],
["Manager","There's a garage two streets away, but I understand. On weekends, the bank across the road lets our guests use its lot for free."],
["Director","In that case, we'd prefer Friday to Sunday. Could you hold those dates while I talk to my committee?"],
["Manager","I can hold them for one week."]],
qs:[["Where are the speakers?",["In a theater","In a bank","In a music shop","In a parking garage"],"Quản lý đang dẫn khách xem nhà hát."],
["What is Ms. Adair most worried about?",["Parking for the audience","The age of the lights","The number of seats","The sound of the piano"],"\"My real concern is the parking\"."],
["What does Ms. Adair ask the manager to do?",["Reserve some dates","Lower the rent","Tune an instrument","Speak to a committee"],"\"Could you hold those dates...\": giữ chỗ các ngày đó."]]},
{title:"Trứng của nông trại bán cho khách sạn",script:[
["Chef","Hello, Mrs. Tate. It's Lionel from the Harborview Hotel. Our guests love your eggs, and I'd like to double our order from next month."],
["Farmer","Double? That's eighty dozen a week. I'm flattered, but my hens can't work any faster."],
["Chef","I was afraid you'd say that. Is there any way to increase the number?"],
["Farmer","I've ordered two hundred young hens, but they won't start laying until the end of summer. My neighbor raises chickens the same way I do, though. She might be able to cover the difference until then."],
["Chef","As long as the quality is the same, that would be perfect."],
["Farmer","I'd suggest that you try them first. I'll bring you a box of hers along with Thursday's delivery."]],
qs:[["Why is the chef calling?",["To increase an order","To complain about some eggs","To invite the farmer to a hotel","To cancel a delivery"],"\"I'd like to double our order from next month\"."],
["What does the farmer imply when she says, \"my hens can't work any faster\"?",["She cannot supply enough eggs now","Her hens have become sick","She needs to hire more workers","Her prices will go up soon"],"Gà chỉ đẻ được chừng đó, chưa đủ cho đơn gấp đôi."],
["What will the farmer bring on Thursday?",["A sample from another farm","A box of vegetables","Two hundred young hens","A new list of egg prices"],"Bà mang một hộp trứng của người hàng xóm để bếp trưởng thử."]]},
{title:"Chuẩn bị bữa tối tại nhà hàng",script:[
["Supervisor","Everything looks lovely, Nico. The flowers are perfect. But the Whitfield party is sixteen people, isn't it? I count fourteen places."],
["Server","They called an hour ago. Two of them are stuck in Boston because of the snow."],
["Supervisor","I see. Did they say anything about the menu?"],
["Server","Yes, one guest is allergic to shellfish. I've already told the kitchen, and I put a small blue card next to her plate so that nobody forgets."],
["Supervisor","That's a clever idea. We should do that every time. Would you explain it to the rest of the staff at our meeting tomorrow?"],
["Server","I'd be glad to. Should I light the candles now?"],
["Supervisor","Wait until they're at the door. It's still twenty minutes."]],
qs:[["Why has the number of guests changed?",["Some people cannot travel","Some people are ill","A table is too small","A mistake was made on the phone"],"Hai khách kẹt ở Boston vì tuyết."],
["What is the purpose of the blue card?",["To point out a guest's allergy","To show the price of a meal","To mark the seat of the host","To welcome a new employee"],"Thẻ xanh nhắc nhân viên rằng khách dị ứng hải sản có vỏ."],
["What does the supervisor ask Nico to do tomorrow?",["Share an idea with coworkers","Arrive twenty minutes early","Order more flowers","Call the Whitfield family"],"Giải thích cách đặt thẻ cho các nhân viên khác trong buổi họp."]]}
].forEach((t,i)=>add({id:`n3-${i+1}`,part:3,title:t.title,...(t.text?{text:t.text}:{}),script:t.script,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:"Hội thoại"}))}));
[
{title:"Mở đầu lớp làm gốm",s:"Welcome to Clay Corner Studio. I'm Bettina, and I'll be helping you make your very first pot today. Before we begin, please take off any rings or watches. Clay gets everywhere, and it's hard to clean out of jewelry. You'll find a small box for your things under each table. Now, everyone thinks that the secret is in the hands, but it's really in the feet. The pedal controls the speed of the wheel, and most beginners press it much too hard. So for the first ten minutes, we won't use any clay at all. We'll just practice going slowly. After that, I'll show you how to center the clay, and then it's your turn. Don't worry if your first pot falls over. Mine did, too.",
qs:[["What does the speaker ask the listeners to remove?",["Their jewelry","Their shoes","Their coats","Their name tags"],"\"Take off any rings or watches\"."],
["According to the speaker, what mistake do beginners often make?",["Using too much speed","Adding too much water","Choosing the wrong clay","Working for too long"],"Nhấn bàn đạp quá mạnh làm bàn xoay chạy quá nhanh."],
["What will the listeners do first?",["Practice with a pedal","Watch a video","Clean their tables","Paint a pot"],"Mười phút đầu chưa dùng đất sét, chỉ tập nhấn bàn đạp cho chậm."]]},
{title:"Thông báo trước khi máy bay cất cánh",s:"Good evening, ladies and gentlemen. This is your captain, Freya Holm. Welcome aboard our flight to Reykjavik. We're ready to go, but the crew on the ground is still clearing ice from the wings of the two planes ahead of us, so we expect to leave about twenty-five minutes late. The good news is that we have a strong wind behind us tonight, and I'm confident that we'll make up most of that time in the air. While we wait, you may use your phones, but please stay in your seats. Our cabin crew will come around with water shortly. For those of you who are connecting to Oslo, don't worry. I've already spoken to our team in Reykjavik, and that flight will wait for you.",
qs:[["Why will the flight leave late?",["Ice is being removed from some planes","A passenger has not arrived","The crew is waiting for some hot meals","There is a strong wind"],"Đội mặt đất đang dọn băng trên cánh hai máy bay phía trước."],
["What does the captain say about the wind?",["It will help the plane save time","It will make the flight uncomfortable","It has closed the airport","It will become stronger tomorrow"],"Gió thổi từ phía sau nên bay nhanh hơn, bù được thời gian trễ."],
["What are passengers to Oslo told?",["Their next flight will not leave without them","They should collect their bags in Reykjavik first","They have to change their tickets","They will be taken to a hotel"],"\"That flight will wait for you\"."]]},
{title:"Tin nhắn thoại từ phòng khám thú y",s:"Hello, Mr. Alden. This is Dr. Yamada from the animal clinic. I'm calling to let you know that Biscuit's operation went very well. He's awake, and he's already wagged his tail at everyone in the building. You can pick him up any time after three. There are a few things to remember. He should eat only soft food for the next five days, and no toys that he can chew on, please. He'll also be wearing a plastic collar. He won't like it, but please leave it on until I've seen him again next Wednesday. By the way, your daughter left her scarf in our waiting room this morning. It's at the front desk with Biscuit's medicine. If he seems to be in pain tonight, call our emergency number.",
qs:[["What is the main purpose of the message?",["To give news about a pet","To change an appointment","To ask for a payment","To describe a new service"],"Bác sĩ báo ca nhổ răng của con chó đã xong và ổn."],
["What does the speaker say about the collar?",["It should stay on until the next visit","It can be removed at night","It must be bought at the clinic","It is a little too small for the dog"],"\"Please leave it on until I've seen him again next Wednesday\"."],
["What did Mr. Alden's daughter leave at the clinic?",["A piece of clothing","The dog's medicine","A toy","A telephone"],"Cô bé để quên khăn quàng cổ (scarf)."]]},
{title:"Giới thiệu buổi diễn piano (có bảng)",text:`Harbor Theater: Tonight's program

7:30   Welcome
7:40   Songs of the Sea      Lucia Ferrand, piano
8:20   Intermission
8:40   Winter Trains         Oskar Lund, piano
9:20   Meet the artists`,s:"Good evening, and welcome to the Harbor Theater. I'm Celia Adair, and it's my pleasure to open our spring music series. You all have a program in your hands, and I'm sorry to say that it's already out of date. Oskar Lund, who was going to play in the second half, is stuck at the airport in Copenhagen. Fortunately, one of his former students lives just ten minutes from here. Her name is Maren Voss, she's twenty-two years old, and she's agreed to play the same piece. I heard her practice this afternoon, and I promise that you won't be disappointed. During the intermission, coffee and cake will be sold in the lobby. All the money goes toward repairing our roof, so please be hungry.",
qs:[["Look at the graphic. At what time will Maren Voss begin to play?",["8:40","7:30","7:40","8:20"],"Cô thay Oskar Lund ở nửa sau, tiết mục bắt đầu lúc 8:40."],
["What is mentioned about Maren Voss?",["She was taught by Oskar Lund","She has just arrived from Copenhagen","She works in the theater's lobby","She wrote the piece she will play"],"\"One of his former students\"."],
["Why should listeners buy coffee and cake?",["To help pay for a repair","To meet the artists","To win free tickets","To support young musicians"],"Tiền bán được dùng để sửa mái nhà hát."]]},
{title:"Quảng cáo chợ nông sản trực tuyến",s:"When was the last time you ate a tomato that actually tasted like one? At Farm Gate, we work with sixty family farms within a hundred kilometers of the city. You order on our Web site by Tuesday night. The farmers pick your vegetables on Wednesday, and we bring them to your door on Thursday. Nothing sits in a warehouse, and nothing is wrapped in plastic. Because we never know exactly what will be ready, there's a surprise in every box, along with a recipe card that tells you what to do with it. And if you're away for a week, just let us know, and we'll give your box to a local food bank. Try your first box for half price. Use the word \"tomato\" when you check out.",
qs:[["What is being advertised?",["A food delivery service","A cooking school","A restaurant near a farm","A garden supply store"],"Farm Gate giao rau quả từ nông trại đến tận nhà."],
["What is included in every box?",["Cooking instructions","A plastic container","A gift card","A map of the farms"],"\"A recipe card that tells you what to do with it\"."],
["What will happen if a customer is away?",["The food will be given to others","The box will be kept in a warehouse","The customer will get a refund","The delivery will be made on Tuesday"],"Hộp của tuần đó được tặng cho ngân hàng thực phẩm địa phương."]]},
{title:"Hướng dẫn tình nguyện viên sơn hàng rào",s:"Good morning, everybody. It's great to see so many of you on a Saturday. As you know, we're painting the fence around the garden today. We have one spraying machine, which Joyce will use for the long side by the road. The rest of us will do the corners and the gate with brushes. Please start at the top and work your way down, so that you can catch any drops. The paint takes about four hours to dry, and the school football team will be here at five, so we need to be finished by one. I've put water and sandwiches in the shed. One more thing. A bird has built a nest next to the gate, and there are three eggs in it. So let's leave that part until the summer.",
qs:[["Who most likely are the listeners?",["Volunteers","Professional painters","Football players","School teachers"],"Người đến sơn hàng rào cho khu vườn chung vào thứ Bảy là tình nguyện viên."],
["Why does the work have to be finished by one o'clock?",["The paint needs time to dry","Lunch will be served then","A machine must be returned","It is expected to rain"],"Sơn cần bốn tiếng để khô, năm giờ đội bóng đến."],
["Why will part of the fence NOT be painted today?",["To avoid disturbing an animal","To save some paint","To wait for a new gate","To let the children paint it"],"Cạnh cổng có tổ chim với ba quả trứng nên để lại đến mùa hè."]]}
].forEach((t,i)=>add({id:`n4-${i+1}`,part:4,title:t.title,...(t.text?{text:t.text}:{}),script:[["Speaker",t.s]],qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:"Bài nói"}))}));
}
