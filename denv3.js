/* ---------- Đề thi thử Nói và Viết số 13 đến 15: chặng mới từ vừa sức đến khó. Đề, bài mẫu và 2 tranh mới đều tự viết, tự vẽ ---------- */
{
const pa=(d,f,w=2.5)=>`<path d="${d}" fill="${f}" ${st(w)}/>`,rb=(x,y,w,h,f,r=4)=>bx(x,y,w,h,f,r,st()),cb=(x,y,r,f)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="${f}" ${st()}/>`;
Object.assign(SCENES,{
hotel:{vi:"Tranh một sảnh khách sạn",desc:"In a hotel lobby, a receptionist with glasses stands behind the front desk and hands a key card to a guest with long hair. A red suitcase is next to the guest. On the left, a man in a blue cap pushes a luggage cart with three bags on it. Keys hang on a board behind the desk, a clock is on the wall, and there is a vase of flowers on the desk.",
 art:()=>bx(0,0,800,350,"#f7ead9")+bx(0,350,800,100,"#c79a7a")+bx(0,344,800,9,"#fff")+pa("M300 386h230l40 46h-310z","#d98a9c",2)
 +rb(570,56,170,112,"#a06a43",6)+[0,1,2,3].map(i=>[0,1].map(j=>cb(596+i*40,80+j*50,4,"#ffcb2e")+ln(`M${596+i*40} ${84+j*50}v16`,"#ffcb2e",4)+rb(589+i*40,98+j*50,14,16,"#fff",2)).join("")).join("")
 +cb(470,96,34,"#fff")+ln("M470 96V74M470 96l16 9",OL,4)
 +rb(60,70,150,110,"#fff",3)+bx(68,78,134,94,"#bfe6f5")+pa("M68 172l40-50 28 30 24-22 42 42z","#7bb07a",1.5)
 +man({x:648,y:310,glasses:1,top:"#2f3a56",face:-1,arms:[[-26,18,-66,2],[16,38,10,54]],legs:[]})
 +rb(560,300,226,20,"#8d6430",4)+rb(572,320,202,104,"#a06a43",3)+rb(592,338,162,68,"#b98054",3)
 +pa("M724 300l-6-28h32l-6 28z","#7fc7e8",2)+[[716,262,"#f28bb1"],[734,248,"#ffcb2e"],[752,262,"#e0483c"]].map(([x,y,c])=>ln(`M734 274L${x} ${y}`,"#4f8f55",4)+cb(x,y,11,c)).join("")
 +man({x:486,y:314,long:1,hair:"#8a4b25",top:"#f28bb1",leg:"#2f3a56",arms:[[28,16,66,-2],[-14,38,-22,66]]})+rb(551,214,28,18,"#fff",3)+bx(554,218,22,5,"#c23b5e")
 +rb(398,344,58,72,"#d6405a",8)+ln("M414 344v-22h26v22",OL,5)+ln("M412 358v44M427 358v44M442 358v44","#a92b43",4)+cb(410,420,6,"#2b2f36")+cb(444,420,6,"#2b2f36")
 +ln("M44 398V236M196 398V236",OL,11)+ln("M44 398V236M196 398V236","#e0a526",6)+ln("M44 238q76-62 152 0",OL,11)+ln("M44 238q76-62 152 0","#e0a526",6)
 +rb(60,338,72,56,"#5a86b8",6)+ln("M84 338v-12h24v12",OL,5)+rb(136,324,48,70,"#58a05b",6)+ln("M150 324v-12h20v12",OL,5)+rb(68,294,60,40,"#ffcb2e",12)+ln("M84 294q14-22 28 0",OL,5)
 +rb(32,394,176,14,"#e0a526",4)+cb(54,418,10,"#2b2f36")+cb(186,418,10,"#2b2f36")
 +man({x:272,y:314,cap:"#5a86b8",top:"#5a86b8",skin:SK2,face:-1,arms:[[-30,20,-72,12],[-26,28,-68,30]]})},
photo:{vi:"Tranh chụp ảnh gia đình bên hồ",desc:"In a park next to a lake, a photographer in a green cap stands behind a camera on a tripod and takes a picture of a family. A man, a woman with long hair, and a child stand close together in front of a large tree. The child is holding a yellow balloon. A bag is on the grass next to the photographer, and there is a stone bridge in the background.",
 art:()=>bx(0,0,800,230,"#d5ecf7")+cb(90,64,28,"#ffe08a")+pa("M-10 216q120-90 250-20 130-80 270 0 140-70 300 10v30H-10z","#a9d3a0",1.5)
 +bx(0,214,800,84,"#8cc6de")+ln("M40 270h70M330 280h80M470 262h60","#fff",4)
 +pa("M120 250v-26q150-60 300 0v26h-26q-8-26-34-26t-34 26h-34q-8-30-34-30t-34 30h-34q-8-26-34-26t-34 26z","#c3c8cc")
 +bx(0,292,800,158,"#9fce7d")+tree(690,326,1.5)
 +rb(52,372,74,44,"#40464f",8)+ln("M68 372q21-26 42 0",OL,5)+rb(64,386,50,16,"#8b949d",3)
 +ln("M238 262L204 416M238 262v158M238 262L274 416",OL,8)+ln("M238 262L204 416M238 262v158M238 262L274 416","#59626e",4)
 +man({x:166,y:314,cap:"#58a05b",top:"#5a86b8",leg:"#2f3a56",skin:SK2,arms:[[24,24,56,-6],[22,30,48,12]]})
 +rb(210,222,58,40,"#2b2f36",5)+rb(224,212,26,12,"#2b2f36",3)+rb(266,230,16,24,"#59626e",3)+cb(218,254,7,SK2)
 +man({x:506,y:314,top:"#e0a526",leg:"#59626e",face:-1,arms:[[24,26,40,56],[-14,38,-14,68]]})
 +man({x:640,y:314,long:1,top:"#c23b5e",leg:"#2f3a56",face:-1,arms:[[-24,28,-38,58],[14,38,14,68]]})
 +ln("M586 278Q606 230 583 182",OL,2.5)+`<ellipse cx="582" cy="146" rx="28" ry="34" fill="#ffd94a" ${st()}/>`+pa("M576 180h12l-6-8z","#ffd94a",2)
 +man({x:574,y:352,s:.66,top:"#7fc7e8",leg:"#c23b5e",face:-1,arms:[[14,8,24,-30],[-14,36,-18,60]]})}
});
const LV={13:"Vừa sức, hợp mức 450 đến 600",14:"Khá khó, hợp mức 600 đến 750",15:"Khó, 750 trở lên"};
const RD=t=>({type:"read",title:"Đọc to",text:t}),PC=(s,m)=>({type:"pic",title:"Tả tranh",scene:s,model:[m]}),
 ST=(s,w,m)=>({type:"sent",title:"Viết câu theo tranh",scene:s,words:w,ask:[`Viết MỘT câu tả tranh, dùng: ${w}`],model:[m]}),
 RS=(intro,ask,model)=>({type:"resp",title:"Trả lời câu hỏi",intro,ask,model}),IN=(info,intro,ask,model)=>({type:"info",title:"Trả lời theo thông tin",info,intro,ask,model}),
 OP=(q,m)=>({type:"op",title:"Nêu ý kiến",ask:[q+" Give reasons and examples to support your opinion."],model:[m]}),
 ML=(info,ask,m)=>({type:"mail",title:"Trả lời email",info,ask:[ask],model:[m]}),ES=(q,m)=>({type:"essay",title:"Viết bài luận",ask:[q+" Give reasons and examples to support your opinion. (at least 300 words)"],model:[m]});
const add=(k,n,min,ts)=>{const sk=k[0];SWEX[k]={name:`Đề ${sk=="S"?"Nói":"Viết"} số ${n}`,sk,min,lv:LV[n],ids:ts.map((t,i)=>{const id=`x${sk.toLowerCase()}${n}-${i+1}`;TASKS.push({...t,id,ex:k});return id})}};

/* ===== Nói ===== */
add("S13",13,20,[
RD("Good morning, shoppers, and welcome to Hill Street Market. Today only, you can buy fresh bread, cheese, and fruit at half price. If you spend more than thirty dollars, we will give you a free shopping bag. The market closes at seven this evening. Thank you for shopping with us, and have a nice day."),
RD("Hello, you have reached the office of Green Leaf Gardens. We are open from Monday to Friday, between eight and five. If you want to order plants, please press one. If you have a question about a delivery, please press two. To speak with Ms. Baker, please stay on the line."),
PC("farm","This picture was taken on a farm. In the front, a woman in a straw hat is feeding some chickens. She is holding a bucket, and she is throwing food on the ground. Behind her, a man is sitting on a green tractor. On the left, there is a large red barn. Next to the barn, I can see some round bales of hay. The weather is nice. I think the woman and the man work on this farm every day."),
PC("dining","This picture was taken in a dining room. In the middle, there is a long table with a white tablecloth. There are plates, glasses, and napkins on the table. In the center of the table, there is a vase of flowers between two candles. A large lamp is hanging from the ceiling. There are no people in the room. I think some guests will come soon because everything is ready. It looks like a special dinner."),
RS("Imagine that a food company is doing research in your country. You have agreed to take part in a telephone interview about breakfast.",
["What time do you usually have breakfast, and who do you eat with?","What did you have for breakfast this morning?","Do you think that breakfast is the most important meal of the day? Why or why not?"],
["I usually have breakfast at seven o'clock, and I eat with my parents.","This morning, I had two eggs, some bread, and a cup of green tea.","Yes, I think breakfast is the most important meal. When I don't eat in the morning, I feel tired and I can't work well. For example, last week I got up late and skipped breakfast, and I was very hungry in class. Also, breakfast is the only meal that my family eats together because my father works in the evening."]),
IN("Sunny Days Summer Camp\nJuly 6–10 · Lake Orin\n\nMonday      Swimming, 9:00 a.m.\nTuesday     Hiking, 8:30 a.m.\nWednesday   Drawing and painting, 10:00 a.m.\nThursday    Boat trip, 9:00 a.m.\nFriday      Music and party, 2:00 p.m.\n\nPrice: $120 per child (lunch included)\nBring: a hat and a swimsuit",
"Hi, my son wants to join the summer camp, and I have a few questions about it.",
["When does the camp start, and where is it?","I heard that I have to pay extra for lunch. Is that right?","My son loves being in the water. What can he do at the camp?"],
["The camp starts on Monday, July sixth, and it is at Lake Orin.","No, that's not right. The price is one hundred twenty dollars per child, and lunch is included.","There are two activities that your son will like. First, he can go swimming on Monday at nine o'clock. Then, on Thursday, there is a boat trip, and it also starts at nine o'clock. Please remember to bring a swimsuit and a hat for him."]),
OP("Do you prefer to shop online or in a store?",
"I prefer to shop online, and I have two reasons. First, it saves time. I work every day until six o'clock, and many stores near my house close at seven. When I shop online, I can buy things at night. For example, last month I ordered a birthday present for my sister at eleven o'clock, and it arrived two days later. Second, it is easier to find a good price. I can compare five shops in ten minutes. Sometimes clothes from the internet are too small, but I can usually send them back for free. For these reasons, I like online shopping better.")]);

add("S14",14,20,[
RD("Attention, passengers on flight four seventeen to Barcelona. Because of strong winds, departure has been delayed until approximately ten forty-five. Travelers with connecting flights should speak to an agent at the service counter, where meal vouchers, blankets, and updated schedules are available. We apologize for the inconvenience, and we appreciate your patience."),
RD("Are you thinking about changing careers, but unsure where to begin? At Horizon Learning, our evening courses in accounting, photography, and web design are taught by working professionals. Although classes are small, tuition remains surprisingly affordable. Register before the thirtieth of August, and you will receive a complete set of course materials at no additional charge."),
PC("hotel","This picture was taken in a hotel lobby. On the right, a receptionist with glasses is standing behind the front desk. He is handing a key card to a guest with long hair, so I think she has just checked in. There is a red suitcase next to her. On the left, a man in a blue cap is pushing a luggage cart with three bags on it. He probably works for the hotel, too. In the background, I can see a clock on the wall and some keys on a board. There is also a vase of flowers on the desk, which makes the place look welcoming."),
PC("stage","This picture was taken in an empty theater. In the center, there is a stage with red curtains, and the curtains are open. On the stage, I can see a black piano with a stool, and a microphone is standing next to it. Three lights are hanging above the stage. In the foreground, there are several rows of seats, but nobody is sitting there. I think a concert is going to take place later this evening, because everything seems to be ready. It could also be the end of the show, when all the guests have gone home."),
RS("Imagine that a transportation company wants to improve its service. You have agreed to take part in a telephone interview about traveling to work or school.",
["How do you get to work or school, and how long does it take?","What do you usually do during the trip?","What would make public transportation in your city better? Why?"],
["I take the bus to work, and it takes about forty minutes because there is a lot of traffic in the morning.","I usually listen to an English podcast, but if I find a seat, I read the news on my phone.","I think that separate lanes for buses would make the biggest difference. At the moment, my bus is stuck behind cars every morning, so many of my coworkers prefer to ride a motorbike. If buses had their own lane, the trip would be faster, and more people would leave their motorbikes at home. The buses should also run later at night, since the last one leaves my office at nine."]),
IN("Kitchen Skills Workshop: Saturday, March 21\nRiverside Community Center\n\nTime            Class                          Teacher           Room\n9:00–10:30      Knife Skills for Beginners     Marco Bellini     Kitchen 1\n10:45–12:15     Baking Bread at Home           Sofia Lund        Kitchen 2\n12:15–1:15      Lunch (not included)\n1:15–2:45       Quick Family Dinners           Marco Bellini     Kitchen 1\n3:00–4:00       Saving Food and Money          Dr. Amy Osei      Lecture Hall\n\nFee: $25 per class, or $80 for all four\nRegister by March 14",
"Hello, I'm calling about the Kitchen Skills Workshop. I don't have the schedule with me, so could you help me?",
["What is the date of the workshop, and where will it take place?","I'm planning to take all four classes. That will cost me a hundred dollars, won't it?","My friend told me that Marco Bellini is a great teacher. Can you give me the details of the classes that he teaches?"],
["The workshop will take place on Saturday, March twenty-first, at the Riverside Community Center.","Actually, it's cheaper than that. If you take all four classes, you only pay eighty dollars in total. Please register by March fourteenth.","Sure. Marco Bellini teaches two classes, and both are in Kitchen One. The first is Knife Skills for Beginners, from nine to ten thirty in the morning. The second is Quick Family Dinners, from one fifteen to two forty-five in the afternoon. If you only want to take those two, each class costs twenty-five dollars."]),
OP("Do you agree or disagree with the following statement? Companies should allow employees to choose their own working hours.",
"I agree that companies should allow employees to choose their own working hours, for two main reasons. First, people do not work best at the same time of day. I am much more productive in the early morning, whereas my colleague Lan does her best work after lunch. When our manager let us choose, both of us finished our projects earlier. Second, flexible hours help employees with families. For example, my brother can take his daughter to school at eight because he starts work at nine thirty. As a result, he is less stressed, and he has stayed with the same company for six years. Of course, teams still need some time together, but a few shared hours a day are enough. For these reasons, I believe that flexible working hours are good for both employees and companies.")]);

add("S15",15,20,[
RD("Archaeologists working near the village of Oldenmoor have uncovered what appears to be an exceptionally well-preserved marketplace. Pottery, jewelry, and even the remains of a bakery were discovered beneath a field that had been scheduled for construction. While the precise age of the settlement is yet to be determined, researchers believe that it flourished for at least three centuries."),
RD("As shareholders are undoubtedly aware, the past fiscal year presented considerable challenges, including volatile energy prices, prolonged negotiations, and an unprecedented shortage of raw materials. Nonetheless, through disciplined management and the extraordinary dedication of our employees, we not only met our quarterly objectives but also established subsidiaries in Singapore, Uruguay, and Switzerland."),
PC("photo","This picture was taken in a park next to a lake. On the left, a photographer in a green cap is standing behind a camera on a tripod. He is taking a picture of a family. The family is standing in front of a large tree on the right. The father is wearing a yellow top, and the mother has long hair and a red top. Between them, there is a child who is holding a yellow balloon. They are standing close together, so I assume that it is a special occasion, perhaps the child's birthday. A bag is lying on the grass next to the photographer. In the background, a stone bridge crosses the lake, and there are some green hills. It seems like a perfect day for a family photo."),
PC("window","This picture was taken high up on the outside of an office building. Two workers wearing yellow helmets and orange vests are standing on a hanging platform. The man on the left is wiping the glass with a long tool, while the woman on the right is holding a spray bottle. Between them, there is a blue bucket, which probably contains water. Through one of the windows, I can see a woman who is working at her desk. She doesn't seem to notice them. I imagine that the workers have been trained very carefully, because this job could be dangerous. Personally, I would be too afraid of heights to do it."),
RS("Imagine that a university is carrying out research on how people make decisions. You have agreed to take part in a telephone interview about advice.",
["Whom do you usually ask for advice, and why do you trust that person?","Describe a time when you ignored someone's advice. What happened?","Some people rely on advice from strangers on the Internet. Do you think that this is wise? Why or why not?"],
["I usually ask my older sister, because she tells me the truth even when I don't want to hear it.","Two years ago, my father advised me not to buy a used motorbike without checking the engine. I bought it anyway, and it broke down within a month.","I think it depends on the kind of decision. For small things, such as choosing a restaurant, hundreds of reviews by strangers can be more reliable than the opinion of one friend. However, I would never follow a stranger's advice about my health or my savings, since that person knows nothing about my situation and takes no responsibility for the result. A cousin of mine once lost a lot of money that way, so I believe that people should always check who is speaking and why."]),
IN("Marlin Bay Business Forum: agenda, Thursday, November 12\nGrand Pavilion\n\n8:30     Registration and coffee (Foyer)\n9:15     Opening address: Mayor Ruth Ellison\n10:00    Parallel sessions\n           A  Financing a Start-Up (Room 201) FULL\n           B  Hiring Across Borders (Room 204)\n11:30    Panel: The Future of the Harbor (Main Hall)\n12:45    Lunch, terrace; if it rains, Room 110\n2:00     Parallel sessions\n           C  Financing a Start-Up, repeat of A (Room 204)\n           D  Marketing on a Small Budget (Room 201)\n3:30     One-on-one advice, 15 min. each; reserve at the registration desk by noon\n\nFee: $90; members of the Chamber of Commerce $60; parking $8",
"Good afternoon. My name is Victor Hale, and I'm attending the Business Forum on Thursday. I've misplaced the agenda, so I was hoping you could help me.",
["Who is giving the opening address, and at what time does it begin?","I was really looking forward to the session on financing a start-up, but a colleague tells me that it's full. So I've missed my chance, haven't I?","I can't get there until about eleven o'clock. Could you tell me everything that I could still attend, and whether there's anything I need to arrange in advance?"],
["The opening address will be given by Mayor Ruth Ellison, and it begins at nine fifteen in the Grand Pavilion.","Fortunately, you haven't. It's true that the morning session is full, but the same session will be repeated at two o'clock in Room two oh four.","If you arrive at eleven, you can still attend most of the program. At eleven thirty, there is a panel on the future of the harbor in the Main Hall, followed by lunch on the terrace at twelve forty-five. At two o'clock, you can choose between Financing a Start-Up and Marketing on a Small Budget. Finally, at three thirty, there is one-on-one advice, which lasts fifteen minutes per person. For that, you need to make a reservation at the registration desk by noon, so I would recommend doing it as soon as you arrive."]),
OP("Some people think that failure teaches us more than success does. Do you agree or disagree?",
"On the whole, I agree that failure teaches us more than success, provided that we are willing to look at it honestly. When something goes well, we rarely ask why. We simply assume that we are talented. Failure, on the other hand, forces us to examine every step. For instance, the first time I organized a workshop, only four people came. I was embarrassed, but I called some of those who had stayed away, and I discovered that I had chosen a date in the middle of the exams. Since then, I have always checked the calendar first, and my last workshop was full. If the first one had succeeded by accident, I would never have learned that. Admittedly, repeated failure can destroy a person's confidence, so we also need small successes to keep going. Nevertheless, the lessons that I remember best are the ones that hurt a little, and that is why I agree with this statement.")]);

/* ===== Viết ===== */
add("W13",13,60,[
ST("icecream","child / buy","The child is buying an ice cream cone from a man in the park."),
ST("crosswalk","people / street","Three people are walking across the street."),
ST("garage","man / engine","The man is checking the engine of a red car."),
ST("bakery","bread / shelf","There is a lot of fresh bread on the shelf."),
ST("copier","paper / because","The woman is holding some paper because she wants to make copies."),
ML("From: Claire Dawson, Dawson Language School\nTo: New students\nSubject: Welcome!\n\nHello,\n\nThank you for joining our evening English course. The first class is on Monday, September 7. Before we start, I would like to know a little about you. Why do you want to learn English? If you have any questions about the course, please ask me.",
"Respond to the e-mail as a new student. In your e-mail, give TWO reasons why you want to learn English and ask ONE question.",
`Dear Ms. Dawson,

Thank you for your e-mail. My name is Linh, and I am very happy to join your evening course.

I want to learn English for two reasons. First, I work in a small hotel, and many of our guests come from other countries. I would like to talk to them more easily. Second, my sister lives in Canada, and I want to visit her next year.

I have one question about the course. Do I need to buy a book before the first class?

I look forward to meeting you on Monday.

Best regards,
Linh Tran`),
ML("From: Peter Mills, Mills Furniture\nTo: Hoang Nguyen\nSubject: Your new sofa\n\nDear Hoang Nguyen,\n\nYour new sofa is ready. We can bring it to your home on Thursday or Friday, between 9 a.m. and 5 p.m. Please tell us which day is better for you. Is there anything that our drivers should know about your building?",
"Respond to the e-mail as Hoang Nguyen. In your e-mail, choose ONE day, give TWO pieces of information about your building, and make ONE request.",
`Dear Mr. Mills,

Thank you for your message. I am glad that my sofa is ready. Friday is better for me because I have to work on Thursday.

There are two things that your drivers should know. First, my apartment is on the third floor, and the elevator is very small. They will have to use the stairs. Second, there is no parking in front of the building, but they can park behind the supermarket next door.

Could you please ask the drivers to call me thirty minutes before they arrive? I will come down and open the door for them.

Thank you for your help.

Best regards,
Hoang Nguyen`),
ES("Do you agree or disagree with the following statement? It is better to live in a small town than in a big city.",
`Some people love big cities because there are many shops, jobs, and events. Other people prefer a quiet life. I agree that it is better to live in a small town, and I have three reasons for my opinion.

First, life in a small town is cheaper. In a big city, people often spend half of their salary on rent. My cousin lives in Ho Chi Minh City, and she pays a lot of money for one small room. I live in a small town near the sea, and my family has a house with a garden. We pay less than she does, so we can save money for travel and for my studies.

Second, a small town is healthier. The air is cleaner because there are not many cars and factories. It is also quiet at night, so people sleep well. When I stayed with my cousin last summer, I could not sleep because of the motorbikes. At home, I walk to school in fifteen minutes, and I can ride my bicycle safely. This is good for my body and my mind.

Third, people in a small town know each other. When my grandmother was ill last year, our neighbors cooked soup for her and drove her to the hospital. In a big city, many people do not even know the name of the person next door. I think that good neighbors make life happier and safer.

Of course, small towns have some problems. There are fewer jobs, and sometimes young people have to leave. There is only one cinema in my town, and it is very old. However, today many people can work on the internet, and the city is only two hours away by bus. We can visit it when we want to see a concert or go shopping.

In conclusion, I believe that a small town is a better place to live than a big city. Life is cheaper and healthier there, and people take care of each other. For me, these things are more important than big shops and tall buildings.`)]);

add("W14",14,60,[
ST("hotel","guest / receive","The guest is receiving a key card from the receptionist at the front desk."),
ST("baggage","suitcase / while","A man is taking his suitcase off the belt while a woman is waiting next to a cart."),
ST("subway","stand / so that","The woman is holding on to a strap so that she can stand safely on the train."),
ST("vet","dog / in order to","The veterinarian is examining the dog in order to find out what is wrong with it."),
ST("snow","path / before","The man is clearing the path before more snow falls."),
ML("From: Angela Ruiz, Human Resources\nTo: All employees\nSubject: Ideas for the company trip\n\nDear colleagues,\n\nOur annual company trip will take place in October. Last year, we went to the beach, but only half of our employees took part. This year, we would like to plan a trip that more people will enjoy. We can spend up to $60 per person. Please send me your ideas by Friday.",
"Respond to the e-mail as an employee. In your e-mail, explain ONE reason why some people did not take part last year and make TWO suggestions for this year's trip.",
`Dear Ms. Ruiz,

Thank you for asking for our ideas about the company trip.

I talked to several colleagues who did not take part last year. The main reason was that the trip was on a Sunday. Many of them have small children, and they did not want to spend the whole weekend without their families.

I have two suggestions for this year. First, we could go on a Friday instead of a weekend. The office is usually quiet on Fridays in October, so I think that most customers would not mind. Second, I would suggest visiting the pottery village near Bat Trang. It is only forty minutes away by bus, and everyone could make a cup or a bowl to take home. A workshop with lunch costs about $35 per person, so it would fit our budget.

If you like the idea, I would be happy to call the workshop and ask for more information.

Best regards,
Thao Pham
Sales Department`),
ML("From: Martin Keller, Keller Kitchen Supplies\nTo: Quang Le\nSubject: Your order no. 4471\n\nDear Quang Le,\n\nThank you for ordering twenty of our steel cooking pots for your restaurant. Unfortunately, because of a problem at our factory, we can only send you twelve pots this week. The other eight will be ready in about three weeks. Please let us know what you would like us to do. We are very sorry about this delay.",
"Respond to the e-mail as Quang Le. In your e-mail, explain ONE problem that the delay causes, say what you would like the company to do, and ask TWO questions.",
`Dear Mr. Keller,

Thank you for letting me know about the delay with order number 4471.

Unfortunately, this causes a problem for us. We are opening a second restaurant on May 10, and our cooks cannot prepare the full menu with only twelve pots.

I would like you to send the twelve pots this week, as you suggested. For the other eight, I cannot wait three weeks. Please replace them with a similar model that you have in stock, even if the size is slightly different.

I also have two questions. Would the price of the other model be the same? And could you deliver everything to our new address, 25 Tran Phu Street, instead of the old one?

I hope that we can find a solution quickly, because we have always been satisfied with your products.

Kind regards,
Quang Le
Owner, Blue Lotus Restaurant`),
ES("Some people prefer to work for the same company for many years. Others prefer to change jobs often. Which do you prefer?",
`When my grandfather was young, most people stayed with one employer until they retired. Today, it is common to change jobs every two or three years. Although changing jobs has some advantages, I would prefer to work for the same company for many years, because this allows me to gain deeper knowledge, build strong relationships, and enjoy a more stable life.

The first reason is that it takes time to become really good at a job. In the first year, a new employee mainly learns the rules and the names of colleagues. Real progress comes later. My aunt, for example, has worked for the same textile company for eighteen years. She began as an assistant, but now she can recognize the quality of a fabric simply by touching it. No short training course could have taught her that, and her company pays her very well for this skill.

The second reason is trust. When people work together for a long time, they learn how to solve problems without long discussions. In my current team, we have known each other for five years. Last winter, when our computer system stopped working, everyone knew immediately what to do, and our customers hardly noticed the problem. A team of new employees would probably have needed several days.

In addition, staying with one company makes it easier to plan the future. Banks are more willing to lend money to people with a stable job, and parents do not have to move their children to another school. Changing jobs often may be exciting, but it also causes stress, since every new position begins with a trial period.

On the other hand, I understand why some people disagree with me. They argue that changing jobs is the fastest way to earn a higher salary, and in some industries this is true. However, a good company also offers promotions and training to loyal employees. If my employer stopped doing so, I would certainly think about leaving.

In conclusion, I prefer to stay with one company for many years, as long as I can continue to learn there. Experience, trust, and stability are more valuable to me than a slightly higher salary at the beginning.`)]);

add("W15",15,60,[
ST("photo","pose / so that","The family is posing in front of the tree so that the photographer can take a picture."),
ST("solar","install / which","The workers are installing solar panels, which will produce electricity for the house."),
ST("dining","although / set","Although the table has been set for dinner, no guests have arrived yet."),
ST("warehouse","unless / inventory","The workers cannot update the inventory unless they count all of the boxes on the shelves."),
ST("fence","as if / supervise","The cat is sitting on the fence as if it were there to supervise the work."),
ML("From: Dr. Simon Achterberg, Editor, Modern Workplace Magazine\nTo: Mai Do\nSubject: Your article\n\nDear Mai Do,\n\nThank you for sending us your article about remote work in small companies. Our readers would certainly find it interesting. However, at 3,000 words it is twice as long as the articles that we normally print, and one of our reviewers felt that the third section relied on a single example. If you are willing to revise it, we could publish it in our June issue. We would need the new version by April 20.",
"Respond to the e-mail as Mai Do. In your e-mail, describe TWO changes that you will make, politely disagree with ONE point, and ask ONE question.",
`Dear Dr. Achterberg,

Thank you for your thoughtful reply. I am delighted that you are considering my article for the June issue, and I would be glad to revise it by April 20.

I intend to make two changes. First, I will shorten the article to about 1,600 words, mainly by removing the historical introduction, which most of your readers will already be familiar with. Second, I will add the results of a survey that I carried out among forty small companies last autumn, so that the third section no longer depends on one case.

There is, however, one point on which I respectfully disagree. Your reviewer seems to regard the example of the bakery as a weakness. In my view, it is the heart of the article, because it shows how remote work can succeed even in a business that nobody would expect. I would therefore prefer to keep it, although in a shorter form.

Finally, may I ask one question? Would it be possible to include a small chart, or does the magazine print text only?

I look forward to hearing from you.

Yours sincerely,
Mai Do`),
ML("From: Harriet Boone, Director, Boone Children's Hospital\nTo: Local business owners\nSubject: A request for support\n\nDear business owners,\n\nOur hospital is planning a new playroom for children who have to stay with us for several weeks. We still need about $20,000, and we are asking local companies for help. Some have offered money, while others have offered their time or their products. We understand that not everyone is able to contribute, but we would be grateful for a reply in either case.",
"Respond to the e-mail as the owner of a local business. In your e-mail, explain why you CANNOT give money at the moment, offer ONE other form of help, make ONE suggestion, and ask ONE question.",
`Dear Ms. Boone,

Thank you for telling us about your plans for a new playroom. My own son spent three weeks in your hospital when he was six, so I know how much such a room would mean to the children and their parents.

Unfortunately, I am unable to give money at the moment. My company, a small carpentry workshop, had to replace two of its machines after the flood in March, and we will be repaying the loan until the end of next year.

I would, however, like to help in another way. We could build the shelves, the tables, and a set of small chairs for the playroom free of charge. We would use our own wood, and the work would take about four weeks.

May I also make a suggestion? You could invite the families of former patients to an open day and ask each of them to donate one toy or book. This would cost very little, and I am sure that many people would be happy to come.

Finally, could you tell me whether the furniture must meet any special safety requirements? I would like to consider them before I prepare the drawings.

Yours sincerely,
Duc Vu
Owner, Vu Carpentry`),
ES("Do you agree or disagree with the following statement? Advertising does more harm than good to society.",
`It is almost impossible to spend a day without seeing an advertisement. They appear on buses, in games, and between two songs on the radio. Many people consider them a harmless source of information, and some are undeniably entertaining. Nevertheless, I largely agree that advertising does more harm than good, because it creates artificial needs, targets those who cannot defend themselves, and influences the media on which we all depend.

First of all, modern advertising seldom informs us; it makes us dissatisfied. Few advertisements for cars mention the engine. Instead, they show a man driving along an empty coast, and suggest that we would be as free as he is if only we owned the same vehicle. A colleague of mine once admitted that he had bought three phones in two years, although the first one still worked perfectly. When I asked him why, he could not name a single function that he had been missing. He had simply felt that he was falling behind.

What concerns me even more is the effect on children. An adult may recognize an exaggeration, whereas a five-year-old takes every promise literally. For example, my niece refused to eat her breakfast for a week because it did not come in the colorful box that she had seen on a screen. Such stories may sound amusing, but doctors have warned for years that the advertising of sweet drinks and snacks contributes to serious health problems among young people.

Furthermore, advertising can weaken the independence of the press. A newspaper that receives most of its income from a few large companies will think twice before it criticizes them. Readers may never discover what has been left out.

Admittedly, there is another side to the question. Without advertising, many websites and radio stations could not be offered for free, and a new business would struggle to find its first customers. Public campaigns have also persuaded people to wear seat belts and to stop smoking. These benefits are real, and I would not support a complete ban.

In conclusion, advertising has its uses, but the price that society pays for it is too high. Stricter rules, particularly for advertisements aimed at children, would allow us to keep its advantages while limiting the damage. Until such rules exist, I will remain convinced that it does more harm than good.`)]);
}
