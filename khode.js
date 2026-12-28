/* ---------- Kho bài tập: thêm bài theo dạng đề TOEIC, đều tự viết. Đáp án đúng viết đầu tiên, prep() tự xáo.
   Chỉ thêm vào cuối mỗi danh sách để giữ id. kho:1 nghĩa là chỉ có trong Kho bài, không lẫn vào Luyện đề ---------- */
const KHO2=`
Who is giving the welcome speech tonight?|I believe it's Ms. Farah.|It was a very warm welcome.|It's in the main hall.|"Who" cần tên người. "welcome" lặp lại từ trong câu hỏi, "main hall" trả lời cho Where.
Who approved this purchase?|The department manager did.|It was done to improve sales.|She's carrying her new purse.|"did" thay cho "approved". "improve" và "purse" bẫy âm.
Whose turn is it to clean the kitchen?|Let me check the schedule.|Turn left at the corner.|It's very clean.|Đáp gián tiếp: để xem lịch đã. "turn" câu hai là rẽ.
Who's covering the front desk this afternoon?|Nobody's told me yet.|The book has a blue cover.|It's a large wooden desk.|Đáp gián tiếp: chưa ai báo cho tôi. Hai câu kia lặp từ cover và desk.
When will the elevator be repaired?|The technician is coming tomorrow.|It's on the third floor.|I bought a new pair.|Đáp gián tiếp về thời gian: mai thợ đến. "pair" bẫy âm "repaired".
When did you move to this apartment?|About two years ago.|We used a moving truck.|I'm moving in a month or so.|"did" hỏi quá khứ nên "two years ago" đúng. "In a month" là tương lai.
What time is our dinner reservation?|Seven, I think.|For four people.|I'd like the soup.|"What time" cần giờ. "For four people" trả lời cho How many.
When are the test results coming out?|They were posted this morning.|They came out through that door.|It wasn't difficult.|Kết quả đã đăng sáng nay rồi, nên câu này vẫn trả lời đúng ý hỏi.
Where can I plug in my laptop?|There's an outlet behind the sofa.|It's a new model.|Until the battery is full.|"Where" cần vị trí: ổ cắm sau ghế sofa.
Where is the staff picnic going to be?|Didn't you get the invitation?|I'll bring some sandwiches.|It's next Saturday, from what I heard.|Đáp gián tiếp: trong thư mời có ghi. "Next Saturday" trả lời cho When.
Where do you usually buy your vegetables?|From the market on Pine Street.|Twice a week.|I bought carrots and some onions.|"Where" cần nơi chốn. "Twice a week" trả lời cho How often.
Where should these boxes go?|Just leave them by the door.|They went home early.|Six of them.|Hỏi đặt hộp ở đâu: cứ để cạnh cửa. "went" bẫy từ "go".
Why is Main Street closed?|There's a parade today.|It's close to the bank.|Around noon.|"Why" cần lý do. "close" ở đây là gần, bẫy từ "closed".
Why did Omar leave the meeting early?|He had to catch a train.|It's at the end of the hall.|Yes, he left it over there.|"Why" cần lý do và không đáp bằng Yes.
Why haven't we received the samples?|Maybe the address was wrong.|A simple design.|Yes, I received a call from them.|Đoán lý do: có thể sai địa chỉ. "simple" bẫy âm "samples".
How do you like your new job?|It's harder than I expected.|By bus, usually.|I'd like a coffee, please.|"How do you like" hỏi cảm nhận. "By bus" trả lời cho cách đi lại.
How much paper is left?|Only one box.|On the left side.|It's a daily paper.|Hỏi số lượng: còn một hộp. "left" câu hai là bên trái.
How soon can you start?|The first of next month.|It lasted for three hours.|He's a very fast runner.|"How soon" hỏi bao lâu nữa: từ mùng một tháng sau.
How did the interview go?|Better than I'd hoped.|It starts at nine thirty.|I'll go there with you.|"How did ... go" hỏi diễn ra thế nào.
How many people have signed up?|The list is on the wall.|He signed the letter himself.|Take it up to the fifth floor.|Đáp gián tiếp: danh sách ở trên tường.
What's the quickest way to reach you?|Send me a text message.|It took ten minutes.|I can't reach the shelf.|"reach" là liên lạc. "reach the shelf" là với tới kệ.
What do you do on weekends?|I usually go hiking.|I'm an engineer at a bank.|It ended late last week.|Hỏi hoạt động cuối tuần. "I'm an engineer" trả lời cho nghề nghiệp.
What kind of music does the band play?|You should hear them yourself.|On a small stage.|They won the game by a single point.|Đáp gián tiếp: bạn nên tự nghe thử.
Which of these jackets is yours?|The gray one with the hood.|Yes, it's mine.|It's cold outside.|"Which" cần chọn một cái, không đáp Yes.
Which floor is the accounting office on?|It moved to another building.|I counted them twice.|Be careful, the floor is still wet.|Đáp gián tiếp: phòng đã chuyển tòa nhà. "counted" bẫy âm "accounting".
Did the plumber fix the sink?|He's working on it now.|I think so too.|I'd prefer the pink one.|Chưa xong, đang làm. "pink" bẫy âm "sink".
Are there any seats left near the window?|I'm afraid they're all taken.|The window is clean.|Turn left here.|"all taken" là đã có người ngồi hết.
Have you tried the new bakery yet?|No, is it any good?|I'll try it on.|Two loaves of bread.|Chưa thử và hỏi lại. "try on" là mặc thử.
Do you know how to use this coffee machine?|Sure, let me show you.|I used to live near there.|Black with no sugar, please.|Biết và đề nghị chỉ cho. "used to" bẫy từ "use".
Is this the line for tickets?|No, it's for coat check.|It's online now.|They're ten dollars each.|"line" là hàng người đang xếp. "online" bẫy âm.
Will Mr. Costa be joining us for lunch?|He has a client visit at noon.|The lunch was delicious, thank you.|Yes, he joined last year.|Đáp gián tiếp: trưa anh ấy bận gặp khách nên không đến.
Could you turn the music down a little?|Sorry, I didn't know it was so loud.|Turn right at the light.|I sat down already.|Xin lỗi vì mở to, tức là đồng ý vặn nhỏ.
Would you mind sharing a table?|Not at all, have a seat.|I shared the good news with them.|It's made of very heavy wood.|"Would you mind" đồng ý bằng "Not at all".
Why don't you take the afternoon off?|I might do that, thanks.|Because I was busy last week.|The light in here is off.|"Why don't you" là lời khuyên, không phải hỏi lý do.
Can I get you something to drink?|Just some water, please.|I can drive you.|Yes, you got it.|Lời mời: xin một ly nước. Hai câu kia lặp từ can và get.
Should we take the stairs or the elevator?|It's only one floor up.|Yes, we should.|I'll take a photo of them all.|Câu lựa chọn không đáp Yes. "Only one floor" ngụ ý đi bộ.
Do you want the invoice printed or sent by e-mail?|E-mail is fine.|Yes, I do.|The voice is clear.|Chọn một trong hai. "voice" bẫy âm "invoice".
The train leaves from platform two, doesn't it?|No, it was changed to platform five.|She leaves at noon.|A return ticket, please.|Câu hỏi đuôi: đính chính đường ray số năm.
You haven't seen my umbrella, have you?|There's one by the entrance.|It rained all day.|I've already seen that movie.|Chỉ chỗ có chiếc ô. "seen" bị lặp ở câu cuối.
The copier on the second floor is making a strange noise.|I'll call the repair service.|I'd like two copies.|The boys are upstairs.|Câu trần thuật nêu vấn đề: đáp bằng cách giải quyết.
Our flight has been moved to gate twelve.|Then we'd better hurry.|I moved to a new flat last month.|They're twelve dollars each.|Đổi cổng nên phải nhanh lên.
I think we should hire another driver.|We don't have the budget for that.|A higher price.|I drive to work with my sister every day.|Phản hồi ý kiến: không đủ ngân sách. "higher" bẫy âm "hire".`;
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

/* ---------- Đợt 2 ---------- */
rowsOf(`
Who's going to train the new cashier?|Marta said she would.|The train is late again.|She's at the cash desk.|"Who" cần người. "train" câu hỏi là đào tạo, câu sai là tàu hỏa.
Who took notes at yesterday's meeting?|I did, would you like a copy?|It took two hours.|In the notebook.|"I did" = tôi ghi. "took" và "note" bị lặp ở câu sai.
Whose phone keeps ringing?|It must be Daniel's.|It's a plain gold ring.|I'll keep it for you.|"Whose" cần chủ sở hữu: Daniel's.
Who can I ask about parking permits?|The security desk downstairs.|In the parking lot.|Yes, you can.|Đáp bằng nơi phụ trách. "Who" không trả lời Yes.
When does your lease end?|Not until next March.|At least three rooms.|To the end of the road.|"Not until" + thời gian. "least" bẫy âm "lease".
When should I water these plants?|The instructions are on the pot.|I'd like some cold water with ice, please.|They're tall plants.|Đáp gián tiếp: hướng dẫn ghi trên chậu.
When was this photograph taken?|During our trip to Peru.|It was taken by my brother.|I'll take two of them, please.|"When" cần thời điểm. "By my brother" trả lời cho Who.
Where can I exchange this shirt?|Go to the counter near the elevator.|It doesn't fit me.|Because it's too small.|"Where" cần địa điểm.
Where did Ms. Cole park?|I think she came by taxi today.|It's a lovely park with a small lake.|At half past nine.|Đáp gián tiếp: hôm nay cô ấy đi taxi, không lái xe.
Where will the new sign be hung?|Above the main entrance.|I signed it already.|Next Wednesday morning.|"sign" là biển hiệu. "signed" là đã ký.
Why are all the lights off?|We're saving energy at lunchtime.|Turn right at the light.|It's very light.|"Why" cần lý do.
Why didn't you answer my call?|I was driving.|The answer is seven.|I'll call a taxi.|Lý do: lúc đó đang lái xe.
Why was the picnic moved indoors?|Have you seen the sky?|The door is open.|We moved last year.|Đáp gián tiếp bằng câu hỏi: nhìn trời kìa, ý là sắp mưa.
How do I get a visitor's badge?|Show your ID at the reception desk.|It's a red badge.|About twenty visitors.|"How do I" hỏi cách làm.
How long will the repairs take?|The mechanic hasn't told me.|I'll take the blue one.|It's two meters long.|Đáp "chưa biết". "two meters long" là chiều dài, không phải thời gian.
How often do the buses run on Sundays?|Once an hour.|He runs every day.|For six dollars.|"How often" cần tần suất.
How did you hear about this job?|From a friend who works here.|I can't hear you.|It's a full-time job in an office.|Hỏi nguồn thông tin: từ một người bạn.
What's in this package?|Probably the lamp I ordered.|It's quite heavy.|I'll pack tomorrow.|Hỏi bên trong có gì.
What should I wear to the dinner?|Something formal would be best.|The chicken, I think.|I'm not hungry.|Hỏi trang phục, không hỏi món ăn.
Which team won the design contest?|They'll announce it tonight.|Ten people on each team.|I like the design of the new team shirt.|Đáp gián tiếp: tối nay mới công bố.
Has the rent gone up this year?|Yes, by five percent.|I went up the stairs.|A two-bedroom apartment.|"by five percent" = tăng năm phần trăm.
Do you have time to review this report?|I'm free after lunch.|A clear view.|The newspaper reporter.|Đáp gián tiếp: sau bữa trưa tôi rảnh.
Isn't the pharmacy closed by now?|It stays open all night.|Close the window, please.|The farm is far away.|Câu hỏi phủ định, đáp: mở suốt đêm, tức là chưa đóng.
Could you water my garden while I'm away?|I'd be happy to.|It's a beautiful garden.|The hotel has a pool.|Đồng ý lời nhờ: "I'd be happy to".
Would you like to try our dessert?|I'm too full, thank you.|I tried to call you.|In the desert.|Từ chối lịch sự. "desert" (sa mạc) bẫy âm "dessert".
Why don't I carry one of those boxes?|That would be a big help.|Because they're very heavy.|He doesn't care about that.|"Why don't I" là lời đề nghị giúp. "care" bẫy âm "carry".
Should I print the tickets, or can I show them on my phone?|Either is fine.|Yes, you should.|The printer is new.|Câu lựa chọn: "Either is fine" = cách nào cũng được.
Is the workshop in the morning or the afternoon?|It lasts all day.|Yes, in the workshop.|I shop online.|Không chọn cái nào mà cho biết kéo dài cả ngày.
You've been to this restaurant before, haven't you?|A few times, actually.|I haven't eaten yet.|The rest is for you.|Câu hỏi đuôi: đã đến vài lần. "rest" bẫy âm "restaurant".
The coffee machine is broken again.|There's a café across the street.|A break at ten.|Two cups, please.|Đáp bằng giải pháp khác. "break" bẫy từ "broken".`).forEach((a,i)=>{const u={id:`k2-${i+43}`,part:2,kho:1,ask:a[0],qs:[{q:"Chọn câu đáp phù hợp nhất",o:a.slice(1,4),e:a[4],tag:"Hỏi đáp"}]};UNITS.push(u);prep(u)});

[
{part:3,title:"Áo len bị co sau khi giặt",script:[
["Clerk","Hello. How can I help you today?"],
["Customer","I bought this sweater here two weeks ago, and it got smaller the first time I washed it."],
["Clerk","I'm sorry to hear that. Did you use hot water?"],
["Customer","No, I followed the label. Cold water only."],
["Clerk","Then it's our mistake. I can give you your money back, or you can choose another sweater."],
["Customer","I really liked this one. Do you still have it in green?"],
["Clerk","I believe we do. Let me check in the back."]],
qs:[["What is wrong with the sweater?",["It has become smaller","It has a hole","Its color has changed","It has no label"],"\"It got smaller the first time I washed it\"."],
["What does the clerk offer?",["A refund","A free repair","A discount card","A washing guide"],"\"Give you your money back\" = a refund (hoàn tiền)."],
["What will the clerk do next?",["Look for an item","Call a manager","Wash a sweater","Print a receipt"],"\"Let me check in the back\": đi tìm áo màu xanh lá trong kho."]]},
{part:3,title:"Chọn quán cho bữa trưa với khách",script:[
["Oscar","Helen, our visitors from Korea arrive tomorrow. Where should we take them for lunch?"],
["Helen","How about the seafood place on the river? The view is wonderful."],
["Oscar","It is, but Mr. Han doesn't eat fish."],
["Helen","Oh, I didn't know that. Then what about Bella Casa? They have pasta, meat, and plenty of vegetables."],
["Oscar","Perfect. Can you book a table for six? I need to finish the slides for the presentation."],
["Helen","Of course. I'll ask for one by the window."]],
qs:[["What are the speakers planning?",["A meal with visitors","A trip to Korea","A boat tour","A cooking class"],"Họ chọn chỗ ăn trưa cho khách từ Hàn Quốc."],
["Why does Oscar say, \"Mr. Han doesn't eat fish\"?",["To reject a suggestion","To order some food","To introduce a visitor","To explain a delay"],"Anh nói vậy để giải thích vì sao không nên chọn quán hải sản."],
["What will Helen do?",["Make a reservation","Finish some slides","Meet guests at the airport","Cook some pasta"],"\"Can you book a table\" và cô đáp \"Of course\"."]]},
{part:3,title:"Mạng Internet ở căn hộ mới",script:[
["Agent","Thank you for calling BlueWave Internet. My name is Kevin."],
["Caller","Hi, Kevin. I'm moving to a new apartment on Friday, and I'd like to take my Internet service with me."],
["Agent","Certainly. What's the new address?"],
["Caller","It's 52 Garden Road, apartment 9."],
["Agent","Thank you. We can send someone on Saturday morning to connect it. The visit is free for customers who have been with us for over a year."],
["Caller","That's me. I've been a customer for three years. Will it take long?"],
["Agent","Usually less than an hour. You'll get a text message when he's on his way."]],
qs:[["Why is the caller phoning?",["To move a service","To pay a bill","To report a slow connection","To rent an apartment"],"Người gọi muốn chuyển dịch vụ Internet sang căn hộ mới."],
["What is suggested about the caller?",["The visit will cost nothing","The apartment has no windows","The service will end on Friday","The bill has not been paid"],"Miễn phí cho khách dùng trên một năm, người gọi đã dùng ba năm."],
["How will the caller know that the worker is coming?",["By text message","By e-mail","By telephone call","By letter"],"\"You'll get a text message\"."]]},
{part:3,title:"Bản in quảng cáo bị sai",script:[
["Dana","Eric, did you see the flyers? They came from the printer this morning."],
["Eric","Not yet. Do they look good?"],
["Dana","The pictures are great. But look at the phone number."],
["Eric","Oh, no. The last two digits are the wrong way around. How many did we order?"],
["Dana","Two thousand. The sale starts on Monday."],
["Eric","I'll call the print shop. If they made the mistake, they should print them again for free."],
["Dana","I checked our file. I'm afraid the mistake was ours."]],
qs:[["What is the problem?",["Some information is incorrect","Some pictures are missing","A sale has been canceled","An order was delivered late"],"Hai số cuối của số điện thoại bị đảo."],
["What does Dana imply when she says, \"The sale starts on Monday\"?",["There is not much time","The store will be closed","The flyers are not needed","The prices are too high"],"Khuyến mãi sắp bắt đầu nên phải sửa gấp."],
["What will the company most likely have to do?",["Pay for new flyers","Change its phone number","Hire a photographer","Find another store"],"Lỗi nằm ở file của họ nên tiệm in sẽ không in lại miễn phí."]]},
{part:4,title:"Tin nhắn tự động của rạp chiếu phim",script:[
["Speaker","Thank you for calling the Orion Cinema. Tonight, we are showing The Silver Road at six thirty and nine o'clock. Tickets are twelve dollars, or eight dollars for students and visitors over sixty-five. Please note that our parking lot is closed for repairs this week. You can park for free behind the library on Mill Street, which is a five-minute walk away. To buy tickets by phone, press one. To hear about next week's films, press two."]],
qs:[["What is mentioned about tickets?",["Some people pay less","They are sold out","They cost more at night","They must be bought online"],"Sinh viên và người trên 65 tuổi trả tám đô."],
["Why should some visitors go to Mill Street?",["To park their cars","To buy tickets","To borrow books","To see another film"],"Bãi xe của rạp đang sửa nên đậu sau thư viện."],
["What will listeners hear if they press two?",["Information about future films","The price of tickets","Directions to the cinema","A message from the manager"],"\"To hear about next week's films, press two\"."]]},
{part:4,title:"Hướng dẫn trước khi thi nấu ăn",script:[
["Speaker","Welcome, everyone, to the final round of the Harborview Cooking Contest. You have ninety minutes to prepare one main dish and one dessert. All the ingredients are on the long table by the wall, and you may use as many as you like. There is just one rule. Every dish must include lemons, because this year's contest is supported by the Lemon Growers' Association. When you hear the bell, please stop at once and step away from your table. Our three judges will then taste your food. Good luck!"]],
qs:[["Who most likely are the listeners?",["Contest participants","Restaurant customers","Lemon farmers","Cooking teachers"],"Người nói chào các thí sinh vòng chung kết."],
["What is required of every dish?",["It must contain a certain fruit","It must be served cold","It must be made by two people","It must cost very little"],"Món nào cũng phải có chanh (lemons)."],
["What should the listeners do when the bell rings?",["Stop working","Choose their ingredients","Taste the food","Clean the tables"],"\"Please stop at once\"."]]},
{part:4,title:"Tin nhắn về buổi phỏng vấn",script:[
["Speaker","Hello, this is a message for Tina Marsh. My name is Paul Ito, and I'm calling from Redwood Travel. We were very impressed with your application, and we'd like to meet you. Are you free next Thursday at ten? The interview will take about forty minutes, and you'll meet two of our team leaders. Please bring some examples of articles you've written, since the job involves a lot of writing for our Web site. You can call me back at 555-0148. I'm in the office until five."]],
qs:[["What is the purpose of the message?",["To arrange an interview","To sell a vacation","To offer a discount","To correct an article"],"\"We'd like to meet you\" và hỏi thứ Năm có rảnh không."],
["What is Ms. Marsh asked to bring?",["Samples of her writing","A copy of her passport","Photographs of a trip","A letter from her manager"],"\"Some examples of articles you've written\"."],
["What is suggested about the job?",["It includes writing online content","It requires a lot of travel","It starts next Thursday","It is a leadership position"],"Công việc phải viết nhiều cho trang web."]]},
{part:4,title:"Thông báo ở công ty về phòng ăn",script:[
["Speaker","Good morning, everyone. I have some good news about the staff kitchen. The new refrigerator and two microwaves arrived yesterday, and they'll be ready to use by noon. Now, a small request. When the old refrigerator was taken out, we found eleven lunch boxes that nobody wanted to claim. One of them had been there since spring. So, from now on, please write your name and the date on everything you put inside. Every Friday at four, Lucy will throw away anything without a label."]],
qs:[["What is the good news?",["New equipment has arrived","Lunch will be free","The kitchen will be larger","Friday will be a holiday"],"Tủ lạnh và hai lò vi sóng mới đã đến."],
["Why does the speaker mention spring?",["To show how old some food was","To announce a cleaning date","To describe the weather","To explain a late delivery"],"Có hộp cơm để từ mùa xuân, cho thấy đồ ăn bị bỏ quên lâu."],
["What are the listeners asked to do?",["Label their food","Wash the microwaves","Eat before noon","Speak to Lucy on Fridays"],"Ghi tên và ngày lên mọi thứ cất vào tủ."]]}
].forEach((t,i)=>{const u={...t,id:`k${t.part}-${i+11}`,kho:1,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:t.part==3?"Hội thoại":"Bài nói"}))};UNITS.push(u);prep(u)});

rowsOf(`
Ms. Chen gave a ------- answer to every question.|thoughtful|thoughtfully|thought|thinks|Từ loại|Trước danh từ "answer" cần tính từ: thoughtful.
The ------- of the new library took almost three years.|construction|construct|constructive|constructed|Từ loại|Sau "The" và trước "of" cần danh từ: construction.
Our guide spoke ------- so that everyone could understand her.|slowly|slow|slowness|slowed|Từ loại|Bổ nghĩa cho động từ "spoke" cần trạng từ: slowly.
The hotel lobby looks very ------- at night.|attractive|attraction|attractively|attract|Từ loại|look + tính từ: trông thế nào.
Please ------- the form before you hand it in.|complete|completion|completely|completing|Từ loại|"Please" + động từ nguyên mẫu.
The concert was moved indoors ------- the strong wind.|because of|because|although|so that|Liên từ & giới từ|because of + danh từ. "because" cần một mệnh đề.
------- the store opened, there was already a long line outside.|Before|During|Until|Despite|Liên từ & giới từ|Trước khi mở cửa đã có hàng dài. During và Despite đi với danh từ.
The museum is open every day ------- Mondays.|except|without|unless|instead|Liên từ & giới từ|every day except: mọi ngày trừ.
Take a map with you ------- you get lost.|in case|even though|as if|in spite of|Liên từ & giới từ|in case = phòng khi.
Both the manager ------- the assistant speak Spanish.|and|or|but|nor|Liên từ & giới từ|both A and B.
I ------- Ms. Rossi at a conference two years ago.|met|have met|meet|was met|Thì|"two years ago" đi với quá khứ đơn.
The team ------- on this project for six months, and it is still not finished.|has been working|worked|is worked|works|Thì|"for six months" và vẫn chưa xong: hiện tại hoàn thành tiếp diễn.
While we ------- for the bus, it started to snow.|were waiting|wait|have waited|will wait|Thì|Việc đang xảy ra trong quá khứ thì có việc khác xen vào.
Mr. Lee will call you as soon as he ------- the results.|receives|will receive|received|receiving|Thì|Sau "as soon as" nói về tương lai dùng hiện tại đơn.
The store always ------- a sale at the end of the season.|holds|hold|is held|holding|Thì|"always" + hiện tại đơn, chủ ngữ số ít: holds.
All of the rooms ------- before the guests arrive.|will be cleaned|will clean|are cleaning|cleaned|Bị động|Phòng được dọn: will be + V3.
This bridge ------- by a team of local engineers in 1998.|was designed|designed|is designing|has designed|Bị động|Có "by" và năm quá khứ: was + V3.
Flash photography is not ------- inside the gallery.|allowed|allow|allowing|allows|Bị động|is not + V3: không được phép.
The missing documents have been -------.|found|find|finding|finds|Bị động|have been + V3: đã được tìm thấy.
Each student must bring ------- own laptop.|his or her|him or her|theirs|he or she|Đại từ|Trước "own" cần tính từ sở hữu.
Ms. Diaz invited Paul and ------- to the opening.|me|I|my|myself|Đại từ|Sau động từ "invited" cần tân ngữ: me.
Our products are cheaper than -------.|theirs|they|them|their|Đại từ|theirs = their products.
The author ------- book won the prize will visit our school.|whose|who|which|whom|Mệnh đề quan hệ|Sách của tác giả: whose + danh từ.
Tell me about the day ------- you started this business.|when|where|which|who|Mệnh đề quan hệ|Thời gian "the day" + when.
The hotel, ------- has a rooftop pool, is near the beach.|which|that|where|who|Mệnh đề quan hệ|Sau dấu phẩy dùng which, không dùng that.
If you ------- any questions, please raise your hand.|have|had|will have|having|Câu điều kiện|Loại 1: If + hiện tại đơn.
If the price were lower, more people ------- the product.|would buy|will buy|bought|buy|Câu điều kiện|Loại 2: If + were, would + V.
She would have caught the train if she ------- earlier.|had left|left|leaves|would leave|Câu điều kiện|Loại 3: would have V3, if + had V3.
One of my colleagues ------- to work by boat.|travels|travel|traveling|have traveled|Hòa hợp chủ vị|"One of" + danh từ số nhiều + động từ số ít.
The scissors ------- in the top drawer.|are|is|was|has been|Hòa hợp chủ vị|"scissors" luôn chia số nhiều.
Most of the furniture ------- from Denmark.|comes|come|are coming|have come|Hòa hợp chủ vị|"furniture" không đếm được nên chia số ít.
Remember ------- the door when you leave tonight.|to lock|locking|lock|locked|Động từ nguyên mẫu & V-ing|remember + to V: nhớ phải làm. remember + V-ing là nhớ đã làm.
Thank you for ------- us with the move.|helping|help|to help|helped|Động từ nguyên mẫu & V-ing|Sau giới từ "for" cần V-ing.
Mr. Khan is thinking about ------- a small restaurant.|opening|open|to open|opened|Động từ nguyên mẫu & V-ing|Sau giới từ "about" cần V-ing.
This is the ------- meal I have ever eaten.|best|better|good|well|So sánh|"the ... I have ever" đi với so sánh nhất.
The red box is twice as ------- as the blue one.|heavy|heavier|heaviest|heavily|So sánh|twice as + tính từ + as.
There were ------- visitors this year than last year.|fewer|less|few|least|So sánh|"visitors" đếm được và có "than": fewer.
Only ------- people came to the talk because it was raining hard.|a few|a little|much|every|Từ hạn định|"people" đếm được số nhiều: a few.
------- room in the hotel has a view of the lake.|Every|All|Most|Both|Từ hạn định|Every + danh từ số ít.
You ------- better take an umbrella with you.|had|have|would|should|Trợ động từ|Cụm cố định had better + V: nên.
Passengers ------- show a ticket when they get on the bus.|must|are|have|ought|Trợ động từ|must + V. have và ought cần thêm "to".
We received three ------- about the noise.|complaints|complaint|complain|complaining|Danh từ đếm được|Sau "three" cần danh từ số nhiều.
Could you give me a ------- of paper?|piece|pieces|loaf|slice|Danh từ đếm được|a piece of paper. loaf dùng cho bánh mì, slice dùng cho lát.
We have ------- received your application, and we will contact you soon.|already|yet|still|ever|Từ vựng|have already + V3: đã nhận rồi.
Customers may ------- a table by phone or online.|reserve|remove|remain|remind|Từ vựng|reserve a table: đặt bàn.
Please ------- off all lights before leaving.|turn|make|do|give|Từ vựng|turn off: tắt.
The company is ------- for a new sales assistant.|looking|seeing|watching|finding|Từ vựng|look for: tìm kiếm.
The train was so ------- that many passengers had to stand.|crowded|narrow|empty|brief|Từ vựng|crowded = đông đúc nên phải đứng.
None of the shops ------- open at this hour.|are|be|being|been|Phủ định|None of + danh từ số nhiều + are.
Ms. Wood did not attend the meeting, and ------- did Mr. Park.|neither|so|either|too|Phủ định|Đồng tình với câu phủ định: neither did + chủ ngữ.
`).forEach((a,i)=>{const u={id:`k5-${i+67}`,part:5,kho:1,qs:[{q:a[0],o:a.slice(1,5),e:a[6],tag:a[5]}]};UNITS.push(u);prep(u)});

[
{title:"Email về đồ để quên ở khách sạn",text:`To: Marcus Reed
From: Front Desk, Hotel Linden
Subject: Item found in your room

Dear Mr. Reed,

Thank you for staying with us last week. After you left, our staff [1] a pair of glasses under the desk in your room.

We will be glad to send them to you [2] charge. Please reply with your address and a phone number. [3]

If we do not hear from you within sixty days, the glasses [4] to a local charity.

Kind regards,
Hotel Linden`,
qs:[["Chọn từ cho chỗ trống [1]",["found","find","were found","have found"],"Việc xảy ra tuần trước sau khi khách đi: quá khứ đơn, chủ động.","Thì"],
["Chọn từ cho chỗ trống [2]",["without","except","unless","instead"],"without charge = miễn phí.","Liên từ & giới từ"],
["Chọn câu cho chỗ trống [3]",["You should receive the package three days later.","Your room has a view of the park.","Breakfast is served until ten o'clock.","The desk was made by a local artist."],"Nối tiếp ý gửi kính về địa chỉ của khách.","Chèn câu"],
["Chọn từ cho chỗ trống [4]",["will be given","will give","gave","are giving"],"Kính được tặng cho tổ chức từ thiện: tương lai bị động.","Bị động"]]},
{title:"Thông báo lớp yoga giờ trưa",text:`LUNCHTIME YOGA

Do you feel stiff after a long morning at your desk? Join our new yoga class every Tuesday and Thursday [1] 12:15 to 12:45 in Room 6.

No experience is necessary. Our teacher, Rina Shah, [2] beginners for more than ten years. [3]

Space is limited to fifteen people, so please sign up [4]. The list is on the door of Room 6.`,
qs:[["Chọn từ cho chỗ trống [1]",["from","at","since","between"],"from ... to ...: từ mấy giờ đến mấy giờ.","Liên từ & giới từ"],
["Chọn từ cho chỗ trống [2]",["has taught","teaches","is teaching","will teach"],"\"for more than ten years\": hiện tại hoàn thành.","Thì"],
["Chọn câu cho chỗ trống [3]",["Just bring comfortable clothes and a towel.","The desks were delivered on Monday.","Lunch costs six dollars.","The room is used for storage."],"Dặn người mới cần mang gì.","Chèn câu"],
["Chọn từ cho chỗ trống [4]",["early","earliest","earliness","lately"],"sign up early: đăng ký sớm. lately = gần đây.","Từ loại"]]},
{title:"Bài viết về thư viện đồ dùng",text:`Borrow a Drill, Not Just a Book

Residents of Elmsford can now borrow much more than books. Last month, the city library [1] a "library of things," where people can borrow tools, tents, and even musical instruments.

"Most families use a drill once or twice a year," says librarian Joy Adler. "It makes no sense for everyone to buy [2]." [3]

The service is free, but items must be returned within two weeks. People [4] return things late will pay one dollar a day.`,
qs:[["Chọn từ cho chỗ trống [1]",["opened","opens","has opened","opening"],"\"Last month\" đi với quá khứ đơn.","Thì"],
["Chọn từ cho chỗ trống [2]",["one","it","them","another"],"one = một cái khoan bất kỳ. \"it\" sẽ chỉ đúng một cái cụ thể.","Đại từ"],
["Chọn câu cho chỗ trống [3]",["Her idea has already saved some people hundreds of dollars.","The library will close in June.","She bought three drills for her house.","Novels are kept on the second floor."],"Nối tiếp ý không cần ai cũng mua: tiết kiệm được tiền.","Chèn câu"],
["Chọn từ cho chỗ trống [4]",["who","which","whose","whom"],"People + who + động từ \"return\".","Mệnh đề quan hệ"]]}
].forEach((t,i)=>{const u={id:`k6-${i+5}`,part:6,kho:1,title:t.title,text:t.text,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:q[3]}))};UNITS.push(u);prep(u)});

[
{title:"Phiếu giảm giá tiệm giặt",text:`SPARKLE DRY CLEANERS
14 Weston Avenue

BRING THREE, PAY FOR TWO!

Bring in any three shirts, and we will clean the cheapest one for free.

- Valid Monday to Thursday only
- Not valid for coats or wedding dresses
- One coupon per customer per visit
- Expires 31 October

Same-day service: bring your clothes before 9 A.M. and pick them up after 5 P.M.`,
qs:[["What does the coupon offer?",["Free cleaning of one shirt","A free shirt","Half-price coats","Free delivery"],"Mang ba áo, chiếc rẻ nhất được giặt miễn phí.","Chi tiết"],
["When can the coupon be used?",["On a Wednesday","On a Friday","On a Saturday","On a Sunday"],"Chỉ dùng từ thứ Hai đến thứ Năm.","Suy luận"],
["What should customers do to get their clothes back on the same day?",["Come before 9 A.M.","Pay an extra fee","Bring three shirts","Call the shop first"],"\"Bring your clothes before 9 A.M.\"","Chi tiết"]]},
{title:"Thư mời tham gia nhóm khảo sát",text:`Dear Ms. Alvarez,

Thank you for buying a Fenwick electric kettle. We hope that you are enjoying it.

We are now designing our next kettle, and we would like to learn from people who use our products every day. On Saturday, 8 June, we will hold a two-hour discussion at our office in Porter Square. Eight customers will take part. You will see three early models, try them, and tell us honestly what you think.

As a thank-you, you will receive a $60 gift card, and we will pay for your travel. Lunch will be provided.

If you would like to join us, please call Neil Barton at 555-0163 by 31 May. We expect the places to fill quickly.

Sincerely,
Fenwick Home Products`,
qs:[["What is the purpose of the letter?",["To invite a customer to a discussion","To apologize for a broken product","To advertise a store opening","To offer a job"],"Mời khách đến buổi thảo luận về ấm mới.","Mục đích"],
["What will participants do on 8 June?",["Test some products","Visit a factory","Buy a kettle at a discount","Design a gift card"],"Xem, dùng thử ba mẫu và cho ý kiến.","Diễn đạt lại"],
["What is NOT offered to participants?",["A free kettle","A gift card","A meal","Travel costs"],"Thư nhắc thẻ quà, bữa trưa và tiền đi lại, không nhắc tặng ấm.","Chi tiết NOT"],
["What is suggested about the event?",["The number of places is limited","It will last all day","It is held every month","It is open to anyone"],"Chỉ tám khách, \"we expect the places to fill quickly\".","Suy luận"]]},
{title:"Bài báo về cô giáo xây cầu",text:`Teacher Builds a Bridge, and a Community

TARNWOOD (14 March) - For years, children from the north side of the Tarn River had to walk forty minutes to reach Tarnwood School, although they could see it from their windows. The nearest bridge was two kilometers away.

Science teacher Ines Duarte decided to change that. In 2022, she asked her students to design a footbridge as a class project. —[1]— One of the plans was so good that she showed it to a local engineer. He offered to help for free. —[2]—

Raising the money was harder. The students sold cakes, washed cars, and wrote to more than a hundred companies. —[3]— In the end, a wood supplier gave them all the materials they needed.

The bridge opened last Saturday. The walk to school now takes six minutes. —[4]— "My students used to ask me when they would ever use mathematics," said Ms. Duarte. "They don't ask anymore."`,
qs:[["What was the original problem?",["Students had a long walk to school","The school was too small","An old bridge was unsafe","The river was dirty"],"Trẻ phải đi bộ bốn mươi phút vì cầu ở xa.","Ý chính"],
["What did the engineer do?",["He helped without being paid","He designed the first plan","He sold some wood","He taught a science class"],"\"He offered to help for free\".","Diễn đạt lại"],
["What does Ms. Duarte suggest in the last paragraph?",["Her students now see why mathematics is useful","Her students do not like mathematics","She will stop teaching","The bridge is difficult to use"],"Học sinh không còn hỏi học toán để làm gì nữa.","Hàm ý"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Most of them never answered.\"",["[3]","[1]","[2]","[4]"],"\"them\" chỉ hơn một trăm công ty mà học sinh đã viết thư.","Chèn câu"]]},
{title:"Hai văn bản: lịch phà và tin nhắn",text:`GULL ISLAND FERRY
Summer timetable

From Port Ellis        From Gull Island
8:00 A.M.              9:15 A.M.
11:00 A.M.             12:15 P.M.
2:00 P.M. *            3:15 P.M. *
5:30 P.M.              7:00 P.M.

* Saturdays and Sundays only
The crossing takes one hour. Bicycles: $4 each way.

==========

From: Nadia
To: Joe
Thursday, 10:20 A.M.

Hi Joe! I missed the eight o'clock ferry, so I'll be on the next one. Can you meet me at the dock on the island? I'm bringing my bicycle, and I've got the tent on my back! Also, my sister wants to join us for the weekend. She finishes work at one on Saturday, so she'll take the first ferry after that. See you soon!`,
qs:[["What time will Nadia arrive on Gull Island?",["At 12:00 P.M.","At 11:00 A.M.","At 9:15 A.M.","At 3:00 P.M."],"Cô đi chuyến 11 giờ và mất một tiếng: đến lúc 12 giờ.","Đối chiếu"],
["What will Nadia have to do?",["Pay an extra fee","Rent a tent","Change ferries","Return on the same day"],"Cô mang xe đạp nên trả thêm 4 đô.","Đối chiếu"],
["Which ferry will Nadia's sister most likely take?",["The 2:00 P.M. ferry","The 11:00 A.M. ferry","The 3:15 P.M. ferry","The 5:30 P.M. ferry"],"Tan làm lúc một giờ thứ Bảy, chuyến 2 giờ chỉ chạy cuối tuần nên đi được.","Đối chiếu"],
["What does Nadia ask Joe to do?",["Meet her when she arrives","Carry a bicycle","Buy some tickets","Call her sister"],"\"Can you meet me at the dock on the island?\"","Chi tiết"]]}
].forEach((t,i)=>{const u={id:`k7-${i+6}`,part:7,kho:1,title:t.title,text:t.text,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:"Đọc: "+q[3].toLowerCase().replace("not","NOT")}))};UNITS.push(u);prep(u)});
