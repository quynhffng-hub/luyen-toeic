/* ---------- Kho bài tập: thêm bài theo dạng đề TOEIC, đều tự viết. Đáp án đúng viết đầu tiên, prep() tự xáo.
   Chỉ thêm vào cuối mỗi danh sách để giữ id. kho:1 nghĩa là chỉ có trong Kho bài, không lẫn vào Luyện đề ---------- */
const KHO2=`
Who is giving the welcome speech tonight?|I believe it's Ms. Farah.|It was a warm welcome.|In the main hall.|"Who" cần tên người. "welcome" lặp lại từ trong câu hỏi, "main hall" trả lời cho Where.
Who approved this purchase?|The department manager did.|To improve sales.|A new purse.|"did" thay cho "approved". "improve" và "purse" bẫy âm.
Whose turn is it to clean the kitchen?|Let me check the schedule.|Turn left at the corner.|It's very clean.|Đáp gián tiếp: để xem lịch đã. "turn" câu hai là rẽ.
Who's covering the front desk this afternoon?|Nobody's told me yet.|A blue cover.|It's a wooden desk.|Đáp gián tiếp: chưa ai báo cho tôi. Hai câu kia lặp từ cover và desk.
When will the elevator be repaired?|The technician is coming tomorrow.|It's on the third floor.|I bought a new pair.|Đáp gián tiếp về thời gian: mai thợ đến. "pair" bẫy âm "repaired".
When did you move to this apartment?|About two years ago.|By moving truck.|In a month or so.|"did" hỏi quá khứ nên "two years ago" đúng. "In a month" là tương lai.
What time is our dinner reservation?|Seven, I think.|For four people.|I'd like the soup.|"What time" cần giờ. "For four people" trả lời cho How many.
When are the test results coming out?|They were posted this morning.|Through that door.|It wasn't difficult.|Kết quả đã đăng sáng nay rồi, nên câu này vẫn trả lời đúng ý hỏi.
Where can I plug in my laptop?|There's an outlet behind the sofa.|It's a new model.|Until the battery is full.|"Where" cần vị trí: ổ cắm sau ghế sofa.
Where is the staff picnic going to be?|Didn't you get the invitation?|I'll bring some sandwiches.|Next Saturday, I heard.|Đáp gián tiếp: trong thư mời có ghi. "Next Saturday" trả lời cho When.
Where do you usually buy your vegetables?|From the market on Pine Street.|Twice a week.|Carrots and onions.|"Where" cần nơi chốn. "Twice a week" trả lời cho How often.
Where should these boxes go?|Just leave them by the door.|They went home early.|Six of them.|Hỏi đặt hộp ở đâu: cứ để cạnh cửa. "went" bẫy từ "go".
Why is Main Street closed?|There's a parade today.|It's close to the bank.|Around noon.|"Why" cần lý do. "close" ở đây là gần, bẫy từ "closed".
Why did Omar leave the meeting early?|He had to catch a train.|At the end of the hall.|Yes, he left it there.|"Why" cần lý do và không đáp bằng Yes.
Why haven't we received the samples?|Maybe the address was wrong.|A simple design.|Yes, I received a call.|Đoán lý do: có thể sai địa chỉ. "simple" bẫy âm "samples".
How do you like your new job?|It's harder than I expected.|By bus, usually.|I'd like a coffee, please.|"How do you like" hỏi cảm nhận. "By bus" trả lời cho cách đi lại.
How much paper is left?|Only one box.|On the left side.|It's a daily paper.|Hỏi số lượng: còn một hộp. "left" câu hai là bên trái.
How soon can you start?|The first of next month.|For three hours.|He's a fast runner.|"How soon" hỏi bao lâu nữa: từ mùng một tháng sau.
How did the interview go?|Better than I'd hoped.|At nine thirty.|I'll go with you.|"How did ... go" hỏi diễn ra thế nào.
How many people have signed up?|The list is on the wall.|He signed the letter.|Up to the fifth floor.|Đáp gián tiếp: danh sách ở trên tường.
What's the quickest way to reach you?|Send me a text message.|It took ten minutes.|I can't reach the shelf.|"reach" là liên lạc. "reach the shelf" là với tới kệ.
What do you do on weekends?|I usually go hiking.|I'm an engineer.|It ended last week.|Hỏi hoạt động cuối tuần. "I'm an engineer" trả lời cho nghề nghiệp.
What kind of music does the band play?|You should hear them yourself.|On a small stage.|They won the game.|Đáp gián tiếp: bạn nên tự nghe thử.
Which of these jackets is yours?|The gray one with the hood.|Yes, it's mine.|It's cold outside.|"Which" cần chọn một cái, không đáp Yes.
Which floor is the accounting office on?|It moved to another building.|I counted them twice.|The floor is wet.|Đáp gián tiếp: phòng đã chuyển tòa nhà. "counted" bẫy âm "accounting".
Did the plumber fix the sink?|He's working on it now.|I think so too.|A pink one.|Chưa xong, đang làm. "pink" bẫy âm "sink".
Are there any seats left near the window?|I'm afraid they're all taken.|The window is clean.|Turn left here.|"all taken" là đã có người ngồi hết.
Have you tried the new bakery yet?|No, is it any good?|I'll try it on.|Two loaves of bread.|Chưa thử và hỏi lại. "try on" là mặc thử.
Do you know how to use this coffee machine?|Sure, let me show you.|I used to live there.|Black, no sugar.|Biết và đề nghị chỉ cho. "used to" bẫy từ "use".
Is this the line for tickets?|No, it's for coat check.|It's online now.|They're ten dollars each.|"line" là hàng người đang xếp. "online" bẫy âm.
Will Mr. Costa be joining us for lunch?|He has a client visit at noon.|The lunch was delicious.|Yes, he joined last year.|Đáp gián tiếp: trưa anh ấy bận gặp khách nên không đến.
Could you turn the music down a little?|Sorry, I didn't know it was so loud.|Turn right at the light.|I sat down already.|Xin lỗi vì mở to, tức là đồng ý vặn nhỏ.
Would you mind sharing a table?|Not at all, have a seat.|I shared the news.|It's made of wood.|"Would you mind" đồng ý bằng "Not at all".
Why don't you take the afternoon off?|I might do that, thanks.|Because I was busy.|The light is off.|"Why don't you" là lời khuyên, không phải hỏi lý do.
Can I get you something to drink?|Just some water, please.|I can drive you.|Yes, you got it.|Lời mời: xin một ly nước. Hai câu kia lặp từ can và get.
Should we take the stairs or the elevator?|It's only one floor up.|Yes, we should.|I'll take a photo.|Câu lựa chọn không đáp Yes. "Only one floor" ngụ ý đi bộ.
Do you want the invoice printed or sent by e-mail?|E-mail is fine.|Yes, I do.|The voice is clear.|Chọn một trong hai. "voice" bẫy âm "invoice".
The train leaves from platform two, doesn't it?|No, it was changed to platform five.|She leaves at noon.|A return ticket, please.|Câu hỏi đuôi: đính chính đường ray số năm.
You haven't seen my umbrella, have you?|There's one by the entrance.|It rained all day.|I've seen that movie.|Chỉ chỗ có chiếc ô. "seen" bị lặp ở câu cuối.
The copier on the second floor is making a strange noise.|I'll call the repair service.|I'd like two copies.|The boys are upstairs.|Câu trần thuật nêu vấn đề: đáp bằng cách giải quyết.
Our flight has been moved to gate twelve.|Then we'd better hurry.|I moved last month.|Twelve dollars each.|Đổi cổng nên phải nhanh lên.
I think we should hire another driver.|We don't have the budget for that.|A higher price.|I drive to work.|Phản hồi ý kiến: không đủ ngân sách. "higher" bẫy âm "hire".`;
rowsOf(KHO2).forEach((a,i)=>{const u={id:`k2-${i+1}`,part:2,kho:1,ask:a[0],qs:[{q:"Chọn câu đáp phù hợp nhất",o:a.slice(1,4),e:a[4],tag:"Hỏi đáp"}]};UNITS.push(u);prep(u)});

[
{part:3,title:"Mất đồ trên xe buýt",script:[
["Clerk","City Transit, lost and found. How can I help?"],
["Caller","Hello. I left a black backpack on the number 14 bus last night. I got off at the hospital around nine."],
["Clerk","Two black backpacks came in this morning. Can you describe what was inside?"],
["Caller","A pair of running shoes and a green lunch box."],
["Clerk","Good news, it's here. We're open until six today. Please bring a photo ID when you come."],
["Caller","I finish work at five, so I'll come straight over. Thank you so much."]],
qs:[["Why is the caller phoning City Transit?",["She lost a personal item","She missed the last bus","She wants a bus schedule","She needs a hospital's address"],"Cô ấy để quên ba lô đen trên xe buýt số 14."],
["What does the clerk ask about?",["The contents of a bag","The time of a bus","The size of some shoes","The name of a driver"],"\"Can you describe what was inside?\": hỏi bên trong có gì."],
["What will the caller most likely do after work?",["Visit an office","Go for a run","Call a hospital","Buy a backpack"],"Tan làm lúc năm giờ, cô ấy sẽ đến thẳng phòng giữ đồ thất lạc."]]},
{part:3,title:"Cây trong văn phòng bị héo",script:[
["Lena","Victor, look at these plants. Half the leaves are yellow."],
["Victor","I noticed that too. And they were watered on Monday, weren't they?"],
["Lena","That's the thing. Three different people have been watering them."],
["Victor","Ah. So they're getting too much. Why don't we put a chart on the wall? Whoever waters them writes down the date."],
["Lena","I like that. I'll make one after lunch. Could you move the big one closer to the window?"],
["Victor","Sure, I'll do it right now."]],
qs:[["What are the speakers discussing?",["The condition of some plants","The view from a window","A lunch menu","A cleaning service"],"Họ nói về cây bị vàng lá."],
["What does Lena imply when she says, \"Three different people have been watering them\"?",["The plants get too much water","The staff are very helpful","More people are needed","The plants are expensive"],"Ba người cùng tưới nên cây bị thừa nước, Victor nói rõ ngay sau đó."],
["What will Victor do next?",["Move a plant","Make a chart","Buy some flowers","Open a window"],"\"Could you move the big one...\" và anh đáp \"I'll do it right now\"."]]},
{part:3,title:"Đặt bánh cho lễ kỷ niệm",script:[
["Baker","Good morning, Rosa's Cakes."],
["Customer","Hi, I'd like to order a cake for my company's tenth anniversary. It has to serve about sixty people."],
["Baker","For sixty, I'd recommend two medium cakes instead of one large one. They're easier to carry, and you can choose two flavors."],
["Customer","Good thinking. Lemon and chocolate, then. Oh, one of my coworkers can't eat nuts."],
["Baker","No problem. We don't use nuts in either of those. Would you like our logo-printing service? It's twenty dollars extra."],
["Customer","Yes, please. I'll e-mail you the logo this afternoon."]],
qs:[["What is the customer planning to celebrate?",["A company's anniversary","A coworker's birthday","A store opening","A retirement"],"\"My company's tenth anniversary\"."],
["Why does the baker recommend two cakes?",["They are easier to transport","They are less expensive","They stay fresh longer","They contain no sugar"],"\"They're easier to carry\" được diễn đạt lại là easier to transport."],
["What will the customer send this afternoon?",["An image","A payment","A guest list","A delivery address"],"Logo gửi qua email là một hình ảnh."]]},
{part:3,title:"Ba người bàn về lịch trưng bày",script:[
["Priya","Thanks for coming, both of you. The gallery opens in ten days, and the frames still aren't here."],
["Ben","I called the supplier an hour ago. They promised delivery by Thursday."],
["Yuki","That leaves us only a week to hang forty photographs. It's tight."],
["Priya","Could we ask the students from the art college to help?"],
["Yuki","I teach there on Wednesdays. I'll ask my class tomorrow."],
["Ben","Great. Meanwhile, I'll print the labels, so they're ready when the frames arrive."]],
qs:[["What are the speakers preparing for?",["A photography exhibition","An art class","A college interview","A furniture sale"],"Họ sắp mở phòng tranh và treo bốn mươi bức ảnh."],
["What problem do the speakers mention?",["Some items have not arrived","A room is too small","A photographer is ill","Some labels are wrong"],"Khung ảnh vẫn chưa đến."],
["What does Yuki offer to do?",["Speak to her students","Call a supplier","Print some labels","Change an opening date"],"\"I'll ask my class tomorrow\". In nhãn là việc của Ben."]]},
{part:3,title:"Hỏi về lớp học bơi",script:[
["Receptionist","Eastfield Sports Center. This is Dana."],
["Father","Hi, Dana. My daughter is six, and she's a bit afraid of water. Do you have a class for her?"],
["Receptionist","We do. The Little Fish class has only five children, and the teacher stays in the pool with them. It's on Tuesdays and Saturdays."],
["Father","Saturdays would suit us. How much is it?"],
["Receptionist","Ninety dollars for eight lessons. But she can join one lesson for free first, to see if she likes it."],
["Father","That sounds ideal. Can she come this Saturday?"]],
qs:[["What is mentioned about the caller's daughter?",["She is nervous in the water","She swims every Tuesday","She is on a sports team","She is eight years old"],"\"A bit afraid of water\" = nervous. Tám là số buổi học, không phải số tuổi."],
["What is special about the Little Fish class?",["The group is small","It is held outdoors","It is only for parents","It lasts all day"],"Lớp chỉ có năm trẻ."],
["What will probably happen on Saturday?",["The girl will try a lesson","The caller will pay for a course","The pool will be closed","A teacher will be hired"],"Người bố hỏi cho con đến thứ Bảy này để học thử miễn phí."]]},
{part:4,title:"Thông báo ở siêu thị",script:[
["Speaker","Attention, Greenway shoppers. It's five o'clock, and that means our evening bread sale has begun. All bread baked today is half price until we close at eight. You'll find it near the entrance, next to the flowers. Also, please note that checkout lanes one to three are closed this evening while we install new machines. Our staff at lanes four to nine will be happy to help you. And if you have fewer than ten items, try our self-service area. Thank you for shopping at Greenway."]],
qs:[["What is on sale this evening?",["Baked goods","Flowers","New machines","Frozen food"],"Bánh mì nướng trong ngày giảm nửa giá."],
["Why are some checkout lanes closed?",["Equipment is being installed","There are not enough workers","The store is closing early","The floor is being cleaned"],"\"While we install new machines\"."],
["Who is encouraged to use the self-service area?",["Customers with only a few items","Customers with large carts","Customers who want a refund","Customers with a member's card"],"Khách mua dưới mười món."]]},
{part:4,title:"Tin nhắn thoại từ chủ nhà",script:[
["Speaker","Hi, Ms. Doyle. This is Peter Walsh, your landlord. I got your message about the heater, and I'm sorry you've had a cold weekend. I've arranged for a technician to come on Tuesday, between ten and twelve. You don't need to be at home. I can let him in with my key, if that's all right with you. In the meantime, I have two electric heaters that you can borrow. I'll leave them outside your door tonight. Please call me back to tell me if Tuesday is OK."]],
qs:[["What is the message mainly about?",["A repair","A rent increase","A lost key","A weekend trip"],"Chủ nhà hẹn thợ đến sửa máy sưởi."],
["What will the speaker do tonight?",["Deliver some heaters","Meet a technician","Fix a door","Visit Ms. Doyle's office"],"\"I'll leave them outside your door tonight\"."],
["What is Ms. Doyle asked to do?",["Confirm a day","Stay at home","Buy a heater","Send a photo"],"Gọi lại để xác nhận thứ Ba có được không."]]},
{part:4,title:"Hướng dẫn tham quan vườn thực vật",script:[
["Speaker","Good morning, and welcome to the Hillside Botanical Garden. I'm Marta, and I'll be with you for the next ninety minutes. We'll start in the desert house, where some of the plants are more than a hundred years old. Then we'll walk down to the lake for the water lilies. A quick word about shoes: it rained last night, and the path to the lake is slippery. If you're wearing sandals, the front desk has boots you can use free of charge. We leave in five minutes, so there's still time."]],
qs:[["Who most likely is the speaker?",["A tour guide","A shoe seller","A bus driver","A weather reporter"],"Marta dẫn khách đi thăm vườn."],
["What is said about the desert house?",["It has very old plants","It is next to the lake","It was built last year","It is closed today"],"Có cây hơn một trăm năm tuổi."],
["Why does the speaker say, \"there's still time\"?",["To suggest borrowing some boots","To invite people to buy tickets","To explain a late start","To offer a longer tour"],"Còn năm phút để ra quầy mượn ủng nếu đang đi dép."]]},
{part:4,title:"Mở đầu chương trình phát thanh",script:[
["Speaker","You're listening to Work Matters on Radio Nine. Today we're talking about job interviews. My guest is Daniel Osei, who has interviewed more than two thousand people for hotels across the country. He'll tell us about the one question that most people answer badly. Later in the show, he'll take your calls, so have your questions ready. But first, here's Anna with the traffic report."]],
qs:[["What is today's program about?",["Job interviews","Hotel prices","Road safety","Business travel"],"\"Today we're talking about job interviews\"."],
["What is indicated about Mr. Osei?",["He has a lot of hiring experience","He owns a radio station","He is looking for a job","He writes books"],"Đã phỏng vấn hơn hai nghìn người."],
["What will the listeners hear next?",["A traffic report","An interview","A listener's question","A song"],"\"But first, here's Anna with the traffic report\"."]]},
{part:4,title:"Phát biểu ở buổi họp nhân viên",script:[
["Speaker","Before you go, one last item. As you know, customers have been asking us to open earlier. Starting in May, the clinic will open at seven instead of eight thirty. Now, I know what you're thinking. Nobody will work longer days. We'll have two teams, an early one and a late one, and you can tell us which you prefer. The form is on the staff website, and it closes on Friday. If you don't fill it in, we'll choose for you."]],
qs:[["What change is the speaker announcing?",["New opening hours","A new building","A higher salary","A new website"],"Phòng khám mở cửa lúc bảy giờ thay vì tám rưỡi."],
["What does the speaker most likely mean by \"I know what you're thinking\"?",["The staff may be worried","The staff have a good idea","The staff look tired","The staff already agree"],"Người nói đoán nhân viên lo phải làm dài hơn, nên trấn an ngay sau đó."],
["What should the listeners do by Friday?",["Complete a form","Talk to customers","Join a new clinic","Choose a manager"],"Mẫu đăng ký ca đóng vào thứ Sáu."]]}
].forEach((t,i)=>{const u={...t,id:`k${t.part}-${i+1}`,kho:1,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:t.part==3?"Hội thoại":"Bài nói"}))};UNITS.push(u);prep(u)});

rowsOf(`
The new manager made a very good ------- on the team.|impression|impress|impressive|impressively|Từ loại|Sau "a very good" cần danh từ: impression.
Please handle these glasses -------.|carefully|careful|care|caring|Từ loại|Bổ nghĩa cho động từ "handle" cần trạng từ: carefully.
The price of the tour is quite -------.|reasonable|reason|reasonably|reasoning|Từ loại|Sau "is quite" cần tính từ: reasonable.
Mr. Pham is a specialist in the ------- of old furniture.|restoration|restore|restored|restorative|Từ loại|"the ... of" cần danh từ: restoration.
------- she was tired, Ms. Reed finished the report.|Although|Despite|Because of|However|Liên từ & giới từ|Phía sau là mệnh đề và hai ý trái ngược: Although. Despite đi với danh từ.
You cannot enter the laboratory ------- you are wearing safety glasses.|unless|except|without|instead|Liên từ & giới từ|unless = trừ khi, theo sau là mệnh đề.
The bank is located ------- the pharmacy and the bakery.|between|among|along|during|Liên từ & giới từ|between A and B: ở giữa hai vật.
Ms. Torres has lived in Madrid ------- she finished university.|since|for|during|until|Thì|Hiện tại hoàn thành + since + mốc quá khứ.
Our team usually ------- lunch at noon.|has|have|is having|having|Thì|"usually" đi với hiện tại đơn, "Our team" ở đây là số ít: has.
Look, the workers ------- the old sign right now.|are removing|remove|removed|have removed|Thì|"Look" và "right now" là dấu hiệu của hiện tại tiếp diễn.
The company ------- its first store in Hanoi in 2008.|opened|has opened|opens|will open|Thì|Mốc quá khứ "in 2008" nên dùng quá khứ đơn.
Mr. Blake ------- in Tokyo for ten years before he moved to Seoul.|had lived|has lived|lives|is living|Thì|Việc xảy ra trước một mốc quá khứ (moved): quá khứ hoàn thành.
At this time tomorrow, we ------- over the Pacific.|will be flying|flew|have flown|fly|Thì|"At this time tomorrow" đi với tương lai tiếp diễn.
The meeting room must be ------- one day in advance.|booked|book|booking|books|Bị động|must be + V3: phòng được đặt trước.
The letters ------- to the wrong address last week.|were sent|sent|are sending|have sent|Bị động|Thư được gửi đi, có "last week": were + V3.
A new bridge is ------- across the river at the moment.|being built|building|built|to build|Bị động|is being + V3: đang được xây.
The winners will ------- by a panel of three judges.|be chosen|choose|have chosen|be choosing|Bị động|Có "by a panel": người thắng được chọn, will be + V3.
The furniture has already ------- to the new office.|been delivered|delivered|being delivered|deliver|Bị động|Đồ đạc được giao, hiện tại hoàn thành bị động: has been + V3.
Mr. and Ms. Lund sold ------- car before moving abroad.|their|them|they|theirs|Đại từ|Trước danh từ "car" cần tính từ sở hữu: their.
The assistant sent the files to Mr. Kaya and -------.|me|I|my|mine|Đại từ|Sau giới từ "to" cần tân ngữ: me.
This suitcase looks just like -------, but it has a different tag.|mine|my|me|I|Đại từ|mine = my suitcase, đứng một mình không có danh từ.
Ms. Aziz designed the whole website -------.|herself|her|hers|she|Đại từ|Nhấn mạnh tự cô ấy làm: herself.
The two departments share information with each -------.|other|another|others|one|Đại từ|Cụm cố định each other: lẫn nhau.
The woman ------- is standing near the door is our new director.|who|which|whose|whom|Mệnh đề quan hệ|Thay cho người và làm chủ ngữ của "is standing": who.
The café ------- we met last week has closed.|where|which|who|when|Mệnh đề quan hệ|Nơi chốn + where + câu đủ chủ ngữ và động từ.
Customers ------- orders arrive late will receive a discount.|whose|who|which|that|Mệnh đề quan hệ|Đơn hàng của khách: whose + danh từ.
The machine ------- we bought last year is already broken.|that|who|where|whose|Mệnh đề quan hệ|Thay cho vật, làm tân ngữ của "bought": that.
Anyone ------- wants to join the trip should contact Ms. Bell.|who|which|whose|where|Mệnh đề quan hệ|Anyone + who + động từ.
If it ------- tomorrow, the match will be canceled.|rains|will rain|rained|had rained|Câu điều kiện|Loại 1: If + hiện tại đơn, will + V.
If I had more time, I ------- a second language.|would learn|will learn|learned|had learned|Câu điều kiện|Loại 2: If + quá khứ đơn, would + V.
If Mr. Cho had saved the file, he ------- his work.|would not have lost|does not lose|will not lose|did not lose|Câu điều kiện|Loại 3: If + had V3, would have V3.
We will start on time ------- the speaker is delayed.|unless|if not|without|as well|Câu điều kiện|unless = nếu không: trừ khi diễn giả đến muộn.
What ------- you do if you won the prize?|would|will|did|are|Câu điều kiện|Vế if là quá khứ đơn (won) nên vế chính dùng would.
The news about the merger ------- not surprised anyone.|has|have|are|were|Hòa hợp chủ vị|"news" là danh từ không đếm được, chia số ít: has.
Every employee ------- a uniform and a name badge.|receives|receive|receiving|have received|Hòa hợp chủ vị|Every + danh từ số ít + động từ số ít.
The box of old photographs ------- in the storage room.|is|are|were|have been|Hòa hợp chủ vị|Chủ ngữ thật là "The box", số ít.
There ------- several reasons for the change.|are|is|has|was|Hòa hợp chủ vị|There are + danh từ số nhiều "several reasons".
Either Ms. Ono or her assistants ------- the packages every day.|check|checks|is checking|has checked|Hòa hợp chủ vị|Either A or B: chia theo chủ ngữ gần nhất, "her assistants" là số nhiều.
Mr. Silva decided ------- the job offer in Lisbon.|to accept|accepting|accept|accepted|Động từ nguyên mẫu & V-ing|decide + to V.
Would you mind ------- your name for me?|spelling|to spell|spell|spelled|Động từ nguyên mẫu & V-ing|mind + V-ing.
The staff are busy ------- for the opening ceremony.|preparing|to prepare|prepare|prepared|Động từ nguyên mẫu & V-ing|be busy + V-ing.
The guard would not let us ------- the building.|enter|to enter|entering|entered|Động từ nguyên mẫu & V-ing|let + tân ngữ + động từ nguyên mẫu không to.
Ms. Ivanova has stopped ------- coffee after lunch.|drinking|drink|drank|drunk|Động từ nguyên mẫu & V-ing|stop + V-ing: bỏ hẳn một thói quen.
This route is ------- than the one along the coast.|shorter|short|shortest|more short|So sánh|Có "than": so sánh hơn của tính từ ngắn, shorter.
Of all our stores, the one in Leeds is the -------.|busiest|busier|busy|more busy|So sánh|"Of all" + the: so sánh nhất, busiest.
The second interview was not as ------- as the first.|difficult|more difficult|most difficult|difficulty|So sánh|as + tính từ nguyên mẫu + as.
The new engine uses ------- fuel than the old one.|less|fewer|little|least|So sánh|"fuel" không đếm được và có "than": less.
The more you practice, the ------- you will feel.|more confident|confident|most confident|confidence|So sánh|Cấu trúc The more..., the more...: càng..., càng...
------- of the information on this page is out of date.|Some|Few|Many|Several|Từ hạn định|"information" không đếm được, chỉ Some dùng được.
Ms. Hart has ------- experience in sales, so she needs training.|little|few|many|a lot|Từ hạn định|little + danh từ không đếm được: rất ít, gần như không.
We need ------- volunteer to help at the front desk.|another|other|others|all|Từ hạn định|another + danh từ số ít: thêm một người nữa.
Visitors ------- not touch the paintings.|must|have|being|are|Trợ động từ|must not + V: không được phép.
------- I use your phone for a minute?|May|Being|Am|Have|Trợ động từ|May I + V: xin phép.
You ------- to wear a tie. It is an informal event.|do not have|must not|should not|cannot|Trợ động từ|Sau chỗ trống có "to": do not have to = không cần.
We ordered ten ------- for the reading corner.|chairs|chair|furniture|chair's|Danh từ đếm được|Sau số "ten" cần danh từ đếm được số nhiều.
The guide gave us some useful ------- about the city.|information|informations|informing|informed|Danh từ đếm được|"information" không đếm được, không thêm s.
Two ------- of paper are missing from this report.|sheets|sheet|papers|paper|Danh từ đếm được|"paper" không đếm được, đếm bằng sheets of paper.
Mr. Yildiz has ------- been late in ten years.|never|ever|none|no|Phủ định|has never + V3: chưa bao giờ. "ever" chỉ dùng trong câu hỏi hoặc câu đã có not.
There is ------- milk left, so I will go to the store.|no|not|none|never|Phủ định|no + danh từ. "none" đứng một mình, "not" cần thêm any.
I have not finished the work -------.|yet|already|still|soon|Phủ định|Phủ định hiện tại hoàn thành + yet ở cuối câu.
Please ------- your seat belt before the car starts moving.|fasten|raise|press|solve|Từ vựng|fasten a seat belt: thắt dây an toàn.
The shop will ------- your money if the product is broken.|refund|refuse|repeat|rent|Từ vựng|refund = hoàn tiền.
Our office is open on weekdays ------- 9 A.M. to 5 P.M.|from|at|in|by|Từ vựng|from ... to ...: từ mấy giờ đến mấy giờ.
Mr. Kerr missed the meeting because of a heavy traffic -------.|jam|line|crowd|stop|Từ vựng|Cụm cố định traffic jam: tắc đường.
The gym offers a discount to students with a ------- ID card.|valid|loud|heavy|brief|Từ vựng|valid = còn hiệu lực.
Ms. Nowak will ------- the visitors around the factory.|show|look|tell|say|Từ vựng|show someone around: dẫn ai đi tham quan.
`).forEach((a,i)=>{const u={id:`k5-${i+1}`,part:5,kho:1,qs:[{q:a[0],o:a.slice(1,5),e:a[6],tag:a[5]}]};UNITS.push(u);prep(u)});

[
{title:"Email nhắc lịch khám răng",text:`To: Ivan Petrov
From: Lakeside Dental
Subject: Your appointment

Dear Mr. Petrov,

This is a reminder that you have an appointment with Dr. Song on Thursday, 9 May, [1] 2:30 P.M. Please arrive ten minutes early so that we can [2] your contact details.

If you cannot come, please call us at least one day before. [3]

Free parking is available behind the building. We look forward to [4] you.

Lakeside Dental`,
qs:[["Chọn từ cho chỗ trống [1]",["at","on","in","for"],"Trước giờ cụ thể dùng at.","Liên từ & giới từ"],
["Chọn từ cho chỗ trống [2]",["update","upstairs","invent","reach"],"update your contact details: cập nhật thông tin liên lạc.","Từ vựng"],
["Chọn câu cho chỗ trống [3]",["Another patient may be able to use the time.","The dentist studied in Boston.","Parking costs five dollars an hour.","Your teeth are in good condition."],"Giải thích vì sao cần báo sớm. Câu về bãi xe tính tiền trái với \"Free parking\".","Chèn câu"],
["Chọn từ cho chỗ trống [4]",["seeing","see","seen","saw"],"look forward to + V-ing.","Động từ nguyên mẫu & V-ing"]]},
{title:"Thông báo tập huấn chữa cháy",text:`NOTICE TO ALL STAFF

A fire drill will take place on Wednesday morning. When you hear the alarm, please leave the building [1] by the nearest stairs. Do not use the elevators.

Everyone [2] to meet at the parking lot on Cole Street. Team leaders will check the names of the people in their group. [3]

The drill should take about twenty minutes. Clients who have appointments that morning [4] about it already.

Building Services`,
qs:[["Chọn từ cho chỗ trống [1]",["quickly","quick","quicker","quickness"],"Bổ nghĩa cho \"leave the building\" cần trạng từ.","Từ loại"],
["Chọn từ cho chỗ trống [2]",["is asked","asks","are asked","asking"],"Everyone là số ít và được yêu cầu: is asked.","Bị động"],
["Chọn câu cho chỗ trống [3]",["Please stay there until they have finished.","The stairs were painted last month.","The elevator holds eight people.","You can park for two hours."],"\"they\" chỉ các trưởng nhóm đang điểm danh, \"there\" là bãi đỗ xe.","Chèn câu"],
["Chọn từ cho chỗ trống [4]",["have been told","have told","tell","will tell"],"Khách đã được báo rồi (already): hiện tại hoàn thành bị động.","Thì"]]},
{title:"Bài viết về tiệm sửa giày",text:`A Small Shop with Big Plans

When Elif Demir opened her shoe repair shop in 2016, few people [1] it would last. Today, she has three employees and customers from all over the region.

"People are tired of throwing things away," Ms. Demir says. "A good pair of shoes [2] be repaired many times." [3]

Next spring, she will begin teaching evening classes for people [4] want to learn the craft. The first course is already full.`,
qs:[["Chọn từ cho chỗ trống [1]",["believed","believe","will believe","are believing"],"Kể chuyện năm 2016 nên dùng quá khứ đơn.","Thì"],
["Chọn từ cho chỗ trống [2]",["can","has","does","is"],"can be repaired: có thể được sửa.","Trợ động từ"],
["Chọn câu cho chỗ trống [3]",["Some of her customers have worn the same boots for decades.","Her first job was at a restaurant.","The shop does not repair shoes.","New shoes are cheaper online every year."],"Minh họa cho ý giày tốt sửa được nhiều lần.","Chèn câu"],
["Chọn từ cho chỗ trống [4]",["who","which","whose","where"],"people + who + động từ \"want\".","Mệnh đề quan hệ"]]},
{title:"Thư gửi thành viên câu lạc bộ sách",text:`Dear Readers,

Thank you for making our first year so [1]. We now have more than two hundred members, and our monthly meetings are always lively.

Because the library's small room is no longer big [2], we will meet in the main hall from October. The time will stay the same. [3]

Our next book is a short novel about a lighthouse keeper. Copies can be borrowed [4] the front desk.

Happy reading,
Joan Pell`,
qs:[["Chọn từ cho chỗ trống [1]",["successful","success","succeed","successfully"],"make + tân ngữ + so + tính từ.","Từ loại"],
["Chọn từ cho chỗ trống [2]",["enough","too","very","so"],"tính từ + enough: đủ rộng.","Từ vựng"],
["Chọn câu cho chỗ trống [3]",["As usual, we will begin at six o'clock.","The library is looking for a new director.","Members must buy their own chairs.","The hall was sold last year."],"Nối tiếp ý \"giờ vẫn như cũ\".","Chèn câu"],
["Chọn từ cho chỗ trống [4]",["from","of","during","between"],"borrow something from: mượn từ đâu.","Liên từ & giới từ"]]}
].forEach((t,i)=>{const u={id:`k6-${i+1}`,part:6,kho:1,title:t.title,text:t.text,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:q[3]}))};UNITS.push(u);prep(u)});

[
{title:"Tờ rơi chợ đồ cũ",text:`SPRING STREET SALE
Saturday, 20 April, 8 A.M. to 1 P.M.
Holloway School parking lot

Books, toys, clothes, small furniture, and more!

Want to sell? A table costs $15. Reserve yours at the school office by 12 April. Sellers may set up from 7 A.M.

All money from the table fees will go toward new instruments for the school orchestra.

In case of rain, the sale will move inside the gym.`,
qs:[["What must sellers do by 12 April?",["Reserve a table","Bring some furniture","Visit the gym","Buy an instrument"],"\"Reserve yours at the school office by 12 April\".","Chi tiết"],
["How will the table fees be used?",["To buy musical instruments","To repair a parking lot","To build a gym","To buy school books"],"\"New instruments for the school orchestra\".","Chi tiết"],
["What will happen if the weather is bad?",["The event will be held indoors","The event will be canceled","The event will start later","The event will be free"],"Chuyển vào trong phòng thể dục (inside the gym) = indoors.","Diễn đạt lại"]]},
{title:"Tin nhắn về chìa khóa kho",text:`Rafael Ortega [8:12 A.M.]
Morning, Gwen. I'm outside the warehouse, but the key isn't in the box.

Gwen Harris [8:14 A.M.]
That's strange. Dev locked up last night. Let me ask him.

Gwen Harris [8:19 A.M.]
He took it home by mistake. He's already on his way, about fifteen minutes.

Rafael Ortega [8:20 A.M.]
The delivery truck comes at eight thirty.

Gwen Harris [8:21 A.M.]
I'll call the driver and ask him to do his other stop first.

Rafael Ortega [8:22 A.M.]
You're a lifesaver. I'll get a coffee across the street, then.`,
qs:[["Why can't Mr. Ortega enter the warehouse?",["Someone else has the key","The lock is broken","He arrived too early","The box is too heavy"],"Dev cầm nhầm chìa khóa về nhà.","Chi tiết"],
["At 8:20 A.M., what does Mr. Ortega imply when he writes, \"The delivery truck comes at eight thirty\"?",["The key may arrive too late","The driver has the key","He cannot wait outside","The truck is early today"],"Dev còn khoảng mười lăm phút (tức sau 8:30), nên xe có thể đến trước chìa khóa.","Hàm ý"],
["What will Ms. Harris do next?",["Contact a driver","Buy some coffee","Drive to the warehouse","Call Dev again"],"\"I'll call the driver\".","Suy luận"]]},
{title:"Email về phòng họp ở khách sạn",text:`To: events@corbinhotel.example
From: Hannah Weiss
Date: 3 June
Subject: Room for 18 June

Hello,

I booked the Garden Room for our training day on 18 June. We expected twenty people, but thirty-four have now signed up. Your Web site says that the Garden Room holds twenty-five.

Do you have a larger room on that date? We would also need a second screen, since some people will be sitting far from the front. The lunch order can stay the same, but please prepare it for thirty-four.

I would be grateful for an answer by tomorrow, as I must send the participants the room details on 5 June.

Best regards,
Hannah Weiss`,
qs:[["What is the main purpose of the email?",["To request a different room","To cancel a training day","To complain about a lunch","To apply for a position"],"Số người tăng lên nên cần phòng lớn hơn.","Mục đích"],
["What is suggested about the Garden Room?",["It is too small for the group","It is being repaired","It has two screens","It is outdoors"],"Phòng chứa 25 người, trong khi có 34 người đăng ký.","Suy luận"],
["When does Ms. Weiss want a reply?",["By 4 June","By 5 June","By 18 June","By 3 June"],"Email viết ngày 3/6 và cần trả lời \"by tomorrow\", tức 4/6.","Chi tiết"],
["In the email, the word \"holds\" in paragraph 1 is closest in meaning to",["has space for","carries","keeps","owns"],"Phòng \"holds twenty-five\" = có chỗ cho 25 người.","Từ đồng nghĩa"]]},
{title:"Bài báo về xe đạp giao hàng",text:`Pedal Power Comes to Harwick

HARWICK (2 September) - Shoppers in the old town may soon notice fewer vans and more bicycles. Since July, the delivery company QuickLane has been using electric cargo bikes on streets that are too narrow for trucks. —[1]—

"In the first month, our riders were faster than our vans on almost every route," said Nils Aker, the company's director. The bikes can carry up to 100 kilograms and do not need a parking space. —[2]—

Not everyone was convinced at first. Some shop owners feared that large orders would arrive late. Florist Carla Mendes was one of them. —[3]— "Now my flowers get here before I open," she said.

QuickLane plans to add twelve more bikes by the end of the year. —[4]—`,
qs:[["What is the article mainly about?",["A new way of delivering goods","A bicycle race","The opening of a flower shop","A shortage of parking"],"Công ty giao hàng dùng xe đạp điện chở hàng.","Ý chính"],
["What is NOT mentioned as an advantage of the bikes?",["They are cheap to repair","They are fast","They fit narrow streets","They do not need parking"],"Bài không nói gì về chi phí sửa chữa.","Chi tiết NOT"],
["What is indicated about Ms. Mendes?",["She changed her mind","She works for QuickLane","She rides a cargo bike","She closed her shop"],"Lúc đầu cô ấy lo hàng đến trễ, giờ thì hài lòng.","Suy luận"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Her opinion changed within two weeks.\"",["[3]","[1]","[2]","[4]"],"\"Her\" cần đứng sau Carla Mendes và trước lời khen của cô.","Chèn câu"]]},
{title:"Hai văn bản: phiếu bảo dưỡng và email",text:`FERNDALE BIKE HIRE
Weekly Maintenance Plan

Monday: City bikes (1 to 20)
Tuesday: Mountain bikes
Wednesday: Children's bikes
Thursday: Tandems (two-person bikes)
Friday: Helmets and locks

Bikes being checked cannot be rented on that day.

==========

To: bookings@ferndalehire.example
From: Tomas Novak
Date: Sunday, 7 July

Hello,

My wife and I would like to rent a tandem for one day this week. We are staying at the Bell Inn until Friday morning, so Friday itself will not work for us. We are taking a boat trip on Wednesday and visiting the castle on Tuesday.

We will also need two helmets. Do you deliver to hotels?

Thank you,
Tomas Novak`,
qs:[["What happens on Fridays at Ferndale Bike Hire?",["Safety equipment is checked","City bikes are repaired","The shop is closed","New bikes arrive"],"Thứ Sáu kiểm tra mũ và khóa: safety equipment.","Diễn đạt lại"],
["On which day can Mr. Novak most likely rent the bike he wants?",["Monday","Tuesday","Wednesday","Thursday"],"Thứ Ba, thứ Tư khách bận, thứ Sáu khách về, thứ Năm xe đôi được bảo dưỡng. Chỉ còn thứ Hai.","Đối chiếu"],
["What does Mr. Novak ask about?",["A delivery service","A boat trip","The price of a hotel","The size of a helmet"],"\"Do you deliver to hotels?\"","Chi tiết"]]}
].forEach((t,i)=>{const u={id:`k7-${i+1}`,part:7,kho:1,title:t.title,text:t.text,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:"Đọc: "+q[3].toLowerCase().replace("not","NOT")}))};UNITS.push(u);prep(u)});

TASKS.push(...[
{id:"s-read-k1",type:"read",title:"Quảng cáo lớp nấu ăn",text:"Do you love good food but never know what to cook? Join us at the Copper Spoon Cooking School! Our friendly chefs will teach you to prepare soups, salads, and desserts in just four weeks. Classes are small, so everyone gets plenty of help. Call today, and bring a friend for half price."},
{id:"s-read-k2",type:"read",title:"Thông báo ở nhà ga",text:"Attention, passengers. The ten fifteen train to Ashford is running about twenty minutes late because of heavy snow. We are sorry for the delay. While you wait, hot drinks are available at the café, the bookstore, and the main waiting room. Please keep your bags with you at all times."},
{id:"s-read-k3",type:"read",title:"Tin địa phương",text:"In local news, the city's new swimming center will open its doors this Saturday. The building has two pools, a gym, and a small restaurant. Mayor Linda Hart will give a short speech at nine, and visitors can swim for free until noon. If you plan to drive, please use the parking area on Mill Road."},
{id:"s-resp-k1",type:"resp",title:"Bữa sáng",intro:"Imagine that a food company is doing research in your area. You have agreed to take part in a telephone interview about breakfast.",
 ask:["What time do you usually have breakfast, and who do you eat with?","What did you have for breakfast today, and did you make it yourself?","Do you think it is better to have breakfast at home or to buy it on the way to work? Why?"],
 model:["I usually have breakfast at about seven, and I eat with my parents.","Today I had noodles and a cup of tea. I didn't make them myself. My mother did.","I think it is better to have breakfast at home. First, it is healthier because I know what is in my food. Second, it saves money. For example, a sandwich near my office costs three dollars, but I can make one at home for less than one dollar."]},
{id:"s-resp-k2",type:"resp",title:"Đi lại trong thành phố",intro:"Imagine that a city newspaper is writing an article about transportation. You have agreed to take part in a telephone interview about how you get around.",
 ask:["How do you usually go to work or school, and how long does it take?","When did you last take a taxi, and where did you go?","What could your city do to make traffic better? Why?"],
 model:["I usually go to work by motorbike, and it takes about twenty-five minutes.","I last took a taxi two weeks ago. I went to the airport because I had a heavy suitcase.","I think my city should have more buses. Many people drive because they have to wait a long time for a bus. If the buses came every five minutes, more people would leave their cars at home. As a result, the roads would be less crowded, and the air would be cleaner."]},
{id:"s-resp-k3",type:"resp",title:"Quà tặng",intro:"Imagine that a gift shop is preparing a new catalog. You have agreed to take part in a telephone interview about giving gifts.",
 ask:["When was the last time you gave someone a gift, and what was it?","How much do you usually spend on a gift for a friend?","Would you rather receive money or a present that someone chose for you? Why?"],
 model:["The last time was in May. I gave my sister a scarf for her birthday.","I usually spend about fifteen dollars. For a close friend, I might spend a little more.","I would rather receive a present that someone chose for me. A present shows that the person thought about what I like. For instance, my best friend once gave me a book about gardens, and I still remember that day. Money is useful, but I forget it quickly."]},
{id:"s-info-k1",type:"info",title:"Lịch hội thảo sức khỏe",info:`Healthy Workplace Day
Tuesday, May 14 · Marlow Conference Center

9:00–9:20     Welcome (Director Ian Shaw)
9:20–10:30    Talk: Sleep and Work (Dr. Amy Lau, Room A)
10:45–12:00   Workshop: Desk Exercises (Pablo Ruiz, Room B)
12:00–1:00    Lunch (vegetarian meals available)
1:00–2:15     Talk: Eating Well on a Budget (Dr. Amy Lau, Room A)
2:30–3:30     Group walk in Marlow Park

Fee: $40 (students: $20)`,intro:"Hi, I'm interested in Healthy Workplace Day, but I don't have the schedule with me. Can you answer a few questions?",
 ask:["What time does the first talk start, and which room is it in?","I heard that the event costs 40 dollars for everyone. Is that right?","I'm especially interested in Dr. Lau. Can you tell me about all of her sessions?"],
 model:["The first talk starts at 9:20 A.M., and it is in Room A.","Actually, that's not quite right. The fee is 40 dollars, but students pay only 20 dollars.","Sure. Dr. Lau will give two talks, and both are in Room A. The first one is \"Sleep and Work,\" from 9:20 to 10:30 in the morning. The second one is \"Eating Well on a Budget,\" from 1:00 to 2:15, right after lunch."]},
{id:"s-info-k2",type:"info",title:"Lịch công tác",info:`Travel Schedule for Ms. Nina Berg

Monday, October 6
8:10 A.M.    Flight to Lisbon (arrives 10:40)
12:30 P.M.   Lunch with Mr. Costa, Tavares Foods
3:00 P.M.    Visit to the Tavares factory

Tuesday, October 7
9:30 A.M.    Meeting with the design team, Hotel Mira
2:00 P.M.    Presentation of new packaging
7:45 P.M.    Flight home

Hotel: Hotel Mira (breakfast included)`,intro:"Hello, this is Nina Berg. I'm on my way to the airport, and I left my travel schedule on my desk. Could you help me?",
 ask:["What time does my flight arrive in Lisbon, and what do I have first after that?","I think the factory visit is on Tuesday morning. Is that correct?","Could you tell me everything I have to do on Tuesday?"],
 model:["Your flight arrives at 10:40 A.M. After that, you have lunch with Mr. Costa from Tavares Foods at 12:30.","I'm afraid that's not correct. The factory visit is on Monday at 3:00 P.M.","Of course. On Tuesday, you have three things on your schedule. At 9:30 A.M., you will meet the design team at Hotel Mira. Then, at 2:00 P.M., you will present the new packaging. Finally, your flight home leaves at 7:45 P.M."]},
{id:"s-op-k1",type:"op",title:"Mặc đồng phục",ask:["Do you agree or disagree that employees should wear a uniform at work? Give reasons and examples to support your opinion."],
 model:["I agree that employees should wear a uniform at work for two reasons. First, it helps customers. For example, when I go to a large supermarket, I can quickly find someone to help me because the staff all wear green shirts. Second, it saves time in the morning. My brother works at a bank and wears a uniform, so he never has to think about his clothes. For these reasons, I think uniforms are a good idea."]},
{id:"s-op-k2",type:"op",title:"Làm việc nhóm hay một mình",ask:["Some people like working in a team, and others like working alone. Which do you prefer? Give reasons and examples to support your opinion."],
 model:["I prefer working in a team for two reasons. First, a team has more ideas. Last year, my team had to plan a party for our company, and everyone suggested something different. The party was much better than one I could have planned alone. Second, teammates can help each other. When I was ill for a week, my coworkers finished my part of the report. That is why I like working in a team."]},
{id:"s-op-k3",type:"op",title:"Du lịch gần hay xa",ask:["Do you think it is better to take one long vacation or several short vacations each year? Give reasons and examples to support your opinion."],
 model:["I think several short vacations are better. The first reason is that I don't have to wait a whole year to rest. For example, I take three or four days off every few months, and I always come back with new energy. The second reason is that short trips are cheaper. I can travel by bus to a town near my city instead of buying an expensive plane ticket. For these reasons, I prefer short vacations."]},
{id:"w-mail-k1",type:"mail",title:"Khảo sát nhà ăn công ty",info:`From: Paula Grant, Office Services
To: All employees
Subject: Our staff cafeteria

We are planning some changes to the staff cafeteria this summer, and we would like to hear from you. What do you like about the cafeteria, and what should we improve? If you have any questions about the plan, please ask.`,ask:["Respond to the e-mail as an employee. In your e-mail, describe ONE thing you like, make ONE suggestion, and ask ONE question."],
 model:["Dear Ms. Grant,\n\nThank you for asking for our opinions about the cafeteria. I eat there almost every day, so I am happy to help.\n\nWhat I like most is the fresh soup. It is different each day, and it is always hot. I would like to make one suggestion. The line is very long at noon, so perhaps you could open a second counter for people who only want a drink or a sandwich.\n\nI also have a question. Will the cafeteria be closed while the changes are being made? If so, I will bring lunch from home.\n\nBest regards,\nMinh Tran"]},
{id:"w-mail-k2",type:"mail",title:"Đặt phòng bị nhầm ngày",info:`From: Seaview Guesthouse
To: Lan Pham
Subject: Your booking

Dear Lan Pham,

Thank you for booking a room with us. We look forward to welcoming you for two nights, from August 12 to August 14. Please let us know if any of the information is wrong or if you need anything during your stay.`,ask:["Respond to the e-mail as Lan Pham. In your e-mail, explain ONE problem with the booking and make TWO requests."],
 model:["Dear Seaview Guesthouse,\n\nThank you for confirming my booking. Unfortunately, there is a mistake in the dates. I asked for a room from August 13 to August 15, but your e-mail says August 12 to August 14. I cannot arrive on August 12 because I have to work that day.\n\nCould you please change the dates and send me a new confirmation? In addition, I would like a room on the ground floor, if possible. My mother is traveling with me, and it is hard for her to use the stairs.\n\nThank you for your help. I look forward to my stay.\n\nSincerely,\nLan Pham"]},
{id:"w-mail-k3",type:"mail",title:"Mời đến nói chuyện ở trường",info:`From: Green Hill High School
To: Local business owners
Subject: Career Day

Our school will hold a Career Day on Friday, November 21. We are inviting people from different jobs to talk to our students for about twenty minutes. If you would like to take part, please tell us about your work and what you need for your talk.`,ask:["Respond to the e-mail as a business owner. In your e-mail, accept the invitation, give TWO pieces of information about your work, and make ONE request."],
 model:["Dear Green Hill High School,\n\nThank you for inviting me to your Career Day. I would be glad to come and talk to your students on November 21.\n\nI own a small flower shop near the train station. I opened it five years ago, and I now have two employees. Every morning, we go to the market at five o'clock to choose fresh flowers. We also prepare flowers for weddings and company events, so no two days are the same.\n\nI have one request. Could you please provide a large table? I would like to bring some flowers and show the students how to make a simple arrangement.\n\nBest regards,\nThu Nguyen"]},
{id:"w-essay-k1",type:"essay",title:"Học trực tuyến",ask:["Do you agree or disagree that taking classes online is as good as taking classes in a classroom? Give reasons and examples to support your opinion. (at least 300 words)"],outline:0,
 model:["More and more schools now offer classes over the Internet. Some people believe that an online class can never replace a real classroom. However, in my opinion, taking classes online can be just as good, especially for adults who have jobs and families.\n\nThe first reason is that online classes give students more control over their time. In a classroom, everyone must be in the same place at the same hour. Many working people cannot do that. My cousin, for example, is a nurse, and her shifts change every week. Two years ago, she wanted to study accounting, but no evening class fit her schedule. She found an online course and watched the lessons whenever she was free. She finished the course in ten months and passed the final test with a high score. Without online classes, she could not have studied at all.\n\nThe second reason is that students can learn at their own speed. In a classroom, the teacher explains something once and then moves on. If I do not understand, I often feel too shy to ask. When I study online, I can stop the video, look up a new word, and listen to a difficult part again. Last year, I used this method to study English grammar. I repeated some lessons three or four times, and I finally understood points that had confused me since high school.\n\nIt is true that online students need to be organized. There is no teacher standing next to them, and it is easy to put off the work until tomorrow. They may also miss talking with classmates. Nevertheless, these problems can be solved. Students can make a weekly plan, and many courses have discussion groups where people ask questions and help one another.\n\nIn conclusion, I agree that online classes are as good as classes in a classroom. They allow busy people to study, and they let each student learn at a comfortable speed. What matters most is not the place where we study but the effort that we make."]}
].map(t=>({...t,kho:1})));
