/* ---------- Đề thi thử Nói và Viết số 9 đến 12, khó dần (lv: mức khó). Đề, bài mẫu và 4 tranh mới đều tự viết, tự vẽ ---------- */
{
const pa=(d,f,w=2.5)=>`<path d="${d}" fill="${f}" ${st(w)}/>`,rb=(x,y,w,h,f,r=4)=>bx(x,y,w,h,f,r,st()),cb=(x,y,r,f)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="${f}" ${st()}/>`;
const room=(a,b)=>bx(0,0,800,350,a)+bx(0,350,800,100,b)+bx(0,344,800,9,"#fff"),win=(x,y,w,h)=>rb(x-6,y-6,w+12,h+12,"#fff",6)+bx(x,y,w,h,"#bfe6f5",3)+ln(`M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}`,"#fff",6);
const bottle=(x,y,c)=>pa(`M${x-8} ${y}v-26q0-8 5-11v-9h6v9q5 3 5 11v26z`,c,2),plant=(x,y)=>pa(`M${x} ${y-36}q-46-16-42-66 34 14 42 66q0-62 22-86 26 40-18 86 26-36 48-30-4 32-48 34z`,"#58a05b")+pa(`M${x-24} ${y-38}h52l-8 38h-36z`,"#d2643a");
Object.assign(SCENES,{
recycle:{vi:"Tranh một điểm phân loại rác",desc:"Outside an apartment building, a woman drops a glass bottle into a green recycling bin. A man carries a stack of old newspapers toward a blue bin. There is a yellow bin between them. A cardboard box full of empty bottles is on the ground, and there are trees behind a low wall.",
 art:()=>bx(0,0,800,330,"#d5ecf7")+rb(-10,20,210,290,"#e9c9a8",2)+[50,130,210].map(y=>[30,116].map(x=>rb(x,y,50,46,"#bfe6f5",2)+ln(`M${x+25} ${y}v46`,"#fff",4)).join("")).join("")+tree(300,300,1)+tree(690,300,1.1)+rb(200,262,610,56,"#cfd4d8",2)+ln("M200 290h600M280 264v26M380 290v26M480 264v26M580 290v26M680 264v26","#aab4bc",3)+bx(0,316,800,134,"#c9ced4")+ln("M0 318h800","#fff",5)
 +[[330,"#58a05b"],[440,"#ffcb2e"],[550,"#5a86b8"]].map(([x,c])=>rb(x-42,292,84,116,c,8)+rb(x-48,276,96,22,c,8)+rb(x-26,282,52,9,"#2b2f36",4)+`<g transform="translate(${x} 350)">${[0,120,240].map(a=>`<g transform="rotate(${a})">${ln("M-10 -14L0 -26L12 -10","#fff",6)}</g>`).join("")}</g>`+cb(x-28,410,8,"#2b2f36")+cb(x+28,410,8,"#2b2f36")).join("")
 +man({x:222,y:314,long:1,top:"#f28bb1",leg:"#2f3a56",arms:[[36,20,84,18],[-12,38,-4,70]]})+bottle(314,266,"#7fc79a")
 +man({x:690,y:314,cap:"#c23b5e",top:"#e0a526",skin:SK2,face:-1,arms:[[-26,36,-62,42],[-14,40,-40,56]]})+[0,1,2,3,4].map(i=>rb(600,286-i*9,68,9,i%2?"#fff":"#eee6d6",1)+ln(`M608 ${290-i*9}h40`,"#8b95a0",1.5)).join("")+cb(622,296,9,SK2)
 +[78,98,118,138].map((x,i)=>bottle(x,376,["#7fc79a","#c98a4a","#bfe6f5","#7fc79a"][i])).join("")+box(60,364,98,58)},
interview:{vi:"Tranh một buổi phỏng vấn",desc:"In an office, a young man in a dark suit sits on one side of a desk with a folder on his lap. Two interviewers, a woman with glasses and a man with a beard, sit on the other side. The woman is writing notes on a sheet of paper. There is a glass of water on the desk, a large window behind them, and a plant in the corner.",
 art:()=>room("#e9edf5","#b9a08c")+win(330,46,300,180)+pa("M356 226v-70h40v70zM410 226v-104h46v104zM520 226v-84h44v84z","#c9dbe6",1.5)+rb(60,60,150,100,"#fff",3)+ln("M78 88h112M78 108h90M78 128h104","#8b95a0",5)+plant(740,412)
 +rb(112,250,18,140,"#59626e",6)+rb(118,356,104,16,"#59626e",6)+ln("M130 372v44M214 372v44","#59626e",7)
 +man({x:176,y:348,top:"#2f3a56",leg:"#2f3a56",arms:[[18,40,44,58],[24,42,50,62]],legs:[[56,4,60,68],[62,8,72,68]]})+pa("M190 330l58-12 8 14-60 14z","#ffcb2e")+cb(222,328,9,SKIN)
 +man({x:470,y:334,long:1,hair:"#8a4b25",glasses:1,down:1,top:"#c23b5e",face:-1,legs:[],arms:[[-24,38,-58,58],[-14,40,-30,60]]})+man({x:620,y:334,beard:1,skin:SK2,top:"#5a86b8",face:-1,legs:[],arms:[[-22,38,-48,58],[-14,40,-26,60]]})
 +rb(310,322,390,18,"#8d6430",4)+rb(326,340,18,86,"#6f452b",2)+rb(666,340,18,86,"#6f452b",2)+rb(344,340,322,44,"#a06a43",2)+pa("M378 322l10-12h52l-6 12z","#fff",2)+ln("M412 312l14-22","#e0483c",5)+cb(414,310,8,SKIN)+rb(520,292,20,30,"#dff2fa",3)+bx(522,302,16,18,"#a9d8ee")},
factory:{vi:"Tranh một dây chuyền nhà máy",desc:"In a factory, two workers in white coats and blue caps stand behind a conveyor belt and check jars of jam. One of them holds a jar up to the light. On the right, a robot arm puts lids on the jars. Cardboard boxes are stacked on a pallet on the left, and there are pipes along the ceiling.",
 art:()=>room("#e4eff0","#b7c0c4")+rb(-10,30,820,20,"#aab4bc",8)+rb(-10,62,820,14,"#e0a526",6)+[160,400,640].map(x=>rb(x,24,16,58,"#8b949d",3)).join("")+[250,500].map(x=>rb(x,110,110,70,"#cfe6ee",4)+ln(`M${x+55} 110v70`,"#fff",5)).join("")
 +man({x:300,y:314,coat:"#fff",top:"#fff",cap:"#5a86b8",long:1,arms:[[28,0,52,-34],[-16,36,2,52]],legs:[]})+rb(338,176,28,34,"#d6405a",5)+rb(336,170,32,9,"#ffcb2e",3)+cb(352,204,8,SKIN)
 +man({x:470,y:314,coat:"#fff",top:"#fff",cap:"#5a86b8",skin:SK2,down:1,face:-1,arms:[[-22,34,-40,54],[16,38,10,54]],legs:[]})
 +[240,560,740].map(x=>rb(x,390,20,36,"#8b949d",2)).join("")+rb(196,356,590,38,"#cfd4d8",4)+rb(180,330,620,34,"#59626e",16)+[210,280,350,420,490,560,630,700,770].map(x=>cb(x,347,12,"#aab4bc")).join("")
 +[214,268,400,540,592,644,700,756].map((x,i)=>rb(x-15,296,30,34,"#d6405a",5)+bx(x-9,306,18,12,"#fff",2)+(i>4?rb(x-17,289,34,9,"#ffcb2e",3):"")).join("")
 +rb(716,150,60,30,"#ff8a3c",6)+ln("M746 180L706 220L660 236",OL,24)+ln("M746 180L706 220L660 236","#ff8a3c",18)+cb(706,220,11,"#fff")+rb(650,232,20,30,"#59626e",3)+rb(634,262,52,11,"#59626e",3)+rb(738,76,16,76,"#8b949d",2)
 +box(26,346,66,56)+box(94,346,66,56)+box(56,290,66,56)+rb(16,402,152,12,"#a06a43",2)+ln("M30 414v10M90 414v10M154 414v10","#8d6430",8)},
window:{vi:"Tranh thợ lau kính tòa nhà",desc:"High on the outside of an office building, two workers wearing helmets stand on a hanging platform and clean the windows. The man on the left wipes the glass with a long tool, and the woman on the right holds a spray bottle. A bucket stands between them. Through one of the windows, an office worker can be seen at her desk.",
 art:()=>bx(0,0,800,450,"#7f9fb5")+[0,1,2,3].map(c=>[0,1,2].map(r=>rb(20+c*196,16+r*150,172,130,c==3&&r==1?"#fdf0d8":"#cfe8f3",3)+(c==3&&r==1?"":ln(`M${44+c*196} ${110+r*150}l60-74M${70+c*196} ${122+r*150}l30-38`,"#fff",7))).join("")).join("")
 +man({x:700,y:284,long:1,hair:"#8a4b25",top:"#f28bb1",face:-1,s:.72,legs:[],arms:[[-22,34,-50,46]]})+rb(616,262,160,34,"#a06a43",2)+rb(626,226,40,34,"#40464f",3)
 +ln("M90 0v350M560 0v350","#2b2f36",5)
 +man({x:200,y:318,cap:"#ffcb2e",helmet:1,vest:"#ff8a3c",top:"#4a78b0",arms:[[26,-6,56,-40],[20,16,44,-12]],legs:[[-4,45,-8,84],[14,45,18,84]]})+ln("M240 238L286 150",OL,9)+ln("M240 238L286 150","#aab4bc",5)+rb(262,132,56,14,"#2b2f36",3)+cb(256,206,8,SKIN)
 +man({x:440,y:318,cap:"#ffcb2e",helmet:1,vest:"#ff8a3c",top:"#58a05b",long:1,skin:SK2,arms:[[28,10,58,-14],[-14,36,-6,62]],legs:[[-4,45,-8,84],[14,45,18,84]]})+rb(488,214,20,32,"#7fc7e8",4)+pa("M490 214v-12h22v7h-9v5z","#e0483c",2)
 +pa("M300 372h48l-6 42h-36z","#5a86b8")+ln("M302 372q22-30 44 0",OL,3)
 +rb(66,414,520,18,"#8b949d",3)+rb(66,352,520,9,"#e0a526",3)+[70,240,410,574].map(x=>rb(x,352,9,64,"#e0a526",2)).join("")}
});
const LV={9:"Trung bình khá",10:"Khá khó",11:"Khó",12:"Rất khó"};
const RD=t=>({type:"read",title:"Đọc to",text:t}),PC=(s,m)=>({type:"pic",title:"Tả tranh",scene:s,model:[m]}),
 ST=(s,w,m)=>({type:"sent",title:"Viết câu theo tranh",scene:s,words:w,ask:[`Viết MỘT câu tả tranh, dùng: ${w}`],model:[m]}),
 RS=(intro,ask,model)=>({type:"resp",title:"Trả lời câu hỏi",intro,ask,model}),IN=(info,intro,ask,model)=>({type:"info",title:"Trả lời theo thông tin",info,intro,ask,model}),
 OP=(q,m)=>({type:"op",title:"Nêu ý kiến",ask:[q+" Give reasons and examples to support your opinion."],model:[m]}),
 ML=(info,ask,m)=>({type:"mail",title:"Trả lời email",info,ask:[ask],model:[m]}),ES=(q,m)=>({type:"essay",title:"Viết bài luận",ask:[q+" Give reasons and examples to support your opinion. (at least 300 words)"],model:[m]});
const add=(k,n,min,ts)=>{const sk=k[0];SWEX[k]={name:`Đề ${sk=="S"?"Nói":"Viết"} số ${n}`,sk,min,lv:LV[n],ids:ts.map((t,i)=>{const id=`x${sk.toLowerCase()}${n}-${i+1}`;TASKS.push({...t,id,ex:k});return id})}};

/* ===== Nói ===== */
add("S9",9,20,[
RD("Welcome to the Lakeside Craft Center. Today's tour begins in the pottery workshop, continues through the glass gallery, and ends at our gift shop. Please do not touch the pieces that are drying on the shelves, because they break very easily. If you would like to make your own cup, bowl, or vase, sign up at the front desk before noon."),
RD("This is a message for Mr. Osborne from Greenway Appliances. The refrigerator that you ordered last Thursday has arrived, and we can deliver it on Tuesday, Wednesday, or Friday. Our drivers need about thirty minutes to install it and remove your old one. Please call us back at your earliest convenience to choose a delivery time."),
PC("pottery","This picture was taken in a pottery studio. On one side, a woman in an apron is sitting at a pottery wheel. She is shaping a clay pot with both hands, and she looks very focused. Behind her, a man is carrying a tray of cups. I think he is going to put them in an oven. In the background, many vases are lined up on the wall shelves. There is also a bucket on the floor. It looks like a quiet and creative place to work."),
PC("vet","This picture was taken in an animal clinic. In the middle, a brown dog is standing on a table. A veterinarian in a white coat is examining the dog carefully. On the other side of the table, the owner is standing with one hand on the dog's back. Maybe she is trying to keep it calm. There is a pet carrier on the floor, and I can see a cabinet with some bottles on the wall. The dog looks a little nervous, but it is in good hands."),
RS("Imagine that a health magazine is preparing an article. You have agreed to take part in a telephone interview about sleep.",
["What time do you usually go to bed, and how many hours do you sleep?","What do you usually do in the hour before you go to sleep?","What advice would you give to someone who has trouble sleeping? Why?"],
["I usually go to bed around eleven o'clock, and I sleep about seven hours on weekdays.","In the hour before I go to sleep, I take a warm shower and then read a few pages of a book.","I would advise that person to turn off their phone one hour before bed. When I used to watch videos at night, I couldn't fall asleep until one in the morning. After I started leaving my phone in the living room, I slept much better. I would also suggest going to bed at the same time every day because the body likes a regular schedule."]),
IN("Bright Path Career Fair\nThursday, May 14 · Hall B, Westfield Convention Center\n\n9:00    Doors open\n9:30    Talk: Writing a Strong Résumé (Nadia Flores)\n10:30   Company booths open (32 companies)\n1:00    Talk: Answering Difficult Questions (Peter Lang)\n2:30    Practice interviews (sign up at the desk; limit: 40 people)\n4:30    Closing\n\nEntrance: free · Résumé check: $5",
"Hello, I saw a poster about the Bright Path Career Fair, and I have a few questions.",
["Where will the fair be held, and what time do the doors open?","I heard that I have to pay five dollars to get in. Is that right?","I can only come after lunch. What can I still take part in?"],
["The fair will be held in Hall B at the Westfield Convention Center, and the doors open at nine o'clock.","Actually, that's not correct. The entrance is free. You only pay five dollars if you want someone to check your résumé.","There are still two things you can join in the afternoon. First, at one o'clock, Peter Lang will give a talk called Answering Difficult Questions. Then, at two thirty, there will be practice interviews. Only forty people can join them, so please sign up at the desk. The fair closes at four thirty."]),
OP("Do you agree or disagree with the following statement? It is better to learn a new skill from a teacher than to learn it alone.",
"I agree that it is better to learn from a teacher, and I have two reasons. First, a teacher can correct your mistakes right away. For example, when I started to play the guitar, I watched videos at home for six months, but I held my hand in the wrong way. My teacher noticed it in the first lesson. Second, a teacher helps you to continue. When I study alone, I often stop after two weeks because nobody is waiting for me. With a class every Monday, I practice regularly. Of course, lessons cost money, but they save a lot of time. For these reasons, I prefer learning from a teacher.")]);

add("S10",10,20,[
RD("Good evening, and here is your regional weather forecast. A strong storm is moving in from the northwest, bringing heavy rain, thunder, and gusts of up to seventy kilometers an hour. Residents along the coast should secure outdoor furniture, avoid unnecessary travel, and charge their phones. Conditions are expected to improve gradually by Thursday afternoon."),
RD("Thank you for joining this training session on workplace safety. Over the next three hours, we will discuss how to report an accident, how to store chemicals, and what to do during a fire. Although some of this information may seem obvious, most injuries happen when experienced workers become careless. Let's begin by opening our manuals to page seventeen."),
PC("tailor","This picture was taken in a tailor's shop. In the foreground, a woman is sitting at a table and using a sewing machine. She is looking down at the cloth, so I think she is concentrating on her work. There is a pair of scissors on the table. Behind her, rolls of colorful cloth are stacked on the shelves. On one side, a blue dress is displayed on a stand, and three shirts are hanging on a rail. They may be waiting for customers to pick them up. The shop is small, but it is very well organized."),
PC("fence","This picture was taken in someone's yard on a nice day. In the foreground, a man in a cap is painting a wooden fence white. Part of the fence has not been painted yet, so he still has a lot of work to do. A woman is walking across the grass, and she is carrying a can of paint. She is probably bringing it to him. What I find funny is the black cat that is sitting on top of the fence. There is also a ladder on the grass. It looks like a typical weekend project for a couple."),
RS("Imagine that a city council is planning to improve public libraries. You have agreed to take part in a telephone interview about libraries in your area.",
["When was the last time you visited a library, and what did you do there?","Apart from borrowing books, what do people in your area use the library for?","If your library received extra money, how should it be spent? Why?"],
["The last time I visited a library was in September, and I prepared for an exam there with two classmates.","In my area, many students use the library to study because it is quiet and has free internet. Some parents also bring their children to story time.","I think the money should be spent on longer opening hours. My library closes at five, so people who work during the day can never use it. If it stayed open until nine, many more people would come. I would also buy some comfortable chairs and extra computers, since older people in my town often need help with online forms."]),
IN("Travel Plan: Ms. Helen Brandt\n\nMonday, September 7\n7:40 a.m.     Flight HA 218 to Denver (arrives 10:05)\n12:00 p.m.    Lunch with Carlos Ruiz, Alpine Foods\n3:00 p.m.     Factory visit (safety shoes required)\nHotel: Summit Inn, 2 nights\n\nTuesday, September 8\n9:30 a.m.     Contract meeting, Alpine Foods head office\n1:00 p.m.     Presentation to sales team (moved from 11:00)\n6:30 p.m.     Dinner: canceled\n\nWednesday, September 9\n11:15 a.m.    Flight HA 305 home",
"Hi, this is Helen Brandt. I left my travel plan at the office, and I need to check a few things before my trip.",
["What time does my flight to Denver leave, and when does it arrive?","I'm giving my presentation at eleven on Tuesday morning, right?","Could you go over everything I'm doing on Monday after I land?"],
["Your flight, HA two eighteen, leaves at seven forty in the morning and arrives in Denver at five past ten.","Actually, the time has changed. Your presentation to the sales team has been moved from eleven to one o'clock on Tuesday afternoon.","Of course. After you land, you will have lunch with Carlos Ruiz from Alpine Foods at noon. Then, at three o'clock, you are going to visit the factory. Please remember to bring safety shoes because they are required. After that, you can check in at the Summit Inn, where you are staying for two nights."]),
OP("Some companies ask employees to share one large open office. Others give every employee a private room. Which do you think is better for a company?",
"I think that private rooms are better for a company, although they are more expensive. The first reason is concentration. In my last job, thirty people worked in one open space, and I was interrupted every few minutes. For example, a report that should take one hour often took me a whole morning. The second reason is privacy. Employees sometimes need to discuss salaries, health problems, or complaints, and they cannot do that if everyone is listening. Some people say that open offices improve teamwork. However, a company can solve that with a comfortable meeting room. In short, people do their best work when they have a quiet place to think, so I believe private rooms are worth the cost.")]);

add("S11",11,20,[
RD("In tonight's business report, shares of the Norwegian shipping company Halvorsen rose sharply after the firm announced an unexpected partnership. Analysts had predicted a difficult quarter, particularly because of rising fuel prices, higher insurance costs, and a shortage of qualified engineers. Nevertheless, the chief executive described the results as thoroughly encouraging, and promised further investment throughout the region."),
RD("Thank you for your interest in the Whitmore Botanical Institute. Our greenhouses, laboratories, and archives are ordinarily closed to the public; however, on the third Saturday of each month, visitors may explore them with a specialist. Reservations are essential, photography is permitted without a flash, and children under twelve must be accompanied by an adult."),
PC("cabin","This picture was taken inside an airplane during a flight. In the center, a flight attendant is standing in the aisle and pouring a drink from a pot. In front of her, there is a cart with bottles and cups on it. On one side, a man in the window seat is reading a magazine. The woman next to him is sleeping with a blanket over her, so the attendant is probably trying to be quiet. The bins above the seats are closed. It might be a long flight, because the passengers seem relaxed and comfortable."),
PC("recycle","This picture was taken outside an apartment building. There are three recycling bins in the center: a green one, a yellow one, and a blue one. On the left, a woman in a pink top is dropping a glass bottle into the green bin. On the ground next to her, there is a cardboard box full of empty bottles, so she will probably be there for a while. On the right, a man in a red cap is carrying a stack of old newspapers toward the blue bin. In the background, I can see a low wall and some trees. I think the residents care about the environment."),
RS("Imagine that a bank is studying how people manage their money. You have agreed to take part in a telephone interview about spending and saving.",
["How do you usually pay for things, and has that changed in the last few years?","What was the last expensive item you bought, and how did you decide on it?","Should schools teach students how to manage money? Why or why not?"],
["I usually pay with my phone. Five years ago, I always carried cash, but now almost every shop accepts mobile payments.","The last expensive item I bought was a laptop. I compared four models online and asked a colleague who knows a lot about computers.","Yes, I strongly believe that schools should teach it. Most of us learn about money only after we have made mistakes. For instance, when I got my first credit card, I didn't understand how interest worked, and it took me a year to pay everything back. If students learned how to plan a budget and compare loans, they would avoid that kind of problem. It is as useful as any other subject."]),
IN("Harbor View Conference Rooms: price list and bookings for June 18\n\nCoral: 12 seats, screen\n  half day $90 · full day $160\nPearl: 30 seats, screen, microphone\n  half day $150 · full day $270\nIsland: 80 seats, screen, microphones, stage\n  half day $320 · full day $590\n\nBookings, June 18\nCoral: free all day\nPearl: booked 8:00–12:00, free from 1:00\nIsland: closed for repairs until June 20\n\nCoffee service: $4 per person (order 3 days before)\n10% discount for a full-day booking on weekdays",
"Hello, I'd like to hold a meeting at Harbor View on June 18, which is a Thursday. Could you help me with some information?",
["How many people can sit in the Pearl room, and what equipment does it have?","We may have sixty people, so I'd like to reserve the Island room for that day. That's possible, isn't it?","If only ten of us come, we could use the Coral room for the full day, with coffee. What should I know about the price and the coffee?"],
["The Pearl room has thirty seats, and it is equipped with a screen and a microphone.","I'm afraid it isn't. The Island room is closed for repairs until June twentieth, so it is not available on the eighteenth.","The Coral room is free all day on June eighteenth. A full day costs one hundred sixty dollars, but you will get a ten percent discount because it is a weekday. That makes it one hundred forty-four dollars. Coffee is four dollars per person, so it would be forty dollars for ten people. Please order the coffee at least three days before the meeting."]),
OP("Do you agree or disagree with the following statement? Companies should judge employees by their results, not by the number of hours they work.",
"I agree with this statement, although I would add one condition. First of all, long hours do not always mean good work. For example, one of my colleagues used to stay in the office until nine every evening, but he spent much of the day chatting. Another colleague left at five and finished twice as many projects. If the company had looked only at hours, it would have rewarded the wrong person. In addition, people who are judged by results are free to organize their time, so they feel trusted and they are less likely to quit. My condition is that the goals must be realistic. Otherwise, employees will simply work all night to reach them. As long as the targets are fair, I am convinced that results matter far more than hours.")]);

add("S12",12,20,[
RD("Ladies and gentlemen, it is a privilege to introduce this evening's keynote speaker. Throughout a remarkable career, Professor Eleanor Whitfield has advised governments, established three research laboratories, and published over forty articles on sustainable architecture. Her latest project, a neighborhood built entirely from recycled materials, has attracted worldwide attention. Please join me in giving her an enthusiastic welcome."),
RD("Owing to unforeseen technical difficulties, the northbound express has been temporarily suspended between Ellsworth and Kingsbury. Passengers holding valid tickets may transfer to the replacement coaches, which depart approximately every quarter of an hour, or request a full reimbursement at the service desk. We sincerely apologize for the disruption, and we appreciate your patience, cooperation, and understanding."),
PC("interview","This picture was taken in an office, and it seems to be a job interview. On the left, a young man in a dark suit is sitting with a yellow folder on his lap. He looks slightly nervous. Two interviewers are sitting across the desk from him. The woman, who is wearing glasses, is writing something on a sheet of paper, while the man with a beard is listening. There is a glass of water on the desk, which was probably prepared for the young man. Behind them, a large window looks out on some tall buildings, and there is a plant in the corner. I hope he gets the position."),
PC("factory","This picture was taken in a food factory. Two workers in white coats and blue caps are standing behind a conveyor belt that is covered with jars of red jam. The woman on the left is holding a jar up to the light, probably to make sure that nothing is wrong with it. Next to her, a man is looking down and checking the other jars. On the right, an orange robot arm is putting lids on the jars. In the foreground on the left, some cardboard boxes have been stacked on a pallet, so they may be ready to be shipped. Several pipes run along the ceiling. Everything looks clean and modern."),
RS("Imagine that a television program is making a series about technology in daily life. You have agreed to take part in a telephone interview about smart machines at home and at work.",
["Which machine in your home do you depend on the most, and why?","Has a new technology ever made your work or studies more difficult? What happened?","Some people worry that machines will replace human workers. How should governments respond? Why?"],
["I depend on my washing machine the most, because without it I would spend at least five hours a week washing clothes by hand.","Yes, it has. Last year our school changed to a new online system, and nobody could submit homework for a week because it kept crashing.","I think governments should pay for training programs rather than try to stop the technology. When my uncle's factory bought robots, twenty people lost their jobs, but those who took a six-month course were hired back to maintain the machines. If training is free, workers of any age can adapt. Governments should also support families during that period, since nobody can study well when they are worried about rent."]),
IN("Northgate Museum: volunteer schedule, week of October 5\n\nTicket desk\n  Mon–Fri 9:00–1:00 · Sat–Sun 9:00–2:00\nGallery guide\n  Mon–Fri 1:00–5:00 · Sat–Sun closed for training (Oct. 10–11)\nChildren's corner\n  Mon–Fri not available · Sat–Sun 10:00–12:30\n\nRequirements\nTicket desk: none\nGallery guide: 2 training sessions + one foreign language\nChildren's corner: experience with children; age 21 or over\n\nBenefits: free lunch on shifts of 4 hours or more, 25% off in the shop\nCoordinator: Imelda Cho (ext. 46). Apply by September 25.",
"Hello, I'm a university student, and I'm interested in volunteering at the Northgate Museum. I was hoping you could answer some questions.",
["Who should I contact about volunteering, and what is the deadline?","I'm nineteen, and I love working with kids. I could help in the children's corner on Saturday, couldn't I?","I speak French, and I'm free only on weekday afternoons. Which job would suit me, and what would I need to know about it?"],
["You should contact the coordinator, Imelda Cho, at extension forty-six, and you need to apply by September twenty-fifth.","I'm sorry, but that won't be possible. Volunteers in the children's corner must be twenty-one or over, and they also need experience with children.","The gallery guide job would suit you very well. The shift is from one to five, Monday to Friday. Guides need a foreign language, so your French is perfect, but you also have to complete two training sessions first. Since each shift is four hours long, you would get a free lunch, and all volunteers receive twenty-five percent off in the shop."]),
OP("Some people believe that a leader should make important decisions alone. Others think that a leader should always ask the team first. Which opinion do you agree with?",
"In my opinion, a good leader should ask the team first in most situations, but should still take responsibility for the final decision. The main reason is that employees often know details that a manager cannot see. For example, my former company once bought expensive software without asking anyone who would use it. It did not work with our old printers, and the company lost thousands of dollars. A ten-minute conversation would have prevented that. Another reason is motivation. People support a plan more willingly when they have helped to shape it, even if their own idea was not chosen. Admittedly, there are emergencies in which there is no time for discussion, and then a leader has to act alone. However, such cases are rare. That is why I believe that listening first is a sign of strength, not weakness.")]);

/* ===== Viết ===== */
add("W9",9,60,[
ST("pottery","shape / with","A woman in an apron is shaping a clay pot with both hands."),
ST("vet","examine / while","A veterinarian is examining a dog while its owner stands next to it."),
ST("farm","feed / chickens","A woman in a straw hat is feeding some chickens on a farm."),
ST("dining","set / for","A long table has been set for a special dinner."),
ST("florist","hand / to","The florist is handing a bouquet to a customer across the counter."),
ML("From: Harriet Boyle, Greenleaf Apartments\nTo: All residents\nSubject: New rules for the shared kitchen\n\nDear residents,\n\nSeveral people have complained that the shared kitchen on the second floor is often dirty in the evening. Before we decide on new rules, we would like to hear from the people who use it. What problems have you noticed, and what do you think we should do?",
"Respond to the e-mail as a resident. In your e-mail, describe TWO problems with the kitchen and make TWO suggestions.",
`Dear Ms. Boyle,

Thank you for asking the residents for their opinions. I cook in the shared kitchen almost every evening, and I have noticed two problems.

First, some people leave dirty dishes in the sink overnight, so nobody else can use it in the morning. Second, the refrigerator is too full because there is a lot of old food that does not belong to anyone.

I would like to suggest two simple changes. We should write our names and the date on everything in the refrigerator, and the building staff could throw away old food every Friday. I also think that we should make a cleaning schedule so that each apartment is responsible for one week.

I would be happy to help you prepare the schedule.

Best regards,
Tuan Bui, Apartment 206`),
ML("From: Marcus Webb, Webb & Daughters Catering\nTo: Ngoc Vu\nSubject: Your order for March 20\n\nDear Ms. Vu,\n\nThank you for choosing us for your company's anniversary lunch. We have received your order for 45 guests. Before we begin to prepare, please tell us if there is anything we should know about your guests or the place. We want everything to be perfect.",
"Respond to the e-mail as Ngoc Vu. In your e-mail, give TWO pieces of information about the lunch, ask ONE question, and make ONE request.",
`Dear Mr. Webb,

Thank you for your message. We are all looking forward to the lunch on March 20, and there are two things that you should know.

First of all, six of our guests are vegetarians, and one of them cannot eat nuts. Second, the lunch will take place on the fifth floor, but the elevator is quite small, so your staff may need extra time to bring everything up.

I also have a question about the tables. Do you provide tablecloths and glasses, or do we have to rent them somewhere else?

Finally, could you please send me the final menu by March 12? I would like to print it for every table.

Thank you for your help.

Sincerely,
Ngoc Vu`),
ES("Some people like to plan their free time carefully. Others prefer to decide what to do at the last minute. Which do you prefer?",
`Free time is limited for most of us, especially when we have a job or a family. Some of my friends write a plan for every weekend, while others wake up on Saturday and decide what to do. I prefer to plan my free time because a plan helps me to do more, to save money, and to spend time with the people I care about.

First, I do more interesting things when I have a plan. In the past, I often thought about what to do until noon, and then half of the day was already gone. In the end, I usually stayed at home and looked at my phone. Now I choose one activity on Thursday evening. As a result, I have visited six museums and climbed two mountains this year. I would never have done that without a plan.

Second, planning saves money. Tickets for trains, concerts, and hotels are often cheaper if you buy them early. For example, last summer my sister and I booked a trip to the sea two months before we left. We paid half of the price that my colleague paid for the same hotel in the last week. With the money that we saved, we were able to take a boat tour.

In addition, my friends and family are busy people. If I call them on Saturday morning, they usually have something else to do. However, if we agree on a day two weeks earlier, everybody can come. My grandmother is always happy when she knows that we will have lunch together on the first Sunday of the month.

Some people say that plans make free time feel like work. I understand this opinion, and I do not plan every hour. I choose one main activity, and I leave the rest of the day open for surprises.

In conclusion, I prefer to plan my free time. A simple plan helps me to use my time and my money well, and it gives me something to look forward to during the week.`)]);

add("W10",10,60,[
ST("tailor","sew / shelves","A woman is sewing at a table in front of shelves full of colorful cloth."),
ST("fence","paint / that","The man is painting a fence that has a black cat on top of it."),
ST("gym","exercise / next to","A man is exercising on a treadmill next to a water bottle."),
ST("fishing","fish / hoping","A man in a hat is fishing on the dock and hoping to catch another fish."),
ST("moving","lift / into","Two men are lifting a sofa and carrying it into the house."),
ML("From: Gerald Simms, Customer Care, Nordwind Airlines\nTo: Phuc Dao\nSubject: Your complaint\n\nDear Mr. Dao,\n\nWe are sorry to learn that your suitcase was damaged on your flight from Oslo on November 3. We would like to solve this problem as quickly as possible. Please describe the damage and tell us how you would like us to help you. We may offer a repair, a new suitcase, or a payment.",
"Respond to the e-mail as Phuc Dao. In your e-mail, describe TWO problems with the suitcase, explain WHICH solution you prefer and why, and ask ONE question.",
`Dear Mr. Simms,

Thank you for your quick reply. I picked up my suitcase in Hanoi on November 3, and I immediately noticed two problems. One of the wheels was completely missing, so I had to carry the suitcase to the taxi. In addition, there was a long crack on the side, and rain got in and damaged two of my shirts.

I would prefer a payment rather than a repair. The suitcase is four years old, and a repair shop in my area told me that it would cost more to fix it than to buy a new one. I have attached some photos and the receipt from the shop.

Could you please tell me how long it will take before I receive the money? I have to travel again for work in three weeks, so I need to buy a new suitcase soon.

I look forward to hearing from you.

Sincerely,
Phuc Dao`),
ML("From: Alicia Romero, Human Resources\nTo: All department heads\nSubject: Interns this summer\n\nThis summer, eight university students will work with us for six weeks. We would like each department to accept two of them. Please let me know what the students could do in your department, and tell me about any difficulties you expect. I have to send the final plan to the director on Friday.",
"Respond to the e-mail as the head of a department. In your e-mail, describe TWO tasks for the students, explain ONE problem, and make ONE suggestion.",
`Dear Alicia,

Thank you for organizing the summer program. The marketing department would be glad to welcome two students, and we have plenty of work for them.

One student could help us to update the product photos on our website, which are more than three years old. The other could call customers and ask them about our new packaging. Both tasks would teach them something useful, and they are not too difficult for beginners.

However, there is one problem. Half of my team will be on vacation in the first two weeks of July, so there will not be enough people to train the students properly.

I would therefore suggest that our two students start on July 15 instead of July 1. They could spend the first two weeks in the sales department, where they would learn about our products.

Please let me know if this would be possible.

Best regards,
Quan Ho, Marketing`),
ES("Do you agree or disagree with the following statement? Employees should be allowed to refuse work messages in the evening and on weekends.",
`Thanks to smartphones, many people can now be reached by their company at any time. A message from a manager may arrive during dinner, at a wedding, or on the beach. I agree that employees should be allowed to refuse work messages in the evening and on weekends, because rest is necessary for good health, for good work, and for good planning.

To begin with, people who never stop thinking about work become tired and sick. My cousin works for a small advertising company, and her boss used to write to her at eleven o'clock at night. She did not have to answer, but she felt that she should. After a year, she could not sleep well, and her doctor told her to take a month off. The company lost a good employee for a month because of messages that could easily have waited until the morning.

Moreover, rest improves the quality of work. When I have a free weekend, I come back on Monday with fresh ideas. On the other hand, when I have answered e-mails on Sunday, I feel as if the week had never ended. I make more mistakes, and I need more time for simple tasks.

Another reason is that clear limits force a company to organize its work better. If managers know that nobody will reply after six, they will ask their questions earlier in the day. In my office, we introduced such a rule two years ago. At first, some people were worried, but we soon noticed that our meetings became shorter and our plans became clearer.

Of course, there are exceptions. Doctors, firefighters, and people who repair computer systems must sometimes be available at night. However, they should know their schedule in advance, and they should be paid for this time.

In conclusion, I believe that employees should have the right to ignore work messages in their free time. Companies that respect this right will have healthier workers, better results, and fewer unnecessary emergencies.`)]);

add("W11",11,60,[
ST("cabin","pour / so that","The flight attendant is pouring a drink carefully so that she does not wake the sleeping passenger."),
ST("recycle","throw away / instead of","The woman is recycling her glass bottles instead of throwing them away with the other trash."),
ST("seminar","arrange / before","The chairs in the seminar room have been arranged in rows before the audience arrives."),
ST("delivery","package / as soon as","The woman opened the door as soon as the delivery man arrived with her package."),
ST("bikes","park / unless","You should not park your bicycle here unless there is a free place next to the wall."),
ML("From: Dr. Louise Hartmann, Program Director\nTo: Khanh Mai\nSubject: Invitation to speak\n\nDear Khanh Mai,\n\nWe read your article about water use in small hotels with great interest, and we would like to invite you to speak at the Green Tourism Forum in Lisbon on April 16. Each talk lasts forty minutes. We can pay for your flight and two nights at a hotel. Please let us know whether you are able to come, and tell us what you plan to talk about.",
"Respond to the e-mail as Khanh Mai. In your e-mail, accept the invitation, give TWO pieces of information about your talk, explain ONE problem, and make ONE request.",
`Dear Dr. Hartmann,

Thank you very much for your kind invitation. I would be delighted to speak at the Green Tourism Forum on April 16.

My talk will be based on a two-year study of thirty family hotels in central Vietnam. I will first show how these hotels reduced their water use by almost a third without spending much money. After that, I will explain why some of the changes failed, since I believe that people can learn as much from failure as from success.

Unfortunately, there is one difficulty. I have to teach a class in Hue on the morning of April 15, so I cannot leave before that afternoon. If my flight is delayed, I might not arrive in Lisbon until noon on the 16th.

Would it therefore be possible to schedule my talk for the late afternoon? This would give me enough time to reach the forum and to check my slides.

I look forward to meeting you in Lisbon.

Yours sincerely,
Khanh Mai`),
ML("From: Desmond Clarke, Regional Manager\nTo: Store managers\nSubject: Falling sales\n\nSales in our region have fallen by 12 percent since January, although the number of visitors to our stores has hardly changed. In other words, people come in, but they leave without buying anything. I would like every store manager to tell me what might be causing this, and what we could try next month. Please be honest; I am not looking for someone to blame.",
"Respond to the e-mail as a store manager. In your e-mail, explain TWO possible reasons for the problem, make TWO suggestions, and ask ONE question.",
`Dear Mr. Clarke,

Thank you for asking for our honest opinions. I have talked to my staff and to several customers, and I believe that there are two main reasons for the fall in sales.

First, many visitors compare our prices with online shops on their phones while they are standing in front of the shelf. Our prices are often only slightly higher, but customers do not know that we offer free repairs for two years. Second, the waiting time at the cash desk has become much longer since we reduced the number of part-time workers. Last Saturday, I saw five people put their items back and leave.

I would like to make two suggestions. We should put a clear sign about our free repairs next to every expensive product. In addition, we could hire students for the busiest hours, from Friday evening to Sunday.

Before I plan next month, may I ask one question? Would the head office pay for the extra staff, or should the money come from my own budget?

Kind regards,
Vy Trinh
Manager, Riverside store`),
ES("Do you agree or disagree with the following statement? It is better for a company to have employees with different backgrounds and opinions than employees who think alike.",
`When a company hires new people, it is tempting to choose candidates who resemble those who already work there. Such teams get along easily and rarely argue. Nevertheless, I agree that a company benefits more from employees with different backgrounds and opinions, because they notice more problems, understand more customers, and learn more from one another.

The most important advantage is that a diverse team is less likely to make a serious mistake. If everyone thinks in the same way, nobody asks uncomfortable questions. For example, a furniture company in my town designed a beautiful chair, and all of the designers, who were young and tall, were enthusiastic about it. It was a retired nurse in the service department who pointed out that older people would not be able to stand up from it. The company changed the design before it was produced, and that single comment probably saved a fortune.

Furthermore, customers are not all alike, so employees should not be either. A few years ago, I worked for a travel agency whose staff came from five different countries. When a family from Korea or Brazil contacted us, there was always a colleague who knew what they might expect. As a consequence, our agency received excellent reviews, while a competitor with a much larger office struggled to attract visitors from abroad.

Admittedly, differences can also cause conflict. Meetings take longer when people disagree, and misunderstandings are more common when colleagues do not share the same habits. However, I consider this a price worth paying. With a patient manager and clear rules for discussion, most disagreements lead to better solutions. In my experience, a team that never argues is usually a team in which somebody is afraid to speak.

In conclusion, employees who think alike may create a comfortable atmosphere, but comfort is not the main goal of a business. A company that welcomes different opinions is better prepared for new markets and unexpected problems. For these reasons, I am convinced that variety is one of the greatest strengths a company can have.`)]);

add("W12",12,60,[
ST("interview","candidate / whether","The interviewers are trying to decide whether the candidate is suitable for the job."),
ST("factory","inspect / in case","The workers are inspecting every jar in case one of them is broken."),
ST("window","even though / height","The workers are cleaning the windows even though they are standing at a great height."),
ST("stage","performance / no longer","The performance is over, and the audience is no longer in the theater."),
ST("beach","unoccupied / despite","The two beach chairs are unoccupied despite the beautiful weather."),
ML("From: Beatrice Lindqvist, Lindqvist Design Studio\nTo: Hoa Lam\nSubject: Concerns about our contract\n\nDear Hoa Lam,\n\nWe have enjoyed working with your printing company for six years. However, the last two deliveries arrived late, and the colors of our spring catalog were noticeably different from the sample that we had approved. Another printer has now offered us a price that is 15 percent lower. Before we make a decision about next year's contract, we would like to hear what you have to say.",
"Respond to the e-mail as Hoa Lam. In your e-mail, explain ONE reason for the problems, describe TWO things that your company will do to improve, make ONE offer, and make ONE request.",
`Dear Ms. Lindqvist,

Thank you for being so open with us. You have every right to be disappointed, and I would like to apologize sincerely for the late deliveries and for the quality of the spring catalog.

The reason for both problems was the same. In February, we replaced our oldest printing machine, and our staff had not been fully trained when your orders arrived. We should have informed you at that time, and I regret that we did not.

Since then, we have taken two steps. All of our operators have completed a three-week training course, and a senior colleague now compares every order with the approved sample before it leaves the building. In addition, you will receive a message with the exact delivery date as soon as printing begins.

Although we cannot match a price that is 15 percent lower, we would be happy to print your summer catalog at half the usual cost, so that you can judge our work without any risk.

Could you please give us the chance to present the new samples in person before you make your decision? I would gladly visit your studio at any time next week.

Yours sincerely,
Hoa Lam`),
ML("From: Office of the Mayor, Town of Ashbury\nTo: Residents of Mill Street\nSubject: Plan for a car-free street\n\nThe town is considering closing Mill Street to cars between 10 a.m. and 8 p.m. starting next spring. We expect cleaner air and more visitors for local shops, but we realize that the change may cause difficulties for some residents and businesses. Before the vote on December 4, we invite you to share your views in writing.",
"Respond to the e-mail as the owner of a shop on Mill Street. In your e-mail, give your opinion of the plan with TWO reasons, describe ONE problem, make ONE suggestion, and ask ONE question.",
`Dear Sir or Madam,

I have owned a small bookshop on Mill Street for eleven years, and I am writing to support the plan in general, although I have one serious concern.

I am in favor of it for two reasons. First, the traffic is so loud that customers hardly ever sit at the tables in front of my shop, and I am sure that they would stay longer on a quiet street. Second, when the street was closed for the summer festival last year, my sales were almost twice as high as on an ordinary weekend.

Nevertheless, the plan would create a problem for deliveries. My suppliers normally arrive between eleven and one, and the boxes are far too heavy to be carried from the main road.

I would therefore suggest that delivery vehicles be allowed to enter the street until noon. This would help every business here without disturbing visitors in the busy afternoon hours.

Finally, could you tell me whether residents with limited mobility will still be able to reach their homes by car? Several of my regular customers are worried about this.

Thank you for giving us the opportunity to share our views.

Yours faithfully,
Bao Chau Dinh`),
ES("Some people believe that economic growth is the most important goal for a country. Others believe that protecting the environment is more important, even if the economy grows more slowly. Which opinion do you agree with?",
`For decades, governments have measured success mainly by how fast the economy grows. Growth creates jobs, pays for hospitals, and lifts families out of poverty, so it would be foolish to dismiss it. Nevertheless, I agree with those who believe that protecting the environment is more important, even if this means that a country becomes rich more slowly.

To begin with, a damaged environment eventually destroys the economy that caused the damage. The river in my mother's hometown is a clear example. In the 1990s, several factories were built along its banks, and incomes rose quickly. Within fifteen years, however, the water had become so polluted that the fish disappeared and nearby farms could no longer use it. Most of the factories have since moved elsewhere, whereas the cost of cleaning the river is still being paid by the people who stayed. What looked like growth was, in fact, a loan from the future.

Furthermore, some losses cannot be repaired at any price. When a business fails, another one can take its place, but a species that has died out will never return. The same is true of human health. Children who grow up breathing dirty air may suffer from its effects for the rest of their lives, and no increase in salaries can compensate them for that.

It is often argued that poor countries cannot afford to be so careful. I take this objection seriously, because it is unfair to ask people to protect a forest when they are unable to feed their families. Yet the choice is rarely so simple. Clean energy, public transportation, and responsible tourism also create employment, and they tend to last longer than industries that use up everything around them. What such countries need is support from wealthier nations, which caused much of the damage in the first place.

In conclusion, economic growth is a valuable tool, but it should not be the final goal. A country can recover from a few years of slow growth, whereas it may never recover from the loss of its water, soil, and air. For these reasons, I am convinced that the environment must come first.`)]);
}
