/* ---------- Đề thi thử Nghe và Đọc số 10 đến 13, khó dần: cùng cấu trúc với de.js, đều tự viết. Đáp án đúng luôn viết đầu tiên ---------- */
Object.assign(EXAMS,{
10:{name:"Đề số 10",lv:"Trung bình khá, giữa Đề số 8 và 9",
p1:[["shoes","Some boxes have been stacked on the floor.","A woman is paying for some shoes.","A man is standing behind a counter.","Some shoes are being put into a bag.","Các hộp giày xếp chồng trên sàn. Người bán đang quỳ, chưa ai trả tiền."],
["gas","A woman is wiping a car window.","A man is looking under the hood of a car.","A tire is being changed.","Some cars are waiting in line.","Người phụ nữ lau kính trước. \"wipe\" = lau. Chỉ có một chiếc xe."],
["bakery","Loaves of bread are arranged on shelves.","A man is slicing some bread.","Some eggs are being broken into a bowl.","Some customers are standing at a counter.","Bánh mì xếp trên hai kệ. Người đàn ông lấy khay khỏi lò, không cắt bánh."]],
p2:`When will the new tables be delivered?|Not before Thursday.|To the third floor, please.|There are four chairs each.|"Not before Thursday" = sớm nhất là thứ Năm.
Who approved this design?|You'd have to ask Farida.|It was a sign on the front door.|Blue and gray.|Không biết rõ nên chỉ sang người khác. "sign" bẫy âm "design".
Why don't we take the stairs?|Good idea, the elevator is so slow.|Because I took them.|Just two pairs.|"Why don't we" là lời rủ, không hỏi lý do. "pairs" bẫy âm "stairs".
Has the plumber come yet?|He's in the basement now.|A new number.|Yes, they're comfortable.|Đã đến: đang ở tầng hầm.
Is there somewhere to hang my coat?|There are hooks behind the door.|It closes at about seven in the evening.|It's quite cold.|Hỏi chỗ treo áo. "hooks" = móc treo.
Should I print the report or just e-mail it?|The manager likes to have it on paper.|Yes, that's the one.|I reported it yesterday.|Đáp gián tiếp: sếp thích bản giấy, tức là nên in.
You ordered lunch for everyone, didn't you?|Oh no, was that today?|It's a long table.|In alphabetical order.|Đáp bằng câu hỏi ngược: quên mất. "order" bẫy nghĩa khác.
How was the training session?|I learned more than I expected.|Every other Monday.|I'll meet you at the train station.|"How was" hỏi cảm nhận. "train" bẫy với "training".
Could you look over this letter for me?|Can it wait until after lunch?|Over by the window.|I got a letter, too.|Lời nhờ: hỏi lại xem để sau bữa trưa được không.
I can't find the key to the supply room.|Try the top drawer.|Paper and pens.|That's the key point.|Câu kể một vấn đề: đáp bằng gợi ý chỗ tìm.`,
talks:[
{part:3,title:"Đổi phòng họp",script:[
["Leonie","Hi, Samir. I booked the small meeting room for two o'clock, but eleven people have said yes. It only has eight chairs."],
["Samir","Let me check. The large room is taken by the sales team until three. Could you start an hour later?"],
["Leonie","Our guest from Madrid has to leave for the airport at three thirty, so that's too late."],
["Samir","Then how about the cafeteria? It's empty after one thirty, and there's a screen on the back wall. I'd just have to ask the kitchen staff to work quietly."],
["Leonie","That could work. Would you mind asking them now? I'll send everyone a message about the new place."]],
qs:[["What is the problem with the small meeting room?",["It does not have enough seats","It has no screen","It is being cleaned","It was booked by another team"],"Mười một người nhưng chỉ có tám ghế. Phòng lớn mới là phòng đội bán hàng đang dùng."],
["Why is Leonie unable to start at three o'clock?",["A visitor has a flight to catch","The cafeteria will be closed","The sales team needs her","She has another meeting"],"Khách từ Madrid phải ra sân bay lúc 3 giờ 30."],
["What does Samir need to do next?",["Speak with the kitchen staff","Send out a message","Order more chairs for the room","Call the airport"],"Cô nhờ anh hỏi nhân viên bếp. Gửi tin nhắn là việc của cô."]]},
{part:3,title:"Tại cửa hàng sửa đồng hồ",script:[
["Customer","Good morning. I left my grandfather's watch here two weeks ago. The name is Whitlock."],
["Clerk","Ah, yes, the silver one. I'm afraid it isn't ready. The part we need is no longer made, so we had to order one from a collector in Switzerland."],
["Customer","I see. Will that cost more than you told me?"],
["Clerk","No, we agreed on ninety dollars, and that won't change. The part should be here by Friday."],
["Customer","That's a relief. It's a birthday present for my father, and his party is on the twentieth."],
["Clerk","Then you have plenty of time. I'll call you as soon as it's done, and I'll clean the strap for free since you've had to wait."]],
qs:[["Why is the watch not ready?",["An old part was difficult to get","The shop was closed for two weeks","The customer did not pay","The strap was damaged"],"Linh kiện không còn sản xuất, phải đặt từ người sưu tầm."],
["What does the clerk say about the price?",["It will stay the same","It will be ninety dollars more","It depends on the collector","It includes a new strap"],"\"We agreed on ninety dollars, and that won't change\"."],
["What will the clerk do for the customer?",["Clean part of the watch at no charge","Deliver the watch to a birthday party","Give her a birthday present","Lend her another watch"],"Lau dây đồng hồ miễn phí vì khách phải chờ."]]},
{part:4,title:"Thông báo trên xe buýt tham quan",script:[
["Guide","Good morning, everyone, and welcome aboard. My name is Teo, and I'll be your guide today. Our first stop is the old fishing village of Brannock, where you'll have ninety minutes to explore. Normally we have lunch at the harbor, but a wedding is taking place there today, so we'll eat at a farm a little farther inland instead. I think you'll like it even more, because they make their own cheese. After lunch, we'll drive along the coast to the lighthouse. It has two hundred and six steps, so please wear comfortable shoes. And one more thing: it gets windy up there. If you didn't bring a jacket, we have a few in the back of the bus that you can borrow."]],
qs:[["Why has the place for lunch been changed?",["A private event is being held","The weather is too windy","The farm is closer","The harbor is being repaired"],"Hôm nay ở bến cảng có đám cưới."],
["What does the speaker say about the lighthouse?",["Visitors must climb many steps","It is closed in the afternoon","It has a small restaurant","It was built by fishermen"],"Hải đăng có 206 bậc thang nên cần giày thoải mái."],
["What can the listeners borrow?",["Jackets","Shoes","Maps","Umbrellas"],"Có vài chiếc áo khoác ở cuối xe."]]},
{part:4,title:"Tin nhắn thoại từ thư viện",script:[
["Caller","Hello, this message is for Ms. Ingrid Paulsen. My name is Dev Rao, and I'm calling from the Eastgate Public Library. You asked us to look for a book about the history of bridges, and I have some good news. We don't own it, but the university library does, and they are willing to lend it to us for three weeks. It will be here on Tuesday. Please note that you can't take this one home. You'll have to read it in our study room, which is open until eight on weekdays. When you come, please bring your library card and one other form of identification. If you've changed your mind, call us before Monday so that another reader can have it."]],
qs:[["What is the main purpose of the message?",["To say that a book has been found","To remind a reader about a late book","To announce new opening hours","To invite a writer to speak"],"Thư viện báo đã tìm được cuốn sách cô hỏi."],
["What must Ms. Paulsen do if she wants to use the book?",["Read it at the library","Pay a small fee","Return it on Tuesday","Join the university"],"Cuốn này không được mang về, phải đọc tại phòng tự học."],
["What should Ms. Paulsen bring with her?",["Two forms of identification","A letter from the university","A list of other books","A completed form"],"Thẻ thư viện và một giấy tờ khác, tổng cộng hai loại."]]}],
p5:`The museum will remain open ------- the renovation of the main hall.|during|while|because|although|Liên từ & giới từ|Sau chỗ trống là cụm danh từ nên dùng giới từ during, không dùng while.
Ms. Okada has worked in three countries ------- she graduated in 2015.|since|for|until|by|Thì|Hiện tại hoàn thành + since + mốc thời gian trong quá khứ.
All visitors are asked to ------- their mobile phones before entering the laboratory.|turn off|turn up|turn into|turn around|Từ vựng|turn off = tắt.
The training was so ------- that the company plans to offer it every year.|successful|success|successfully|succeed|Từ loại|so + tính từ + that.
The printer on the second floor is ------- than the one in our office.|faster|fast|fastest|more fast|So sánh|Có than nên dùng so sánh hơn, tính từ ngắn thêm -er.
The invoices ------- to the accounting department every Friday.|are sent|send|sending|have sending|Bị động|Hóa đơn được gửi đi: bị động ở thì hiện tại đơn.
Please let us know ------- you need any special equipment for your talk.|if|unless|so|despite|Liên từ & giới từ|let us know if = cho chúng tôi biết nếu.
The new manager introduced ------- to every member of the staff.|himself|him|his|he|Đại từ|introduce oneself = tự giới thiệu.
Customers ------- spend more than fifty dollars receive free parking.|who|which|whose|whom|Mệnh đề quan hệ|Thay cho người, làm chủ ngữ của "spend": who.
We decided ------- the meeting because two people were ill.|to postpone|postpone|postponing|postponed|Động từ nguyên mẫu & V-ing|decide + to V.`,
p6:{title:"Thư báo về bãi đỗ xe",text:`To: All employees
From: Building Services
Subject: Parking area

Starting on Monday, May 4, the north parking area will be closed for six weeks. During this time, a new surface will be added, and more lights will [1].

Employees who usually park there may use the area behind the Hillside Theater, which is a five-minute walk away. [2] Please place the card inside your front window so that it can be seen [3].

If you have difficulty walking, contact us and we will find a space near the main entrance. We apologize for the inconvenience and thank you for your [4].`,
qs:[["Chỗ trống [1]",["be installed","install","installing","have installed"],"Đèn được lắp: will be + V3.","Bị động"],
["Chỗ trống [2]",["You can pick up a parking card at the front desk.","The theater is showing a new play this month.","The north area was built twenty years ago.","Walking is good for your health."],"Câu sau có \"the card\" nên câu này phải nhắc tới thẻ trước.","Chèn câu"],
["Chỗ trống [3]",["easily","easy","ease","easier"],"Bổ nghĩa cho \"be seen\" cần trạng từ.","Từ loại"],
["Chỗ trống [4]",["patience","distance","audience","experience"],"thank you for your patience = cảm ơn bạn đã kiên nhẫn.","Từ vựng"]]},
p7:[
{title:"Tờ thông tin của tiệm giặt là",text:`FRESH START LAUNDRY SERVICE
We collect, wash, and return your clothes.

How it works
1. Book a time on our Web site. We collect between 7 A.M. and 10 A.M., Monday to Saturday.
2. Leave your clothes in the blue bag that we provide. Please empty all pockets!
3. We return everything within 48 hours.

Prices
Small bag (up to 5 kg): $14
Large bag (up to 9 kg): $22
Shirts, ironed: $2 each

New customers receive 20% off their first order. We do not wash leather, wedding dresses, or carpets. If we damage an item, we will repair it or pay you its full price.`,
qs:[["What are customers asked to do before their clothes are collected?",["Take things out of the pockets","Weigh the bag on a kitchen scale","Iron the shirts","Call the driver"],"\"Please empty all pockets!\".","Diễn đạt lại"],
["What is NOT stated about the service?",["It operates on Sundays","It has a Web site","It offers a discount","It refuses some items"],"Chỉ nhận đồ từ thứ Hai đến thứ Bảy.","Chi tiết NOT"],
["What will happen if an item is damaged?",["The company will repair or pay for it","The customer will get a free wash","The customer must send a photo","The company will reduce the next bill"],"\"we will repair it or pay you its full price\".","Chi tiết"]]},
{title:"Bài báo về một chợ rau trên mái nhà",text:`Vegetables with a View

COLBURN — Four years ago, the roof of the Dalton Shopping Center was an empty space covered with stones. Today it is the largest garden in the city center. More than thirty kinds of vegetables grow there, and most of them are sold downstairs on the same day.

The idea came from Rosa Imani, who used to manage a clothing store in the building. "I ate my lunch on the roof every day," she says, "and I kept thinking that it was a waste of sunshine." The owners of the center were doubtful at first. They worried about the weight of the soil and the cost of the water. Ms. Imani solved both problems. She found a light soil made from coconut, and she collects rain in six large tanks.

The garden now has nine employees, and school groups visit twice a week. Next spring, Ms. Imani plans to add bees. "The neighbors will get honey," she promises, "and I hope that nobody gets hurt."`,
qs:[["What is the article mainly about?",["A garden on top of a building","A new clothing store","A school project about bees","A shortage of fresh vegetables"],"Vườn rau trên mái trung tâm mua sắm.","Ý chính"],
["What is indicated about Ms. Imani?",["She once worked in a store","She owns the shopping center","She studied farming at school","She lives near the building"],"\"used to manage a clothing store in the building\".","Diễn đạt lại"],
["What concerned the owners of the shopping center?",["How heavy the soil would be","How many people would visit","Whether the vegetables would sell","Whether bees would be dangerous"],"Họ lo về trọng lượng đất và tiền nước.","Chi tiết"]]},
{title:"Hai văn bản: thông báo lớp học và email",text:`GREENHILL COMMUNITY CENTER
Evening classes, January to March

Basic Photography: Mondays, 6:30–8:00, Room 4, $80
Italian Cooking: Tuesdays, 6:00–8:30, Kitchen, $120 (food included)
Repair Your Bicycle: Wednesdays, 7:00–8:30, Garage, $60
Drawing for Beginners: Thursdays, 6:30–8:00, Room 2, $70

Each class meets for eight weeks. Members of the center pay 10% less. Register by December 20. A class will be canceled if fewer than six people register.

———

To: Greenhill Community Center
From: Oscar Lindgren
Date: December 14

Hello,

I registered for the Wednesday class last week, and I have already paid $54. Yesterday, my manager told me that I will have to work late on Wednesdays from January. Would it be possible to change to the Monday class? I understand that I would have to pay the difference.

I also have a question about the equipment. I own only a simple camera on my phone. Is that enough, or should I buy something better before the first lesson?

Thank you,
Oscar Lindgren`,
qs:[["What is true about all of the classes?",["They last for eight weeks","They start at the same time","They include food","They are for beginners"],"\"Each class meets for eight weeks\".","Chi tiết"],
["When might a class be canceled?",["When only five people have registered","When the teacher is ill","When a room is needed for another event","When members do not pay"],"Ít hơn sáu người đăng ký thì hủy lớp.","Suy luận"],
["What is suggested about Mr. Lindgren?",["He is a member of the center","He repairs bicycles for a living","He has taken a class there before","He missed the registration date"],"Lớp thứ Tư giá 60 đô mà ông trả 54, tức được giảm 10% dành cho hội viên. (Đối chiếu.)","Đối chiếu"],
["Why does Mr. Lindgren want to change classes?",["His work schedule will change","He finds the class too difficult","He wants to pay less","His bicycle has been stolen"],"Từ tháng Một ông phải làm muộn vào thứ Tư.","Diễn đạt lại"],
["Which class would Mr. Lindgren like to join?",["Basic Photography","Italian Cooking","Repair Your Bicycle","Drawing for Beginners"],"Lớp thứ Hai là Basic Photography, lại hỏi về máy ảnh. (Đối chiếu.)","Đối chiếu"]]}]},

11:{name:"Đề số 11",lv:"Khó, hơn Đề số 9 một chút",
p1:[["postoff","A package has been placed on a scale.","A clerk is putting a package on a shelf.","A man is setting a box down on the floor.","Some envelopes are lying on the floor.","Trên cân có một gói hàng. Người đàn ông có râu vẫn đang ôm thùng hàng."],
["camp","A meal is being prepared over a fire.","A tent is being folded up.","A man is chopping wood with an ax.","Some people are rowing across a lake.","Người phụ nữ khuấy nồi trên lửa trại: món ăn đang được nấu."],
["snow","Snow is being cleared from a path.","The roof of a house is being repaired.","A child is taking off a scarf.","A man is getting into a car.","Người đàn ông đang xúc tuyết khỏi lối đi. Đứa trẻ quàng khăn cho người tuyết."]],
p2:`Are you coming to the budget meeting?|I wasn't told about one.|The budget is fifty pages long.|It's very nice to meet you.|Đáp gián tiếp: không ai báo cho mình có cuộc họp.
How do I get the projector to work?|Let me show you.|About twenty minutes by bus.|It's a good project.|Hỏi cách dùng. "get ... to work" bẫy nghĩa "đi làm".
Who left all these boxes in the hallway?|They're going out this afternoon.|On the left side.|Several small ones.|Không trả lời ai, mà báo chiều nay sẽ dọn đi.
Isn't the pharmacy open on Sundays?|Only in the morning.|It's next to the bank.|Yes, a prescription.|Có mở, nhưng chỉ buổi sáng.
Would you rather sit near the stage or farther back?|Wherever there's more legroom.|I stayed there last year for a week.|Yes, I would.|Câu lựa chọn, đáp theo điều kiện: chỗ nào rộng chân. "stayed" bẫy âm "stage".
Why was the shipment sent to the wrong address?|We're still looking into it.|The dress is a little too long.|It was sent by overnight mail.|Chưa biết lý do: vẫn đang tìm hiểu. "dress" bẫy âm "address".
You've used this software before, haven't you?|A much older version.|It's very soft.|No, I'll wear the other one.|Đã dùng, nhưng là bản cũ hơn nhiều.
What did you think of the candidate?|She'd fit right in here.|On the last date.|I think it's Thursday.|Hỏi nhận xét: cô ấy hợp với chỗ này. "date" bẫy âm "candidate".
Someone should water these plants.|Isn't that Theo's job?|At the power plant.|I'd like some, thanks.|Đáp bằng câu hỏi: đó là việc của Theo mà. "plant" bẫy nghĩa nhà máy.
How soon will the test results be ready?|The lab promised them by noon.|It was a difficult test.|All ten of them.|Phòng thí nghiệm hứa trước buổi trưa.`,
talks:[
{part:3,title:"Ba người bàn về xe giao hàng",script:[
["Marisol","I've been going over the repair bills. We spent four thousand dollars on the old van last year, and it broke down again this morning."],
["Hugh","I know. I had to deliver the flowers for the Bennett wedding in my own car. They filled every seat."],
["Priya","Maybe it's time for a new one. The electric models have become a lot cheaper."],
["Hugh","I like the idea, but some of our customers live eighty kilometers away. Would we make it there and back?"],
["Priya","The dealer on Fenton Road lets businesses borrow one for a week. We could simply find out."],
["Marisol","Then let's do that before we decide anything. Priya, could you arrange it for the week after next? Next week is Mother's Day, and I don't want any surprises."]],
qs:[["What most likely is the speakers' business?",["A flower shop","A repair garage","A car dealership","A wedding hall"],"Họ giao hoa cho đám cưới và bận dịp Ngày của Mẹ."],
["What is Hugh concerned about?",["How far an electric van can travel","How much money an electric van would cost","Where to park a new van","Who will drive the new van"],"Khách ở xa 80 km, anh lo không đủ pin để đi và về."],
["Why does Marisol want to wait until the week after next?",["Next week will be busy","The dealer is on vacation","The old van must be repaired first","A payment has not arrived"],"Tuần tới là Ngày của Mẹ, cô không muốn có bất ngờ nào."]]},
{part:3,title:"Phỏng vấn qua điện thoại",script:[
["Interviewer","Mr. Falk, thank you for making time today. I see that you've managed a hotel restaurant for six years. What made you apply for a job at a hospital?"],
["Applicant","It may sound strange, but it began with my father. He was in the hospital last spring, and he hardly ate for a week. The nurses were wonderful, but the food arrived cold."],
["Interviewer","I won't pretend that never happens here. We serve nine hundred meals, three times a day."],
["Applicant","I'm sure it isn't easy. In my restaurant, we solved a similar problem by moving the last step of the cooking closer to the guests. I'd love to see whether that's possible on your floors."],
["Interviewer","That's certainly worth discussing. Would you be free to walk through our kitchen on Thursday? You should meet the team before we go any further."]],
qs:[["Why did the applicant become interested in the job?",["Because of an experience in his family","Because his restaurant closed","Because of the higher salary","Because a nurse he knew recommended it"],"Bố anh nằm viện và gần như không ăn vì đồ ăn nguội."],
["What does the interviewer mean when she says, \"I won't pretend that never happens here\"?",["Meals at her hospital are sometimes cold","She has never visited the kitchen","The hospital has too few nurses","She finds the applicant's story hard to believe"],"Cô thừa nhận ở đây đôi khi cũng vậy."],
["What does the interviewer invite the applicant to do?",["Tour a workplace","Cook a sample meal","Send a list of references","Visit a patient"],"\"walk through our kitchen on Thursday\"."]]},
{part:4,title:"Phần mở đầu một buổi hội thảo",script:[
["Speaker","Before we start, let me ask you something. How many of you checked your e-mail during breakfast this morning? I see a lot of hands, and a few people pretending not to have heard me. In my work as a business coach, I've studied how two hundred managers spend their day. On average, they were interrupted every eleven minutes, and more than half of those interruptions came from themselves. Nobody called them; they simply decided to have a look. Today I'm not going to tell you to throw your phone away. I tried that, and I missed my own sister's birthday. Instead, we'll build a schedule with two quiet hours in it. You'll find a blank one in the folder on your chair. Please take it out now, and circle the hour when you feel most awake."]],
qs:[["What is the topic of the talk?",["Working with fewer interruptions","Writing better e-mails","Preparing a healthy breakfast quickly","Choosing a mobile phone"],"Bài nói về việc hay bị ngắt quãng và cách có hai giờ yên tĩnh."],
["What did the speaker find out about the managers?",["They often interrupted themselves","They worked eleven hours a day","They received too many calls","They seldom took notes"],"Hơn nửa số lần bị ngắt là do chính họ."],
["What are the listeners asked to do next?",["Mark a time on a schedule","Turn off their phones","Introduce themselves","Move their chairs"],"Lấy tờ lịch trống ra và khoanh giờ mình tỉnh táo nhất."]]},
{part:4,title:"Bản tin về cây cầu cũ",script:[
["Reporter","This is Callum Reid with your local news. After months of debate, the town council voted last night to keep the old railway bridge over the River Tane. The bridge has not carried a train since 1987, and many residents wanted it removed, saying that it was ugly and unsafe. But engineers who examined it in the spring were surprised. Under the rust, they reported, the steel was in better condition than that of some bridges half its age. The council will therefore turn it into a path for walkers and cyclists, connecting the east side of town with the new school. The work will cost two million dollars, a third of what it would have cost to take the bridge down. Children in the area will be invited to suggest a color for the paint. If you ask me, we should prepare for pink."]],
qs:[["What did the council decide to do?",["Give a bridge a new use","Build a school near a river","Reopen a railway line","Remove an old structure"],"Biến cầu đường sắt cũ thành lối đi bộ và xe đạp."],
["What did the engineers discover?",["The bridge was stronger than expected","The bridge had been painted before","The river had become deeper","The rust was impossible to remove"],"Dưới lớp gỉ, thép còn tốt hơn nhiều cây cầu mới bằng nửa tuổi nó."],
["What is said about the cost of the project?",["It is lower than the cost of removal","It will be shared by the local cyclists","It has doubled since the spring","It has not been calculated yet"],"Chỉ bằng một phần ba chi phí tháo dỡ."]]}],
p5:`Neither the director nor her assistants ------- aware of the change in schedule.|were|was|is|has been|Hòa hợp chủ vị|neither A nor B: động từ theo B, "her assistants" số nhiều.
The contract must be signed by both parties ------- it can take effect.|before|during|whereas|in spite of|Liên từ & giới từ|Hai mệnh đề nối theo thời gian: phải ký trước khi có hiệu lực.
------- applying for the position should submit two letters of recommendation.|Those|They|Them|Theirs|Đại từ|Those applying = những người nộp đơn (rút gọn của those who apply).
The city's public gardens are maintained almost ------- by volunteers.|entirely|entire|entirety|entireness|Từ loại|Bổ nghĩa cho cụm "by volunteers", đi sau almost: trạng từ.
By the time the inspector arrives, the staff ------- all of the equipment.|will have tested|tests|has tested|had tested|Thì|By the time + hiện tại đơn, mệnh đề chính dùng tương lai hoàn thành.
Mr. Sato's proposal was rejected, not because it was expensive, ------- because it would take too long.|but|or|so|nor|Liên từ & giới từ|Cấu trúc not because ... but because ....
The company has grown rapidly and now ------- more than four hundred people.|employs|applies|supplies|replies|Từ vựng|employ = thuê, có số nhân viên là.
Any questions ------- the new insurance plan should be addressed to Human Resources.|concerning|concerned|concern|concerns|Liên từ & giới từ|concerning = regarding = về việc.
The hotel offers free transportation to guests ------- flights arrive after midnight.|whose|who|which|that|Mệnh đề quan hệ|Chuyến bay của khách: đại từ sở hữu whose + danh từ.
If the samples had been stored properly, they ------- spoiled.|would not have|will not have|had not|do not have|Câu điều kiện|Điều kiện loại 3: would not have + V3.`,
p6:{title:"Thư mời làm người đánh giá",text:`Dear Ms. Castellano,

Congratulations! Your name was chosen from more than six hundred readers who [1] to join our Kitchen Panel.

Over the next three months, you will receive five new kitchen products. We ask you to use each one for at least two weeks and then complete a short online report. Please be honest. [2] In fact, the most critical reports are often the ones that help manufacturers the most.

You do not have to return the products; they are yours to keep [3] the end of the program. The first package will be sent on March 10 and must be signed for, so please let us know if you will be [4] that week.

Best wishes,
Jonah Pike, The Home Tester`,
qs:[["Chỗ trống [1]",["applied","were applied","applying","apply"],"Mệnh đề quan hệ kể việc đã qua, chủ động: applied.","Thì"],
["Chỗ trống [2]",["We are not looking for compliments.","Our kitchen was renovated last year.","The report must be written by hand.","Most of our readers live in cities."],"Trước là \"Please be honest\", sau là \"the most critical reports\": không cần lời khen.","Chèn câu"],
["Chỗ trống [3]",["at","on","among","toward"],"at the end of = vào cuối (một khoảng thời gian).","Liên từ & giới từ"],
["Chỗ trống [4]",["away","aware","ahead","apart"],"Gói hàng cần ký nhận, nên báo nếu bạn đi vắng: be away.","Từ vựng"]]},
p7:[
{title:"Tin nhắn giữa hai nhân viên khách sạn",text:`Anneke Vos (9:12 A.M.)  Room 614 is asking for a late checkout. Two o'clock, if possible.
Tariq Aziz (9:13 A.M.)  Who's arriving in that room today?
Anneke Vos (9:14 A.M.)  The Hoffman family. They'd be here at three, and it's our only family room with a crib.
Tariq Aziz (9:15 A.M.)  Housekeeping needs ninety minutes for that one.
Anneke Vos (9:16 A.M.)  So that's a no.
Tariq Aziz (9:18 A.M.)  Not necessarily. Offer them one o'clock, and I'll put two people on the room instead of one. And they're welcome to use the pool and the showers downstairs until they leave.
Anneke Vos (9:19 A.M.)  Perfect. They have a night flight, so I'm sure they'll take it. I'll go up and tell them myself.`,
qs:[["Why is the time of the checkout important?",["Another family needs the room soon","The pool closes early in the afternoon","The guests have not paid","The housekeeper goes home at two"],"Nhà Hoffman đến lúc ba giờ và đây là phòng duy nhất có nôi.","Suy luận"],
["At 9:18 A.M., what does Mr. Aziz mean when he writes, \"Not necessarily\"?",["A solution may still be found","The guests should be charged more","The family may not arrive","He has not understood the question"],"Cô Vos nghĩ phải từ chối; anh đưa ra phương án một giờ.","Hàm ý"],
["What will Ms. Vos most likely do next?",["Speak with the guests in Room 614","Call the Hoffman family at the airport","Clean a room","Book a flight"],"\"I'll go up and tell them myself\".","Suy luận"]]},
{title:"Bài viết về công ty làm ghế",text:`Sitting on a Good Idea

When Edmund Farrow took over his family's furniture company in 2009, it was close to bankruptcy. —[1]— Cheap imported chairs were flooding the market, and three of the company's largest customers had stopped ordering.

Instead of lowering his prices, Mr. Farrow did something that his accountant called "commercial suicide." He offered to repair any Farrow chair, free of charge, no matter how old it was. —[2]— In the first year alone, more than two thousand chairs came back to the workshop, some of them made by his grandfather.

The repairs cost a fortune, but they also taught the company a great deal. —[3]— By 2013, Farrow had redesigned its entire range to correct them. Newspapers wrote about the firm that welcomed old furniture home, and restaurants and libraries began to place orders.

Today Farrow employs 140 people. —[4]— The free repairs continue, although fewer chairs come back each year. Mr. Farrow admits that he misses them. "Every broken chair was a letter from a customer," he says.`,
qs:[["What was the situation of the company in 2009?",["It was in serious financial difficulty","It had just opened its first store abroad","It was the market leader","It was importing cheap chairs"],"\"close to bankruptcy\" = gần phá sản.","Diễn đạt lại"],
["Why do fewer chairs come back now?",["They are better made than before","The repairs are no longer free","The workshop has moved","Customers buy fewer chairs"],"Công ty đã thiết kế lại toàn bộ để khắc phục điểm yếu, nên ít hỏng hơn.","Suy luận"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"The same three weak points appeared again and again.\"",["[3]","[1]","[2]","[4]"],"Câu sau vị trí [3] có \"to correct them\": them = ba điểm yếu.","Chèn câu"]]},
{title:"Ba văn bản: quảng cáo, đơn đặt và thư khiếu nại",text:`MOSS & VALE GARDEN DESIGN
Spring packages
• Balcony: up to 10 square meters, $350
• Courtyard: up to 40 square meters, $900
• Family Garden: up to 150 square meters, $2,400
All packages include a first visit, a drawing, plants, and planting.
We guarantee our plants for one year. If one dies, we will replace it, as long as you have followed our watering instructions.

———

ORDER CONFIRMATION
Customer: Delphine Marchetti
Package: Courtyard (35 square meters)
First visit: March 3 · Planting: April 11
Extra: small fountain, $180
Deposit paid: $300. The rest is due on the day of planting.

———

To: Moss & Vale
From: Delphine Marchetti
Date: August 2

Hello,

Your team did a lovely job in April, and the fountain is the first thing that my visitors notice. Unfortunately, both of the lemon trees have died. I watered them twice a week, exactly as your leaflet says. A friend who knows about plants thinks that the pots are too small for such young trees and that the roots had no space.

Could someone come and have a look? I am away from August 10 to 24, but any other day is fine.

Kind regards,
Delphine Marchetti`,
qs:[["What is included in every package?",["A drawing of the garden","A fountain","Garden furniture","Weekly watering"],"\"All packages include a first visit, a drawing, plants, and planting\".","Chi tiết"],
["How much did Ms. Marchetti have to pay on April 11?",["$780","$900","$600","$1,080"],"900 + 180 = 1.080, trừ 300 đã cọc còn 780. (Đối chiếu văn bản 1 và 2.)","Đối chiếu"],
["Why does Ms. Marchetti mention the leaflet?",["To show that she followed the rules of the guarantee","To ask for a new copy","To point out a spelling mistake","To recommend the company's advice to a friend of hers"],"Bảo hành chỉ áp dụng nếu tưới đúng hướng dẫn. (Đối chiếu văn bản 1 và 3.)","Đối chiếu"],
["According to Ms. Marchetti's friend, what caused the problem?",["The size of the pots","The hot weather","The fountain","The age of the soil"],"Chậu quá nhỏ nên rễ không có chỗ.","Diễn đạt lại"],
["On which date could someone visit Ms. Marchetti?",["August 26","August 12","August 20","August 24"],"Cô đi vắng từ 10 đến 24 tháng Tám.","Suy luận"]]}]},

12:{name:"Đề số 12",lv:"Rất khó, nhiều ý ngầm và từ học thuật",
p1:[["museum","Some visitors are being shown a painting.","A painting is being hung on a wall.","A rope is being tied around a vase.","Some visitors are leaning over a railing.","Hướng dẫn viên đang chỉ bức tranh cho khách: \"are being shown\" = đang được cho xem."],
["studio","Some lights have been mounted above a desk.","A camera is being taken off a stand.","Some papers are being handed across a desk.","A map is being rolled up.","Đèn đã được gắn sẵn phía trên. Các câu còn lại tả hành động không ai làm."],
["recycle","Some containers have been set side by side.","A container is being emptied into a truck.","Some newspapers are strewn across the ground.","A man is reaching into a cardboard box.","Ba thùng rác xếp cạnh nhau. \"strewn\" = vương vãi; chồng báo vẫn nằm trên tay người đàn ông."]],
p2:`Did the client seem happy with the prototype?|She kept asking when she could order.|It's a type of plastic that bends easily.|Yes, I'm happy to.|Đáp ngầm là rất hài lòng: cứ hỏi khi nào đặt được.
Where should we hold the retirement party?|Doesn't Mona usually handle that?|He's worked here for thirty years.|I can hold it for you.|Đáp bằng câu hỏi: thường Mona lo việc đó. "hold" bẫy nghĩa "cầm".
The air conditioner has been making a strange noise.|I've already put in a repair request.|Fresh air is good for you, so go outside.|It's a strange story.|Câu than phiền: đã gửi yêu cầu sửa rồi.
How long do you intend to keep the old accounts?|That's a question for our lawyers.|About two meters.|I opened one yesterday.|Không tự trả lời được, chuyển cho luật sư.
Weren't you going to Lisbon this week?|The conference was called off.|It's a direct flight to Madrid.|Yes, he comes from the south of Portugal.|Lý do không đi nữa: hội nghị đã bị hủy. "call off" = hủy.
Do we have enough brochures for the trade fair?|It depends on how many people turn up.|It wasn't a fair price.|Just a brief introduction.|Còn tùy số người đến. "fair" bẫy nghĩa "hợp lý".
Why hasn't the invoice been paid?|There was a discrepancy in the total.|With a credit card.|Her voice was very clear on the phone.|Chưa trả vì tổng tiền bị lệch. "voice" bẫy âm "invoice".
Shouldn't someone be at the reception desk?|Lorna just stepped out for a second.|The reception starts at six in the garden.|Some deskwork.|Giải thích: Lorna vừa ra ngoài một lát. "reception" bẫy nghĩa "tiệc".
Would you mind if I sat in on your presentation?|I'd welcome the feedback.|It's a very comfortable seat.|They're presents for the staff.|"Would you mind" mà đáp "tôi rất mong được góp ý" nghĩa là đồng ý.
Is it worth fixing this laptop, or should we replace it?|The repair would cost more than a new one.|On top of the desk.|Yes, it's in the right place.|Đáp gián tiếp: sửa đắt hơn mua mới, tức nên thay.`,
talks:[
{part:3,title:"Bàn về tên sản phẩm mới",script:[
["Nadine","Have you seen the survey results for the new tea? \"Morning Ember\" came out on top by a wide margin."],
["Oskar","I have, and I'm a little uneasy about it. The people we asked were all under thirty. Our actual buyers are closer to fifty."],
["Nadine","I thought the whole point was to reach a younger crowd."],
["Oskar","It is, but not at the expense of the customers who pay our salaries. My mother heard the name and asked whether it was a candle."],
["Nadine","All right, that's not ideal. The labels go to the printer on Wednesday, though. Is there time for another survey?"],
["Oskar","A small one. I could stop by two or three supermarkets tomorrow and simply ask people in the tea aisle. It won't be scientific, but at least we'd hear from the right people."]],
qs:[["What concern does Oskar have about the survey?",["It did not include typical customers","It took too long to complete","It was too expensive","It asked people about the wrong product"],"Người được hỏi đều dưới 30, còn khách thật gần 50."],
["Why does Oskar mention his mother?",["To show that the name may be misunderstood","To suggest a person for the survey","To explain why he knows so much about tea","To propose a different product"],"Bà tưởng đó là nến: tên dễ gây hiểu lầm."],
["What does Oskar offer to do?",["Talk with shoppers in person","Postpone the printing","Design a new label","Call the company that ran the survey"],"Anh sẽ ra siêu thị hỏi trực tiếp người mua trà."]]},
{part:3,title:"Ba người bàn về hợp đồng thuê nhà",script:[
["Agent","So, that's the whole space: two floors, plus the storage room. What do you think?"],
["Beatriz","The light is wonderful. I can already picture the classes up here. But I counted only one bathroom."],
["Agent","The landlord is prepared to add a second one, provided that you sign for at least five years."],
["Wendell","Five years is a long time for a dance school that doesn't exist yet."],
["Beatriz","Wendell is our accountant, as you may have guessed."],
["Wendell","Someone has to be. Could we sign for three, pay for the bathroom ourselves, and have half of it taken off the rent if we stay longer?"],
["Agent","That's not a bad proposal. He's turned down three years before, but nobody has offered to pay for the work. Let me put it to him this evening."]],
qs:[["What does Beatriz plan to open?",["A dance school","A storage company","An art gallery","A law office"],"\"a dance school that doesn't exist yet\"."],
["What does the landlord require in return for a second bathroom?",["A lease of five years or more","A higher monthly rent","A payment in advance","A promise not to change the floors"],"\"provided that you sign for at least five years\"."],
["What does the agent imply about Wendell's proposal?",["The landlord might accept it","It has been rejected before","It is against the law","It would delay the opening"],"Trước đây chủ nhà từ chối ba năm, nhưng chưa ai đề nghị tự trả tiền sửa."]]},
{part:4,title:"Giới thiệu người nhận giải thưởng",script:[
["Host","Tonight's final award is given to someone who has spent her career making sure that nothing happens. That may not sound like an achievement, but consider the alternative. For twenty-six years, Yolanda Pike has inspected the dams in the northern part of this state. When she does her job well, nobody notices. There are no headlines about the valley that did not flood. In 2014, she closed the Harlan Dam for eleven days because of a sound that, in her words, was \"a little too polite.\" She was criticized by two newspapers and one governor. On the ninth day, engineers found a crack the length of a bus. Four thousand people lived below it. Most of them have never heard her name, so I'd like us to say it loudly enough for them to hear. Please stand and welcome Yolanda Pike."]],
qs:[["What is Ms. Pike's profession?",["Safety inspector","News reporter","Bus driver","State governor"],"Bà kiểm tra các con đập suốt 26 năm."],
["Why does the speaker say, \"There are no headlines about the valley that did not flood\"?",["To explain why Ms. Pike's work is overlooked","To criticize the quality of local newspapers","To announce that a flood is unlikely","To describe a change in the weather"],"Khi làm tốt thì không có tai nạn, nên không ai chú ý."],
["What happened in 2014?",["A decision by Ms. Pike proved to be right","A dam was permanently closed","A valley was damaged by water","Ms. Pike was offered a new position elsewhere"],"Bà bị chỉ trích vì đóng đập, nhưng ngày thứ chín tìm ra vết nứt."]]},
{part:4,title:"Tin nhắn thoại từ nhà cung cấp",script:[
["Caller","Hello, Mr. Adeyemi. Greta Lund here, from Norholm Timber. I'm calling about the oak for your library project. Your order is cut, dried, and ready to go. However, before I put it on a truck, there's something I'd like you to see. About a fifth of the boards have a dark line running through them. It comes from a mineral in the soil, and it doesn't weaken the wood in any way. Some architects ask us for it specially. Others send it straight back. Since your drawings show long, plain walls, I wouldn't want it to come as a surprise. I've e-mailed you four photographs. If you'd rather not have those boards, I can replace them, but that would add nine days. I'm in the sawmill all afternoon, where I can't hear a thing, so please write rather than call."]],
qs:[["Why is the caller calling?",["To warn a customer about the appearance of some wood","To apologize for a delay in cutting some wood","To ask for payment for an order","To request a corrected copy of the drawings for a library"],"Báo trước một phần năm số ván có vệt sẫm màu."],
["What does the caller say about the dark line?",["It does not affect the strength of the wood","It disappears after nine days","It is caused by drying the wood too quickly","It can be painted over"],"\"it doesn't weaken the wood in any way\"."],
["How should Mr. Adeyemi respond?",["By sending a written message","By calling the sawmill","By visiting the library","By returning the photographs"],"Xưởng cưa quá ồn, nên cô nhờ viết thay vì gọi."]]}],
p5:`The findings of the audit were ------- enough to prompt an immediate change in policy.|alarming|alarmed|alarm|alarmingly|Từ loại|Kết quả gây lo ngại: tính từ -ing. "alarmed" tả cảm xúc của người.
------- the forecast had called for clear skies, the ceremony was moved indoors as a precaution.|Although|Despite|Because|Unless|Liên từ & giới từ|Sau chỗ trống là mệnh đề và hai vế trái ngược: although.
Only after the merger was announced ------- the true value of the shares.|did investors realize|investors realized|investors did realize|realized investors|Phủ định|"Only after" đứng đầu câu: đảo trợ động từ ở mệnh đề chính.
The committee recommended that the deadline ------- extended by two weeks.|be|is|was|will be|Động từ nguyên mẫu & V-ing|recommend that + S + động từ nguyên mẫu (be).
Ms. Hargrove is widely ------- as the leading authority on urban planning.|regarded|looked|considered of|viewed at|Từ vựng|be regarded as = được xem là.
The apartment, ------- windows overlook the harbor, was sold within a day.|whose|which|that|what|Mệnh đề quan hệ|Cửa sổ của căn hộ: whose + danh từ, dùng được cho vật.
Were the supplier ------- its prices again, we would have no choice but to look elsewhere.|to raise|raises|raised|raising|Câu điều kiện|Đảo ngữ loại 2: Were + S + to V.
The instructions were deliberately kept simple ------- they could be followed by first-time users.|so that|in order|as if|rather than|Liên từ & giới từ|so that + mệnh đề chỉ mục đích.
The firm attributes its low turnover ------- a generous benefits package.|to|for|with|by|Liên từ & giới từ|attribute A to B = cho rằng A là nhờ B.
Not one of the applicants we interviewed yesterday ------- the necessary qualifications.|has|have|having|are having|Hòa hợp chủ vị|Not one of + danh từ số nhiều đi với động từ số ít.`,
p6:{title:"Thông báo về chính sách trả hàng",text:`A Note About Returns

At Tillman Outdoor, we have always accepted returns with no questions asked. We would very much like to keep it that way.

Over the past two years, however, the number of returned items has nearly tripled. A small minority of customers buy tents and jackets for a single trip and send them back [1] afterward. These items cannot be sold as new, and [2] end up being thrown away.

[3] Returns will now be accepted for sixty days rather than for an unlimited period, and items that show clear signs of use will be exchanged for store credit instead of cash. Products that fail because of a fault in the material will, of course, continue to be replaced at any time, [4] when they were purchased.

We hope that you will consider this fair.`,
qs:[["Chỗ trống [1]",["shortly","shortage","shorten","short"],"shortly afterward = ngay sau đó. Cần trạng từ.","Từ loại"],
["Chỗ trống [2]",["most","much","every","each"],"\"most\" thay cho most of these items, động từ \"end up\" số nhiều. much và each không hợp.","Từ hạn định"],
["Chỗ trống [3]",["We have therefore decided to make two changes.","Our new store will open its doors in the fall.","Camping has never been more popular.","For this reason, all of our tents are waterproof."],"Đoạn sau nêu đúng hai thay đổi: 60 ngày và đổi thành phiếu mua hàng.","Chèn câu"],
["Chỗ trống [4]",["regardless of","on account of","in addition to","with respect for"],"regardless of when = bất kể mua lúc nào.","Liên từ & giới từ"]]},
p7:[
{title:"Trao đổi trong nhóm dự án",text:`Ronan Keane (4:02 P.M.)  The client wants to know if the app can go live on the 14th instead of the 28th.
Mei-Ling Tran (4:04 P.M.)  Two weeks early? We haven't even finished testing payments.
Ronan Keane (4:05 P.M.)  They have a trade show on the 15th. I told them I'd see what I could do.
Isidro Paz (4:07 P.M.)  What do they actually need for a trade show? Nobody's going to buy anything on the spot.
Mei-Ling Tran (4:09 P.M.)  Go on.
Isidro Paz (4:10 P.M.)  We give them a version with everything except the payments. Visitors can browse, save items, and leave an e-mail address. The real launch stays where it is.
Mei-Ling Tran (4:12 P.M.)  That I could have ready by the 12th. I'd want it clearly labeled as a preview, though.
Ronan Keane (4:13 P.M.)  Isidro, remind me to buy you a coffee. I'll call them before they leave for the day.`,
qs:[["Why does the client want an earlier date?",["To present the app at an event","To save money on testing","To launch before a competitor","To give employees time to practice"],"Họ có triển lãm thương mại ngày 15.","Diễn đạt lại"],
["At 4:09 P.M., what does Ms. Tran most likely mean when she writes, \"Go on\"?",["She would like to hear more of an idea","She wants the client to leave","She agrees to finish early","She is annoyed by a colleague's question"],"Cô thấy câu hỏi của Isidro có lý và muốn nghe tiếp.","Hàm ý"],
["What will visitors at the trade show be unable to do?",["Make a purchase in the app","Look through the products","Save items for later","Provide their contact details"],"Bản xem trước có mọi thứ trừ phần thanh toán.","Suy luận"]]},
{title:"Bài viết về ngân hàng hạt giống",text:`The Library Nobody Borrows From

Inside a mountain on the edge of the town of Skarvik, behind three steel doors, sits a collection that its keepers hope will never be needed. It contains the seeds of more than nine thousand kinds of food plants, dried, sealed, and stored at minus eighteen degrees.

Most seed banks are active places: scientists request samples, grow them, and send fresh ones back. Skarvik is different. —[1]— It holds copies of copies, a final insurance in case the other collections are lost to war, fire, or a failed refrigerator. "People find it gloomy," says its director, Ailsa Brandvold. "I find it cheerful. Somebody bothered to plan ahead."

The planning was recently put to the test. —[2]— In 2019, a flood destroyed a regional bank two thousand kilometers away, along with its entire collection of mountain beans. For the first time in its history, Skarvik opened a box. —[3]— Within two growing seasons, farmers had produced enough beans to refill the regional bank and to return the original number of seeds to the mountain.

Ms. Brandvold drove the returning box up the hill herself. —[4]— She admits that she checked the lock twice.`,
qs:[["How does Skarvik differ from most seed banks?",["Its seeds are not normally used","It stores only one kind of plant","It is run by local farmers","Its seeds are kept at room temperature"],"Các nơi khác cho mượn mẫu, còn Skarvik chỉ là bản dự phòng cuối cùng.","Suy luận"],
["The word \"bothered\" in paragraph 2 is closest in meaning to",["made the effort","became annoyed","caused trouble","felt nervous"],"\"Somebody bothered to plan ahead\" = có người đã chịu khó lo trước.","Từ đồng nghĩa"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"It held just four hundred beans, wrapped in foil.\"",["[3]","[1]","[2]","[4]"],"\"It\" thay cho \"a box\" ngay trước đó.","Chèn câu"]]},
{title:"Ba văn bản: chính sách, bảng chi phí và email",text:`HALDEN CONSULTING: Travel expenses (extract)
4.1 Hotels: up to $180 per night. Higher rates need written approval before the trip.
4.2 Meals: up to $60 per day. Alcohol is not covered.
4.3 Trains: second class. First class is allowed for journeys of more than four hours.
4.4 Taxis: only between 10 P.M. and 6 A.M., or when carrying equipment.
4.5 Expense reports must be submitted within 30 days of the last day of travel.

———

EXPENSE REPORT
Employee: Lucian Moraru · Trip: Vienna, May 6–8
• Train, first class (6 h 40 min): $212
• Hotel, 2 nights at $195: $390
• Meals, 3 days: $148
• Taxi, May 7, 11:15 P.M.: $34
• Taxi, May 8, 2:30 P.M.: $41
Submitted: May 29

———

To: Lucian Moraru
From: Corinne Abel, Accounts
Date: June 2

Dear Lucian,

Thank you for your report. Most of it is fine, but there are two items that I cannot approve as they stand. Regarding the hotel, I know that rates were high because of the music festival. Did anyone agree to the extra amount before you left? If so, please forward the message. As for the second taxi ride, I assume that you were carrying the display panels to the client's office. If that is correct, a one-line note will do.

Once I have both, the full amount will be paid with your June salary.

Corinne`,
qs:[["Why was Mr. Moraru allowed to travel first class?",["The journey lasted longer than four hours","He was carrying equipment","Second class was full","His manager had approved it in advance"],"Tàu đi 6 giờ 40 phút, quá bốn tiếng nên được đi hạng nhất. (Đối chiếu văn bản 1 và 2.)","Đối chiếu"],
["What is the problem with the hotel?",["The price was above the limit","The stay was too long","The receipt was missing","The hotel was far from the client"],"195 đô một đêm, trong khi tối đa là 180. (Đối chiếu.)","Đối chiếu"],
["Why is the taxi ride on May 7 NOT questioned?",["It took place late in the evening","It cost less than $40","It was paid for by the client","It was approved in writing"],"11 giờ 15 đêm nằm trong khung giờ được đi taxi. (Đối chiếu.)","Đối chiếu"],
["What does Ms. Abel assume about May 8?",["Mr. Moraru was transporting some materials","Mr. Moraru missed his train","The client paid for Mr. Moraru's lunch","The festival had ended"],"Cô đoán anh mang các tấm trưng bày tới chỗ khách.","Diễn đạt lại"],
["What is suggested about the expense report?",["It was submitted on time","It contained a calculation error","It was the first one from Mr. Moraru","It was sent to the wrong person"],"Nộp ngày 29/5, trong vòng 30 ngày kể từ 8/5. (Đối chiếu.)","Đối chiếu"]]}]},

13:{name:"Đề số 13",lv:"Khó nhất, dành cho mục tiêu 800 trở lên",
p1:[["interview","One of the people is jotting something down.","A glass is being filled with water.","A folder is being passed across a desk.","The blinds have been lowered over a window.","Người phụ nữ đeo kính đang ghi chép. \"jot down\" = ghi nhanh. Tập hồ sơ nằm trên đùi ứng viên."],
["factory","An item is being held up for inspection.","Some jars are being packed into cardboard boxes.","A pallet is being loaded onto a truck.","Some machinery is being wiped down.","Một hũ mứt được giơ lên để kiểm tra. Không ai đóng thùng hay lau máy."],
["window","The exterior of a building is being cleaned.","Scaffolding is being put up on a street corner.","A ladder has been leaned against a wall.","Some workers are unloading equipment from a van.","\"exterior\" = mặt ngoài. Không có thang, họ đứng trên sàn treo."]],
p2:`Who's been assigned to the Kessler account?|That's still up in the air.|He signed it early this morning.|I'll count them again tomorrow.|"up in the air" = chưa quyết định. "signed" và "count" bẫy âm.
You don't happen to have a spare charger, do you?|What kind of phone is it?|There's no extra charge for that.|It happened late last night.|Hỏi lại loại điện thoại, ngầm là có thể có. "charge" bẫy nghĩa "phí".
How are we ever going to finish this by Friday?|Let's ask for an extension.|I'm fine, thanks for asking.|It has a very glossy finish.|Than thở về thời hạn: đáp bằng đề nghị xin gia hạn.
The keynote speaker still hasn't checked in.|Her flight was rerouted through Oslo.|I'll pay by check.|The speakers in this room are too loud.|Giải thích lý do: chuyến bay bị chuyển hướng qua Oslo.
Wouldn't it be cheaper to lease the equipment?|Not in the long run.|A two-year-old model.|At least I tried.|Về lâu dài thì không rẻ hơn. "at least" bẫy âm "lease".
Did you manage to get hold of Mr. Ferreira?|His assistant says he's in transit.|Yes, he's the manager.|Please hold it with both of your hands.|"get hold of" = liên lạc được. Đáp ngầm: chưa, vì ông đang di chuyển.
Whose idea was it to cut the training budget?|It certainly wasn't mine.|A sharper pair of scissors.|About ten percent.|Phủ nhận: chắc chắn không phải ý của tôi. "cut" bẫy nghĩa "cắt".
I hear the Rotterdam branch is being shut down.|Where did you get that impression?|The door doesn't shut properly.|I can't hear you, either.|Hỏi lại nguồn tin, tỏ ý nghi ngờ.
Should we bring this up at the board meeting?|I'd rather sound out Ms. Ito first.|It's boarding at gate nine.|Bring it down to the lobby.|"bring up" = nêu ra; "sound out" = thăm dò ý kiến trước.
Was the audit as bad as everyone feared?|Let's just say we got off lightly.|The audio was very clear.|Yes, a light lunch.|"get off lightly" = thoát nhẹ, tức là không tệ như lo sợ.`,
talks:[
{part:3,title:"Ba người bàn về một bài báo",script:[
["Editor","Vikram, the piece on the water company is excellent. Legal has read it, though, and they've sent it back with eleven questions."],
["Vikram","Eleven? The last one had two."],
["Lawyer","The last one was about a flower show. Most of these are small. The one that worries me is the engineer in paragraph six. You write that he \"admitted\" the pipes were old."],
["Vikram","He did. I have it on tape."],
["Lawyer","I've listened to it. He said they were \"of a certain age.\" A judge might not hear an admission in that."],
["Editor","What if we simply print his exact words and let readers make up their own minds? Frankly, I think it's stronger."],
["Vikram","It's funnier, too. Fine. Give me an hour, and I'll go through the other ten."]],
qs:[["What does the lawyer imply when she says, \"The last one was about a flower show\"?",["The new article involves greater risk","The new article is less interesting","She prefers to read articles about gardens","Vikram should write shorter articles"],"Bài trước vô hại nên ít câu hỏi; bài về công ty nước dễ bị kiện hơn."],
["What is the problem with paragraph six?",["A word may misrepresent what a person said","A recording of an interview has been lost","An engineer's name is misspelled","A date is missing"],"\"admitted\" mạnh hơn điều kỹ sư thật sự nói."],
["What does the editor suggest?",["Quoting a source directly","Removing a paragraph","Interviewing the engineer again","Delaying the publication"],"In nguyên văn lời ông ấy để độc giả tự đánh giá."]]},
{part:3,title:"Đàm phán với nhà phân phối",script:[
["Distributor","I'll be candid with you, Ms. Halloran. Your olive oil is the best thing on my shelves, and it's also the slowest to sell."],
["Producer","I'd heard as much from your store in Dunmore. Is it the price?"],
["Distributor","Partly. But at that price, people want a story, and the bottle doesn't tell them one. It could be engine oil, for all they know."],
["Producer","My brother designed that bottle. I'd appreciate it if you never repeated that in front of him."],
["Distributor","My lips are sealed. What I'd propose is this: put your grandmother's farm on the label, and I'll give you the end of the aisle for eight weeks, at my expense."],
["Producer","And if the sales don't pick up?"],
["Distributor","Then we'll shake hands and part as friends. But I wouldn't be offering you my best spot if I expected that."]],
qs:[["What does the distributor say about the olive oil?",["It is of high quality but sells poorly","It is cheaper than other brands","It was delivered late","It is popular in only one of his stores"],"\"the best thing on my shelves, and it's also the slowest to sell\"."],
["According to the distributor, what is wrong with the bottle?",["It gives customers no information about the product's origin","It is too heavy to put on a shelf","It breaks during transportation","It looks almost the same as a bottle sold by a competitor"],"Khách muốn một câu chuyện mà cái chai không kể gì."],
["What does the distributor offer to do?",["Provide a prominent display free of charge","Reduce the price of the oil for eight weeks","Visit a family farm","Hire a new designer"],"Vị trí đầu dãy kệ trong tám tuần, ông chịu chi phí."]]},
{part:4,title:"Trích buổi họp cổ đông",script:[
["Chair","Let me turn to the question that most of you came here to ask: why we did not pay a larger dividend in a year of record profits. I understand the frustration. I own shares, too. But I would ask you to look at the second chart rather than the first. Nearly half of our income still comes from a single product, and the patent on that product expires in thirty months. After that, anyone with a factory can make it, and make it cheaply. We could hand out the money today and enjoy a very pleasant dinner. Instead, we have put it into two laboratories, one of which has already produced something promising. I can't tell you more than that, and I can see our lawyer checking that I don't. What I can tell you is that companies rarely fail in bad years. They fail in good ones, when nobody is looking. I'll now take your questions."]],
qs:[["What are the listeners probably dissatisfied with?",["The amount of money they received","The quality of a product","The closing of a laboratory","The length of a meeting"],"Cổ đông thắc mắc vì sao cổ tức không cao hơn dù lãi kỷ lục."],
["What will happen in thirty months?",["Competitors will be able to copy a product","A new factory will open","The company will move","A contract with an outside law firm will end"],"Bằng sáng chế hết hạn, ai cũng có thể sản xuất."],
["What does the speaker suggest about good years?",["They can make a company careless","They are followed by higher dividends","They depend mainly on luck","They are easy to predict"],"\"They fail in good ones, when nobody is looking\"."]]},
{part:4,title:"Chương trình phát thanh về giấc ngủ của thành phố",script:[
["Host","Welcome back to Unmarked Doors, the program about jobs you never knew existed. My guest tonight spends his nights listening to streetlights. Anton Mirek is employed by the city of Verhal to find lamps that are about to fail. A healthy lamp, he says, hums at a steady pitch. A tired one wavers. With nothing but his ears and a bicycle, he identifies some forty lamps a week, and the city replaces them before they go dark. An engineering firm recently offered Verhal a set of sensors that would do the same thing. The city tried them for three months. The sensors found more lamps than Anton did, it's true. But they didn't report the open windows, the lost dogs, or, on one memorable night, the smoke coming from a bakery. The sensors have since been returned. Anton, before we begin, would you do us a favor and tell us how our studio lights are doing?"]],
qs:[["What is Mr. Mirek's job?",["Detecting lamps that will soon stop working","Installing electronic sensors in streetlights","Repairing bicycles for the city","Reporting news at night"],"Ông nghe tiếng đèn để tìm bóng sắp hỏng."],
["Why did the city most likely return the sensors?",["They lacked other benefits that Mr. Mirek provides","They were less accurate than Mr. Mirek had predicted","They were too difficult to install","They disturbed the residents"],"Cảm biến tìm được nhiều đèn hơn, nhưng không báo cửa mở, chó lạc hay khói như ông."],
["What does the speaker ask Mr. Mirek to do?",["Evaluate the lights in the room","Describe the smoke at a bakery","Bring his bicycle into the studio","Answer calls from listeners"],"Hỏi vui xem đèn trong phòng thu thế nào."]]}],
p5:`So persuasive ------- that the board reversed its decision within the hour.|was her argument|her argument was|her argument|did her argument|Phủ định|"So + tính từ" đứng đầu câu: đảo be lên trước chủ ngữ.
The renovated concert hall is every bit as impressive ------- the critics had suggested.|as|than|that|like|So sánh|every bit as ... as = hoàn toàn ... như.
Had it not been ------- the quick response of the staff, the damage would have been far greater.|for|to|by|with|Câu điều kiện|Had it not been for = nếu không nhờ có.
The two companies have agreed to share data, ------- that customers give their consent.|provided|supposed|except|regardless|Liên từ & giới từ|provided that = với điều kiện là.
Dr. Whelan's theory, once dismissed as -------, is now taught in most universities.|implausible|implausibly|implausibility|plausibly|Từ loại|dismiss as + tính từ: từng bị coi là khó tin.
The witness declined to comment, ------- only that the matter was in the hands of the police.|stating|stated|states|to be stated|Động từ nguyên mẫu & V-ing|Rút gọn mệnh đề cùng chủ ngữ, nghĩa chủ động: V-ing.
The museum has yet ------- a replacement for its longtime curator.|to find|finding|found|find|Động từ nguyên mẫu & V-ing|have yet to V = vẫn chưa làm gì.
Demand for the service has ------- outpaced the company's ability to train new staff.|consistently|consisting|consistency|consistent|Từ loại|Đứng giữa has và V3: trạng từ.
The editor insisted that no part of the interview ------- without the author's permission.|be published|is publishing|published|to publish|Bị động|insist that + S + động từ nguyên mẫu, nghĩa bị động: be published.
The findings are ------- at best, and further research is needed before any conclusion can be drawn.|tentative|exhaustive|conclusive|definitive|Từ vựng|tentative = tạm thời, chưa chắc chắn. Ba từ còn lại đều mang nghĩa đầy đủ, dứt khoát.`,
p6:{title:"Thư của giám đốc dàn nhạc",text:`Dear Friends of the Orchestra,

It is with mixed feelings that I write to you about the Marlow Hall. For sixty-one years it has been our home. Its acoustics are admired by musicians around the world; its roof, [1], is another matter.

Engineers have advised us that the building must close for at least eighteen months. We had hoped to carry out the work in stages, [2] concerts to continue. That has proved impossible.

We will therefore spend the coming season on the road. [3] Some of these places have never hosted an orchestra before, and at least one of them still smells faintly of fish.

Those of you who hold season tickets may use them at any venue. Should you prefer a refund, it will be granted without question. We hope, however, that you will come and hear [4] we sound like without a roof of our own.

With gratitude,
Ottilie Brandt, Artistic Director`,
qs:[["Chỗ trống [1]",["regrettably","regrettable","regretted","regret"],"Trạng từ chen giữa hai dấu phẩy, bổ nghĩa cả câu: đáng tiếc là.","Từ loại"],
["Chỗ trống [2]",["allowing","allowed","allows","to be allowed"],"V-ing chỉ kết quả hoặc mục đích kèm theo: để các buổi diễn được tiếp tục.","Động từ nguyên mẫu & V-ing"],
["Chỗ trống [3]",["We will perform in schools, churches, and an old market hall by the harbor.","The new roof will be made of copper and glass.","Our musicians have been given eighteen months of vacation.","Season tickets went on sale at the beginning of June."],"Câu sau nói \"Some of these places\" và mùi cá: phải là danh sách địa điểm có khu chợ cạnh cảng.","Chèn câu"],
["Chỗ trống [4]",["what","how","that","which"],"hear what we sound like = nghe xem chúng tôi nghe ra sao. Có \"like\" thì dùng what, không dùng how.","Đại từ"]]},
p7:[
{title:"Trao đổi giữa các biên tập viên",text:`Philippe Aubert (10:21 A.M.)  Has anyone heard from the author of the cookbook? The pages go to the printer at five.
Saoirse Nolan (10:24 A.M.)  She wrote last night. She wants to take out the lamb recipe on page 88.
Philippe Aubert (10:25 A.M.)  Take it out? It's on the cover.
Saoirse Nolan (10:27 A.M.)  Apparently her aunt claims it as her own, and there's been a family lunch about it.
Dmitri Orlov (10:29 A.M.)  Could the aunt be mentioned by name? People have forgiven worse for a line in print.
Saoirse Nolan (10:31 A.M.)  I floated that. The author thinks it might do the trick, but she'd have to ask, and the aunt doesn't answer the phone before noon.
Philippe Aubert (10:33 A.M.)  Then we have an afternoon. Dmitri, draft two versions of page 88. Saoirse, let me know the minute you hear.
Dmitri Orlov (10:34 A.M.)  Already on it.`,
qs:[["What is the disagreement about?",["Who should be credited for a recipe","How a photograph should be printed","When a book should be published","How many recipes to include"],"Người cô nhận đó là công thức của mình.","Suy luận"],
["At 10:31 A.M., what does Ms. Nolan most likely mean when she writes, \"I floated that\"?",["She has already suggested the idea","She does not think the idea will work","She removed the recipe","She misunderstood the question"],"\"float an idea\" = đưa ý kiến ra thăm dò. Cô đã gợi ý ghi tên người cô rồi.","Hàm ý"],
["Why does Mr. Aubert ask for two versions of a page?",["The outcome is not yet known","The printer made an error","The author requested a choice of photographs","The book will appear in two languages"],"Chưa biết người cô có đồng ý không, mà năm giờ phải gửi in.","Suy luận"]]},
{title:"Bài viết về nghề chỉnh đồng hồ công cộng",text:`Keeping Time

There are 212 public clocks in the city of Aldermere, and until 1996 no two of them agreed. Residents were said to choose the clock that suited them: the one at the station if they were late, the one on the bank if they were early.

That ended with the appointment of Hester Crane, whose official title, Superintendent of Clocks, had been vacant since the war. —[1]— Rather than replace the old mechanisms with electronic ones, as she had been hired to do, she persuaded the council to let her repair them. The argument that won the vote was not a sentimental one. —[2]— A mechanical clock, she showed, costs less to maintain over fifty years than an electronic clock costs to replace every twelve.

Ms. Crane retires in June. —[3]— Her successor, Bastian Roe, has trained with her for three years and professes to be terrified. "She can tell which clock is slow by the way people walk past it," he says.

One clock will remain wrong. —[4]— The face above the old theater has shown 7:40 since the evening in 1961 when the building closed. Every superintendent receives the same letter from the neighbors, asking that it be left alone, and every one has honored it.`,
qs:[["What is suggested about the clocks before 1996?",["They showed different times","They were all electronic","They were cared for by volunteers","They had been removed during the war"],"\"no two of them agreed\" = không cái nào giống cái nào.","Diễn đạt lại"],
["The word \"honored\" in paragraph 4 is closest in meaning to",["respected","celebrated","awarded","admired"],"honor a request = làm theo lời đề nghị, tôn trọng nó.","Từ đồng nghĩa"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"It was a matter of arithmetic.\"",["[2]","[1]","[3]","[4]"],"Trước: lý lẽ không phải chuyện tình cảm. Sau: so chi phí 50 năm. Câu \"chỉ là phép tính\" nối hai ý.","Chèn câu"]]},
{title:"Ba văn bản: điều khoản tài trợ, thư từ chối và thư trả lời",text:`THE LINDQVIST FOUNDATION: Small Grants for Local History
• Grants of up to $8,000 are available to nonprofit organizations.
• Projects must be completed within twelve months.
• At least one quarter of the total budget must come from other sources.
• Grants may not be used to purchase buildings or vehicles.
• Unsuccessful applicants may apply again once, after making changes, by the date given in their letter.

———

Dear Mr. Okonjo,

Thank you for your application on behalf of the Tidewater Museum. The committee was charmed by your plan to restore the ferry Constance and to record the memories of the people who worked on her.

Regrettably, we are unable to support the project in its present form. Of your total budget of $10,000, you have asked us for the full $8,000, and the restoration alone is expected to take twenty months. We also wondered whether a ferry might count as a vehicle, but as you already own her, this is not an obstacle.

A revised application would be welcome until September 30.

Sincerely,
Henrike Lindqvist

———

Dear Ms. Lindqvist,

Thank you for your encouraging letter. We have taken your comments to heart. The enclosed application covers only the recorded interviews, which can be finished by next summer; the ferry has waited for forty years and can wait a little longer. The total cost is now $6,400, of which a local bank has promised $1,900.

I should mention that three of the former crew members are over ninety. If the committee could reach its decision before its usual meeting in December, we would be deeply grateful, and so, I suspect, would they.

Yours sincerely,
Chidi Okonjo`,
qs:[["Why did the first application fail to meet the financial rules?",["Too little of the money came from other sources","The amount requested was above the limit","The museum is not a nonprofit organization","The budget included the purchase of an old ferry"],"Xin 8.000 trên 10.000 nên chỉ có 20% từ nguồn khác, dưới mức một phần tư. (Đối chiếu văn bản 1 và 2.)","Đối chiếu"],
["What other problem did the first application have?",["The work would take too long","The interviews were too expensive","The ferry was not old enough","The form arrived late"],"Phục hồi mất 20 tháng, trong khi hạn là 12 tháng. (Đối chiếu.)","Đối chiếu"],
["How much money is Mr. Okonjo now requesting from the foundation?",["$4,500","$6,400","$1,900","$8,000"],"6.400 trừ 1.900 của ngân hàng là 4.500 đô.","Suy luận"],
["What has been removed from the revised project?",["The repair of a ferry","The recording of memories","The support of a bank","The help of former workers"],"Đơn mới chỉ còn phần phỏng vấn; chiếc phà để sau.","Diễn đạt lại"],
["Why does Mr. Okonjo mention the age of the crew members?",["To explain why a quick decision is important","To show that the ferry is historic","To ask for a larger grant than before","To apologize for a mistake"],"Ba người đã trên chín mươi, nên cần phỏng vấn sớm.","Hàm ý"]]}]}
});
[10,11,12,13].forEach(buildExam);
