/* ---------- Kho bài: Luyện theo bậc, phần Nghe và Đọc. Bốn bậc, bậc sau khó hơn bậc trước. Đều tự soạn.
   Đáp án đúng luôn viết đầu tiên. Id = b + part + số thứ tự: chỉ thêm vào CUỐI mỗi danh sách để giữ tiến độ ---------- */
const BAC=[
["Làm quen",{L:"Câu ngắn, từ quen thuộc. Hợp với mức khoảng 400.",R:"Bài ngắn, ngữ pháp cơ bản. Hợp với mức khoảng 400.",S:"Chủ đề quen thuộc, câu mẫu ngắn, dễ bắt chước.",W:"Tả tranh bằng câu đơn, thư ngắn, bài luận về chuyện gần gũi."}],
["Vừa sức",{L:"Câu dài hơn, bắt đầu có bẫy âm và cách nói khác. Hợp với mức 500 đến 600.",R:"Bài dài hơn, có mệnh đề quan hệ, câu điều kiện. Hợp với mức 500 đến 600.",S:"Câu hỏi cần nêu lý do, bảng thông tin nhiều dòng hơn.",W:"Câu có because, while; thư phải làm đủ ba yêu cầu."}],
["Khá khó",{L:"Nhiều câu đáp gián tiếp, hội thoại ba người. Hợp với mức 600 đến 700.",R:"Phải suy luận và đối chiếu hai văn bản. Hợp với mức 600 đến 700.",S:"Bảng thông tin có thay đổi, chủ đề cần lập luận hai mặt.",W:"Thư khiếu nại kèm cách giải quyết, bài luận cần phản biện."}],
["Khó",{L:"Ý ngầm, thành ngữ, hội thoại nhiều thông tin. Hướng tới 750 trở lên.",R:"Từ học thuật, đảo ngữ, đối chiếu ba văn bản. Hướng tới 750 trở lên.",S:"Bài đọc nhiều từ dài, câu hỏi ưu điểm và nhược điểm, ý kiến trừu tượng.",W:"Câu phức, thư từ chối lịch sự, bài luận về vấn đề xã hội."}]
];
{
const N={},add=(lv,part,o)=>{N[part]=(N[part]||0)+1;const u={...o,id:`b${part}-${N[part]}`,part,kho:1,bac:lv,...(lv>2&&[3,4,7].includes(part)?{hard:1}:{})};UNITS.push(u);prep(u)};
const bac=(lv,x)=>{
  rowsOf(x.p1).forEach(a=>add(lv,1,{scene:a[0],qs:[{q:"Chọn câu tả đúng bức tranh",o:a.slice(1,5),e:a[5],tag:"Tả tranh"}]}));
  rowsOf(x.p2).forEach(a=>add(lv,2,{ask:a[0],qs:[{q:"Chọn câu đáp phù hợp nhất",o:a.slice(1,4),e:a[4],tag:"Hỏi đáp"}]}));
  x.talks.forEach(t=>add(lv,t.part,{title:t.title,script:t.script,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:t.part==3?"Hội thoại":"Bài nói"}))}));
  rowsOf(x.p5).forEach(a=>add(lv,5,{qs:[{q:a[0],o:a.slice(1,5),e:a[6],tag:a[5]}]}));
  const four=(t,h)=>({title:t.title,text:t.text,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:h+q[3]}))});
  add(lv,6,four(x.p6,""));x.p7.forEach(t=>add(lv,7,four(t,"Đọc: ")));
};

/* ===================== BẬC 1 ===================== */
bac(1,{
p1:`icecream|A child is reaching for an ice cream.|A child is sitting on the grass.|A man is closing an umbrella.|A woman is eating an ice cream.|Đứa trẻ đưa tay nhận kem. "reach for" = với tay lấy. Người phụ nữ chỉ cầm bóng bay.
picnic|A man is eating a sandwich.|A man is opening a basket.|A woman is washing some fruit.|The people are sitting on a bench.|Mọi người ngồi trên tấm khăn, không ngồi ghế. Người đàn ông đang ăn bánh mì kẹp.
platform|A woman is looking at her phone.|A woman is getting on the train.|A man is sitting on a bench.|A man is buying a ticket.|Người phụ nữ đeo ba lô nhìn điện thoại. Ghế trên sân ga đang trống.`,
p2:`Where do you keep the printer paper?|In the cabinet by the door.|Twice a week.|Yes, I read the paper every day.|"Where" cần nơi chốn. "paper" lặp lại từ trong câu hỏi.
What time does the bakery open?|At seven in the morning.|They sell bread and cakes.|The bakery is on Mill Street.|"What time" cần giờ.
Who fixed the front door?|Carlos did.|With a new key.|At the front desk.|"Who" cần tên người. "did" thay cho "fixed".
Do you want some tea?|Yes, please.|No, it isn't.|At three o'clock.|Lời mời: nhận bằng "Yes, please".
How many people are coming to lunch?|About ten.|It was delicious.|In the dining room.|"How many" cần con số.
Could you help me carry this table?|Sure, where do you want it?|It's a timetable.|He's in good care.|Lời nhờ: đồng ý bằng "Sure" rồi hỏi thêm.
When did you start working here?|Two years ago.|I work at a hotel.|I usually go by car.|"When" với quá khứ: mốc thời gian + ago.
Is this seat taken?|No, please sit down.|I'll take two of these.|It's next to the window.|Hỏi ghế có ai ngồi chưa. "take" bẫy âm "taken".`,
talks:[
{part:3,title:"Hẹn giờ cắt tóc",script:[
["Receptionist","Good morning, Blue Comb Hair Salon. How can I help you?"],
["Customer","Hi, I'd like to get a haircut tomorrow afternoon. Is Diana free?"],
["Receptionist","I'm sorry, Diana doesn't work on Wednesdays. But Marco is free at three o'clock."],
["Customer","Three is a little early for me. I finish work at four."],
["Receptionist","How about four thirty, then?"],
["Customer","That's perfect. My name is Helen Brown."]],
qs:[["What does the customer want to do?",["Get a haircut","Buy a comb","Find a job","Meet a friend"],"\"I'd like to get a haircut tomorrow afternoon\"."],
["Why can't Diana help the customer?",["She does not work that day","She is at lunch","She left the salon","She is with a customer"],"Diana không làm việc vào thứ Tư."],
["What time will the customer come?",["At 4:30","At 3:00","At 4:00","At 5:30"],"Ba giờ thì sớm quá; khách nhận lời lúc bốn rưỡi."]]},
{part:3,title:"Mượn máy tính xách tay",script:[
["Rosa","Ken, do you know where I can get a laptop? Mine is very slow today, and I have a meeting at ten."],
["Ken","You can borrow one from the computer room on the second floor. Just write your name on the list."],
["Rosa","Great. Do I have to bring it back today?"],
["Ken","Yes, before six. They count the computers every evening."],
["Rosa","OK. I'll go there now. Thanks, Ken!"]],
qs:[["What is Rosa's problem?",["Her computer is slow","She is late for work","She lost her bag","Her meeting is too long"],"\"Mine is very slow today\": máy của cô chạy chậm."],
["What does Rosa have to do on the second floor?",["Write her name on a list","Pay some money","Show her card","Count the computers"],"\"Just write your name on the list\"."],
["When should Rosa return the laptop?",["Before six o'clock","Before ten o'clock","Tomorrow morning","Next week"],"Phải trả trong ngày, trước sáu giờ. Mười giờ là giờ họp."]]},
{part:4,title:"Thông báo ở sở thú",script:[
["Speaker","Good afternoon, and welcome to Pinewood Zoo. At two o'clock, our animal keepers will feed the penguins. Come and watch at the blue pool, next to the café. After that, at three o'clock, you can meet our baby elephant, Momo. She is only four months old! Please do not give any food to the animals. It can make them sick. If you need a map, ask at the main gate. Maps are free. Enjoy your day!"]],
qs:[["What will happen at two o'clock?",["Some penguins will be fed","The zoo will close","A café will open","A baby elephant will arrive"],"Hai giờ cho chim cánh cụt ăn; ba giờ mới gặp voi con."],
["What does the speaker ask visitors NOT to do?",["Feed the animals","Take pictures","Use the pool","Run near the gate"],"\"Please do not give any food to the animals\"."],
["Where can visitors get a map?",["At the main gate","At the café","At the blue pool","At the gift shop"],"\"If you need a map, ask at the main gate\"."]]}],
p5:`The bank is ------- the post office and the hotel.|between|during|into|of|Liên từ & giới từ|between A and B = ở giữa A và B.
Mr. Reed ------- to work by bus every day.|goes|go|going|gone|Hòa hợp chủ vị|"Mr. Reed" số ít, có "every day": động từ thêm -es.
This is a very ------- chair.|comfortable|comfort|comfortably|comforts|Từ loại|Trước danh từ "chair" cần tính từ.
Please call ------- if you have any questions.|me|I|my|mine|Đại từ|Sau động từ "call" cần tân ngữ: me.
We ------- a new coffee machine last week.|bought|buy|will buy|buying|Thì|"last week" cần quá khứ đơn: bought.
The meeting starts ------- nine o'clock.|at|on|in|to|Liên từ & giới từ|Giờ cụ thể dùng at.
This bag is ------- than that one.|cheaper|cheap|cheapest|most cheap|So sánh|Có "than" nên dùng so sánh hơn.
There ------- three windows in the room.|are|is|was|be|Hòa hợp chủ vị|"three windows" số nhiều: there are.
I stayed at home ------- it was raining.|because|but|or|so|Liên từ & giới từ|Vế sau là lý do: because.
Would you like to ------- a taxi or walk?|take|make|do|have to|Từ vựng|take a taxi = đi taxi.`,
p6:{title:"Thông báo về máy bán nước",text:`To: All staff
From: Office Services

Hello, everyone,

There is a new drink machine on the first floor. It is next [1] the elevator. You can buy water, juice, and tea.

The machine [2] coins and bank cards. A bottle of water costs one dollar.

[3] Please put your empty bottles in the green box beside it.

If the machine does not work, please call [4] at extension 20.

Thank you!`,
qs:[["Chỗ trống [1]",["to","at","on","for"],"next to = bên cạnh.","Liên từ & giới từ"],
["Chỗ trống [2]",["takes","take","taking","to take"],"Chủ ngữ \"The machine\" số ít, hiện tại đơn: takes.","Hòa hợp chủ vị"],
["Chỗ trống [3]",["Help us keep the area clean.","The elevator is very old.","I like juice more than tea.","We have a meeting at two."],"Câu sau nhắc bỏ chai vào thùng, nên câu này nói về giữ sạch.","Chèn câu"],
["Chỗ trống [4]",["us","we","our","ours"],"Sau \"call\" cần tân ngữ: us.","Đại từ"]]},
p7:[
{title:"Nhãn trên hộp bánh",text:`GRANNY MAY'S APPLE PIE
Made fresh every morning

To eat it warm: Put the pie in the oven for 15 minutes. Do not use a microwave.
Keep in a cold place. Eat within 3 days.
Contains: milk, eggs, wheat

Was it good? Tell us on our Web site, and get $1 off your next pie!`,
qs:[["How long can you keep the pie?",["Three days","One day","Fifteen minutes","One week"],"\"Eat within 3 days\". 15 phút là thời gian làm nóng.","chi tiết"],
["How can a customer get a lower price next time?",["By writing on a Web site","By buying two pies","By returning the box","By coming in the morning"],"Nhận xét trên trang web thì được giảm 1 đô.","diễn đạt lại"]]},
{title:"Email về bữa tối chia tay",text:`To: Sales team
From: Paula Winters
Subject: Dinner for Greg

Hi, everyone,

As you know, Greg is leaving us at the end of the month. He is moving to Canada with his family. Let's have dinner together before he goes!

Date: Friday, June 20
Time: 6:30 P.M.
Place: Golden Fork Restaurant, across from the train station

Please tell me by Tuesday if you can come. I also want to buy him a small gift. If you would like to help, please give me $5 this week.

Greg doesn't know about the gift, so please don't tell him!

Paula`,
qs:[["Why is Greg leaving?",["He is moving to another country","He found a job at a restaurant","He is going on vacation","He is sick"],"\"He is moving to Canada with his family\".","chi tiết"],
["Where is the restaurant?",["Near the train station","Next to the office","At the airport","In a hotel"],"\"across from the train station\" = đối diện ga tàu.","diễn đạt lại"],
["What should people keep secret?",["The gift","The dinner","The date","The place"],"Greg chưa biết về món quà.","chi tiết"]]}]
});

/* ===================== BẬC 2 ===================== */
bac(2,{
p1:`subway|One of the passengers is holding on to a strap.|The passengers are getting off the train.|A man is putting a bag on a seat.|All of the seats are occupied.|Người phụ nữ đứng, tay nắm dây treo. Vẫn còn một chỗ trống nên "all of the seats" sai.
crosswalk|A car has stopped for some pedestrians.|A car is being washed in the street.|Some people are waiting for a bus.|A woman is putting bags into a car.|Chiếc xe xanh dừng cho người đi bộ sang đường. Túi đang ở trên tay người phụ nữ.
tailor|Rolls of cloth are stacked on some shelves.|A woman is trying on a dress.|Some shirts are being folded.|A customer is paying for some cloth.|Vải cuộn xếp trên kệ. Chiếc váy ở trên giá, không ai mặc thử.`,
p2:`Why is the library closed today?|It's a public holiday.|I'd like three books, please.|No, it's quite far.|"Why" cần lý do: hôm nay là ngày lễ. "close" (gần) bẫy với "closed".
How often do you visit the Boston office?|Every other month.|About three hours by plane.|It's on Fifth Avenue.|"How often" cần tần suất: cách một tháng một lần.
Haven't you finished the sales report?|I'm on the last page.|Yes, the house is for sale.|He's a sports reporter.|Gần xong: đang viết trang cuối. "sale", "reporter" bẫy âm.
Would you like to sit inside or on the terrace?|It's a lovely evening, let's sit outside.|Yes, I would.|The chairs are new.|Câu lựa chọn không đáp Yes/No. "outside" = "on the terrace".
Who's picking up our guests from Seoul?|I thought you were.|They're at the airport.|There are four of them.|Đáp ngầm: tôi tưởng là bạn đón.
You've met Mr. Tanaka before, haven't you?|Yes, at last year's trade fair.|No, it's my turn.|He met the deadline.|Câu hỏi đuôi: đã gặp, kèm nơi gặp.
Let's order more chairs for the lobby.|We'd better check the budget first.|In alphabetical order.|She's the lobby manager.|Đề nghị: chưa đồng ý ngay, phải xem ngân sách trước.
What's the quickest way to the stadium?|I'd take the subway.|It seats forty thousand.|The game was exciting.|Hỏi đường: khuyên đi tàu điện ngầm.`,
talks:[
{part:3,title:"Đặt áo cho đội bóng",script:[
["Clerk","Thanks for calling Riverside Sportswear. This is Milo speaking."],
["Coach","Hello, I'm the coach of a youth soccer team, and I need fifteen shirts with numbers on the back. Can you have them ready by the eighth? That's our first game."],
["Clerk","That's a bit tight. Printing usually takes ten days, and today is already the first."],
["Coach","Oh dear. The children would be so disappointed."],
["Clerk","Well, we have plain green shirts in stock. If you're happy with green instead of blue, we don't have to wait for the shirts to arrive, and we could finish in five days."],
["Coach","Green is fine. I'll e-mail you the sizes in a few minutes."]],
qs:[["What does the coach need?",["Shirts with numbers on them","Tickets for a soccer game","A new team member","Shoes for children"],"Cần mười lăm áo có in số sau lưng."],
["What does the clerk suggest?",["Choosing a different color","Changing the date of the game","Ordering fewer shirts","Going to another store"],"Chọn áo xanh lá có sẵn thay cho xanh dương."],
["What will the coach do next?",["Send some information","Visit the store","Call the children","Pay for the shirts"],"\"I'll e-mail you the sizes in a few minutes\"."]]},
{part:3,title:"Máy pha cà phê mới",script:[
["Uma","Have you tried the new coffee machine in the break room, Leo?"],
["Leo","I wanted to, but there are twelve buttons on it! I pressed one, and it only gave me hot water."],
["Uma","The same thing happened to me. You have to put your cup in first, or it won't start the coffee."],
["Leo","That's strange. The old machine was much simpler."],
["Uma","It was, but it broke every other week. Someone should write down the steps and put them on the wall."],
["Leo","Good idea. I'm not busy this morning, so I'll do it. Could you check it afterward to see if I've missed anything?"]],
qs:[["What does Leo say about the new machine?",["It has too many buttons","It makes bad coffee","It is too expensive","It is very noisy"],"\"there are twelve buttons on it!\"."],
["What was wrong with the old machine?",["It often stopped working","It was hard to use","It only made hot water","It was too small"],"\"it broke every other week\" = cứ hai tuần hỏng một lần."],
["What will Leo most likely do this morning?",["Write some instructions","Buy a new cup","Repair a machine","Clean the break room"],"Anh nhận viết các bước dùng máy rồi dán lên tường."]]},
{part:4,title:"Tin nhắn thoại từ tiệm kính",script:[
["Speaker","Hello, this is a message for Mr. Alan Pierce from Clear View Opticians. Your new glasses are ready, and you can pick them up any day this week. We're open until six, except on Saturday, when we close at one. When you come in, please bring your old glasses with you. We'd like to compare the two pairs and make sure that the new ones fit in the same way. It only takes about ten minutes. Also, you paid for the frames in May, but there are still forty dollars left to pay for the lenses. If you have any questions, call us at 555-0126. Thank you!"]],
qs:[["Why is the speaker calling?",["To say that an item is ready","To change an appointment","To ask about a broken item","To announce new opening hours"],"Kính mới đã xong, mời khách đến lấy."],
["What should Mr. Pierce bring?",["His old glasses","A receipt","A letter from a doctor","A photograph"],"Mang kính cũ để so độ vừa."],
["What is indicated about the payment?",["Part of it has not been made","It was too high","It must be made in cash","It will be returned"],"Còn bốn mươi đô tiền tròng chưa trả."]]}],
p5:`The new employees ------- by Ms. Grant tomorrow morning.|will be trained|will train|are training|trained|Bị động|Nhân viên được đào tạo: will be + V3.
Ms. Kim has been a member of the club ------- ten years.|for|since|during|until|Thì|for + khoảng thời gian.
The hotel ------- we stayed at was close to the beach.|that|who|where|whose|Mệnh đề quan hệ|Thay cho vật, làm tân ngữ của "stayed at": that. Đã có "at" nên không dùng where.
Mr. Evans always checks his work very -------.|carefully|careful|care|carefulness|Từ loại|Bổ nghĩa cho động từ "checks": trạng từ.
------- the rain, more than two hundred people came to the market.|Despite|Although|Because|However|Liên từ & giới từ|Sau chỗ trống là danh từ "the rain": despite.
If the train is late, we ------- the meeting without him.|will start|started|would start|starting|Câu điều kiện|Điều kiện loại 1: If + hiện tại, will + V.
Would you mind ------- the window?|closing|close|to close|closed|Động từ nguyên mẫu & V-ing|mind + V-ing.
There isn't ------- milk left for the coffee.|much|many|few|a|Từ hạn định|"milk" không đếm được, câu phủ định: much.
The store will give you a full ------- if you return the lamp within a week.|refund|fund|review|return ticket|Từ vựng|full refund = hoàn lại toàn bộ tiền.
Of the three offers, this one is the -------.|best|better|good|well|So sánh|Ba lựa chọn, có "the": so sánh nhất.`,
p6:{title:"Thư chào thành viên phòng tranh",text:`Dear Mr. Novak,

Welcome to the Friends of the Hartwell Gallery! Your membership card is [1] to this letter. Please sign it on the back before you use it.

As a member, you can visit all of our exhibitions free of charge. [2] You will also receive our magazine, [3] is published four times a year.

Our next event for members is a talk by the painter Lucia Ferro on March 9. Seats are limited, so we recommend [4] early.

We look forward to seeing you soon.

Beatrice Lowe, Membership Office`,
qs:[["Chỗ trống [1]",["attached","attach","attaching","attachment"],"Thẻ được đính kèm: is attached.","Bị động"],
["Chỗ trống [2]",["In addition, you may bring one guest each time.","The gallery was closed for repairs last year.","Please do not touch the paintings.","Mr. Novak is a well-known artist."],"Đang kể quyền lợi: vào cửa miễn phí, thêm một khách, rồi tạp chí.","Chèn câu"],
["Chỗ trống [3]",["which","that","who","where"],"Sau dấu phẩy, thay cho \"our magazine\": which, không dùng that.","Mệnh đề quan hệ"],
["Chỗ trống [4]",["booking","to book","book","booked"],"recommend + V-ing.","Động từ nguyên mẫu & V-ing"]]},
p7:[
{title:"Tin nhắn trước hội chợ sách",text:`Tara Quinn (8:05 A.M.)  I'm at the book fair. The boxes are here, but there's no tablecloth.
Ravi Menon (8:07 A.M.)  I put it in the small red bag with the price list.
Tara Quinn (8:09 A.M.)  I only see a black bag.
Ravi Menon (8:10 A.M.)  Oh no. The red one must still be next to my desk.
Tara Quinn (8:11 A.M.)  The doors open at nine. Can anyone bring it?
Ravi Menon (8:13 A.M.)  I'm not far from the office. I'll get it and be there by 8:45.
Tara Quinn (8:14 A.M.)  You're the best. Could you bring a pair of scissors, too? The boxes are closed with strong tape.`,
qs:[["What is the problem?",["Something was left at the office","The boxes have not arrived","The fair was canceled","A table is broken"],"Túi đỏ đựng khăn trải bàn còn ở cạnh bàn làm việc của Ravi.","suy luận"],
["What will Mr. Menon do?",["Go to the office","Open the doors","Print a new price list","Buy a red bag"],"\"I'm not far from the office. I'll get it\".","diễn đạt lại"],
["Why does Ms. Quinn need scissors?",["To open some boxes","To cut a tablecloth","To make a sign","To open a bag"],"Thùng dán bằng băng keo chắc.","chi tiết"]]},
{title:"Bài báo về cậu bé sửa xe đạp",text:`A Garage Full of Bicycles

When Felix Arden was eleven, his neighbor threw away an old bicycle. Felix took it home, watched some videos, and repaired it with his father's tools. Then he gave it to a classmate who had to walk forty minutes to school.

That was five years ago. Today, Felix has repaired more than 180 bicycles, and all of them have gone to people who needed one. He never asks for money. "People bring me old bikes, and a shop in town gives me tires that they can't sell," he says.

His family's car has not been in the garage since 2022, because there is no room for it. "My mother doesn't mind," Felix says with a smile. "Well, she minds in winter."

Next year, Felix will go to college to study engineering. Two younger students have already promised to continue his work.`,
qs:[["What is the article about?",["A young person who repairs bicycles","A new shop that sells cheap bicycles","A school for engineers","A family that sells tools"],"Cả bài kể về Felix sửa xe đạp cũ tặng người khác.","ý chính"],
["What does the shop in town do for Felix?",["It gives him tires","It pays him","It sells his bicycles","It teaches him"],"\"a shop in town gives me tires\".","chi tiết"],
["What is suggested about Felix's mother?",["She has to park outside in cold weather","She works in a garage","She does not like bicycles","She will go to college next year"],"Ga-ra chật kín nên xe để ngoài, mùa đông thì bất tiện.","suy luận"]]}]
});

/* ===================== BẬC 3 ===================== */
bac(3,{
p1:`baggage|A suitcase is being lifted off a conveyor belt.|Some suitcases are being packed for a trip.|A cart is being pushed through a doorway.|A sign is being hung above a conveyor belt.|Người đàn ông đang nhấc vali khỏi băng chuyền: "is being lifted". Biển đã treo sẵn, không ai đang treo.
farm|Some hay has been piled up beside a barn.|Some hay is being loaded onto a tractor.|A man is climbing down from a tractor.|The doors of a barn are being painted.|Rơm cuộn xếp sẵn cạnh nhà kho: "has been piled up". Người đàn ông vẫn ngồi trên máy kéo.
garage|Some tires have been stacked against a wall.|A tire is being removed from a car.|The hood of a car is being lowered.|Some tools are being put away in a box.|Lốp xe đã xếp sát tường. Thợ máy đang sửa động cơ, nắp xe vẫn mở.`,
p2:`Do you know if Ms. Alvarez is in today?|Her coat is on the hook.|It's in the drawer.|Yes, I know the right answer.|Đáp gián tiếp: áo khoác của cô còn treo, tức là cô có đi làm.
When will the renovation be finished?|They've only just taken down the ceiling.|It was a fine invitation.|On the third floor.|Đáp gián tiếp: còn lâu, mới tháo xong trần.
Why don't you apply for the supervisor position?|I've only been here six months.|A new application form.|He has excellent vision for his age.|"Why don't you" là lời khuyên; đáp bằng lý do chưa nộp đơn.
How did your job interview go?|They've asked me to come back on Tuesday.|By the side entrance.|I viewed it online.|Đáp ngầm là tốt: được mời quay lại vòng sau.
Shouldn't we wait for the rest of the group?|The guide said to go ahead.|I need to get some rest, too.|It weighs much too much for me.|Không cần chờ: hướng dẫn viên bảo đi trước. "rest" bẫy nghĩa "nghỉ".
Who should I give this expense form to?|Didn't you get the e-mail about the new system?|It was rather expensive.|Yes, you should.|Đáp bằng câu hỏi: giờ nộp qua hệ thống mới, không nộp giấy.
I can't get this window to open.|It's been painted shut for years.|We're open until eight.|A beautiful view.|Giải thích vì sao không mở được. "open" bẫy nghĩa "mở cửa hàng".
Are you driving to the conference or flying?|Driving, unless the snow gets worse.|The drive on my computer is almost full.|Yes, on Monday.|Chọn lái xe, kèm điều kiện.`,
talks:[
{part:3,title:"Ba người bàn về chỗ để xe đạp",script:[
["Greta","Thanks for coming, both of you. I counted twenty-six bicycles outside this morning, and we have space for ten. The rest were tied to the fence."],
["Omar","And one was tied to my car. I couldn't leave until almost seven last night."],
["Greta","That was you? I'm so sorry, Omar. Lin, is there any room in the basement?"],
["Lin","There would be if we got rid of the old filing cabinets. Nobody has opened them since we went paperless."],
["Omar","I'd be careful with those. The law says that we have to keep some of the tax records for seven years."],
["Lin","Good point. I'll go through them with someone from accounting, and whatever can go will be gone by the end of the month."]],
qs:[["What problem are the speakers discussing?",["A lack of space for bicycles","A broken fence","A rise in car traffic","A missing filing cabinet"],"Hai mươi sáu xe đạp mà chỉ có mười chỗ."],
["Why does Omar mention his car?",["To describe how the problem affected him","To offer someone a ride","To suggest building a garage","To explain why he was late this morning"],"Có xe đạp khóa vào ô tô của anh nên gần bảy giờ tối mới về được."],
["What will Lin do before the end of the month?",["Check some old documents","Buy new cabinets","Move the cars","Speak with a lawyer"],"\"I'll go through them with someone from accounting\": soát lại hồ sơ cũ."]]},
{part:3,title:"Gửi mèo ở khách sạn thú cưng",script:[
["Owner","Hello. I'm looking for somewhere to leave my cat for two weeks in August. A friend of mine recommended you."],
["Manager","That's always nice to hear. August is our busiest month, but I still have one room with a garden view."],
["Owner","A garden view? For a cat?"],
["Manager","You'd be surprised. They watch the birds all day, and they eat better. It's three dollars more per night, though."],
["Owner","Well, I suppose he deserves a vacation, too. He takes medicine twice a day. Is that a problem?"],
["Manager","Not at all. One of us is a trained nurse. I'll just need a note from your veterinarian with the exact amount."]],
qs:[["How did the owner learn about the business?",["From a friend","From an advertisement","From a veterinarian","From a Web site"],"\"A friend of mine recommended you\"."],
["What does the manager mean by saying, \"You'd be surprised\"?",["The view really does make a difference to cats","The room costs far less than most people think","Few cats stay there in August","Many owners ask for a refund"],"Chủ mèo ngạc nhiên; quản lý nói mèo ngắm chim cả ngày và ăn ngon hơn."],
["What does the manager ask the owner to provide?",["Written medical instructions","A list of favorite foods","A payment in advance","A photograph of the cat"],"Cần giấy của bác sĩ thú y ghi đúng liều thuốc."]]},
{part:4,title:"Dặn dò người dẫn đường tình nguyện",script:[
["Speaker","All right, volunteers, gather around. The marathon starts in ninety minutes, and we're expecting four thousand runners, about a thousand more than last year. Most of you will be standing at corners and pointing. It sounds easy, but believe me, by the thirtieth kilometer some runners can't tell left from right, so use your whole arm and shout. If somebody sits down, don't try to help them up. Call the medical team on the radio, give them the number of the nearest street sign, and stay there. One change from last night's e-mail: because of the roadwork on Canal Street, group C will now be on Mill Lane. Your vests and radios are on the table behind me. Please sign for them, because last year eleven radios went home with somebody."]],
qs:[["Who most likely are the listeners?",["Helpers at a sports event","Professional runners","Road workers","Medical students"],"\"volunteers\", đứng ở góc đường chỉ lối cho người chạy."],
["What should the listeners do if a runner sits down?",["Contact the medical team","Help the runner stand up","Give the runner some water","Move to the next corner"],"Không tự đỡ dậy mà gọi đội y tế qua bộ đàm."],
["Why are the listeners asked to sign for the equipment?",["Some of it was not returned last year","It is needed by another group of helpers","It has been damaged","It must be paid for"],"Năm ngoái mười một bộ đàm \"theo ai đó về nhà\", tức là bị mất."]]}],
p5:`The results of the survey were ------- different from what we had expected.|surprisingly|surprising|surprised|surprise|Từ loại|Bổ nghĩa cho tính từ "different": trạng từ.
Ms. Ortega suggested ------- the launch until the packaging is ready.|delaying|to delay|delay|delayed|Động từ nguyên mẫu & V-ing|suggest + V-ing.
The conference room must be left exactly ------- you found it.|as|like that|so|than|Liên từ & giới từ|as + mệnh đề = đúng như.
Neither of the two candidates ------- experience in managing a large team.|has|have|having|are|Hòa hợp chủ vị|neither of + danh từ số nhiều, văn viết trang trọng dùng động từ số ít.
The company, ------- headquarters are in Oslo, employs nine hundred people.|whose|which|who|where|Mệnh đề quan hệ|Trụ sở của công ty: whose + danh từ.
By next June, Mr. Bauer ------- at the firm for a quarter of a century.|will have worked|works|has worked|worked|Thì|By + mốc tương lai: tương lai hoàn thành.
The manager had the carpets ------- before the guests arrived.|cleaned|clean|cleaning|to clean|Bị động|have + vật + V3 = nhờ người khác làm.
Please submit your request in ------- at least two weeks before your trip.|writing|write|written|writer|Từ vựng|in writing = bằng văn bản.
The more often you practice, ------- your presentations will become.|the smoother|smoother|the smoothest|smooth|So sánh|The + so sánh hơn ..., the + so sánh hơn ....
Attendance at the workshop is -------, but those who come will receive a certificate.|optional|required|absent|frequent|Từ vựng|"but those who come" cho thấy không bắt buộc: optional.`,
p6:{title:"Email về hệ thống chấm công mới",text:`To: All employees
From: Rosalind Abbey, Human Resources
Subject: Recording your hours

Beginning on October 1, we will no longer use paper time sheets. [1], you will record your working hours on your phone or computer.

The new program is simple to use. Press the green button when you begin work and the red one when you finish. If you forget, you can correct the entry yourself within three days. [2]

Short training sessions [3] in the main meeting room every afternoon this week. They last about fifteen minutes, and no registration is needed.

I know that many of you have grown [4] to the paper forms, and I appreciate your patience during the change.`,
qs:[["Chỗ trống [1]",["Instead","Otherwise","Similarly","Even so"],"Không dùng giấy nữa, thay vào đó dùng điện thoại: Instead.","Liên từ & giới từ"],
["Chỗ trống [2]",["After that, only your supervisor can change it.","The green button is larger than the red one.","Paper time sheets are kept in the front office.","Lunch breaks are usually taken at noon."],"\"After that\" nối với \"within three days\" ngay trước.","Chèn câu"],
["Chỗ trống [3]",["are being held","are holding","have held","held"],"Buổi học được tổ chức trong tuần này: bị động tiếp diễn.","Bị động"],
["Chỗ trống [4]",["accustomed","familiar","common","usual"],"grow accustomed to = dần quen với. familiar đi với with.","Từ vựng"]]},
p7:[
{title:"Bài viết về tiệm mì mở lúc nửa đêm",text:`Dinner at Midnight

Most restaurants on Harbor Road turn off their lights at ten. That is when Suda Prasert turns hers on. Her noodle shop, Late Bowl, opens at eleven at night and closes at six in the morning, and there is usually a line outside by midnight.

The idea was not born from a business plan. Ms. Prasert was a night nurse for nineteen years, and in all that time she never found a hot meal after work. "There were sandwiches from a machine," she recalls. "I still can't look at one."

Her customers are bakers, taxi drivers, cleaners, and, of course, nurses. Anyone wearing a hospital badge pays half. The bank that she first asked for a loan told her that nobody would come. Its night security guard now eats there three times a week.

Ms. Prasert has been offered larger premises in the shopping district, but she turned them down. "Nobody there is awake," she says.`,
qs:[["Why did Ms. Prasert open her restaurant?",["She knew from experience that night workers had few choices","She had always wanted to leave nursing","She could not find a place that was open during the day","She inherited a business plan"],"Mười chín năm làm ca đêm bà không tìm được bữa nóng nào.","suy luận"],
["Who receives a discount?",["Hospital employees","Taxi drivers","Security guards","Bank customers"],"\"Anyone wearing a hospital badge pays half\".","diễn đạt lại"],
["Why does the writer mention the security guard?",["To show that the bank was mistaken","To explain why the street is safe","To describe a typical bank employee","To suggest that the food is cheap"],"Ngân hàng nói sẽ không ai đến, vậy mà bảo vệ của chính ngân hàng ăn ba lần một tuần.","hàm ý"]]},
{title:"Hai văn bản: nội quy xưởng dùng chung và email",text:`TINKER HALL COMMUNITY WORKSHOP
Rules for members

1. New members must take the safety course before using any machine.
2. Machines can be booked for up to three hours a day. Hand tools may be used at any time without booking.
3. Members may bring one guest. Guests may watch but may not use the machines.
4. Clean your table before you leave. A fee of $15 is charged if our staff have to do it.
5. Projects may be stored on the shelves for a maximum of two weeks. Please write your name and the date on them.

Opening hours: Tuesday to Sunday, 9 A.M. to 9 P.M.

———

To: Tinker Hall
From: Jonas Whitby
Date: Thursday, March 20

Hello,

I came in on Tuesday with my daughter to work on a bookcase. We had a wonderful time, but I was surprised to find an extra $15 on my bill this morning. We did sweep the floor and wipe the table. However, my daughter spilled a little glue near the window, and I am afraid we forgot about it. If that is the reason, I will gladly pay.

I have another question. The bookcase has been on your shelf since March 8, and I will not be able to finish it before the end of the month because I am traveling. Could I leave it there a little longer? I would be happy to put it in a corner where it is not in anyone's way.

By the way, my daughter would like to join. She turns sixteen in April. Is that old enough?

Jonas Whitby`,
qs:[["What can members do without booking?",["Use hand tools","Use a machine for an hour","Bring two guests","Take the safety course"],"\"Hand tools may be used at any time without booking\".","chi tiết"],
["Why was Mr. Whitby most likely charged $15?",["Something had not been cleaned up","He used a machine for too long","His daughter was not a member","He arrived after closing time"],"Phí 15 đô là khi nhân viên phải dọn giúp; con gái làm đổ keo mà quên lau.","đối chiếu"],
["What rule does Mr. Whitby ask to break?",["The limit on storage time","The limit on guests","The rule about safety","The rule about opening hours"],"Đồ chỉ được để hai tuần; tủ sách để từ 8/3 mà cuối tháng mới xong.","đối chiếu"],
["What is suggested about Mr. Whitby's daughter?",["She did not operate any machines on Tuesday","She has already taken the safety course","She will be sixteen in March","She built the bookcase alone"],"Khách đi cùng chỉ được xem, không được dùng máy.","đối chiếu"],
["What does Mr. Whitby offer to do?",["Move his project out of the way","Repair the window","Pay for a few extra weeks of storage","Teach a class"],"Sẵn sàng để tủ vào góc không vướng ai.","diễn đạt lại"]]}]
});

/* ===================== BẬC 4 ===================== */
bac(4,{
p1:`solar|Panels are being mounted on a roof.|A roof is being covered with new tiles.|A ladder is being carried across a lawn.|Some equipment is being lowered from a roof.|Thợ đang gắn tấm pin lên mái: "are being mounted". Cái thang đã dựng sẵn vào tường.
dining|A light fixture is suspended over a table.|Some dishes are being cleared from a table.|Some chairs have been stacked in a corner.|A tablecloth is being spread over a table.|Phòng không có ai nên mọi câu "is being" đều sai. "suspended" = được treo lơ lửng.
cabin|The overhead compartments have been shut.|Some luggage is being placed in an overhead bin.|A passenger is adjusting his seat belt.|A blanket is being handed to a passenger.|Các ngăn trên đầu đã đóng. Tấm chăn đã đắp sẵn trên người hành khách.`,
p2:`Has anyone told the caterers about the change in numbers?|I left that to Beatrice.|Forty-two altogether.|The menu hasn't changed.|Đáp gián tiếp: giao việc đó cho Beatrice rồi.
How do you feel about the proposed merger?|I'll reserve judgment until I see the details.|I've been feeling much better.|It was reserved for ten.|"reserve judgment" = chưa vội nhận xét. "reserved" bẫy nghĩa "đặt chỗ".
Couldn't the shipment go out by rail instead?|Not with the strike going on.|The rail on the stairs is a little loose.|No, I couldn't find it.|Không được, vì đang có đình công. "rail" bẫy nghĩa "tay vịn".
Whose signature do we still need?|The contract's been fully executed.|The sign is over there, next to the gate.|Yes, we still do.|"fully executed" = các bên đã ký đủ, nên không cần ai nữa.
Didn't they promise us a discount for ordering in bulk?|It's reflected in the total.|They compromised in the end.|A large bulk of mail.|Có giảm, đã tính trong tổng tiền.
What's holding up the building permit?|A missing fire-safety plan, apparently.|Two steel columns.|They held it in the lobby.|"hold up" = làm chậm trễ. "columns" bẫy nghĩa "chống đỡ".
I doubt we'll fill all the seats on opening night.|You haven't seen this morning's bookings.|Fill in the second line, too.|It opens outward.|Đáp ngầm: vé đặt sáng nay rất nhiều, nên sẽ đầy.
Is there any point in calling the landlord again?|He's bound to pick up eventually.|The point of this pencil is quite sharp.|We called it off.|Có ích: sớm muộn ông cũng nhấc máy. "be bound to" = chắc chắn sẽ.`,
talks:[
{part:3,title:"Thương lượng hạn giao phần mềm",script:[
["Client","Ms. Ferreira, I'll come straight to the point. The booking system was due on Monday, and what we received has no payment page."],
["Developer","I know, and I'm not going to make excuses. Two of my people left for a competitor in the same week."],
["Client","I'm sorry to hear that, but the ski season opens on December first whether they're here or not."],
["Developer","Understood. Here's what I can offer. We put the payment page ahead of everything else, and you'll have it by the tenth of November. The customer reviews would have to wait until January."],
["Client","Reviews I can live without. But I'd want something in writing this time, and a reduction if the tenth slips."],
["Developer","Five percent for every week we're late. I'd rather lose money than lose you as a client."]],
qs:[["Why is the client dissatisfied?",["An important feature is missing","A bill was higher than expected","A competitor copied the system","Some customer reviews were negative"],"Hệ thống giao thiếu trang thanh toán."],
["What does the client mean by saying, \"Reviews I can live without\"?",["A delay to one part of the project is acceptable","Customers rarely write anything that is useful","The reviews should be deleted","The company does not need more customers"],"Phần nhận xét của khách có thể chờ đến tháng Một."],
["What does the developer agree to do?",["Lower the price if a deadline is missed","Hire two additional programmers","Open the system before the ski season","Return the first payment"],"Giảm năm phần trăm cho mỗi tuần trễ."]]},
{part:3,title:"Ba người bàn việc đổi nhà ăn",script:[
["Imogen","So, the contract with our cafeteria company runs out in June. Do we renew it, or do we look around?"],
["Tobias","Let me put it this way: at half past twelve, I can always find a table."],
["Imogen","I'd noticed that, too. What did the employee survey say, Yara?"],
["Yara","Sixty percent bring their own lunch. But it isn't the taste they complain about. It's the waiting. There's one cash register for four hundred people."],
["Tobias","Then changing the company won't solve anything. They'd all be standing in the same line."],
["Yara","Exactly. Before we blame the cook, I'd like to try letting people order by phone and pick up their meals from a shelf. The current company told me they'd set it up at no cost if we stayed another year."],
["Imogen","One year, not three? That I could defend in front of the board."]],
qs:[["What does Tobias imply when he says, \"at half past twelve, I can always find a table\"?",["Few people eat in the cafeteria","He prefers to eat early","The cafeteria has become larger","He reserves a seat every day"],"Giờ cao điểm mà vẫn trống bàn, tức là ít người ăn."],
["According to the survey, what do employees dislike?",["Standing in line to pay","The taste of the food","The price of the meals","The size of the tables"],"Không phải vị món ăn mà là phải chờ: chỉ một quầy tính tiền."],
["What will Imogen probably recommend to the board?",["Extending a contract for a short time","Closing the cafeteria in June","Hiring a different cook","Signing a three-year agreement"],"Gia hạn một năm để thử cách đặt món qua điện thoại."]]},
{part:4,title:"Phát biểu chia tay trưởng phòng thí nghiệm",script:[
["Speaker","When I joined this laboratory, Professor Lindgren handed me a broom. I had two degrees and a rather high opinion of myself, and I assumed there had been some mistake. There hadn't. \"You'll learn more about an experiment from what falls on the floor,\" she said, and in my second month, that is precisely what happened. Some of you know the rest: the gray powder under bench four became our first patent. She put my name on it, and not her own. In thirty-one years, she has never once sent an e-mail after six in the evening, and she has never needed to raise her voice, although I'm told that her silence can be heard two floors down. She has asked for no gifts. So instead, we've renamed the small seminar room, and there's a broom on the wall, behind glass. Ingrid, would you come up and unveil the sign?"]],
qs:[["Why was the speaker surprised on joining the laboratory?",["He or she was given a simple task","The floor was in poor condition","The equipment was out of date","No one had expected a new employee"],"Có hai tấm bằng mà lại được đưa cây chổi."],
["What does the speaker suggest about Professor Lindgren?",["She gave others credit for their work","She often worked late at night","She disliked discussing mistakes","She held several patents alone"],"Bà ghi tên người khác vào bằng sáng chế, không ghi tên mình."],
["What has been done to honor Professor Lindgren?",["A room has been given a new name","A scholarship has been created","A gift has been bought","An article has been published"],"\"we've renamed the small seminar room\"."]]}],
p5:`Seldom ------- a proposal that is both this ambitious and this carefully costed.|do we receive|we receive|we do receive|receiving we|Phủ định|"Seldom" đứng đầu câu: đảo trợ động từ.
The board's decision was met with ------- approval from the shareholders.|unanimous|anonymous|unanimously|numerous|Từ vựng|unanimous approval = tán thành nhất trí. "anonymous" là ẩn danh.
Mr. Halvorsen is said ------- the company's most successful product on a train.|to have designed|designing|to be designed|have designed|Động từ nguyên mẫu & V-ing|be said to have + V3: chuyện xảy ra trước đó.
------- for the generosity of its neighbors, the theater would have closed years ago.|But|Despite|Unless|Without|Câu điều kiện|But for = nếu không nhờ. "Without" không đi với for.
The new regulations apply to all vehicles, ------- of their age or size.|regardless|regarding|regard|disregarded|Liên từ & giới từ|regardless of = bất kể.
The auditor requested that all receipts ------- in their original form.|be submitted|are submitted|submitted|will submit|Bị động|request that + S + động từ nguyên mẫu, nghĩa bị động.
Ms. Adeleke's remarks, though brief, were ------- the most memorable of the evening.|arguably|arguable|argued|argument|Từ loại|arguably = có thể nói là. Bổ nghĩa cho cả cụm so sánh nhất.
The factory has cut its water use by a third, ------- it hopes to repeat next year.|a feat|such|that|what|Mệnh đề quan hệ|Danh từ đồng vị "a feat (that) it hopes to repeat" tóm lại cả vế trước.
Investors are growing ------- of companies that promise rapid returns.|wary|weary with|aware that|worn|Từ vựng|be wary of = dè chừng, cảnh giác với.
No sooner had the doors opened ------- the first customers rushed to the electronics section.|than|when|then|as|Phủ định|No sooner ... than ... = vừa mới ... thì ....`,
p6:{title:"Thư của hợp tác xã sữa về giá",text:`Dear Customers,

For six years, the price of a liter of Meadowbrook milk has not changed. From March 1, it will rise by nine cents. We would like to explain [1].

The cost of feeding our cows has climbed steadily, and the farmers who own this cooperative have absorbed the difference [2] pass it on to you. Several of them have now told us that they cannot do so any longer.

[3] Seven cents will go directly to the farms, and the remaining two will help to pay for refrigerated trucks that use far less fuel.

We considered using cheaper bottles or making them slightly smaller. Many companies do, and few customers notice. We decided that you deserved to be [4] honestly instead.`,
qs:[["Chỗ trống [1]",["why","what","that","which"],"explain why (it will rise): giải thích lý do.","Đại từ"],
["Chỗ trống [2]",["rather than","in order to","as well as","as soon as"],"Chịu phần chênh lệch thay vì đẩy sang khách: rather than + V.","Liên từ & giới từ"],
["Chỗ trống [3]",["Here is how the increase will be used.","Our cows spend the summer outdoors.","Milk should be kept below five degrees.","The cooperative was founded by a teacher."],"Câu sau chia chín xu thành bảy và hai: phải giới thiệu cách dùng khoản tăng.","Chèn câu"],
["Chỗ trống [4]",["told","said","spoken","talked"],"be told = được cho biết. say, speak, talk không dùng bị động với người như vậy.","Từ vựng"]]},
p7:[
{title:"Bài viết về người đặt tên màu sơn",text:`What Do You Call That Blue?

Somewhere in the catalog of the paint company Hollis & Wren, between "Tuesday Rain" and "Forgotten Teacup," is a pale gray that took eleven weeks to name. The man responsible, Corwin Hale, is not embarrassed by this. "The color took three days," he says. "Anyone can mix a gray."

Mr. Hale, who trained as a poet, names about sixty paints a year. —[1]— The numbers suggest that his work matters. When a slow-selling beige called "Neutral 14" was renamed "Bread Crust" in 2018, sales rose by 340 percent, although nothing in the can had changed.

Not every name survives. "Hospital Green" was accurate, he admits, but nobody wanted to sleep in it. —[2]— Others fail abroad: a cheerful yellow had to be withdrawn from one market, where its name turned out to be a term for spoiled milk.

Rivals have begun to use computer programs that generate thousands of names in a second. —[3]— Mr. Hale has tried one. He found that it was good at pleasant words and poor at true ones. "It offered me 'Ocean Dream,'" he says. "I grew up beside the ocean. It is mostly brown."

He is now at work on a white. —[4]— It has been on his desk since April, and he would rather not discuss it.`,
qs:[["What does Mr. Hale imply about the pale gray paint?",["Finding its name was harder than making it","It was the most expensive color to produce","He was not satisfied with the result","It took too long to dry"],"Pha màu ba ngày, đặt tên mười một tuần: \"Anyone can mix a gray\".","hàm ý"],
["Why is \"Bread Crust\" mentioned?",["To show the effect that a name can have","To give an example of a failed product","To explain how beige paint is mixed","To describe the writer's favorite color"],"Chỉ đổi tên mà doanh số tăng 340 phần trăm.","mục đích"],
["The word \"poor\" in paragraph 4 is closest in meaning to",["weak","needy","unfortunate","inexpensive"],"be poor at = kém về việc gì.","từ đồng nghĩa"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"It was gone within a year.\"",["[2]","[1]","[3]","[4]"],"\"It\" là màu Hospital Green không ai muốn dùng, nên bị bỏ sau một năm.","chèn câu"]]},
{title:"Ba văn bản: cho thuê xe chở hàng, xác nhận và email",text:`BRISK VAN RENTAL
Weekday rates (Monday to Friday)
Small van: $55 per day
Large van: $80 per day
Weekend rates are 20% higher.
Each rental includes 150 kilometers per day. Every additional kilometer costs $0.30.
Vans must be returned by 8 P.M. with a full tank. Otherwise, we charge the price of the fuel plus $25.
Cancellations are free of charge up to 48 hours before the rental begins.

———

BOOKING CONFIRMATION
Name: Annika Solberg, Solberg Ceramics
Vehicle: Large van, 1 day
Date: Saturday, September 13
Pickup: 7:00 A.M., Dock Street branch
Note from customer: I am taking fragile items to a market in Elmhurst, 90 kilometers away. Please leave some blankets in the van.

———

To: Brisk Van Rental, Dock Street
From: Annika Solberg
Date: September 15

Hello,

I returned the van on Saturday evening just before eight, and your colleague Dmitri was very helpful. The blankets saved my largest vases, and I sold nearly everything.

However, I have two questions about the bill. First, I drove to Elmhurst and straight back, so the charge for extra kilometers looks right to me, but I also see $25 for fuel. I filled the tank at the station on your corner at 7:40, and the receipt is attached. Second, I noticed a scratch on the left door when I picked up the van, and I mentioned it to the person at the desk. I just want to be sure that it was written down.

I will need a van again for the holiday market on Friday, December 5. If this is cleared up, I will gladly come back to you.

Annika Solberg`,
qs:[["What was the basic rate for Ms. Solberg's rental?",["$96","$80","$66","$55"],"Xe lớn 80 đô, thứ Bảy cao hơn 20 phần trăm: 96 đô.","đối chiếu"],
["How much was Ms. Solberg most likely charged for extra kilometers?",["$9","$27","$30","$54"],"Đi và về 180 km, vượt 30 km, mỗi km 0,30 đô: 9 đô.","đối chiếu"],
["Why does Ms. Solberg attach a receipt?",["To prove that a charge is a mistake","To request payment for some blankets","To show when she arrived in Elmhurst","To confirm that she sold her vases"],"Bà đã đổ đầy bình nên khoản 25 đô là tính nhầm.","đối chiếu"],
["Why does Ms. Solberg mention a scratch?",["She does not want to be held responsible for it","She damaged the door at the market","She would like to have it repaired immediately","She thinks the van was unsafe"],"Vết xước có từ trước; bà muốn chắc là đã được ghi lại.","hàm ý"],
["What will be different about Ms. Solberg's next rental?",["It will be at the weekday rate","It will be from another company","It will last for two days","It will not include any kilometers"],"5/12 là thứ Sáu nên tính giá ngày thường.","đối chiếu"]]}]
});
}
