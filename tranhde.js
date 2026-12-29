/* ---------- Sáu tranh Part 1 cho đề 200 câu số 8, 9, 10. Tất cả tự vẽ ---------- */
{
const pa=(d,f,w=2.5)=>`<path d="${d}" fill="${f}" ${st(w)}/>`,rb=(x,y,w,h,f,r=4)=>bx(x,y,w,h,f,r,st()),el=(x,y,a,b,f,t="")=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${st()} ${t}/>`,cb=(x,y,r,f)=>el(x,y,r,r,f);
const tx=(x,y,t,z=24,f="#4a3440")=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="700" font-family="Arial,sans-serif" fill="${f}" text-anchor="middle">${t}</text>`;
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 14q-22-2-16-20 6-14 22-10 8-24 34-18 20 4 22 20 24-6 28 12 0 16-18 16z" fill="#fff"/></g>`;
const g=(x,y,s,b,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
const towel=(x,y,c)=>rb(x,y,62,13,c,5)+ln(`M${x+46} ${y+2}v9`,"#fff",3);
const sprout=(x,y,c="#58a05b")=>pa(`M${x} ${y}q-14-2-13-15 13 0 13 15 1-15 13-17 1 15-13 17z`,c,2);
const potS=(x,y,s,f)=>g(x,y,s,(f?ln("M0 -20v-26M-10 -20l-6-18M10 -20l6-18","#4f8f55",4)+[[0,-52],[-17,-42],[17,-42]].map(([a,b])=>[0,72,144,216,288].map(k=>`<circle cx="${a+7*Math.cos(k*.01745)}" cy="${b+7*Math.sin(k*.01745)}" r="5.5" fill="${f}" ${st(1.2)}/>`).join("")+ci(a,b,4,"#ffcb2e")).join(""):pa("M0 -18q-30-8-28-42 24 8 28 42 2-40 28-46 4 38-28 46z","#58a05b"))+pa("M-19 -22h38l-6 28h-26z","#d2643a")+rb(-22,-27,44,9,"#e07c50",2));
Object.assign(SCENES,{
pool:{vi:"Tranh một hồ bơi ngoài trời",desc:"At an outdoor swimming pool, a lifeguard in a red shirt and a cap sits on a high chair and holds a whistle. A swimmer in a white cap moves along a lane between two ropes. A woman stands at the edge of the pool with a towel over her arm. A life ring hangs on a fence, and three towels are stacked on a bench.",
 art:()=>bx(0,0,800,190,"#cdeaf7")+cb(700,54,30,"#ffe08a")+cloud(400,56)+cloud(560,86,.7)+bx(0,150,800,60,"#a9d3a0")+[...Array(21)].map((_,i)=>rb(i*40-6,112,12,82,"#fff",3)).join("")+rb(-6,128,812,9,"#fff",2)+rb(-6,166,812,9,"#fff",2)
 +cb(486,150,27,"#e0483c")+[0,90,180,270].map(r=>g(486,150,1,pa("M-9 -27h18l-4 14h-10z","#fff",1.5),r)).join("")+cb(486,150,13,"#a9d3a0")
 +bx(0,206,800,244,"#ecd9bd")+pa("M190 286H800V450H120z","#5fb8d6")+pa("M190 286H800v10H186z","#bfe9f5",2)
 +ln("M206 340q18-7 36 0t36 0M330 420q18-7 36 0t36 0M690 322q18-7 36 0t36 0M560 432q18-7 36 0t36 0M700 410q18-7 36 0t36 0","#bfe9f5",4)
 +[332,398].map(y=>[...Array(22)].map((_,i)=>{const x=(y==332?178:152)+i*32;return x<800?bx(x,y-5,24,10,["#e0483c","#fff"][i%2],5,st(1.5)):""}).join("")).join("")
 +pa("M414 376q-34-24-74-16-10 6 0 12 40-2 60 14z","#f0b48e")+cb(436,366,19,"#f0b48e")+pa("M417 362q2-22 22-20 20 2 18 22-20-8-40-2z","#fff")+pa("M452 372q30-34 58-14 4 8-6 10-22-8-38 14z","#f0b48e")+ln("M440 364h12","#2b2f36",6)+ln("M320 372q-14-10-28 0M516 378q14-8 26 2M424 392q30 8 56-2","#fff",5)
 +ln("M96 196l-26 196M168 196l26 196M84 290h98M78 336h110","#fff",11)+ln("M96 196l-26 196M168 196l26 196M84 290h98M78 336h110","#8b929a",3)+rb(82,232,104,14,"#e9bd8c",4)+rb(82,160,14,78,"#e9bd8c",4)
 +man({x:122,y:226,top:"#e0483c",leg:"#f6c9a4",cap:"#e0483c",shoe:"#5a86b8",legs:[[38,4,38,58],[28,10,26,62]],arms:[[24,44,50,58],[-14,40,-2,66]]})+rb(172,196,18,11,"#ffcb2e",4)
 +rb(566,250,166,12,"#a06a43",3)+ln("M584 262v26M714 262v26","#6f452b",8)+towel(600,236,"#f28bb1")+towel(600,223,"#ffcb2e")+towel(600,210,"#7b4fa0")
 +man({x:318,y:170,s:.94,long:1,hair:"#8a4b25",top:"#2f7f86",skirt:"#ffcb2e",shoe:"#c23b5e",arms:[[24,36,52,42],[-14,40,-12,74]]})+pa("M352 138h30l4 62h-36z","#fff")+ln("M352 186h34M351 192h35","#5a86b8",3)},
checkout:{vi:"Tranh quầy tính tiền siêu thị",desc:"In a supermarket, a cashier in a green apron holds a carton of milk over a scanner. A customer in a blue sweater stands on the other side of the counter and holds an open wallet. Bread, apples, and a bottle are on the conveyor belt. An empty shopping basket is on the floor, and a paper bag stands at the end of the counter.",
 art:()=>bx(0,0,800,350,"#eef6ea")+bx(0,350,800,100,"#cfd6db")+bx(0,344,800,9,"#fff")
 +[[24,[["#e0483c",5],["#ffcb2e",4]]],[560,[["#5a86b8",5],["#f28bb1",4]]]].map(([x,r])=>rb(x,60,216,200,"#fff",4)+[126,192].map((y,k)=>rb(x+6,y,204,8,"#a06a43",2)+[...Array(6)].map((_,i)=>k?cb(x+26+i*33,y-17,14,i%2?r[1][0]:"#58a05b")+bx(x+16+i*33,y-23,20,12,"#fff",2):rb(x+14+i*33,y-42,24,42,i%2?r[0][0]:"#e9bd8c",3)+bx(x+18+i*33,y-28,16,14,"#fff",2)).join("")).join("")+[...Array(5)].map((_,i)=>rb(x+12+i*39,214,32,44,i%2?"#7b4fa0":"#f2a65a",3)).join("")).join("")
 +ln("M400 0v34","#59626e",5)+rb(352,34,96,58,"#c23b5e",8)+tx(400,77,"2",42,"#fff")
 +man({x:300,y:306,bun:1,top:"#fff",hair:"#2c2024",apron:"#58a05b",legs:[],arms:[[34,30,70,18],[-16,38,12,64]]})
 +pa("M356 246v-34l12-12h12l12 12v34z","#fff")+rb(356,226,36,12,"#5a86b8",1)+ln("M368 200h12","#e0483c",5)
 +rb(120,318,560,30,"#59626e",6)+rb(130,348,540,76,"#dfe4e8",4)+ln("M264 352v68M400 352v68M536 352v68","#aab4bc",4)+rb(344,314,64,10,"#2b2f36",3)+ln("M352 319h48","#e0483c",3)
 +rb(196,264,54,54,"#8b95a0",5)+rb(202,270,42,28,"#bfe6f5",3)+[0,1,2].map(i=>cb(209+i*14,308,4,"#fff")).join("")
 +pa("M444 316q-8-26 22-28h56q28 2 22 28z","#d99a55")+ln("M466 292l8 14M488 290l8 14M510 290l8 14","#8d5a2b",3)+[[572,303],[598,303],[585,284]].map(([x,y])=>cb(x,y,14,"#e0483c")+ln(`M${x} ${y-13}l4-8`,"#4f8f55",4)).join("")+pa("M626 316v-44q0-8 6-12v-18h14v18q6 4 6 12v44z","#58a05b")+rb(626,280,26,20,"#fff",1)
 +pa("M134 318v-70h54v70z","#d9a566")+pa("M134 248l7-7 7 7 7-7 7 7 7-7 7 7 7-7 5 7","#e9bd8c",2)
 +man({x:716,y:314,top:"#5a86b8",hair:"#8a4b25",glasses:1,face:-1,arms:[[-24,34,-54,30],[-10,40,-40,44]]})+pa("M646 262h34v20h-34z","#7a3f2c")+pa("M646 262l4-15h34l-4 15z","#a2603f")+rb(654,240,24,12,"#a5d6a0",1)
 +pa("M556 398h92l-10 40h-72z","#e0483c")+ln("M572 402l4 32M590 402l2 32M608 402l-1 32M628 402l-4 32M562 416h80","#a92b43",3)+ln("M566 398q36-46 72 0","#2b2f36",6)},
roof:{vi:"Tranh sửa mái nhà",desc:"Two workers in yellow helmets repair the roof of a house. One of them kneels on the roof and uses a hammer. The other one climbs a ladder that leans against the house and carries a tile. Some tiles are stacked near the chimney, and a truck is parked beside the house.",
 art:()=>bx(0,0,800,340,"#cfeaf7")+cloud(120,70)+cloud(690,56,.8)+bx(0,330,800,120,"#a3cf8c")+pa("M0 392h800v40H0z","#b9bfc5",2)
 +rb(250,226,400,170,"#fff3df",3)+rb(420,286,74,110,"#2f7f86",3)+cb(482,344,5,"#ffcb2e")+[300,556].map(x=>rb(x,270,68,62,"#bfe6f5",3)+ln(`M${x+34} 270v62M${x} 301h68`,"#fff",5)).join("")
 +rb(548,58,46,92,"#b5533c",2)+ln("M548 82h46M548 106h46M548 130h46M571 58v24M560 82v24M582 106v24","#8a3a28",2.5)+rb(542,50,58,12,"#8b929a",2)
 +pa("M210 236L300 122H600L690 236z","#c8553d")+[150,178,206].map((y,k)=>ln(`M${278-k*22} ${y}H${622+k*22}`,"#9c3b27",3)).join("")+[...Array(11)].map((_,i)=>ln(`M${310+i*28} 124v26M${296+i*32} 150v28M${276+i*36} 178v28`,"#9c3b27",2.5)).join("")
 +pa("M372 150h64v56h-64z","#8d6430")+ln("M372 164h64M372 178h64M372 192h64","#6b4a22",3)
 +[0,1,2,3].map(i=>rb(604-i%2*4,204-i*11,50,11,"#e07c50",2)).join("")
 +man({x:470,y:168,top:"#ff8c42",helmet:1,cap:"#ffcb2e",vest:"",face:-1,down:1,legs:[[-22,14,8,26],[-10,20,24,28]],arms:[[-34,24,-58,38],[-10,44,-40,60]]})+g(406,122,1,ln("M6 6L-6 30","#a06a43",7)+rb(-16,26,24,13,"#59626e",3),20)
 +ln("M176 418L256 178M214 428L292 186","#a06a43",9)+[0,1,2,3,4,5,6].map(i=>ln(`M${188+i*11} ${388-i*33}l38 8`,"#c98a54",6)).join("")
 +man({x:196,y:290,top:"#2f7f86",helmet:1,cap:"#ffcb2e",skin:"#a8694a",legs:[[26,30,24,72],[10,52,8,100]],arms:[[30,34,54,20],[-20,40,-44,30]]})+rb(130,228,42,26,"#e07c50",2)
 +rb(676,302,40,72,"#5a86b8",6)+pa("M716 322h38l26 26v26h-64z","#5a86b8")+pa("M724 328h26l18 20h-44z","#d8eef5",2)+rb(662,350,14,24,"#5a86b8",2)+[694,756].map(x=>cb(x,380,17,"#2b2f36")+cb(x,380,7,"#c9ced4")).join("")},
carwash:{vi:"Tranh rửa xe trước nhà",desc:"In front of a house, a man in a yellow shirt washes the hood of a green car with a sponge. A woman in boots sprays the back wheel with a hose. A bucket full of foam is on the ground, and a towel hangs over a fence. The windows of the car are closed.",
 art:()=>bx(0,0,800,250,"#cfeaf7")+cb(90,58,30,"#ffe08a")+cloud(250,60)+rb(480,70,320,190,"#fdeedd",2)+pa("M460 80L640 -10H800V80z","#7b4fa0")+rb(520,118,86,140,"#e9bd8c",3)+cb(592,192,5,"#6f452b")+rb(650,120,110,76,"#bfe6f5",3)+ln("M705 120v76M650 158h110","#fff",6)
 +bx(0,240,800,40,"#a3cf8c")+[...Array(11)].map((_,i)=>rb(14+i*40,176,24,82,"#fff",3)).join("")+rb(4,194,446,10,"#fff",2)+rb(4,230,446,10,"#fff",2)+pa("M96 190h66v52q-33 8-66 0z","#f28bb1")+ln("M96 230h66M96 222h66","#fff",4)
 +bx(0,276,800,174,"#d5d9dd")+pa("M180 440q220-34 430-4-40 18-210 18t-220-14z","#a9c9dc",0)
 +g(396,372,2.35,`<path d="M-72 2v-28q2-9 20-11l20-25q5-6 15-6h36q10 0 15 7l18 25q18 3 18 14v24z" fill="#58a05b" ${st(1.4)}/><path d="M-22-38l14-18h14v18zM12-56h16q5 0 8 5l9 13H12z" fill="#d8eef5" ${st(1.2)}/>${ln("M9 -58V-2M-24 -36V-4M46 -36q4 16 0 32",OL,1.2)}${ln("M-16 -28h9M18 -28h9",OL,2)}<ellipse cx="66" cy="-22" rx="4" ry="5" fill="#fff3a8" ${st(1.2)}/><rect x="-72" y="-26" width="6" height="10" rx="2" fill="#e0483c" ${st(1.2)}/>${bx(-74,-6,148,6,"#8b929a",3)}${[-42,42].map(w=>`<circle cx="${w}" cy="1" r="15" fill="#2b2f36" ${st(1.2)}/><circle cx="${w}" cy="1" r="7" fill="#c9ced4"/>${ln(`M${w-6} 1h12M${w} -5v12`,"#7b828a",1.4)}`).join("")}`)
 +[[508,276,13],[526,270,16],[546,276,12],[534,288,11]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#bcd3e0" stroke-width="2"/>`).join("")
 +man({x:634,y:304,top:"#ffcb2e",hair:"#6b3a1f",beard:1,face:-1,down:1,lean:-12,arms:[[-34,28,-66,46],[-12,42,-22,74]]})+rb(536,258,32,18,"#f2a65a",6)
 +man({x:148,y:308,long:1,top:"#5a86b8",leg:"#4a5a74",shoe:"#e0483c",arms:[[26,36,56,44],[-10,42,30,58]]})+ln("M206 274l16 4","#59626e",12)+ln("M226 280q26 14 42 58M228 278q34 14 56 48M224 284q18 18 26 60","#7fc7e8",4)+ln("M200 276q-30 30-60 100 -30 60-100 40","#2f7f86",8)
 +rb(640,392,64,50,"#5a86b8",4)+[[650,390,13],[670,384,16],[692,390,13]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#bcd3e0" stroke-width="2"/>`).join("")},
greenhouse:{vi:"Tranh một nhà kính trồng cây",desc:"In a greenhouse, a woman in an apron waters young plants on a long table with a watering can. A man with a beard carries a wooden box of flowers. Two flower baskets hang from the ceiling. A wheelbarrow full of soil stands on the floor, and empty pots are stacked under the table.",
 art:()=>bx(0,0,800,350,"#e2f4ee")+bx(0,350,800,100,"#d9c7ae")+pa("M0 90L400 -30L800 90V60L400 -60L0 60z","#fff",0)+[...Array(9)].map((_,i)=>ln(`M${i*100} 90V350`,"#fff",8)).join("")+ln("M0 90L400 -22L800 90M0 210H800M0 92H800M200 34V92M600 34V92M400 -20V92","#fff",8)+pa("M0 350v-70q60-30 120 0 70-40 150 4 80-46 170 0 90-40 160 2 100-46 200-6v70z","#b7dbb0",0)
 +[250,520].map((x,i)=>ln(`M${x} 60v44M${x} 104l-34 30M${x} 104l34 30`,"#8d6430",3)+pa(`M${x-40} 134h80q-4 34-40 36-36-2-40-36z`,"#a06a43")+[[-32,130],[-12,120],[12,120],[32,130],[0,136],[-22,144],[24,146]].map(([a,b],k)=>cb(x+a,b,11,i?["#ffcb2e","#fff"][k%2]:["#f28bb1","#7b4fa0"][k%2])).join("")).join("")
 +man({x:250,y:314,bun:1,top:"#f28bb1",hair:"#8a4b25",apron:"#4a78b0",down:1,arms:[[34,32,66,14],[-12,42,40,34]]})
 +pa("M302 226h46v44h-46z","#e0a526")+pa("M348 236l36-14 5 7-41 28z","#e0a526")+ln("M306 226q20-26 40 0","#a5771a",6)+ln("M390 232l-3 22M396 232v24M402 230l4 24","#7fc7e8",3.5)
 +rb(344,318,300,16,"#a06a43",3)+ln("M362 334v84M626 334v84M362 388h264","#8d5a2b",9)+[358,452,546].map(x=>rb(x,302,86,16,"#59626e",3)+[0,1,2,3].map(i=>sprout(x+14+i*20,302)).join("")).join("")
 +[0,1,2].map(i=>pa(`M${430-i*2} ${384-i*11}h${44+i*4}l-6-24h-${32+i*4}z`,"#d2643a",2)).join("")+[0,1].map(i=>pa(`M${520-i*2} ${384-i*11}h${44+i*4}l-6-24h-${32+i*4}z`,"#e07c50",2)).join("")
 +man({x:716,y:314,top:"#58a05b",hair:"#4a2f28",beard:1,face:-1,arms:[[-26,42,-60,36],[-6,44,-30,48]]})+potS(658,254,.62,"#f28bb1")+potS(684,254,.62,"#ffcb2e")+pa("M632 252h78l-6 34h-66z","#c98a54")+ln("M636 268h70","#8d5a2b",3)
 +pa("M34 352h128l-22 48H66z","#2f7f86")+pa("M44 352q20-30 54-26 34-6 56 26z","#6b4a35")+ln("M150 366l66 22M66 400l-8 34M134 400l10 34","#59626e",7)+cb(54,424,17,"#2b2f36")+cb(54,424,6,"#c9ced4")+ln("M98 326l24-62","#a06a43",7)+pa("M116 268l8-24 14 6-6 24z","#aab4bc")},
ferry:{vi:"Tranh boong tàu phà",desc:"On the deck of a ferry, a man in a hat leans on the railing and takes a photo of an island. A woman with a red scarf points at a seagull. A backpack has been left on a long bench. A life ring is attached to a white wall, and there is a lighthouse on the island.",
 art:()=>bx(0,0,800,210,"#cfeaf7")+cloud(430,52)+cloud(250,86,.7)+bx(0,196,800,120,"#5fb0cf")+ln("M60 226q16-7 32 0t32 0M300 244q16-7 32 0t32 0M470 232q16-7 32 0t32 0M180 270q16-7 32 0t32 0M560 262q16-7 32 0t32 0","#bfe9f5",4)
 +pa("M30 200q30-42 80-44 34-26 74 2 46 4 66 42z","#8dbd80")+pa("M128 158l6-76h22l6 76z","#fff")+pa("M131 128l2-22h24l2 22z","#e0483c",2)+rb(130,66,30,17,"#ffe08a",2)+pa("M126 66l19-16 19 16z","#e0483c")
 +pa("M330 98q16-16 30-2 14-14 30 0-16-4-28 10-14-12-32-8z","#fff",2)+ci(361,102,3,"#f3a33a")
 +rb(610,0,190,330,"#fdfdfd",0)+rb(640,60,120,70,"#bfe6f5",10)+cb(700,200,38,"#e0483c")+[45,135,225,315].map(r=>g(700,200,1,pa("M-12 -38h24l-6 19h-12z","#fff",1.5),r)).join("")+cb(700,200,18,"#fdfdfd")
 +bx(0,316,800,134,"#d9b48a")+[...Array(5)].map((_,i)=>ln(`M0 ${338+i*24}h800`,"#c39a6d",3)).join("")
 +ln("M0 236H610M0 276H610M0 314H610",OL,11)+ln("M0 236H610M0 276H610M0 314H610","#fff",7)+[20,120,220,320,420,520,604].map(x=>ln(`M${x} 230v98`,OL,12)+ln(`M${x} 230v98`,"#fff",8)).join("")
 +man({x:210,y:326,s:.98,top:"#5a86b8",cap:"#d9c08a",hair:"#6b3a1f",face:-1,lean:-10,arms:[[-30,20,-30,-14],[-34,30,-46,-8]]})+rb(140,218,38,24,"#2b2f36",4)+cb(146,230,7,"#8fb9d6")
 +man({x:430,y:328,s:.98,long:1,top:"#e0a526",hair:"#2c2024",skirt:"#7b4fa0",face:-1,arms:[[-28,10,-52,-34],[-12,40,14,70]]})+pa("M412 236q18 12 36 0l2 12q-10 8-14 8l6 38h-14l-2-36q-12-2-16-10z","#e0483c")
 +rb(560,356,220,14,"#a06a43",3)+rb(560,322,220,12,"#a06a43",3)+ln("M580 334v66M760 334v66M580 370v36M760 370v36","#59626e",8)+pa("M622 356v-44q0-24 26-24t26 24v44z","#58a05b")+rb(630,326,36,22,"#4a8a4e",5)+ln("M638 290q10-16 20 0","#2f5d4a",5)}
});
}
