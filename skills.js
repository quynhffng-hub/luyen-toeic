// Tranh vẽ, đề Nói & Viết, bài học ngữ pháp, lộ trình. Id cố định: đừng đổi, chỉ thêm mới.

/* ---------- Tranh (SVG 800×450) ---------- */
const SKIN="#e3a987", SK2="#a86b4a";
const ln=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bx=(x,y,w,h,f,r=0,o="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const ci=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
// Người: (x,y) là hông; arms/legs là các điểm gập tính từ vai/hông
function man({x,y,s=1,top="#f28bb1",leg="#2f3a56",skin=SKIN,hair="#2c2024",long=0,arms=[],legs=[[0,55,0,108],[14,55,16,108]],cap="",brim=1,lean=0,face=1}){
  const L=l=>ln(`M0 0L${l[0]} ${l[1]}L${l[2]} ${l[3]}l${10*face} 2`,leg,19), A=a=>ln(`M${lean} -78L${a[0]+lean} ${a[1]-78}L${a[2]+lean} ${a[3]-78}`,top,15)+ci(a[2]+lean,a[3]-78,8.5,skin);
  return `<g transform="translate(${x} ${y}) scale(${s})">${long?`<path d="M${lean-22} -128q-10 45 2 58h40q12-13 2-58z" fill="${hair}"/>`:""}${arms[1]?A(arms[1]):""}${legs.map(L).join("")}${ln(`M0 -4L${lean} -72`,top,38)}${ln(`M${lean} -92v-10`,skin,14)}${ci(lean,-122,22,skin)}<path d="M${lean-23} -120a23 23 0 0 1 46 0q-10-13-23-13t-23 13z" fill="${cap||hair}"/>${cap&&brim?ln(`M${lean+12*face} -124h${22*face}`,cap,6):""}${arms[0]?A(arms[0]):""}</g>`;
}
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${bx(-9,-70,18,70,"#7a5239")}${ci(-28,-95,38,"#4c8f55")}${ci(28,-98,40,"#4c8f55")}${ci(0,-130,44,"#5fa566")}</g>`;
const box=(x,y,w,h)=>bx(x,y,w,h,"#cf9a5f")+bx(x+w/2-5,y,10,h,"#b67f45");
const svg=(b,t)=>`<svg viewBox="0 0 800 450" role="img" aria-label="${t}" style="display:block;width:100%;height:auto;border-radius:12px">${b}</svg>`;
const SCENES={
meeting:{vi:"Tranh một cuộc họp",desc:"In a meeting room, a woman with long hair stands on the left and points at a bar chart on a whiteboard. Two people, a man and a woman, sit at a table facing her. There is an open laptop and a cup on the table.",
 art:()=>bx(0,0,800,360,"#f3e3d3")+bx(0,360,800,90,"#c9a487")+bx(70,50,330,200,"#fff",6,'stroke="#8a8f99" stroke-width="7"')+[60,95,75,130].map((h,i)=>bx(110+i*58,225-h,36,h,i==3?"#f28bb1":"#5a86b8")).join("")+ln("M100 227h245","#555",4)
 +bx(560,60,170,150,"#a9d3ea",4,'stroke="#fff" stroke-width="10"')+ln("M645 60v150","#fff",7)
 +man({x:430,y:300,long:1,top:"#2f7f86",arms:[[-38,-4,-84,-28],[20,34,18,68]],face:-1})
 +man({x:600,y:335,top:"#e0a526",legs:[],arms:[[-26,34,-60,42]],skin:SK2})+man({x:712,y:335,top:"#7b4fa0",long:1,hair:"#8a4b25",legs:[],arms:[[-24,34,-54,44]]})
 +bx(480,322,310,20,"#8b5a3a",5)+bx(500,342,14,90,"#6f452b")+bx(760,342,14,90,"#6f452b")+`<path d="M540 320h-58l-12-42h58z" fill="#40464f"/>`+bx(482,316,72,7,"#717985",3)+bx(664,300,20,22,"#fff",3)+ln("M684 305q10 5 0 11","#fff",4)},
cafe:{vi:"Tranh một quán cà phê",desc:"In a café, a barista in an apron and a cap stands behind the counter and hands a cup to a customer with long hair. The customer has a bag on her shoulder. There are pastries in a glass display case. A menu board hangs on the wall and lamps hang from the ceiling.",
 art:()=>bx(0,0,800,370,"#e9c9a8")+bx(0,370,800,80,"#94644a")+bx(60,40,250,120,"#30463c",6,'stroke="#8b5a3a" stroke-width="9"')+[65,90,115,138].map((y,i)=>ln(`M85 ${y}h${[120,90,110,80][i]}M250 ${y}h30`,"#f5efdf",5)).join("")
 +[400,540,680].map(x=>ln(`M${x} 0v55`,"#3c3036",4)+`<path d="M${x-30} 85q30-52 60 0z" fill="#f28bb1"/>`+ci(x,88,9,"#ffe08a")).join("")
 +man({x:350,y:280,top:"#fff",cap:"#30463c",arms:[[36,26,88,4],[-20,34,10,60]],legs:[]})+`<path d="M331 218h38v70h-38z" fill="#30463c"/>`
 +bx(40,280,420,120,"#7a4a31",4)+bx(30,266,440,18,"#5b3521",4)+bx(70,188,200,80,"#cfe6ea",6,'opacity=".75" stroke="#fff" stroke-width="5"')+[105,150,195,240].map(x=>`<ellipse cx="${x}" cy="252" rx="19" ry="11" fill="#cc8338"/>`).join("")+[125,170,215].map(x=>ci(x,217,11,"#a65a2e")).join("")+ln("M75 229h190","#fff",3)
 +man({x:560,y:310,long:1,hair:"#6b3a1f",top:"#4a78b0",arms:[[-36,20,-92,-2],[14,36,10,66]],face:-1})+ln("M548 235L590 300","#8b2b45",5)+bx(570,295,46,42,"#8b2b45",7)+bx(448,186,24,32,"#fff",3)+bx(446,182,28,7,"#7a4a31",3)},
warehouse:{vi:"Tranh một nhà kho",desc:"In a warehouse, a man in a yellow cap pushes a cart loaded with three cardboard boxes. On the right, a woman with long hair writes on a clipboard. Behind them, tall shelves are filled with boxes.",
 art:()=>bx(0,0,800,350,"#cdd4d6")+bx(0,350,800,100,"#9aa3a5")+[40,300,560].map(x=>[70,170,270].map((y,r)=>bx(x,y+58,210,10,"#d2502d")+box(x+14,y+8+r%2*8,54,50-r%2*8)+box(x+78,y,56,58)+box(x+146,y+16,50,42)).join("")+bx(x-4,40,10,310,"#3c5a86")+bx(x+204,40,10,310,"#3c5a86")).join("")
 +man({x:220,y:320,top:"#e0672a",cap:"#ffcb2e",lean:12,arms:[[30,26,72,22],[26,32,68,26]],legs:[[-14,52,-34,104],[22,50,26,106]]})
 +ln("M304 262L318 400H480","#444c57",9)+ci(342,418,14,"#2b2f36")+ci(456,418,14,"#2b2f36")+box(328,316,72,78)+box(404,328,70,66)+box(350,250,88,66)
 +man({x:640,y:318,long:1,top:"#2f7f86",skin:SK2,arms:[[-26,28,-44,8],[-8,38,-48,34]],face:-1})+`<g transform="rotate(-12 590 252)">${bx(570,226,34,48,"#7a4a31",3)}${bx(574,232,26,38,"#fff")}</g>`},
busstop:{vi:"Tranh một trạm xe buýt",desc:"At a bus stop on a rainy day, a woman with long hair holds an open pink umbrella. A man sits on a bench under a shelter and reads a newspaper. A yellow bus is approaching on the wet street.",
 art:()=>bx(0,0,800,330,"#b5c4cd")+[[0,120,130],[130,70,110],[240,140,120],[620,90,180]].map(([x,y,w],i)=>bx(x,y,w,330-y,["#8d9eab","#7e909e","#93a4b0","#8596a4"][i])+[0,1,2,3].map(r=>[0,1,2].map(c=>bx(x+16+c*(w/3-3),y+20+r*42,16,22,"#e8e2b4")).join("")).join("")).join("")
 +bx(0,300,800,60,"#6d7880")+bx(0,360,800,90,"#c1bcb4")+bx(0,354,800,9,"#e3dfd8")
 +bx(20,185,250,145,"#f2b71f",16)+bx(36,203,150,52,"#d8eef5",5)+ln("M86 203v52M136 203v52","#f2b71f",7)+bx(205,203,52,75,"#d8eef5",5)+bx(20,275,170,9,"#f28bb1")+[75,215].map(x=>ci(x,332,23,"#262a30")+ci(x,332,9,"#aab0b6")).join("")+ci(262,300,7,"#fff7c9")
 +bx(500,125,270,14,"#3a5865",5)+bx(512,139,9,270,"#3a5865")+bx(750,139,9,270,"#3a5865")+bx(521,150,229,175,"#dcebf0",0,'opacity=".5"')
 +bx(585,352,150,12,"#8b5a3a",4)+bx(600,364,9,48,"#5b3521")+bx(712,364,9,48,"#5b3521")
 +man({x:665,y:345,top:"#33465e",leg:"#5a4a42",arms:[[-30,30,-44,8],[-6,38,-50,20]],legs:[[-42,4,-44,62],[-32,8,-32,66]],face:-1})+`<path d="M588 240l26 8 26-8v48l-26 8-26-8z" fill="#fff" stroke="#8a8f99" stroke-width="3"/>`+ln("M596 256l14 4M596 268l14 4M620 260l14-4M620 272l14-4","#777",3)
 +man({x:390,y:320,long:1,top:"#2f7f86",arms:[[22,30,14,-14],[-16,36,-14,68]]})+ln("M405 262V148","#3c3036",5)+`<path d="M310 160q95-120 190 0q-24-14-47 0q-24-14-48 0q-24-14-48 0q-23-14-47 0z" fill="#f28bb1"/>`
 +[...Array(34)].map((_,i)=>{const x=(i*97)%790,y=(i*61)%330;return ln(`M${x} ${y}l-5 18`,"#eef6fa",2)}).join("")},
park:{vi:"Tranh một công viên",desc:"In a park, a woman wearing a helmet rides a bicycle along a path. A man sits on a bench with a brown dog beside him. There are trees and a pond in the background, and the weather is sunny.",
 art:()=>bx(0,0,800,230,"#a8daf0")+ci(700,65,36,"#ffd95a")+`<path d="M0 200q200-70 420 0t380-10v260H0z" fill="#8cc474"/><ellipse cx="560" cy="238" rx="150" ry="22" fill="#5fb0d2"/><path d="M0 385q400-60 800-10v52q-400-46-800 14z" fill="#e6cf9f"/>`+tree(90,275,1.15)+tree(330,235,.8)+tree(745,270,1.1)
 +bx(515,290,190,11,"#8b5a3a",4)+bx(515,318,190,12,"#8b5a3a",4)+bx(530,300,9,68,"#5b3521")+bx(682,300,9,68,"#5b3521")
 +man({x:590,y:314,top:"#e0a526",skin:SK2,arms:[[30,34,66,38],[-18,36,8,52]],legs:[[38,4,38,58],[30,10,26,62]]})
 +`<ellipse cx="672" cy="340" rx="19" ry="28" fill="#8a5530"/>${ci(680,304,16,"#8a5530")}<path d="M668 296l-8 22 12-4z" fill="#5f3719"/><ellipse cx="694" cy="309" rx="10" ry="6" fill="#8a5530"/>`+ci(684,301,2.5,"#1c1115")+ln("M662 366h24","#8a5530",9)
 +[190,340].map(x=>`<circle cx="${x}" cy="378" r="42" fill="none" stroke="#2b2f36" stroke-width="7"/>`).join("")+ln("M190 378L235 308H315L340 378M235 308L262 378H190M262 378L315 308M315 308l-6-26h22","#f28bb1",7)+ln("M222 302h26","#2b2f36",9)
 +man({x:236,y:298,long:1,top:"#7b4fa0",cap:"#fff",brim:0,lean:26,arms:[[24,28,62,56]],legs:[[34,30,26,84],[38,18,38,66]]})},
desk:{vi:"Tranh một bàn làm việc",desc:"In an office, a man in a blue shirt sits at a desk and talks on the phone while typing on a keyboard with his other hand. There is a computer monitor, a lamp and a potted plant on the desk. A clock hangs on the wall and binders are lined up on a shelf.",
 art:()=>bx(0,0,800,370,"#dfe5e2")+bx(0,370,800,80,"#a98a72")+bx(480,120,250,10,"#7a4a31")+["#f28bb1","#2f7f86","#e0a526","#3c5a86","#f28bb1","#7b4fa0"].map((c,i)=>bx(500+i*34,52,28,68,c,3)+bx(506+i*34,66,16,18,"#fff")).join("")
 +ci(130,95,44,"#fff")+`<circle cx="130" cy="95" r="44" fill="none" stroke="#3c3036" stroke-width="7"/>`+ln("M130 95V68M130 95l20 10","#3c3036",5)
 +bx(205,190,75,130,"#3c4250",16)+bx(236,320,12,65,"#3c4250")+ln("M205 400l37-18 37 18","#3c4250",9)
 +man({x:262,y:322,top:"#4a78b0",arms:[[34,32,104,50],[32,18,16,-36]],legs:[[58,4,58,82],[46,8,44,84]]})+`<g transform="rotate(12 282 200)">${bx(276,184,11,34,"#1c1115",4)}</g>`
 +bx(330,300,400,16,"#8b5a3a",4)+bx(690,316,16,104,"#6f452b")+bx(440,316,14,104,"#6f452b")+bx(345,291,75,9,"#40464f",3)
 +bx(450,175,16,110,"#2b2f36",5)+`<path d="M440 180l-12 3v88l12 3z" fill="#7fb4d8"/>`+bx(462,250,28,40,"#40464f")+bx(436,288,78,12,"#40464f",4)
 +bx(642,262,46,38,"#d2643a",4)+`<path d="M665 262q-44-20-38-62q32 12 38 62q2-60 24-80q24 40-24 80q30-34 50-26q-6 30-50 26z" fill="#4c8f55"/>`
 +ln("M575 298h44M597 298L575 235L612 205","#3c3036",7)+`<path d="M600 190l38 28-32 18z" fill="#ffcb2e"/>`}
};
const scene=k=>svg(SCENES[k].art(),SCENES[k].vi);

/* ---------- Linh vật: cừu kẹo bông "Bông" (vẽ riêng cho app) ---------- */
// mood: hi (chào), yay (vui), oops (tiếc)
const lamb=(mood="hi",w=150)=>{
  const c="#8a4a63",eye={hi:ci(82,96,5.5,c)+ci(118,96,5.5,c)+ci(84,94,1.8,"#fff")+ci(120,94,1.8,"#fff"),yay:ln("M75 98q7-10 14 0M111 98q7-10 14 0",c,4),oops:ln("M76 93q6 6 13 4M124 93q-6 6-13 4",c,4)}[mood];
  return `<svg viewBox="0 0 200 200" width="${w}" height="${w}" role="img" aria-label="Cừu Bông">
  <ellipse cx="100" cy="190" rx="54" ry="6" fill="#f3a9c3" opacity=".45"/>${bx(76,164,15,25,"#e9b8a0",7)}${bx(109,164,15,25,"#e9b8a0",7)}
  ${[[66,142,22],[134,142,22],[82,160,20],[118,160,20],[100,140,34]].map(a=>ci(...a,"#ffdbe7")).join("")}
  <ellipse cx="46" cy="92" rx="21" ry="10" transform="rotate(24 46 92)" fill="#f6cdb8"/><ellipse cx="154" cy="92" rx="21" ry="10" transform="rotate(-24 154 92)" fill="#f6cdb8"/>
  <ellipse cx="100" cy="96" rx="45" ry="39" fill="#fff1e4"/>
  ${[[64,66,18],[82,50,20],[104,44,21],[126,52,19],[138,68,16],[100,62,20]].map(a=>ci(...a,"#ffc6da")).join("")}${ln("M92 48q10-9 16 1t-8 10",'#f7a3c0',4)}
  ${ci(70,110,8,"#ffb7c9")}${ci(130,110,8,"#ffb7c9")}${eye}<path d="M95 105h10l-5 6z" fill="#d9809d"/>${ln(mood=="oops"?"M93 119q7-6 14 0":"M91 114q5 6 9 0q4 6 9 0",c,3)}
  ${mood=="yay"?ln("M62 144L36 120M138 144L164 120","#ffdbe7",15)+ci(35,119,8,"#e9b8a0")+ci(165,119,8,"#e9b8a0")+`<path d="M24 60l4 9 10 1-8 6 3 10-9-5-9 5 3-10-8-6 10-1zM176 50l4 9 10 1-8 6 3 10-9-5-9 5 3-10-8-6 10-1z" fill="#ffe08a"/>`:`<g transform="rotate(18 156 140)">${bx(150,104,13,58,"#ffe08a",2)}${bx(150,96,13,10,"#f58fb3",3)}<path d="M150 162h13l-6.500 13z" fill="#f6cdb8"/></g>`+ln("M136 146L154 142","#ffdbe7",15)+ci(156,141,8,"#e9b8a0")}
  </svg>`;
};
const pal=(mood,text,w=84)=>`<div class="pal">${lamb(mood,w)}<div class="say2">${text}</div></div>`;

/* ---------- Part 1 ---------- */
[["meeting",["A woman is pointing at a chart.","A woman is closing a window.","They are carrying a table.","Some chairs are being painted."],"Người phụ nữ đứng chỉ vào biểu đồ. Có cửa sổ và bàn trong tranh nhưng không ai đóng cửa hay khiêng bàn."],
["cafe",["A cup is being handed to a customer.","The customer is wiping the counter.","A lamp is being repaired.","The café is empty."],"\"is being handed\" (bị động tiếp diễn) tả đúng hành động đang diễn ra: nhân viên đưa cốc cho khách."],
["warehouse",["A man is pushing a cart.","A man is climbing a ladder.","The shelves are empty.","A woman is driving a truck."],"Người đàn ông đẩy xe hàng. Kệ đầy thùng nên \"empty\" sai."],
["busstop",["A man is seated on a bench.","People are getting off a bus.","A woman is folding an umbrella.","A bicycle is parked near the bench."],"\"is seated\" = đang ngồi. Chiếc ô đang mở, không phải đang gấp lại."],
["park",["A woman is riding a bicycle.","A dog is swimming in a pond.","A man is watering some trees.","Some people are playing tennis."],"Người phụ nữ đạp xe. Có chó và hồ nước, nhưng con chó đang ngồi trên ghế."],
["desk",["A man is talking on the phone.","A man is taking down a clock.","Some plants are being watered.","A desk drawer is open."],"Người đàn ông nghe điện thoại. Có đồng hồ và chậu cây nhưng không ai động đến chúng."]
].forEach(([s,o,e],i)=>UNITS.push({id:`p1-${i+1}`,part:1,scene:s,qs:[{q:"Chọn câu tả đúng bức tranh",o,e,tag:"Tả tranh"}]}));
PARTS[1]={name:"Mô tả tranh",real:6,sec:"L",tip:"Nhìn người, hành động và đồ vật trước khi nghe. Đáp án sai thường nhắc đúng đồ vật trong tranh nhưng sai động từ."};
UNITS.filter(u=>u.part==1).forEach(prep);

/* ---------- Bài học ngữ pháp nền ---------- */
const LESSONS={
"Từ loại":["Xem từ đứng cạnh chỗ trống để biết cần loại từ nào.",["a / the / tính từ sở hữu + ___ → danh từ: her <b>decision</b>","be / become / seem + ___ → tính từ: The plan is <b>effective</b>","Trước tính từ hoặc bổ nghĩa động từ → trạng từ: <b>highly</b> effective, work <b>efficiently</b>","Đuôi hay gặp: -tion, -ment, -ness (danh từ); -ive, -ful, -able (tính từ); -ly (trạng từ)"]],
"Thì":["Tìm dấu hiệu thời gian trong câu trước khi nhìn đáp án.",["since / for / so far → has/have + V3","yesterday, last week, ago → quá khứ đơn","next week, tomorrow → will + V","By the time + quá khứ đơn → had + V3"]],
"Bị động":["Chủ ngữ tự làm thì chủ động, chủ ngữ bị tác động thì be + V3.",["The report <b>was written</b> by Ann.","The room <b>will be cleaned</b> tomorrow.","Mẹo: sau chỗ trống không có tân ngữ và động từ là ngoại động từ thì thường là bị động."]],
"Liên từ & giới từ":["Sau chỗ trống là mệnh đề hay cụm danh từ?",["Mệnh đề (có chủ ngữ + động từ): although, because, while, before, until","Cụm danh từ: despite, because of, during, due to","by Friday = trước hoặc đúng thứ Sáu; until Friday = kéo dài đến thứ Sáu"]],
"Đại từ":["Xác định vị trí của đại từ trong câu.",["Chủ ngữ: he, she, they; tân ngữ: him, her, them","Trước danh từ: his, her, their; đứng một mình: his, hers, theirs","by + herself / themselves = tự mình"]],
"Mệnh đề quan hệ":["Nhìn từ đứng trước và phần đứng sau chỗ trống.",["Người + who + động từ","Vật + which / that + động từ","whose + danh từ: the firm <b>whose</b> office is here","Sau dấu phẩy không dùng that"]],
"Câu điều kiện":["Nhìn động từ ở vế còn lại để biết loại mấy.",["Loại 1: If + hiện tại đơn, will + V","Loại 2: If + quá khứ đơn, would + V","Loại 3: If + had V3, would have + V3"]],
"Hòa hợp chủ vị":["Tìm chủ ngữ thật, bỏ qua phần chen giữa.",["The list <u>of names</u> <b>is</b> ready.","Each / Every / One of → số ít","Neither A nor B, either A or B → chia theo B"]],
"Động từ nguyên mẫu & V-ing":["Học theo nhóm động từ đứng trước.",["plan, decide, hope, agree, offer + to V","suggest, consider, avoid, enjoy, appreciate + V-ing","Sau giới từ luôn là V-ing: before <b>leaving</b>, look forward to <b>meeting</b>"]],
"So sánh":["Tìm than, the, hoặc as ... as.",["than → so sánh hơn: <b>cheaper</b> than, <b>more</b> useful than","the ... in / of / ever → so sánh nhất: the <b>largest</b>","much / far / even đứng trước so sánh hơn"]],
"Từ hạn định":["Nhìn danh từ phía sau: số ít, số nhiều hay không đếm được.",["each, every, another + số ít","many, few, several, both + số nhiều","much, little + không đếm được (information, equipment)"]]
};

/* ---------- Nói & Viết ---------- */
// max: thang điểm mỗi câu trong đề thật. prep/sec tính bằng giây
const TYPES={
read:{sk:"S",name:"Đọc to đoạn văn",no:"Câu 1-2",prep:45,sec:45,max:3,tip:"Ngắt hơi ở dấu phẩy, xuống giọng ở dấu chấm. Đọc rõ âm cuối -s, -t, -ed thay vì cố đọc nhanh.",frame:["Đánh dấu chỗ ngắt / trước khi đọc","Liệt kê A, B, and C: lên giọng ở A, B, xuống giọng ở C"]},
pic:{sk:"S",name:"Tả tranh",no:"Câu 3-4",prep:45,sec:30,max:3,tip:"Đi theo thứ tự: nơi chốn, người chính, người hoặc vật phụ, cảm nhận.",frame:["This picture was taken in ...","In the foreground, a man / woman is + V-ing ...","Next to him / her, there is / are ...","In the background, I can see ...","It looks like ..."]},
resp:{sk:"S",name:"Trả lời câu hỏi",no:"Câu 5-7",prep:3,sec:[15,15,30],max:3,tip:"Lặp lại ý của câu hỏi để mở đầu, rồi thêm một chi tiết. Câu cuối cần lý do và ví dụ.",frame:["I usually ... because ...","The last time I ... was ...","I prefer ... for two reasons. First, ... Also, ..."]},
info:{sk:"S",name:"Trả lời theo thông tin",no:"Câu 8-10",prep:45,sec:[15,15,30],max:3,tip:"Tìm đúng dòng trong bảng rồi nói thành câu đầy đủ. Câu hai thường chứa thông tin sai cần đính chính.",frame:["The ... will start at ... in ...","Actually, that's not correct. ...","There are two sessions. First, ... at ... Then, ..."]},
op:{sk:"S",name:"Nêu ý kiến",no:"Câu 11",prep:45,sec:60,max:5,tip:"Chọn ngay một phía, đưa hai lý do, mỗi lý do kèm ví dụ. Không cần từ khó.",frame:["I agree / disagree that ... for two reasons.","First, ... For example, ...","Second, ... In my experience, ...","For these reasons, I believe ..."]},
sent:{sk:"W",name:"Viết câu theo tranh",no:"Câu 1-5",prep:0,sec:96,max:3,tip:"Một câu duy nhất, dùng cả hai từ cho sẵn. Đúng ngữ pháp quan trọng hơn câu dài.",frame:["A man / woman is + V-ing ...","S + V ... while / because / so that + S + V"]},
mail:{sk:"W",name:"Trả lời email",no:"Câu 6-7",prep:0,sec:600,max:4,tip:"Đánh dấu từng yêu cầu trong đề và trả lời đủ. Thiếu một ý là mất điểm.",frame:["Dear Ms. ..., / Thank you for your e-mail about ...","I would like to know ... / Could you please tell me ...?","I suggest that we ...","I look forward to hearing from you. / Best regards,"]},
essay:{sk:"W",name:"Viết bài luận",no:"Câu 8",prep:0,sec:1800,max:5,tip:"Ít nhất 300 từ, 4 đoạn: mở bài, lý do 1, lý do 2, kết luận. Dành 5 phút lập dàn ý và 3 phút soát lỗi.",frame:["Some people think that ... However, in my opinion, ...","The first reason is that ... For example, ...","Another important reason is that ... As a result, ...","In conclusion, I strongly believe that ..."]}
};
const TASKS=[
{id:"s-read-1",type:"read",title:"Thông báo ở siêu thị",text:"Welcome to Fresh Valley Market. This week, we are offering special prices on fruit, vegetables, and baked goods. If you need help finding an item, please ask one of our friendly staff members. Don't forget to visit our new coffee bar near the main entrance. Thank you for shopping with us, and have a wonderful day."},
{id:"s-read-2",type:"read",title:"Bản tin giao thông",text:"Good morning, and here is your local traffic report. Drivers should avoid Central Bridge today because of repair work. The road is expected to reopen on Thursday evening. Until then, please use Harbor Street, Lake Road, or the northern highway. Remember to leave home early and drive carefully in the rain."},
{id:"s-read-3",type:"read",title:"Quảng cáo khóa học",text:"Are you ready to improve your career? At Bright Path Business School, we offer evening classes in accounting, marketing, and public speaking. Our experienced instructors work with small groups, so every student receives personal attention. Register before the end of the month and receive a free textbook. Call our office today for more information."},
{id:"s-read-4",type:"read",title:"Giới thiệu diễn giả",text:"Ladies and gentlemen, it is my pleasure to introduce tonight's speaker, Doctor Helen Brooks. Doctor Brooks is a respected scientist, a talented writer, and a popular teacher. Her latest book explains how small changes at home can protect the environment. After her presentation, she will answer your questions and sign copies of the book."},
...[["meeting","This picture was taken in a meeting room. On the left, a woman with long hair is standing and pointing at a chart on a whiteboard. I think she is explaining some sales results. On the right, two people are sitting at a table and listening to her. There is a laptop and a cup on the table. It looks like an important business meeting."],
["cafe","This picture was taken in a café. In the center, a barista is standing behind the counter. He is handing a cup of coffee to a customer. The customer has long hair and is wearing a blue top. On the counter, there are some pastries in a glass case. In the background, I can see a menu board. It looks like a comfortable place."],
["warehouse","This picture was taken in a warehouse. On the left, a man wearing a yellow cap is pushing a cart with some boxes on it. On the right, a woman is writing something on a clipboard. In the background, there are tall shelves full of boxes. I think they are preparing an order for a customer."],
["busstop","This picture was taken at a bus stop on a rainy day. In the middle, a woman is holding a pink umbrella. On the right, a man is sitting on a bench and reading a newspaper. In the background, a yellow bus is coming. I think they are waiting to go to work."],
["park","This picture was taken in a park. On the left, a woman is riding a bicycle and wearing a helmet. On the right, a man is sitting on a bench with his dog. In the background, there are some trees and a pond. The weather is sunny, and everyone looks relaxed."],
["desk","This picture was taken in an office. In the center, a man in a blue shirt is sitting at a desk. He is talking on the phone and typing at the same time. On the desk, there is a monitor, a lamp and a plant. In the background, I can see a clock and some binders. He looks very busy."]
].map(([s,m],i)=>({id:`s-pic-${i+1}`,type:"pic",title:SCENES[s].vi.replace("Tranh một ","Tranh: "),scene:s,model:[m]})),
{id:"s-resp-1",type:"resp",title:"Đi mua sắm",intro:"Imagine that a marketing company is doing research in your area. You have agreed to take part in a telephone interview about shopping.",
 ask:["How often do you go shopping for clothes, and who do you go with?","Where did you last buy clothes, and what did you buy?","Do you prefer shopping online or in stores? Why?"],
 model:["I go shopping for clothes about once a month, and I usually go with my sister.","I last bought clothes at a mall near my house. I bought two shirts for work.","I prefer shopping in stores for two reasons. First, I can try on the clothes, so I know that they fit me. Also, I can take them home right away. For example, last week I needed a jacket for an interview, and I found one in twenty minutes."]},
{id:"s-resp-2",type:"resp",title:"Phương tiện đi lại",intro:"Imagine that a transportation magazine is preparing an article. You have agreed to take part in a telephone interview about traveling in your city.",
 ask:["How do you usually get to work or school, and how long does it take?","When was the last time you took a bus or a train?","What would encourage you to use public transportation more often? Why?"],
 model:["I usually go to work by motorbike, and it takes about twenty minutes.","The last time I took a bus was two weeks ago, when my motorbike was being repaired.","I would use buses more often if they came more frequently. Now I sometimes wait for half an hour, so I am worried about being late. If there were a bus every ten minutes, it would be more convenient, and I could also save money on gas."]},
{id:"s-resp-3",type:"resp",title:"Ăn ở nhà hàng",intro:"Imagine that a friend is moving to your neighborhood. You are having a telephone conversation about restaurants.",
 ask:["How many restaurants are there near your home, and which one is your favorite?","What time is that restaurant busiest?","What should I consider when I choose a restaurant for a family dinner?"],
 model:["There are about ten restaurants near my home, and my favorite is a small noodle shop.","It is busiest at lunchtime, from about eleven thirty to one o'clock.","I think you should consider two things. First, look at the menu, because children and older people often like different dishes. Second, choose a quiet place so that everyone can talk. For example, my family often goes to a garden restaurant because it has a large menu and a lot of space."]},
{id:"s-info-1",type:"info",title:"Lịch hội thảo",info:`Small Business Workshop
Saturday, October 12 · Parkview Hotel, Room 204

9:00–9:30     Registration and coffee
9:30–10:30    Writing a Business Plan (Laura Kim)
10:30–11:30   Finding New Customers (Omar Reyes)
11:30–12:30   Lunch (hotel restaurant)
12:30–1:30    Using Social Media (Laura Kim)
1:30–2:00     Questions and answers

Fee: $40 (lunch included)`,intro:"Hi, I'm calling about the Small Business Workshop. I'd like to check some details.",
 ask:["Where will the workshop be held, and what time does it start?","I heard that I need to bring my own lunch. Is that right?","I'm interested in the sessions led by Laura Kim. Can you give me the details?"],
 model:["The workshop will be held at the Parkview Hotel in Room 204, and it starts at nine o'clock with registration.","Actually, that's not correct. Lunch is included in the forty-dollar fee, and it will be served in the hotel restaurant.","Sure. Laura Kim will lead two sessions. The first one is Writing a Business Plan, from nine thirty to ten thirty. The second one is Using Social Media, from twelve thirty to one thirty."]},
{id:"s-info-2",type:"info",title:"Lịch công tác",info:`Travel Itinerary: Mr. David Stone

Monday, May 6
8:15 A.M.    Depart Chicago (Flight 310)
11:30 A.M.   Arrive in New York
2:00 P.M.    Meeting with Coleman Bank
7:00 P.M.    Dinner with Ms. Ruiz, Grand Hotel

Tuesday, May 7
9:00 A.M.    Tour of the Brooklyn factory
1:00 P.M.    Meeting with the design team
5:40 P.M.    Depart New York (Flight 527)`,intro:"Hello, this is David Stone. I don't have my itinerary with me, so I'd like you to answer a few questions.",
 ask:["What time does my flight leave on Monday, and what is the flight number?","I believe I'm having dinner with Ms. Ruiz on Tuesday. Is that right?","Could you tell me everything I have scheduled for Tuesday?"],
 model:["Your flight leaves Chicago at eight fifteen A.M. on Monday, and it is Flight 310.","Actually, your dinner with Ms. Ruiz is on Monday, not Tuesday. It is at seven P.M. at the Grand Hotel.","Of course. On Tuesday, you have a tour of the Brooklyn factory at nine A.M. Then, you will meet with the design team at one P.M. Finally, your flight leaves New York at five forty P.M. It is Flight 527."]},
...[["Làm việc ở nhà","Do you agree or disagree with the following statement? Working from home is better than working in an office. Give reasons and examples to support your opinion.","I agree that working from home is better for two reasons. First, it saves time. For example, I spend almost two hours a day in traffic. If I worked at home, I could use that time to rest or study. Second, it is easier to concentrate. In my office, people often talk loudly, and the phone rings all day. At home, I can work in a quiet room and finish my tasks faster. Of course, meetings are sometimes easier in person, but we can use video calls. For these reasons, I believe working from home is better."],
["Làm nhóm hay một mình","Some people like to work in a team. Others prefer to work alone. Which do you prefer, and why? Give reasons and examples to support your opinion.","I prefer to work in a team for two reasons. First, team members can share ideas. For example, last year my team had to plan a company event. One person found a cheap location, and another person designed the posters. I could not do everything by myself. Second, I can learn from other people. When I started my job, an older colleague showed me how to talk to difficult customers. Working alone can be faster, but the result is often better with a team. That is why I prefer teamwork."],
["Học trực tuyến","Do you think that people learn better in online classes or in traditional classrooms? Give reasons and examples to support your opinion.","I think people learn better in traditional classrooms. First, students can ask questions immediately. For example, when I studied accounting, I often stayed after class to talk to the teacher. In an online class, I had to wait for an e-mail. Second, a classroom helps students stay focused. At home, there are many distractions, such as my phone and my family. Online classes are convenient, but many people stop after a few weeks. For these reasons, I believe traditional classrooms are better."],
["Lương hay thời gian","Which is more important when choosing a job: a high salary or free time? Give reasons and examples to support your opinion.","In my opinion, free time is more important than a high salary. First, free time keeps people healthy. For example, my cousin earned a lot of money, but he worked until ten o'clock every night. After one year, he became sick and had to quit. Second, free time allows us to be with our families. Children grow up quickly, and we cannot buy that time back. Of course, we need enough money to live, but after that, time is more valuable. So I would choose the job with more free time."]
].map(([t,q,m],i)=>({id:`s-op-${i+1}`,type:"op",title:t,ask:[q],model:[m]})),
...[["meeting","point / chart","A woman is pointing at a chart while her colleagues listen to her."],["cafe","customer / cup","The barista is giving a cup of coffee to a customer."],["warehouse","push / because","The man is pushing a cart because the boxes are heavy."],["busstop","umbrella / while","A woman is holding an umbrella while she waits for the bus."],["park","ride / helmet","The woman is wearing a helmet because she is riding a bicycle."],["desk","talk / as","The man is talking on the phone as he types on his keyboard."]
].map(([s,w,m],i)=>({id:`w-sent-${i+1}`,type:"sent",title:SCENES[s].vi.replace("Tranh một ","Tranh: "),scene:s,words:w,ask:[`Viết MỘT câu tả tranh, dùng: ${w}`],model:[m]})),
{id:"w-mail-1",type:"mail",title:"Hỏi về lớp học",info:`From: Riverside Community Center
To: New members
Subject: Welcome!

Welcome to the Riverside Community Center! We offer classes in cooking, photography, languages, and fitness for people of all levels. Please let us know if you have any questions about our classes or our center.`,ask:["Respond to the e-mail as a new member. In your e-mail, ask TWO questions and make ONE request."],
 model:["Dear Riverside Community Center,\n\nThank you for your welcome e-mail. I am very interested in the photography class, but I have two questions. First, do I need to bring my own camera? Second, are there any classes in the evening? I work until five o'clock every weekday.\n\nAlso, could you please send me a schedule of all the classes for next month? I would like to show it to my friend, who may join with me.\n\nI look forward to hearing from you.\n\nBest regards,\nMinh Tran"]},
{id:"w-mail-2",type:"mail",title:"Khiếu nại đơn hàng",info:`From: Homeplus Online Store
To: Customers
Subject: How was your order?

Thank you for your recent order. We hope that you are satisfied with your purchase. If there was any problem with your order, please tell us so that we can help.`,ask:["Respond to the e-mail as a customer. In your e-mail, explain TWO problems with your order and make ONE request."],
 model:["Dear Homeplus,\n\nI am writing about the desk lamp that I ordered last week. Unfortunately, there were two problems with my order. First, the lamp arrived five days late, so I could not give it to my friend on her birthday. Second, the color was wrong. I ordered a white lamp, but I received a black one.\n\nCould you please send me a white lamp as soon as possible? I have kept the black lamp in its original box, and I can return it at any time.\n\nThank you for your help.\n\nSincerely,\nMinh Tran"]},
{id:"w-mail-3",type:"mail",title:"Góp ý tiệc công ty",info:`From: Karen Olsen, Human Resources
To: All staff
Subject: Company party

We are planning a party to celebrate the company's tenth anniversary in November. We would like the event to be enjoyable for everyone. Please send me your ideas about the party.`,ask:["Respond to the e-mail as an employee. In your e-mail, make TWO suggestions and ask ONE question."],
 model:["Dear Ms. Olsen,\n\nThank you for organizing the anniversary party. I have two suggestions. First, I suggest having the party at the Lakeside Restaurant because it is close to our office and has a large garden. Second, we could show photographs from the last ten years. Many new employees do not know the history of the company, so I think they would enjoy it.\n\nI also have a question. Will employees be able to bring their families? If so, we may need some activities for children.\n\nBest regards,\nMinh Tran"]},
{id:"w-mail-4",type:"mail",title:"Đổi lịch phỏng vấn",info:`From: Peter Walsh, Walsh Design
To: Job applicants
Subject: Interview on Thursday

Thank you for applying for the position of office assistant. We would like to invite you to an interview at our office this Thursday at 10:00 A.M. Please let us know if you can come.`,ask:["Respond to the e-mail as an applicant. In your e-mail, explain ONE problem with the time, suggest ANOTHER time, and ask ONE question."],
 model:["Dear Mr. Walsh,\n\nThank you very much for inviting me to an interview. I am very interested in the position. Unfortunately, I cannot come on Thursday morning because I have a final exam at my college at that time.\n\nWould it be possible to meet on Thursday afternoon after two o'clock, or at any time on Friday? I am sorry for the inconvenience.\n\nI also have a question. Should I bring any documents, such as copies of my certificates?\n\nI look forward to meeting you.\n\nSincerely,\nMinh Tran"]},
...[["Điều gì tạo nên nhân viên tốt","What is the most important quality of a good employee? Give reasons and examples to support your opinion. (at least 300 words)","Mở bài: Many qualities are useful at work, but I believe that responsibility is the most important one.\nLý do 1: Responsible people finish their work on time, so others can trust them. Ví dụ: a colleague who missed a deadline and delayed the whole project.\nLý do 2: Responsible people admit mistakes and correct them. Ví dụ: a cashier who reported a wrong payment and kept a customer.\nPhản biện: Some people say that skill matters more. However, skills can be taught, while responsibility is difficult to teach.\nKết luận: For these reasons, companies should look for responsible employees first."],
["Học đại học hay đi làm sớm","Some students start working immediately after high school. Others go to university first. Which do you think is better? Give reasons and examples to support your opinion. (at least 300 words)","Mở bài: Although starting work early has advantages, I think going to university first is better.\nLý do 1: A degree opens more job opportunities. Ví dụ: many positions in engineering or accounting require one.\nLý do 2: University gives students time to develop skills such as teamwork and critical thinking. Ví dụ: group projects and internships.\nPhản biện: It is true that university is expensive. However, students can get scholarships or work part-time.\nKết luận: In the long term, the benefits of university are greater than the cost."],
["Công ty nên cho giờ làm linh hoạt","Do you agree or disagree that companies should allow employees to choose their own working hours? Give reasons and examples to support your opinion. (at least 300 words)","Mở bài: I agree that companies should give employees flexible hours.\nLý do 1: People work better when they are not tired. Ví dụ: some people concentrate best early in the morning, others in the afternoon.\nLý do 2: Flexible hours help parents. Ví dụ: a mother who takes her child to school and starts at nine thirty.\nPhản biện: Some managers worry about meetings. However, a company can choose core hours, for example from ten to three.\nKết luận: Flexible hours are good for both employees and employers."]
].map(([t,q,m],i)=>({id:`w-essay-${i+1}`,type:"essay",title:t,ask:[q],model:[m],outline:1}))
];

/* ---------- Lộ trình 400 → 750+ ---------- */
// p: Part nghe, Part đọc; s/w: dạng nói, viết. Mỗi ngày trong tuần xoay vòng theo danh sách
const PHASES=[
{to:500,name:"Vững nền",L:[1,2],R:[5],S:["read","pic"],W:["sent"],goal:"Nắm 11 điểm ngữ pháp nền, nghe được câu ngắn, nói và viết câu đơn đúng."},
{to:600,name:"Bắt ý chính",L:[2,3],R:[5,6],S:["pic","resp"],W:["sent","mail"],goal:"Theo kịp hội thoại ngắn, trả lời đủ ý trong 15 đến 30 giây, viết email đủ yêu cầu."},
{to:700,name:"Tăng tốc",L:[3,4],R:[6,7],S:["resp","info"],W:["mail"],goal:"Nhận ra cách diễn đạt lại, đọc hết Part 7 đúng giờ, nói theo bảng thông tin."},
{to:750,name:"Về đích 750+",L:[3,4,2],R:[7,5],S:["info","op"],W:["essay","mail"],goal:"Giữ nhịp dưới áp lực thời gian, nêu ý kiến 60 giây, viết luận 300 từ."}
];
