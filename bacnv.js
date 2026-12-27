/* ---------- Kho bài: Luyện theo bậc, phần Nói và Viết, kèm 4 tranh mới. Đề, bài mẫu và tranh đều tự soạn, tự vẽ.
   Id = s/w + dạng + b + số thứ tự: chỉ thêm vào CUỐI mỗi danh sách để giữ tiến độ ---------- */
{
const pa=(d,f,w=2.5)=>`<path d="${d}" fill="${f}" ${st(w)}/>`,rb=(x,y,w,h,f,r=4)=>bx(x,y,w,h,f,r,st()),cb=(x,y,r,f)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="${f}" ${st()}/>`;
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 14q-22-2-18-20 4-14 20-12 6-22 28-20 18 0 24 16 24-4 26 16 0 18-18 20z" fill="#fff"/></g>`;
const bag=(x,y,w,h,c)=>pa(`M${x+w*.32} ${y}v-14h${w*.36}v14`,"none",5)+rb(x,y,w,h,c,8)+ln(`M${x+w*.28} ${y+8}v${h-16}M${x+w*.72} ${y+8}v${h-16}`,OL,2);
Object.assign(SCENES,{
icecream:{vi:"Tranh một xe kem trong công viên",desc:"In a park, a man in a white cap stands behind an ice cream cart and hands an ice cream cone to a child. The child is reaching for it with one hand. A woman with long hair stands behind the child and holds a red balloon. There is a striped umbrella over the cart, and there are trees in the background.",
 art:()=>bx(0,0,800,300,"#cdeaf7")+cloud(560,60)+cloud(330,44,.8)+bx(0,280,800,170,"#a8d38b")+pa("M0 392q400-40 800 0v58H0z","#ecdcb8",0)+tree(60,300,1.05)+tree(730,300,1.2)+tree(610,286,.7)
 +rb(201,60,8,230,"#8b949d",2)+man({x:230,y:316,cap:"#fff",top:"#5a86b8",apron:"#fff",arms:[[34,20,82,-4],[-14,38,-24,62]],legs:[]})
 +pa("M80 122q125-104 250 0z","#f28bb1")+pa("M130 122q30-74 75-78-20 34-22 78zM280 122q-30-74-75-78 20 34 22 78z","#fff",1.5)
 +rb(100,290,210,96,"#fff",8)+bx(102,292,206,22,"#f7b7cd",6)+`<text x="205" y="356" text-anchor="middle" font-size="28" font-weight="700" font-family="Arial" fill="#c23b5e">ICE CREAM</text>`+[142,268].map(x=>cb(x,394,24,"#59626e")+cb(x,394,9,"#cfd4d8")).join("")
 +pa("M306 236h20l-10 36z","#e0a55c",2)+cb(316,228,13,"#f7a8c4")
 +man({x:410,y:348,s:.72,top:"#ffcb2e",leg:"#3d6a9e",hair:"#7a4a25",face:-1,arms:[[-40,-6,-96,-46],[12,38,14,66]]})
 +ln("M562 268Q566 210 572 172",OL,2)+cb(574,138,32,"#e0483c")+pa("M568 169h12l-6-8z","#e0483c",2)+`<ellipse cx="564" cy="126" rx="7" ry="10" fill="#fff" opacity=".5"/>`
 +man({x:520,y:314,long:1,hair:"#8a4b25",top:"#58a05b",leg:"#5a4a7a",face:-1,arms:[[20,30,42,32],[-12,40,-20,68]]})},
subway:{vi:"Tranh một toa tàu điện ngầm",desc:"Inside a subway train, a woman with a backpack is standing and holding on to a strap. A man with glasses sits on a blue seat and reads a newspaper. Next to him, a woman is looking at her phone. One of the seats is empty, and there is a map of the line above the windows.",
 art:()=>bx(0,0,800,360,"#e9edf1")+bx(0,360,800,90,"#aab4bc")+ln("M0 360h800","#7d8892",4)+[60,300,540].map(x=>rb(x,96,200,118,"#3a4460",12)+ln(`M${x+30} ${194}l56-78M${x+60} ${198}l30-42`,"#5b678a",6)).join("")
 +rb(210,24,380,46,"#fff",4)+ln("M236 48h328","#e0483c",6)+[236,302,368,434,500,564].map(x=>cb(x,48,7,"#fff")).join("")
 +ln("M0 84h800","#8b949d",7)+[90,270,470,650,740].map(x=>ln(`M${x} 84v34`,"#59626e",4)+`<circle cx="${x}" cy="130" r="13" fill="none" stroke="#59626e" stroke-width="6"/>`).join("")
 +rb(60,248,430,76,"#5a86b8",10)+rb(60,316,430,28,"#4a78b0",8)+[167,274,382].map(x=>ln(`M${x} 252v88`,"#3d6a9e",3)).join("")+rb(80,344,14,40,"#59626e",2)+rb(456,344,14,40,"#59626e",2)
 +man({x:114,y:322,glasses:1,down:1,top:"#e0a526",hair:"#5a4030",arms:[[20,34,48,20],[-10,38,30,26]],legs:[[24,10,26,76],[38,12,44,76]]})+pa("M134 232l30 8 30-8v50l-30 8-30-8z","#fff",2)+ln("M164 240v48M142 246l14 3M142 256l14 3M142 266l14 3M172 249l14-3M172 259l14-3M172 269l14-3","#8b95a0",2)
 +man({x:226,y:322,long:1,down:1,top:"#c23b5e",skin:SK2,arms:[[18,40,40,26],[-10,42,28,32]],legs:[[20,10,22,76],[34,12,38,76]]})+rb(258,254,14,24,"#2b2f36",3)
 +rb(556,168,34,70,"#f28bb1",12)+man({x:608,y:312,long:1,hair:"#2c2024",top:"#58a05b",leg:"#2f3a56",face:1,arms:[[42,-24,44,-98],[-12,40,-8,68]]})},
baggage:{vi:"Tranh nơi lấy hành lý ở sân bay",desc:"At an airport, a man lifts a blue suitcase off a conveyor belt. On the right, a woman with long hair waits next to an empty baggage cart. Several bags are on the belt, and a sign with the number three hangs above it. Through a large window, an airplane can be seen.",
 art:()=>bx(0,0,800,330,"#eef1f5")+bx(0,330,800,120,"#cdb9a3")+rb(40,40,300,170,"#bfe6f5",4)+bx(42,160,296,48,"#aab4bc")+pa("M80 150q-6-16 20-18h170q34 2 44 18-10 14-44 14H104q-22 0-24-14z","#fff")+pa("M92 134l-14-42h22l28 42zM190 156l-46 34h28l64-34z","#f28bb1")+[128,150,172,194,216,238].map(x=>cb(x,144,4,"#5a86b8")).join("")+ln("M190 40v170","#fff",7)
 +ln("M470 0v44M650 0v44","#59626e",5)+rb(430,42,260,70,"#2f3a56",6)+`<text x="530" y="88" text-anchor="middle" font-size="30" font-weight="700" font-family="Arial" fill="#fff">BAGGAGE</text>`+cb(652,77,22,"#ffcb2e")+`<text x="652" y="88" text-anchor="middle" font-size="30" font-weight="700" font-family="Arial" fill="#2f3a56">3</text>`
 +bag(60,246,96,62,"#58a05b")+bag(196,232,66,76,"#c23b5e")+bag(446,250,88,58,"#e0a526")
 +rb(-10,308,590,30,"#4a5058",10)+rb(-10,336,590,48,"#8b949d",4)+[30,90,150,210,270,330,390,450,510,560].map(x=>ln(`M${x} 311v24`,"#2b2f36",3)).join("")
 +man({x:372,y:318,top:"#ff8a3c",leg:"#2f3a56",beard:1,skin:SK2,face:-1,lean:-6,arms:[[-26,24,-42,18],[4,34,-30,22]],legs:[[-10,55,-14,98],[14,55,18,98]]})+bag(286,262,74,70,"#5a86b8")+cb(324,250,9,SK2)
 +ln("M716 250l-14 140h-94","#59626e",7)+ln("M706 340h-90","#59626e",5)+ln("M704 250h28","#59626e",7)+cb(620,404,11,"#2b2f36")+cb(702,404,11,"#2b2f36")
 +man({x:758,y:306,long:1,hair:"#8a4b25",top:"#7fa9d6",leg:"#5a4a7a",face:-1,arms:[[-18,30,-34,20],[-12,40,-16,66]]})},
solar:{vi:"Tranh lắp tấm pin mặt trời trên mái nhà",desc:"On a sunny day, two workers wearing yellow helmets are installing solar panels on the roof of a house. The worker on the left is kneeling and using a drill, and the worker on the right is holding a panel. Three panels are already in place. A ladder leans against the front of the house.",
 art:()=>bx(0,0,800,450,"#c4e6f7")+cb(716,64,30,"#ffcb2e")+cloud(180,56)+cloud(470,42,.8)+bx(0,392,800,58,"#a8d38b")+tree(46,400,1)+tree(766,400,.9)
 +rb(120,300,560,110,"#fdf0d8",2)+rb(520,322,70,88,"#8a5a3c",3)+cb(578,368,4,"#ffcb2e")+[340,430].map(x=>rb(x,324,56,46,"#bfe6f5",3)+ln(`M${x+28} 324v46`,"#fff",4)).join("")
 +pa("M70 306L160 176h480l90 130z","#c4705a")+ln("M92 274h616M114 242h572M138 208h524","#a4543f",3)
 +[196,292,388].map(x=>pa(`M${x} 292l16-54h84l-4 54z`,"#2f4f86")+ln(`M${x+8} 265h89M${x+32} 292l10-54M${x+64} 292l4-54`,"#9db8dc",2)).join("")
 +man({x:196,y:176,cap:"#ffcb2e",helmet:1,vest:"#ff8a3c",top:"#5a86b8",down:1,arms:[[28,34,50,50],[18,42,40,58]],legs:[[34,18,8,46],[14,36,-26,48]],s:.92})+rb(240,142,30,13,"#58a05b",3)+rb(246,152,10,18,"#58a05b",3)+ln("M270 149h14","#59626e",5)
 +man({x:590,y:150,cap:"#ffcb2e",helmet:1,vest:"#ff8a3c",top:"#58a05b",beard:1,skin:SK2,face:-1,arms:[[-26,22,-54,16],[-14,40,-50,56]],legs:[[-6,45,-10,84],[14,45,16,84]],s:.92})+pa("M470 176l6-98 66-6-4 104z","#2f4f86")+ln("M474 128l66-4M506 76l-2 100","#9db8dc",2)+cb(540,93,8,SK2)+cb(541,130,8,SK2)
 +ln("M150 410L196 262M184 410L230 262","#e0a526",7)+[0,1,2,3,4,5].map(i=>ln(`M${157+i*7.6} ${388-i*24}h34`,"#e0a526",5)).join("")}
});
const push=(k,n,lv,o)=>TASKS.push({...o,id:`${k}-b${n}`,kho:1,bac:lv});
const PIC=(lv,s,m)=>push("s-pic",lv,lv,{type:"pic",title:picT(s),scene:s,model:[m]});
let ns=0;const SENT=(lv,a)=>a.forEach(([s,w,m])=>push("w-sent",++ns,lv,{type:"sent",title:picT(s),scene:s,words:w,ask:[`Viết MỘT câu tả tranh, dùng: ${w}`],model:[m]}));
const WHY=" Give reasons and examples to support your opinion.";
const noi=(lv,x)=>{
  push("s-read",lv,lv,{type:"read",title:x.read[0],text:x.read[1]});PIC(lv,...x.pic);
  push("s-resp",lv,lv,{type:"resp",title:x.resp[0],intro:x.resp[1],ask:x.resp[2],model:x.resp[3]});
  push("s-info",lv,lv,{type:"info",title:x.info[0],info:x.info[1],intro:x.info[2],ask:x.info[3],model:x.info[4]});
  push("s-op",lv,lv,{type:"op",title:x.op[0],ask:[x.op[1]+WHY],model:[x.op[2]]});
};
const viet=(lv,x)=>{
  SENT(lv,x.sent);push("w-mail",lv,lv,{type:"mail",title:x.mail[0],info:x.mail[1],ask:[x.mail[2]],model:[x.mail[3]]});
  push("w-essay",lv,lv,{type:"essay",title:x.essay[0],ask:[x.essay[1]+WHY+" (at least 300 words)"],model:[x.essay[2]]});
};

/* ===================== NÓI ===================== */
noi(1,{
read:["Thông báo ở tiệm bánh","Good morning, and welcome to Rose Street Bakery. Today we have fresh bread, apple pies, and chocolate cookies. If you buy two pies, you will get one coffee for free. Our tables are upstairs, and the restrooms are on your left. Please enjoy your breakfast, and have a wonderful day."],
pic:["icecream","This picture was taken in a park. On the left, a man in a white cap is standing behind an ice cream cart. He is giving an ice cream to a child. Next to the child, there is a woman with long hair. She is holding a red balloon. In the background, I can see some trees. The child looks very happy."],
resp:["Xem phim","Imagine that a movie theater is doing a survey. You have agreed to take part in a telephone interview about movies.",
["How often do you watch movies?","Who do you usually watch movies with?","Do you prefer to watch movies at home or at a movie theater? Why?"],
["I watch movies about twice a week, usually on Friday and Saturday nights.","I usually watch movies with my sister because we like the same actors.","I prefer to watch movies at home because it is cheaper and more comfortable. For example, a ticket costs five dollars, but I can watch many movies at home for the same price. I can also stop the movie when I want to get a drink. That is why I like to stay at home."]],
info:["Lịch đọc sách ở thư viện",`Maple Library: Children's Week
July 7–11 · Room 2 · Free

Monday, 10:00: Story time (Ms. Bell)
Tuesday, 10:00: Drawing class (Mr. Cruz)
Wednesday, 2:00: Puppet show
Thursday: No activities
Friday, 3:00: Movie: The Little Boat`,"Hi, I'm calling about Children's Week. My son would love to come.",
["What time is story time, and which room is it in?","I think there is a drawing class on Thursday. Is that right?","My son and I are only free in the afternoon. What can we do?"],
["Story time is at ten o'clock on Monday, and it is in Room 2.","No, I'm sorry. The drawing class is on Tuesday at ten. There are no activities on Thursday.","There are two things in the afternoon. First, there is a puppet show on Wednesday at two o'clock. Then, on Friday at three o'clock, you can watch a movie called The Little Boat. Both of them are free."]],
op:["Dậy sớm hay thức khuya","Some people like to get up early. Others like to stay up late. Which do you prefer?",
"I prefer to get up early for two reasons. First, I can do more things in the morning. For example, I get up at five thirty, so I have time to exercise and cook breakfast before work. My house is quiet, and nobody calls me. Second, getting up early is good for my health. When I stayed up late last year, I was always tired, and I drank too much coffee. Now I go to bed at ten, and I feel much better. For these reasons, I like to get up early."]});
noi(2,{
read:["Tin nhắn tự động của tiệm xe đạp","You have reached Hillcrest Bicycle Shop. We repair, rent, and sell bicycles for adults and children. Our summer rental season starts on the first of June, and prices begin at twelve dollars a day. If you would like to reserve a bicycle, please leave your name, your phone number, and your height. We will return your call before five P.M."],
pic:["subway","This picture was taken inside a subway train. On the right, a woman with a backpack is standing and holding on to a strap. On the left, two people are sitting on blue seats. The man is wearing glasses and reading a newspaper, and the woman next to him is looking at her phone. There is an empty seat beside her. Above the windows, I can see a map. I think they are going home from work."],
resp:["Đi bảo tàng","Imagine that a museum wants to attract more visitors. You have agreed to take part in a telephone interview about museums.",
["When was the last time you visited a museum, and what did you see?","How much would you be willing to pay for a museum ticket?","What could a museum do to attract more young people? Why?"],
["The last time I visited a museum was in March. I saw some old photographs of my city.","I would be willing to pay about four dollars. If there were a special exhibition, I would pay a little more.","I think a museum should let visitors touch and try things. When I was at school, we visited a science museum, and we could build a small bridge by ourselves. I still remember that day very well. Museums could also open late on Fridays and play live music, because many young people work or study during the day."]],
info:["Lịch tour nấu ăn",`Taste of Hanoi: One-Day Cooking Tour
Saturday, October 18 · Guide: Minh Anh

8:00 A.M.: Meet at the Opera House
8:30 A.M.: Shopping at Dong Xuan Market
10:00 A.M.: Cooking class: spring rolls and noodle soup
12:30 P.M.: Lunch (eat what you cook)
2:00 P.M.: Visit to a coffee roaster
3:30 P.M.: End of tour

Price: $45 (includes lunch and recipe book)
Children under 10: half price`,"Hello, I've booked your cooking tour for this Saturday, but I've lost the program. Could you help me?",
["What time does the tour start, and where should we meet?","I heard that lunch is not included in the price. Is that correct?","Could you tell me what we will do in the morning, before lunch?"],
["The tour starts at eight A.M., and you should meet your guide, Minh Anh, at the Opera House.","No, that's not correct. The price is forty-five dollars, and it includes lunch and a recipe book.","Sure. After you meet at eight, you will go shopping at Dong Xuan Market at eight thirty. Then, at ten o'clock, there is a cooking class. You will learn how to make spring rolls and noodle soup, and you will eat them for lunch at twelve thirty."]],
op:["Sách giấy hay sách điện tử","Do you think it is better to read printed books or electronic books?",
"I think it is better to read printed books, and I have two reasons. First, printed books are better for my eyes. I look at a computer for eight hours a day, so I don't want to look at another screen in the evening. When I read a paper book before bed, I also sleep better. Second, I can share printed books with other people. For example, my mother and I often exchange novels, and then we talk about them at dinner. That is hard to do with an electronic book. Of course, electronic books are lighter when you travel. However, for daily reading, I still prefer paper."]});
noi(3,{
read:["Giới thiệu buổi hòa nhạc ngoài trời","Ladies and gentlemen, welcome to the thirtieth annual Harborside Concert. Tonight's program features traditional songs from Portugal, Ireland, and Vietnam. Because the performance is being recorded for television, we ask that you remain seated, switch off your phones, and hold your applause until the end of each piece. If it begins to rain, umbrellas will be handed out at the north entrance."],
pic:["baggage","This picture was taken at the baggage claim area of an airport. In the middle, a man with a beard is lifting a blue suitcase off the conveyor belt. It looks quite heavy, because he is using both hands. On the right, a woman is waiting beside an empty cart, so her luggage probably hasn't arrived yet. Several other bags are lying on the belt. Through the window in the background, I can see an airplane. They must be tired after a long flight."],
resp:["Hoạt động tình nguyện","Imagine that a charity is looking for new members. You have agreed to take part in a telephone interview about volunteering.",
["Have you ever done volunteer work? What did you do?","How much time could you give to volunteer work each month?","Do you think that companies should give employees time off to volunteer? Why or why not?"],
["Yes, I have. Two years ago, I helped to plant trees along a river near my town.","I could give about four hours a month, probably on a Saturday morning, because I work during the week.","Yes, I think companies should do that. First, it helps employees to feel proud of where they work. My cousin's company gives everyone two days a year, and she often talks about teaching children to swim. Second, people from different departments get to know each other when they volunteer together. As a result, they work better as a team. Two days a year is a small price for a company to pay."]],
info:["Chương trình cho nhân viên mới",`Norwood Insurance: New Employee Orientation
Monday, February 3 · Training Center, 5th floor

8:45: Registration and coffee
9:15: Welcome (Irene Castell, Director)
9:45: Company history (canceled: speaker is ill)
9:45: Tour of the building (new; replaces company history)
11:00: Computer accounts and security (Raj Patel)
12:15: Lunch with your team leader, cafeteria
1:30: Health and pension plans (Lena Fischer)
3:00: Photographs for identity cards, Room 510

Please bring your passport and bank details.`,"Hello, this is Tomas Berg. I'm starting work at Norwood Insurance on Monday, and I have a few questions about the orientation.",
["Where will the orientation be held, and what do I need to bring?","My schedule says that there is a talk about the history of the company at nine forty-five. Is that still happening?","What will I be doing after lunch?"],
["It will be held at the Training Center on the fifth floor. Please bring your passport and your bank details.","Actually, that talk has been canceled because the speaker is ill. Instead, there will be a tour of the building at nine forty-five.","There are two things after lunch. At one thirty, Lena Fischer will explain the health and pension plans. After that, at three o'clock, you should go to Room 510 to have your photograph taken for your identity card."]],
op:["Du lịch và thị trấn nhỏ","Do you agree or disagree with the following statement? Tourism does more good than harm to small towns.",
"I agree that tourism does more good than harm, although it has to be managed carefully. The main reason is that it creates jobs. My grandparents live in a fishing village, and ten years ago, most young people left because there was no work. Since visitors started to come, several families have opened guesthouses and small restaurants, and my cousin has moved back from the city. Another reason is that tourism gives people a reason to protect their traditions. For instance, the village now holds a boat festival that had almost been forgotten. It is true that visitors can bring noise and trash. However, the town can use some of the money from tourism to solve those problems. For these reasons, I believe that tourism is mostly positive."]});
noi(4,{
read:["Lời dẫn bản tin kinh tế","In business news, the electronics manufacturer Albright and Sons has announced that it will relocate its headquarters to Rotterdam. The company, which employs approximately six thousand people, cited rising costs, a shortage of engineers, and difficulties with international shipping. Although no jobs will be lost immediately, analysts expect significant changes within eighteen months. The chief executive, Miriam Vogel, declined to comment."],
pic:["solar","This picture was taken outside a house on a bright, sunny day. There are two workers on the roof, and both of them are wearing yellow helmets for safety. The one on the left is kneeling and using a drill, while the other one is holding a large solar panel in position. Three panels have already been installed. A ladder is leaning against the front of the house, so that is probably how they climbed up. I guess the owners want to save money on electricity and use cleaner energy."],
resp:["Chăm sóc khách hàng","Imagine that a business magazine is preparing an article. You have agreed to take part in a telephone interview about customer service.",
["When was the last time you contacted a company about a problem, and how did you contact it?","Would you rather speak with a person or use an automatic chat program? Why?","Some companies reply to every customer complaint in public on the Internet. What are the advantages and disadvantages of doing this?"],
["The last time was in April, when a fan that I had ordered arrived broken. I sent the company an e-mail with a photo.","I would rather speak with a person, because an automatic program often gives me the same answer again and again.","The main advantage is trust. If I see that a company admits its mistakes and solves them quickly, I am more likely to buy something from it. Last year, I chose a hotel for exactly that reason. The disadvantage is that some customers may complain in public only to get a discount. In addition, a careless reply can be shared by thousands of people. So I think it's a good idea, as long as the employees are well trained."]],
info:["Lịch công tác có thay đổi",`Itinerary: Dr. Sylvia Marsh
Conference on Urban Water, Copenhagen

Tuesday, May 5
7:40 A.M.: Flight KB 218 to Copenhagen (arrives 9:50 A.M.)
1:00 P.M.: Lunch with Henrik Dahl, Hotel Nyhavn
3:30 P.M.: Visit to the city water plant (moved from Wednesday)

Wednesday, May 6
9:00 A.M.: Speech: Cities Without Floods, Main Hall
10:30 A.M.: Questions from journalists, Room B (maximum 20 minutes)
2:00 P.M.: Free (the plant visit was on this day before)
7:15 P.M.: Flight KB 225 (window seat requested, not confirmed)

Contact in Copenhagen: Freja Lund, 555-0184`,"Hi, this is Sylvia Marsh. I'm already on my way to the airport, and I left my itinerary on my desk. Could you check a few details for me?",
["When does my flight arrive in Copenhagen, and who am I having lunch with?","I believe I'm visiting the water plant on Wednesday afternoon. Could you confirm that?","Could you go over everything that I have to do on Wednesday, and tell me if anything is still uncertain?"],
["Your flight arrives at nine fifty A.M., and you're having lunch with Henrik Dahl at one o'clock at the Hotel Nyhavn.","Actually, the visit has been moved. You will now go to the water plant on Tuesday at three thirty, so your Wednesday afternoon is free.","Of course. On Wednesday, you will give your speech, Cities Without Floods, at nine o'clock in the Main Hall. Then, at ten thirty, you will answer questions from journalists in Room B, but for no more than twenty minutes. After that, you are free until your flight at seven fifteen in the evening. The only thing that is still uncertain is your seat. We asked for a window seat, but the airline hasn't confirmed it yet."]],
op:["Được yêu mến hay được kính trọng","Is it more important for a manager to be liked or to be respected by employees?",
"In my view, it is more important for a manager to be respected, and I would like to give two reasons. To begin with, managers sometimes have to make decisions that nobody enjoys. At my last job, our manager canceled a popular project because it was losing money. We were disappointed, but we accepted it, since she had always been honest with us and had explained the numbers clearly. If we had only liked her, we might have argued for weeks. Secondly, a manager who wants to be liked may avoid telling people about their mistakes. That feels kind at first, but in the long run, employees do not improve. Of course, a manager should be friendly, and the best ones are both liked and respected. Nevertheless, if I had to choose one, I would choose respect, because it lasts even in difficult times."]});

/* ===================== VIẾT ===================== */
viet(1,{
sent:[["icecream","child / ice cream","A man is giving an ice cream to a child."],["laundry","basket / floor","There is a basket of clothes on the floor."],["gym","woman / weights","The woman is lifting weights in the gym."]],
mail:["Hỏi về câu lạc bộ đi bộ",`From: Sunny Hills Walking Club
To: New members
Subject: Welcome!

Hello,

Thank you for your interest in the Sunny Hills Walking Club. We walk in the hills near the city every Sunday morning. Everyone is welcome. If you have any questions about the club, please write to us.

Dora Finch`,"Respond to the e-mail as if you want to join the club. In your e-mail, ask TWO questions and give ONE piece of information about yourself.",
`Dear Ms. Finch,

Thank you for your e-mail about the Sunny Hills Walking Club. I would like to join the club this month.

I have two questions. First, what time do you meet on Sunday mornings? Second, do I need to buy special shoes?

I moved to this city three weeks ago, and I work at a hotel near the river. I like walking, and I want to make new friends here.

I look forward to hearing from you.

Best regards,
Lan Pham`],
essay:["Ở nhà riêng hay căn hộ","Would you prefer to live in a house or in an apartment?",
`Some people like to live in a house with a garden. Other people prefer an apartment in the city. Both choices have good points. In my opinion, it is better to live in an apartment, and I have two main reasons.

The first reason is that an apartment is easier to take care of. A house has a garden, a roof, and many rooms, so there is always something to clean or repair. My uncle has a big house, and he spends almost every weekend working on it. Last month, he had to repair the roof after a storm, and it cost him a lot of money. I live in a small apartment with two rooms. I can clean it in one hour, and if something is broken, I just call the manager of the building. Because of this, I have more free time for my family and my hobbies.

The second reason is that apartments are usually close to everything. Most apartment buildings are in the center of the city, near shops, schools, and bus stops. For example, I can walk to my office in fifteen minutes, and there is a supermarket on the first floor of my building. My friend lives in a beautiful house outside the city, but he has to drive for one hour to get to work. He is often tired when he comes home, and he spends a lot of money on gas.

Of course, a house has more space, and it is quieter. Families with many children may need a house. However, I live with only my wife, so we do not need a lot of space.

In conclusion, I prefer to live in an apartment because it is easy to take care of and it is close to my work. It saves me time and money, and these two things are very important to me.`]});
viet(2,{
sent:[["subway","stand / because","The woman is standing because she will get off at the next station."],["salon","chair / while","The customer is sitting in a chair while the stylist is cutting his hair."],["shoes","box / next to","Several shoe boxes are stacked next to the salesman."]],
mail:["Để quên đồ ở phòng trọ",`From: Harbor View Inn
To: Minh Tran
Subject: Your recent stay

Dear Minh Tran,

Thank you for staying with us last weekend. While cleaning your room, we found a gray jacket and a phone charger. Are these things yours? Please let us know what you would like us to do with them. We would also be happy to hear what you thought of your stay.

Kind regards,
Olga Reyes, Manager`,"Respond to the e-mail as Minh Tran. In your e-mail, explain what the manager should do with the items, give ONE positive comment about your stay, and ask ONE question.",
`Dear Ms. Reyes,

Thank you very much for your e-mail about the things in my room. The gray jacket is mine, but the phone charger is not. I think it belongs to the guest who stayed there before me.

Could you please send the jacket to my office at 24 Lake Street? I will be happy to pay for the postage. You can give the charger to the front desk in case someone asks about it.

I enjoyed my stay at the inn. The breakfast was excellent, and I especially liked the fresh fruit and the view of the harbor.

I also have a question. I would like to come back with my parents in August. Do you have a room for three people on the ground floor?

Thank you again for your help.

Best regards,
Minh Tran`],
essay:["Dạy trẻ em quản lý tiền ở trường","Do you agree or disagree with the following statement? Schools should teach children how to manage money.",
`Most schools teach children mathematics, history, and science. However, many young people leave school without knowing how to use a bank card or how to save money. I strongly agree that schools should teach children how to manage money because this skill is useful for everyone, and not all parents can teach it.

First of all, everyone has to deal with money. Only a few students will become scientists or historians, but all of them will have to pay rent, buy food, and plan for the future. If they do not learn how to do this, they may make expensive mistakes. For example, when my brother got his first job, he spent his whole salary in ten days. He bought a new phone and ate at restaurants every evening. At the end of the month, he had to borrow money from our parents. He told me that nobody had ever shown him how to make a budget. After he learned to write down everything that he bought, he was able to save a little each month.

In addition, not every child can learn about money at home. Some parents are too busy, and others have problems with money themselves. If only some families talk about it, children from other families will have a disadvantage. A school can give the same lessons to everyone. The lessons do not have to be difficult. Students could plan a class trip with a small budget, or they could sell cookies and count the profit. Activities like these are fun, and children remember them for a long time.

Some people say that children already have too many subjects at school. That may be true, but one hour a week would be enough, and it could be part of the mathematics class.

In conclusion, I believe that schools should teach children how to manage money. It will help them to avoid mistakes, and it will give every child the same chance to have a good start in life.`]});
viet(3,{
sent:[["baggage","lift / off","A man is lifting a blue suitcase off the conveyor belt."],["moving","carry / while","Two men are carrying a sofa while the van is parked behind them."],["busstop","arrive / before","The woman opened her umbrella before the bus arrived."]],
mail:["Khiếu nại đơn in bị sai",`From: Bright Ink Printing
To: Hana Le
Subject: Order 7731

Dear Ms. Le,

Your order of 500 posters for the Riverside Food Festival was delivered this morning. We hope that you are pleased with the result. If there is anything else that we can do for you, please let us know.

Best wishes,
Colin Marsh, Customer Service`,"Respond to the e-mail as Hana Le. In your e-mail, explain TWO problems with the order and make ONE suggestion for how to solve them.",
`Dear Mr. Marsh,

Thank you for delivering order 7731 this morning. Unfortunately, there are two problems with the posters, and I am writing to ask for your help.

First, the date is wrong. The festival takes place on June 14, but the posters say June 24. I have checked the file that I sent you on Monday, and the date was correct there. Second, we ordered 500 posters, but there were only 420 in the boxes. My colleague and I counted them twice.

Because the festival is only three weeks away, we need to put up the posters by Friday. I would like to suggest that you print the 500 posters again with the correct date and send them to our office by Thursday afternoon. We could give the old ones to your driver at the same time. As the mistake was not ours, I hope that there will be no extra charge.

Please let me know today whether this is possible. You can reach me at this address until six o'clock.

Yours sincerely,
Hana Le`],
essay:["Công nghệ và cách người ta trò chuyện","Do you agree or disagree with the following statement? Technology has made it easier for people to communicate well with each other.",
`Thirty years ago, people wrote letters and waited a week for an answer. Today, we can send a message to the other side of the world in a second. It is therefore tempting to say that technology has made communication better. In my opinion, however, it has only made communication faster, and in many situations it has made it worse.

The main problem is that short messages leave out a great deal of information. When we speak face to face, we understand each other not only through words but also through the voice and the expression on a person's face. A text message has none of these. Last year, for example, I wrote "Fine" to a colleague who had asked me to change a report. I meant that I was happy to do it, but she thought that I was angry. We avoided each other for two days, although a conversation of thirty seconds would have solved everything.

Another reason is that technology makes it difficult to give someone our full attention. At restaurants, I often see families who are sitting at the same table but looking at four different screens. The same thing happens at work. During meetings, people answer e-mails while a colleague is presenting, and afterward they ask questions that have already been answered. We are connected to everyone, but we listen to no one.

It is true that technology has some real advantages. My aunt lives in Canada, and without video calls I would hardly know her children. For people who are separated by a long distance, these tools are wonderful. However, they work well because they are close to a real conversation, not because they replace it.

In conclusion, technology has given us more ways to communicate, but it has not taught us to communicate well. That still depends on patience, attention, and time. For this reason, I disagree with the statement, and I try to call or visit people whenever something is important.`]});
viet(4,{
sent:[["solar","install / so that","The workers are installing solar panels so that the family can save money on electricity."],["snow","although / still","Although the man is clearing the path, the snow is still falling."],["museum","protect / from","A red rope protects the vase from the visitors."]],
mail:["Từ chối lời mời nhưng đưa phương án khác",`From: Edmund Shaw, Institute of Design
To: Thao Nguyen
Subject: Invitation to teach

Dear Ms. Nguyen,

Several of our students attended your talk in March, and they have not stopped quoting it since. We would be honored if you would teach a six-week evening course on product design, beginning on September 7. Classes would meet on Mondays and Wednesdays from 6:30 to 8:30, and we are able to offer $1,800.

Would you consider joining us?

Edmund Shaw`,"Respond to the e-mail as Thao Nguyen. In your e-mail, politely decline the invitation, give ONE reason, make ONE alternative offer, and ask ONE question.",
`Dear Mr. Shaw,

Thank you for your kind invitation to teach a course at the Institute of Design. I was delighted to hear that your students enjoyed the talk in March.

Unfortunately, I will not be able to accept the invitation this time. My company is opening a new studio in September, and I will have to travel between the two offices every week until the end of November. If I agreed to teach twice a week, I am afraid that I would have to cancel some of the classes, and that would not be fair to your students.

However, I would be very happy to offer something smaller. I could give a full-day workshop on a Saturday in October, during which the students would design and test a simple product in teams. If it goes well, we might discuss a longer course for next spring, when my schedule will be much lighter.

If this idea interests you, could you tell me how many students would be likely to take part? The number would help me to decide what kind of materials to prepare.

Thank you again for thinking of me. I hope that we will find a way to work together.

Yours sincerely,
Thao Nguyen`],
essay:["Ai chịu trách nhiệm giảm rác thải","Some people believe that companies should be responsible for reducing waste. Others believe that this is mainly the responsibility of individual customers. Which opinion do you agree with?",
`Every year, enormous amounts of plastic, paper, and food are thrown away, and there is little disagreement that this must change. What people disagree about is who should act first. Although customers certainly play a part, I believe that the main responsibility lies with companies, since they control what is produced and have the means to change it.

The most important argument is that customers can only choose from what is offered to them. If every apple in the supermarket is wrapped in plastic, it makes little difference how much a shopper cares about the environment. I experienced this myself when I tried to avoid plastic for a month. By the second week, I was spending an hour a day traveling between small shops, and I still came home with bags that I did not want. A company, by contrast, can remove thousands of tons of packaging with a single decision. When a supermarket chain in my city stopped giving away free bags, for instance, the number used in its stores fell by more than half within a year.

Furthermore, companies have knowledge and resources that individuals lack. They employ engineers who can design products that last longer or that can be repaired. They also know exactly how much material they waste, whereas an ordinary family can only guess. If companies were required to pay for the waste that their products create, they would quickly find better solutions, because it would be in their own interest to do so.

Those who hold the opposite view argue that companies simply give people what they want. If customers refused to buy wasteful products, they say, those products would disappear. There is some truth in this, and customers should not use companies as an excuse for doing nothing. Nevertheless, it is unrealistic to expect millions of busy people to change their habits separately and at the same time.

In conclusion, reducing waste is a shared task, but the responsibility is not shared equally. Those who design, produce, and sell the goods have the greatest power to reduce waste, and they should therefore take the first step. Once they do, customers will find it far easier to follow.`]});
}
