/* ---------- Luyện đề: thêm tranh Part 1 và câu Part 2. Tranh và câu đều tự làm. Chỉ thêm vào cuối để giữ id ---------- */
const sofaLegs=[[38,4,38,58],[30,10,26,62]],wall=(a,b,y=350)=>bx(0,0,800,y,a)+bx(0,y,800,450-y,b);
const car=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0v-26q2-8 18-10l22-26q4-5 14-5h40q9 0 14 7l18 26q16 3 16 12v22z" fill="${c}"/><path d="M-20-37l15-19h16v19zM18-56h14q5 0 8 5l10 14H18z" fill="#d8eef5"/>${ci(-38,0,15,"#262a30")}${ci(-38,0,6,"#aab0b6")}${ci(40,0,15,"#262a30")}${ci(40,0,6,"#aab0b6")}</g>`;
const chair=(x,y,f=1,c="#8b5a3a")=>`<g transform="translate(${x} ${y}) scale(${f} 1)">${bx(-30,-6,60,11,c,3)}${bx(-30,-84,9,80,c,3)}${bx(-30,-80,18,42,c,4)}${bx(-28,4,8,62,c)}${bx(20,4,8,62,c)}</g>`;
const suitcase=(x,y,c)=>ln(`M${x+12} ${y}v-46h22v46`,"#555",5)+bx(x,y,46,72,c,8)+ln(`M${x+14} ${y+10}v52M${x+32} ${y+10}v52`,"#fff",2)+ci(x+10,y+76,5,"#222")+ci(x+36,y+76,5,"#222");
Object.assign(SCENES,{
kitchen:{vi:"Tranh một nhà bếp",desc:"In a kitchen, a man in a white hat and an apron stands at a stove and stirs a large pot with a wooden spoon. Pans hang on the wall. There are vegetables on the counter.",
 art:()=>wall("#fdeedd","#c9a487")+[90,170,250].map((x,i)=>ln(`M${x} 60v34`,"#444c57",7)+ci(x,122,30-i*4,"#59626e")).join("")+bx(60,54,230,8,"#7a4a31",3)+bx(560,60,170,110,"#fff",4,'stroke="#d9c3ac" stroke-width="5"')+ln("M645 60v110","#d9c3ac",5)
 +man({x:400,y:322,top:"#fff",cap:"#fff",brim:0,arms:[[34,24,82,20],[-20,36,-6,70]]})+bx(380,168,40,30,"#fff",10)+`<path d="M382 252h40v78h-40z" fill="#5a86b8"/>`
 +bx(460,320,300,120,"#8a939c",6)+bx(450,308,320,16,"#5d666f",4)+[495,540,585].map(x=>ci(x,345,9,"#2b2f36")).join("")+bx(478,250,120,60,"#c8503f",8)+bx(462,262,18,12,"#8d3527",4)+bx(596,262,18,12,"#8d3527",4)+ln("M482 214L530 262","#b67f45",8)+ln("M520 236q-10-16 2-30M552 236q-10-16 2-30","#fff",5)
 +ci(660,296,15,"#d9463b")+ci(690,298,13,"#d9463b")+`<path d="M706 306q10-40 44-30q-6 30-44 30z" fill="#4c8f55"/>`},
ladder:{vi:"Tranh một căn phòng đang sửa",desc:"In an empty room, a man in a cap stands on a ladder and paints a wall with a roller. There is a bucket of paint on the floor. A woman with long hair is holding the ladder.",
 art:()=>wall("#f6efe2","#b99a7c",370)+bx(300,0,500,370,"#f9b9cd")+`<path d="M250 0h70v300q-20-30-34 0q-18 26-36-6z" fill="#f9b9cd"/>`
 +ln("M330 420L395 130M470 420L405 130","#d59a3d",10)+ln("M350 340h100M362 285h76M374 230h52M385 178h30","#d59a3d",8)
 +man({x:398,y:228,s:.9,top:"#4a78b0",cap:"#ffcb2e",arms:[[-32,-20,-70,-54],[14,34,4,60]],legs:[[-8,50,-10,58],[14,50,14,58]],face:-1})+ln("M332 108l-24-30","#666",6)+`<g transform="rotate(-35 300 66)">${bx(272,56,56,20,"#fff",8)}</g>`
 +man({x:530,y:318,long:1,top:"#2f7f86",arms:[[-34,20,-96,16],[-26,34,-84,44]],face:-1})+bx(130,376,58,44,"#fff",5,'stroke="#8a8f99" stroke-width="4"')+bx(132,372,54,10,"#f58fb3",4)},
sweep:{vi:"Tranh trước một cửa hàng",desc:"In front of a small shop, a woman with long hair sweeps the sidewalk with a broom. Leaves are on the ground. The shop has a striped awning, and there are flower pots by the door.",
 art:()=>wall("#bfe0ef","#cfc9c0",340)+bx(120,60,520,280,"#f0d3b4")+bx(170,170,180,110,"#d8eef5",4,'stroke="#8b5a3a" stroke-width="8"')+bx(430,160,110,180,"#8b5a3a",4)+ci(525,255,6,"#ffcb2e")+[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${120+i*52} 90h52l${i<5?-6:6} 60h-52z" fill="${i%2?"#fff":"#f28bb1"}"/>`).join("")
 +[575,620].map(x=>bx(x-16,310,32,30,"#d2643a",3)+ci(x,294,17,"#4c8f55")+ci(x-7,286,6,"#ffd95a")+ci(x+8,292,6,"#f28bb1")).join("")
 +man({x:300,y:320,long:1,top:"#7b4fa0",lean:10,arms:[[30,28,58,20],[26,40,52,52]]})+ln("M352 212L402 398","#b67f45",8)+`<path d="M388 390l30-8 20 40h-56z" fill="#e0a526"/>`+[[460,415],[490,402],[520,420],[450,432],[560,410]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="6" transform="rotate(${i*35} ${x} ${y})" fill="${i%2?"#d2643a":"#e0a526"}"/>`).join("")},
harbor:{vi:"Tranh một bến nước",desc:"At a calm harbor, three small boats are tied to a wooden dock. There are no people. Hills and a white lighthouse can be seen in the background.",
 art:()=>bx(0,0,800,220,"#bfe6f5")+ci(110,70,32,"#ffe08a")+`<path d="M0 220q150-110 320-20q160-90 480 20z" fill="#8cb886"/>`+bx(640,80,36,120,"#fff")+bx(640,110,36,20,"#d9463b")+bx(640,156,36,20,"#d9463b")+bx(634,62,48,20,"#59626e",4)+bx(0,215,800,235,"#5fb0d2")+[250,300,420].map((y,i)=>ln(`M${40+i*70} ${y}h70M${520-i*60} ${y+14}h90`,"#9bd3ea",4)).join("")
 +bx(0,372,800,26,"#a5744d")+[60,220,380,540,700].map(x=>bx(x,352,18,90,"#7a5239",4)).join("")
 +[[110,"#d9463b"],[330,"#fff"],[560,"#ffcb2e"]].map(([x,c])=>`<path d="M${x-70} 300h150l-24 44h-104z" fill="${c}"/>`+bx(x-30,296,60,8,"#7a4a31",3)+ln(`M${x+66} 312Q${x+80} 350 ${x+118} 356`,"#54402f",4)).join("")},
market:{vi:"Tranh trong một siêu thị",desc:"In a supermarket, a woman with long hair reaches for a box on a high shelf. A shopping cart with food in it is next to her. Behind her, a man looks at a piece of fruit.",
 art:()=>wall("#eef1ea","#d8d3c8",360)+bx(40,60,440,290,"#b9c4cb",4)+[0,1,2].map(r=>bx(48,140+r*94,424,9,"#7e8b94")+[...Array(9)].map((_,i)=>r==0&&i==7?"":bx(58+i*46,92+r*94+(i%3)*5,32,48-(i%3)*5,["#f28bb1","#5a86b8","#ffcb2e","#4c8f55","#d2643a"][(i+r*2)%5],3)).join("")).join("")
 +man({x:350,y:322,long:1,top:"#e0672a",arms:[[26,-30,46,-84],[-16,36,-14,68]]})+bx(384,132,30,40,"#7b4fa0",3)
 +ln("M150 262h22l24 100h120l16-78H178","#59626e",8)+bx(196,262,40,40,"#cc8338",4)+bx(240,250,30,52,"#fff",4)+ci(290,284,18,"#4c8f55")+ci(208,392,13,"#2b2f36")+ci(302,392,13,"#2b2f36")
 +bx(540,300,240,90,"#8b5a3a",5)+[565,600,635,670,705,740].map((x,i)=>ci(x,294,17,i%2?"#d9463b":"#f0a02e")).join("")+man({x:660,y:290,top:"#2f7f86",skin:SK2,arms:[[-28,20,-44,-16],[20,34,30,64]],legs:[],face:-1})+ci(612,186,13,"#d9463b")+bx(540,300,240,90,"#a5744d",5)},
garden:{vi:"Tranh một khu vườn",desc:"In a garden, a man in a straw hat waters flowers with a watering can. A woman kneels on the grass and plants a small tree. A white house stands behind them.",
 art:()=>bx(0,0,800,260,"#bfe6f5")+ci(80,60,30,"#ffd95a")+bx(0,250,800,200,"#9ccc84")+bx(480,120,240,150,"#fff")+`<path d="M455 124L600 40l145 84z" fill="#d2643a"/>`+bx(580,190,44,80,"#8b5a3a")+bx(510,160,44,40,"#a9d3ea",2)+bx(650,160,44,40,"#a9d3ea",2)+tree(400,265,.8)
 +man({x:210,y:312,top:"#4a78b0",cap:"#f0cd7c",arms:[[30,34,68,42],[-18,34,-10,66]]})+ln("M178 188h64","#f0cd7c",9)+`<path d="M262 262h48v44h-48z" fill="#4c8f55"/>`+ln("M308 276l34-14","#4c8f55",8)+ln("M346 266l8 34M354 264l16 34M338 268l0 34","#4a9fd0",3)
 +[330,365,400,435].map((x,i)=>ln(`M${x} 390v-46`,"#4c8f55",5)+flo2(x,336,["#f28bb1","#ffd95a","#fff","#d9463b"][i])).join("")
 +man({x:610,y:366,s:.95,long:1,top:"#7b4fa0",lean:-20,arms:[[-26,34,-50,58],[-14,40,-36,66]],legs:[[-26,20,8,42],[-14,24,22,44]],face:-1})+ln("M536 410v-64","#7a5239",7)+ci(536,328,24,"#4c8f55")},
library:{vi:"Tranh một phòng đọc",desc:"In a library, a man and a woman sit across from each other at a long table and read books. Tall bookshelves stand behind them. A lamp is on the table.",
 art:()=>wall("#efe1cd","#a5744d",360)+[30,290,550].map(x=>bx(x,30,220,290,"#7a4a31",4)+[0,1,2].map(r=>bx(x+12,44+r*92,196,80,"#5b3521")+[...Array(11)].map((_,i)=>bx(x+16+i*17,58+r*92+(i*7%16),14,66-(i*7%16),["#d2643a","#2f7f86","#e0a526","#f28bb1","#4a78b0"][(i+r)%5],1)).join("")).join("")).join("")
 +man({x:230,y:320,top:"#2f7f86",arms:[[30,32,72,30],[24,38,66,38]],legs:[]})+man({x:570,y:320,long:1,hair:"#8a4b25",top:"#f28bb1",arms:[[-30,32,-72,30],[-24,38,-66,38]],legs:[],face:-1})
 +[[300,1],[500,-1]].map(([x,f])=>`<path d="M${x} 290l-34-10v-30l34 10 34-10v30z" fill="#fff" stroke="#8a8f99" stroke-width="3"/>`).join("")
 +bx(130,316,540,20,"#8b5a3a",5)+bx(160,336,16,90,"#6f452b")+bx(624,336,16,90,"#6f452b")+bx(395,250,10,66,"#3c3036")+`<path d="M368 252l14-38h36l14 38z" fill="#4c8f55"/>`+bx(378,310,44,8,"#3c3036",3)},
airport:{vi:"Tranh trong một sân bay",desc:"At an airport check-in counter, three travelers stand in line with their suitcases. An employee sits behind the counter. Through the window, an airplane is parked outside.",
 art:()=>wall("#e3ebf0","#c4ccd2",350)+bx(40,40,420,170,"#bfe6f5",6,'stroke="#fff" stroke-width="10"')+`<path d="M110 150q10-22 60-22h190q36 4 44 22q-8 16-44 16H170q-50 0-60-16z" fill="#fff"/><path d="M362 130l30-46h20l-12 52z" fill="#f28bb1"/><path d="M220 152h70l-60 40h-24z" fill="#aab4bc"/>`+[190,216,242,268,294,320].map(x=>ci(x,143,5,"#5a86b8")).join("")+ln("M250 40v170","#fff",7)
 +bx(560,40,200,44,"#2f3a56",5)+ln("M580 62h120","#ffcb2e",7)
 +man({x:680,y:310,top:"#2f3a56",long:1,arms:[[-28,30,-52,42],[24,34,30,60]],legs:[],face:-1})+bx(560,280,220,130,"#5a86b8",5)+bx(550,268,240,16,"#3c5a86",4)
 +man({x:480,y:315,top:"#e0a526",arms:[[30,24,66,30],[-20,36,-26,70]]})+suitcase(416,338,"#d9463b")+man({x:310,y:315,long:1,top:"#2f7f86",skin:SK2,arms:[[20,36,16,68],[-20,36,-32,68]]})+suitcase(246,338,"#7b4fa0")+man({x:140,y:315,top:"#d2643a",arms:[[26,30,40,0],[-20,36,-32,68]]})+suitcase(76,338,"#4c8f55")},
diner:{vi:"Tranh trong một nhà hàng",desc:"In a restaurant with no customers, two tables are covered with white cloths and set with plates, glasses and flowers. Empty chairs are placed around the tables. Pictures hang on the wall.",
 art:()=>wall("#f7dfe0","#9a6b52",330)+bx(130,60,120,90,"#fff",3,'stroke="#8b5a3a" stroke-width="9"')+`<path d="M138 142l36-46 26 28 18-18 26 36z" fill="#4c8f55"/>`+bx(540,60,120,90,"#fff",3,'stroke="#8b5a3a" stroke-width="9"')+ci(600,105,26,"#ffcb2e")+ln("M400 0v60","#3c3036",4)+`<path d="M360 96q40-70 80 0z" fill="#d9463b"/>`+ci(400,100,10,"#ffe08a")
 +[210,590].map(x=>chair(x-140,350)+chair(x+140,350,-1)+`<path d="M${x-100} 290h200l12 84h-224z" fill="#fff" stroke="#e3cfd7" stroke-width="3"/>`+[x-55,x+55].map(p=>`<ellipse cx="${p}" cy="302" rx="28" ry="8" fill="#d8eef5" stroke="#8fb4cc" stroke-width="3"/>`).join("")+[x-18,x+18].map(p=>`<path d="M${p-8} 262h16l-4 22h-8z" fill="#bfe0ef"/>`+ln(`M${p} 284v14M${p-7} 299h14`,"#9cc4d8",3)).join("")+bx(x-6,264,12,32,"#5a86b8",3)+ci(x-6,254,8,"#f28bb1")+ci(x+7,252,8,"#d9463b")).join("")},
shake:{vi:"Tranh ở một văn phòng",desc:"In an office lobby, two men in suits shake hands. A woman with long hair stands behind them and holds a folder. There is a sofa and a tall plant in the lobby.",
 art:()=>wall("#e6edf2","#b8a596",360)+bx(60,50,190,170,"#bfe6f5",4,'stroke="#fff" stroke-width="10"')+ln("M155 50v170","#fff",7)+bx(560,270,210,90,"#d2643a",16)+bx(550,240,230,60,"#c0552d",18)+bx(60,330,44,50,"#7a4a31",4)+`<path d="M82 332q-50-60-40-140q40 50 40 140q0-90 40-130q12 80-40 130z" fill="#4c8f55"/>`
 +man({x:480,y:300,s:.95,long:1,top:"#7b4fa0",arms:[[-24,34,14,30],[22,34,-4,38]]})+bx(462,226,46,36,"#ffcb2e",3)
 +man({x:300,y:320,top:"#2f3a56",arms:[[34,26,76,18],[-20,36,-16,70]]})+man({x:452,y:322,top:"#59626e",leg:"#59626e",skin:SK2,arms:[[-34,26,-76,16],[20,36,16,70]],face:-1})+[300,452].map(x=>`<path d="M${x-9} 232h18l-9 46z" fill="#fff"/>`+ln(`M${x} 240v26`,"#d9463b",5)).join("")},
truck:{vi:"Tranh một chiếc xe tải",desc:"Two workers in caps load cardboard boxes into the back of a white truck. One man lifts a box toward the truck. Several boxes are stacked on the ground.",
 art:()=>bx(0,0,800,300,"#cfe3ec")+bx(0,0,260,300,"#b9a08c")+[40,120].map(x=>bx(x,60,52,60,"#8d7663")).join("")+bx(0,300,800,150,"#a9adb0")
 +bx(400,90,290,240,"#fff",6,'stroke="#8a8f99" stroke-width="5"')+bx(410,110,90,206,"#4a4f57")+box(420,256,70,60)+box(426,206,58,50)+`<path d="M690 170h60l34 70v90h-94z" fill="#f28bb1"/><path d="M704 184h40l24 52h-64z" fill="#d8eef5"/>`+[470,640,740].map(x=>ci(x,336,27,"#262a30")+ci(x,336,11,"#aab0b6")).join("")
 +man({x:320,y:318,top:"#e0672a",cap:"#ffcb2e",arms:[[34,12,74,-6],[30,26,70,22]]})+box(376,206,66,58)
 +man({x:160,y:330,top:"#2f7f86",cap:"#ffcb2e",skin:SK2,lean:22,arms:[[8,50,-26,78],[14,50,-14,84]],face:-1})+box(60,352,76,62)+box(66,298,64,54)+box(140,372,70,50)},
street:{vi:"Tranh một con phố",desc:"Four cars are parked in a row along the side of a quiet street lined with trees and buildings. A traffic light stands at the corner. There are no people on the sidewalk.",
 art:()=>bx(0,0,800,260,"#bfe6f5")+[[0,60,150,"#e8b4a0"],[155,100,130,"#d6c2e8"],[290,40,170,"#f0d3b4"],[465,90,140,"#b9d6c2"],[610,50,190,"#e9c6d0"]].map(([x,y,w,c])=>bx(x,y,w,230-y+40,c)+[0,1,2].map(r=>[0,1,2].map(k=>bx(x+18+k*(w/3-4),y+22+r*50,20,28,"#fff7d6",2)).join("")).join("")).join("")
 +bx(0,262,800,50,"#d9d3ca")+bx(0,308,800,8,"#f1ede6")+bx(0,316,800,134,"#6d7880")+[40,220,400,580,740].map(x=>bx(x,424,90,8,"#fff")).join("")+[70,300,530].map(x=>tree(x,300,.75)).join("")
 +[["#d9463b",100],["#fff",285],["#ffcb2e",470],["#4a78b0",655]].map(([c,x])=>car(x,372,c,1.05)).join("")+bx(752,120,8,190,"#3c3036")+bx(740,90,32,84,"#2b2f36",6)+ci(756,106,9,"#d9463b")+ci(756,131,9,"#7a6a2a")+ci(756,156,9,"#2f5a38")},
artist:{vi:"Tranh một phòng vẽ",desc:"In a studio, a woman with long hair stands in front of an easel and paints a picture of a mountain. She holds a brush in one hand and a palette in the other. A cat sleeps on a stool.",
 art:()=>wall("#fbeee6","#c79f7d",365)+bx(560,40,180,170,"#bfe6f5",4,'stroke="#fff" stroke-width="10"')+ln("M650 40v170M560 125h180","#fff",6)+[[60,60,"#5a86b8"],[60,170,"#4c8f55"]].map(([x,y,c])=>bx(x,y,90,80,"#fff",2,'stroke="#8b5a3a" stroke-width="6"')+ci(x+45,y+42,22,c)).join("")
 +ln("M400 110L350 425M400 110L470 425M400 110L410 400","#8b5a3a",9)+bx(330,110,150,180,"#fff",2,'stroke="#d9c3ac" stroke-width="4"')+`<path d="M340 270l44-80 26 40 20-26 40 66z" fill="#7b4fa0"/>`+ci(445,150,14,"#ffcb2e")+bx(326,288,160,10,"#8b5a3a",2)
 +man({x:250,y:320,long:1,top:"#2f7f86",arms:[[34,6,84,-16],[14,36,-6,52]]})+ln("M330 226l24-14","#7a4a31",5)+`<ellipse cx="240" cy="300" rx="34" ry="18" fill="#e0b98a"/>`+ci(222,298,6,"#d9463b")+ci(238,292,6,"#ffcb2e")+ci(256,298,6,"#4a78b0")
 +bx(590,330,110,14,"#8b5a3a",4)+ln("M606 344l-10 80M684 344l10 80","#8b5a3a",9)+`<ellipse cx="648" cy="312" rx="44" ry="20" fill="#e0a526"/>`+ci(612,306,16,"#e0a526")+`<path d="M600 296l2-16 12 10zM616 290l12-10 2 16z" fill="#e0a526"/>`+ln("M604 308h7M614 308h7","#54402f",2.5)+ln("M690 314q18-4 6-20","#e0a526",8)},
music:{vi:"Tranh ngoài trời buổi tối",desc:"On a small outdoor stage, a man sits on a stool and plays the guitar in front of a microphone. Three people sit on the grass and watch him. String lights hang above the stage.",
 art:()=>bx(0,0,800,300,"#6f6bab")+bx(0,290,800,160,"#5f9a63")+ln("M0 60Q200 130 400 60T800 60","#3c3036",3)+[50,120,200,280,350,450,530,600,680,750].map((x,i)=>ci(x,[80,95,100,92,76,48,34,32,38,52][i]+8,7,"#ffe08a")).join("")
 +bx(420,310,360,50,"#8b5a3a",5)+bx(420,302,360,12,"#a5744d",4)+tree(60,300,1)
 +bx(570,250,60,10,"#3c3036",4)+ln("M580 258l-8 46M620 258l8 46","#3c3036",7)+man({x:600,y:246,s:.9,top:"#d9463b",skin:SK2,arms:[[-30,34,-4,54],[28,30,62,14]],legs:[[-34,8,-34,56],[-20,14,-12,58]],face:-1})+`<g transform="rotate(-18 606 214)"><ellipse cx="588" cy="222" rx="27" ry="22" fill="#e0a05a"/><ellipse cx="618" cy="220" rx="20" ry="17" fill="#e0a05a"/>${ci(602,221,8,"#5b3521")}${bx(630,214,66,9,"#5b3521",2)}</g>`+ln("M520 302V160l24-14","#2b2f36",5)+ci(546,144,9,"#2b2f36")
 +[[130,"#f28bb1",1],[230,"#ffcb2e",0],[330,"#5a86b8",1]].map(([x,c,l],i)=>man({x,y:398,s:.9,top:c,long:l,hair:["#2c2024","#8a4b25","#6b3a1f"][i],arms:[[20,36,40,56],[-20,36,-30,64]],legs:[[34,-8,54,22],[40,4,66,24]]})).join("")}
});
function flo2(x,y,c){return[0,72,144,216,288].map(a=>ci((x+9*Math.sin(a*Math.PI/180)).toFixed(1),(y-9*Math.cos(a*Math.PI/180)).toFixed(1),7,c)).join("")+ci(x,y,5,"#8b5a3a")}
[["kitchen",["A man is stirring food in a pot.","A man is washing some dishes.","Pans are being put into a box.","A man is taking off his hat."],"Đầu bếp cầm thìa khuấy nồi. Chảo treo sẵn trên tường, không ai cất vào hộp."],
["ladder",["A man is painting a wall.","A man is hanging a picture.","A woman is climbing the ladder.","The ladder is lying on the floor."],"Người đàn ông đứng trên thang lăn sơn. Người phụ nữ chỉ giữ thang, không trèo."],
["sweep",["A woman is sweeping the sidewalk.","A woman is entering a shop.","Some flowers are being planted.","A sign is being painted."],"sweep = quét. Chậu hoa có trong tranh nhưng không ai đang trồng hoa."],
["harbor",["Some boats are tied to a dock.","People are getting into a boat.","A boat is passing under a bridge.","Some boats are being repaired."],"\"are tied to\" tả trạng thái: thuyền được buộc vào bến. Tranh không có người nên các câu có người hoặc \"being\" đều sai."],
["market",["A shopper is reaching for an item on a shelf.","A shopper is paying at a counter.","A cart is being pushed outside.","The shelves are being cleaned."],"reach for = với lấy. Xe đẩy đứng yên bên cạnh, không ai đẩy."],
["garden",["A man is watering some flowers.","A man is cutting the grass.","A woman is picking some fruit.","They are painting the house."],"water ở đây là động từ: tưới. Người phụ nữ đang trồng cây, không hái quả."],
["library",["They are sitting across from each other.","They are putting books on a shelf.","They are standing next to a window.","One of them is turning off a lamp."],"across from each other = đối diện nhau. Kệ sách ở phía sau nhưng không ai đang xếp sách."],
["airport",["Some travelers are waiting in line.","Some travelers are boarding an airplane.","Suitcases are being opened.","The counter is closed."],"wait in line = xếp hàng. Máy bay có trong tranh nhưng chưa ai lên."],
["diner",["The tables have been set.","The tables are being moved.","Customers are ordering a meal.","A waiter is pouring some water."],"\"have been set\" = đã được dọn sẵn. Tranh không có người nên câu có người đều sai."],
["shake",["Two men are shaking hands.","Two men are sitting on a sofa.","A woman is watering a plant.","They are putting on their jackets."],"shake hands = bắt tay. Họ đã mặc áo vest sẵn (wearing), không phải đang mặc vào (putting on)."],
["truck",["Boxes are being loaded into a truck.","A truck is being washed.","A man is driving through a gate.","All of the boxes are open."],"\"are being loaded\" = đang được chất lên. Người đàn ông đang nâng thùng hàng về phía xe."],
["street",["Some cars are parked in a row.","Some cars are stopped on a bridge.","People are crossing the street.","A tree is being cut down."],"in a row = thành một hàng. Đường không có người đi bộ."],
["artist",["A woman is painting a picture.","A woman is hanging up a picture.","A woman is feeding a cat.","A window is being opened."],"Người phụ nữ cầm cọ vẽ trước giá vẽ. Mèo có trong tranh nhưng đang ngủ."],
["music",["A man is playing a musical instrument.","A man is packing up his guitar.","The audience is leaving the stage.","Some lights are being taken down."],"Đáp án hay gọi chung: guitar thành \"a musical instrument\"."]
].forEach(([s,o,e],i)=>{const u={id:`p1-${i+7}`,part:1,scene:s,qs:[{q:"Chọn câu tả đúng bức tranh",o,e,tag:"Tả tranh"}]};UNITS.push(u);prep(u)});

const P2B=`
Where should I put these flowers?|On the table by the entrance.|They smell wonderful.|About five dollars.|Hỏi "Where" cần nơi chốn. Hai câu kia chỉ liên quan đến hoa.
Where did you buy that coat?|At a shop near my office.|Last winter.|It's too cold.|"Where" hỏi nơi mua. "Last winter" đáp cho "When".
Where can I find the restroom?|Down the hall, on your left.|Yes, I need some rest.|It's cleaned every day.|Hỏi đường đi. "rest" bẫy âm "restroom".
When will the new menu be ready?|By the end of the week.|The soup is very good.|Yes, I've read it.|"When" cần thời gian. "read" bẫy âm "ready".
When did Ms. Park leave?|Just a few minutes ago.|To the train station.|She'll live in Seoul.|"When" + did cần mốc quá khứ. "live" bẫy âm "leave".
When is the rent due?|On the first of every month.|The apartment upstairs.|Nine hundred dollars.|"due" = đến hạn nên cần ngày. Số tiền đáp cho "How much".
Who left this umbrella here?|Maybe it's Carlos's.|Because it's raining.|Turn left at the corner.|"Who" cần người. "left" bẫy: rẽ trái và để quên.
Who should I talk to about my schedule?|Try the shift manager.|It's a tight schedule.|At nine thirty.|"Who" cần người: shift manager = quản lý ca.
Who's going to pick up the clients?|Haven't they canceled?|A blue pickup truck.|At the airport hotel.|Đáp bằng câu hỏi ngược: chẳng phải họ hủy rồi sao? "pickup" bẫy âm.
What time does the pharmacy open?|There's a sign on the door.|Yes, it's open.|The medicine is on the shelf.|Trả lời gián tiếp: xem biển trên cửa. Câu hỏi Wh- không đáp Yes/No.
What did you think of the speaker?|He was easy to follow.|I'll speak louder.|About two hundred people.|"What ... think of" hỏi ý kiến. easy to follow = dễ hiểu.
What's wrong with the elevator?|It keeps stopping between floors.|On the third floor.|No, take the right one.|Hỏi sự cố. "right" là bẫy trái nghĩa với "wrong".
What color should we paint the lobby?|Something light, I think.|A famous painting.|Next to the lobby.|Hỏi màu: "Something light" = màu gì đó nhạt.
What are you having for lunch?|Probably just a salad.|At half past twelve.|We had a long meeting.|Hỏi món ăn. "At half past twelve" đáp cho "When".
Which bus goes to the stadium?|Number eleven does.|It was a great game.|Every fifteen minutes.|"Which bus" cần một chuyến cụ thể.
Which of these photos do you prefer?|The one with the bridge.|I'll take a photo of you.|Yes, I prefer it.|"Which" thường đáp bằng "The one...".
Why is the office so quiet today?|Most people are at a conference.|It's quite far.|On the quiet street.|"Why" cần lý do. "quite" bẫy âm "quiet".
Why did you change your phone number?|I was getting too many sales calls.|Yes, last month.|You can keep the change.|"Why" cần lý do. "change" ở câu cuối là tiền thừa.
Why hasn't the package arrived?|The address was wrong.|It's a nice package.|She arrived early.|Lý do gói hàng chưa đến: sai địa chỉ.
How do I turn on this projector?|Press the green button.|It's my turn.|A new project.|"How do I" hỏi cách làm. "project" bẫy âm "projector".
How far is the hotel from here?|It's a ten-minute walk.|For three nights.|Two hundred rooms.|"How far" có thể đáp bằng thời gian đi.
How was your trip to the coast?|It rained the whole time.|By car.|It costs too much.|"How was" hỏi cảm nhận. "costs" bẫy âm "coast".
How many chairs will we need?|That depends on who replies.|He's the chairperson.|They're made of wood.|Trả lời gián tiếp: còn tùy ai nhận lời.
How long does the tour take?|Around ninety minutes.|Take a jacket.|Forty people.|"How long" hỏi thời lượng.
Do you have this shirt in a larger size?|Let me look in the back.|It's a large company.|I washed my shirt.|Câu hỏi Yes/No đáp gián tiếp: để tôi xem trong kho.
Did you remember to lock the door?|Yes, I checked it twice.|It's two o'clock.|The key is new.|Xác nhận bằng Yes và thông tin thêm. "o'clock" bẫy âm "lock".
Are you coming to Leo's farewell party?|I wouldn't miss it.|It was fairly good.|He's coming from Leeds.|"I wouldn't miss it" = nhất định đến. "fairly" bẫy âm "farewell".
Is there a bank around here?|There's one across from the park.|I'll thank her for you.|Yes, around noon.|"one" thay cho "a bank". "Yes, around noon" có Yes nhưng sai nghĩa.
Has anyone fed the fish?|I did it this morning.|I'd like the fish, please.|It's a federal holiday.|Hỏi đã cho cá ăn chưa. "federal" bẫy âm "fed", câu còn lại là gọi món cá.
Will the store be open on the holiday?|Only until noon.|I bought it there.|A two-week holiday.|Đáp gián tiếp: có mở, nhưng chỉ đến trưa.
Can you drive me to the station tomorrow?|What time is your train?|The driver's license.|The station was crowded.|Hỏi lại giờ tàu là cách nhận lời tự nhiên.
Would you mind closing the window?|Not at all.|It's close to my house.|Yes, a new window.|"Would you mind" đồng ý thì đáp "Not at all". "close" bẫy nghĩa: gần.
Could I borrow your calculator?|Sorry, I'm using it right now.|I calculated the total.|You can borrow money.|Lời từ chối lịch sự kèm lý do.
Let's order some food for the meeting.|Good idea. How about sandwiches?|It's in alphabetical order.|The meeting room is upstairs.|Lời rủ "Let's..." đáp bằng đồng ý. "order" câu hai là thứ tự.
Would you rather sit inside or on the terrace?|It's a lovely day, so outside.|Yes, I'd like to.|I sat there yesterday.|Câu hỏi lựa chọn không đáp Yes/No. "outside" = trên sân hiên.
Is the interview on Monday or Tuesday?|It's been moved to Wednesday.|Yes, it is.|I viewed the house.|Không chọn cái nào mà đưa thông tin mới: đã dời sang thứ Tư.
This soup is a little salty, isn't it?|I think it's fine.|A bowl and a spoon.|It's sold out.|Câu hỏi đuôi xin ý kiến. "sold" bẫy âm "salty".
You ordered the business cards, didn't you?|They'll be here on Thursday.|I pay by card.|It's a busy street.|Đáp gián tiếp: thứ Năm sẽ có, nghĩa là đã đặt.
The printer is out of paper again.|There's more in the cabinet.|I read it in the newspaper.|Go out and turn right.|Câu trần thuật nêu vấn đề: chỉ chỗ lấy giấy.
I can't find my access card.|Did you check your coat pocket?|Success takes time.|A birthday card.|Đáp hợp lý là gợi ý tìm chỗ khác. "Success" bẫy âm "access".`;
rowsOf(P2B).forEach((a,i)=>{const u={id:`p2-${i+21}`,part:2,ask:a[0],qs:[{q:"Chọn câu đáp phù hợp nhất",o:a.slice(1,4),e:a[4],tag:"Hỏi đáp"}]};UNITS.push(u);prep(u)});
