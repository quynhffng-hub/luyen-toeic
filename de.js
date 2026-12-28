/* ---------- Đề thi thử: ba đề 50 câu, đều tự viết. Câu có ex chỉ xuất hiện khi thi, không nằm trong phần luyện theo part ----------
   Đáp án đúng luôn viết đầu tiên, prep() tự xáo. Thứ tự trong EXAMS là thứ tự làm bài. */
const EXAMS={
1:{name:"Đề số 1",lv:"Dễ nhất, nên thi trước",
p1:[["meeting","Some people are seated at a table.","A woman is handing out papers.","The table is covered with books.","Some people are leaving the room.","Hai người đang ngồi ở bàn. \"seated\" = đang ngồi."],
["park","A man is seated next to a dog.","A woman is resting under a tree.","Some people are sitting around a table.","A bicycle is leaning against a bench.","Người đàn ông ngồi trên ghế, con chó ở bên cạnh. Chiếc xe đạp đang được đạp, không dựa vào ghế."],
["library","The shelves are filled with books.","A lamp is being carried to a table.","Someone is choosing books from a cart.","A woman is writing on a board.","Các kệ đầy sách. Câu có \"is being carried\" cần người đang bê đèn."]],
p2:`When does the post office close?|At five thirty.|On Baker Street.|Yes, it's very close.|"When" hỏi thời gian. "close" (gần) bẫy cùng mặt chữ với động từ close.
Who's going to pick up the visitors?|Anita said she would.|At the airport at noon.|There are three of them.|"Who" cần tên người.
Where did you put the scissors?|In the top drawer.|To cut some paper.|Yes, I did.|"Where" hỏi nơi chốn, không trả lời Yes/No.
Would you like some more tea?|No, thank you.|He likes it.|At the tea shop.|Lời mời: từ chối lịch sự bằng "No, thank you".
How many copies do you need?|About thirty.|Black and white.|Yes, I need it.|"How many" hỏi số lượng.
Is there a bank near here?|There's one on the next corner.|I'll pay in cash.|You're welcome.|"one" thay cho "a bank". "cash" chỉ liên quan về chủ đề.
Why is the window open?|It was getting hot in here.|It's at the end of the long hall.|No, just the door.|"Why" cần lý do: trong phòng nóng.
Should we eat inside or outside?|Let's sit outside.|Yes, I did.|It was delicious.|Câu lựa chọn: chọn một trong hai, không trả lời Yes/No.
You've met Mr. Cole, haven't you?|Yes, at last year's party.|It's rather cold.|He'll meet you there.|Câu hỏi đuôi: đã gặp ở bữa tiệc năm ngoái. "cold" bẫy âm "Cole".
Can you help me move this table?|Sure, just a second.|A table for four.|They moved to Boston.|Lời nhờ: đồng ý bằng "Sure".`,
talks:[
{part:3,title:"Để quên ô ở nhà hàng",script:[
["Host","Good evening, Olive Tree Restaurant."],
["Caller","Hello, I had lunch there today, and I think I left my umbrella under the table. It's green with a wooden handle."],
["Host","Let me look in our lost-and-found box. Yes, it's here! We're open until eleven tonight if you'd like to come by."],
["Caller","I live quite far away. Could you keep it until Saturday? I'm meeting a friend near you that day."],
["Host","No problem. I'll put your name on it. What is it, please?"]],
qs:[["Why is the caller phoning the restaurant?",["To ask about a lost item","To reserve a table","To order some food","To complain about a meal"],"Người gọi để quên ô dưới bàn."],
["When will the caller probably go to the restaurant?",["On Saturday","Tonight","Tomorrow morning","On Sunday"],"Người gọi xin giữ ô đến thứ Bảy. Tối nay là lời gợi ý ban đầu nhưng người gọi ở xa."],
["What does the host ask for?",["A name","A phone number","An address","A receipt"],"\"I'll put your name on it. What is it, please?\"."]]},
{part:3,title:"Quà cho đồng nghiệp",script:[
["Tara","Ben, did you know that it's Julia's birthday on Friday?"],
["Ben","Oh, I'd forgotten! Should we get her something?"],
["Tara","I've already asked the team, and everyone is giving five dollars. She loves plants, so I was thinking of a small one for her desk."],
["Ben","Nice idea. There's a flower shop next to my gym. I can stop there on Thursday evening."],
["Tara","Perfect. Then I'll bake a cake, and we can surprise her at the ten o'clock break."]],
qs:[["What are the speakers planning?",["A birthday surprise","A team dinner","A visit to a gym","A shop opening"],"Hai người chuẩn bị quà và bánh cho sinh nhật của Julia."],
["What will Ben do on Thursday?",["Buy a plant","Bake a cake","Collect some money","Clean a desk"],"Ben ghé tiệm hoa tối thứ Năm. Người nướng bánh là Tara."],
["When will the speakers most likely give Julia her present?",["During a morning break","At the end of the day","On Thursday evening","At lunchtime"],"\"Surprise her at the ten o'clock break\"."]]},
{part:4,title:"Thông báo trong cửa hàng sách",script:[
["Announcer","Good afternoon, shoppers. The store will be closing in twenty minutes, at six o'clock. Please bring your books and gifts to the cash desk on the first floor. The one upstairs is already closed. If you are a member, remember to show your card to get ten percent off. And tomorrow at two, children's author Lily Marsh will be here to read from her new book. The event is free, and there will be juice and cookies for the children."]],
qs:[["What time will the store close today?",["At six o'clock","At two o'clock","At ten o'clock","At twelve o'clock"],"\"Closing in twenty minutes, at six o'clock\". Hai giờ là giờ đọc sách ngày mai."],
["What should shoppers do now?",["Pay on the first floor","Go upstairs","Apply for a card","Return their books"],"Quầy trên lầu đã đóng, hãy trả tiền ở tầng một."],
["What will happen tomorrow?",["An author will read to children","A sale will begin","A new floor will open","The store will close early"],"Tác giả sách thiếu nhi Lily Marsh sẽ đến đọc sách lúc hai giờ."]]},
{part:4,title:"Tin nhắn của giáo viên dạy lái xe",script:[
["Caller","Hi, Jenny. This is Mark from City Driving School. I'm calling about your lesson tomorrow morning. The car is at the garage because the lights aren't working, and it won't be ready until the afternoon. Could we meet at three instead of nine? I'll wait for you at the usual place, in front of the train station. Please send me a text message to let me know. And don't forget your glasses this time!"]],
qs:[["Why does the lesson have to be changed?",["A car is being repaired","The teacher is ill","The weather is bad","A road is closed"],"Xe đang ở gara vì đèn hỏng."],
["What time does Mark want to meet?",["At three","At nine","At noon","At five"],"\"Could we meet at three instead of nine?\": đổi từ chín giờ sang ba giờ."],
["What does Mark remind Jenny to bring?",["Her glasses","Her license","Some money","A book"],"\"Don't forget your glasses this time!\"."]]}],
p5:`Please ------- the lights before you leave the office.|turn off|turning off|turned off|turns off|Động từ nguyên mẫu & V-ing|Sau "Please" là động từ nguyên mẫu.
Our new office is much ------- than the old one.|larger|large|largest|largely|So sánh|Có "than" nên dùng so sánh hơn.
Ms. Kim drives to work, but ------- husband takes the train.|her|she|hers|herself|Đại từ|Trước danh từ cần tính từ sở hữu.
The meeting starts ------- 9:30 in Room 2.|at|on|in|to|Liên từ & giới từ|at + giờ.
Mr. Lee ------- a new computer last week.|bought|buys|has bought|will buy|Thì|"last week" là quá khứ đơn.
All visitors must ------- a badge at all times.|wear|wearing|wears|worn|Động từ nguyên mẫu & V-ing|Sau "must" là động từ nguyên mẫu.
The hotel staff were very ------- and helped us with our bags.|friendly|friend|friends|friendship|Từ loại|Sau "were very" cần tính từ.
We were late ------- there was an accident on the highway.|because|so|but|or|Liên từ & giới từ|Sau chỗ trống là lý do.
The store offers free ------- on orders over fifty dollars.|delivery|discovery|library|battery|Từ vựng|free delivery = giao hàng miễn phí.
Breakfast ------- from seven to ten every morning.|is served|serves|serving|has served|Bị động|Bữa sáng "được phục vụ": is served.`,
p6:{title:"Email về lớp yoga",text:`To: All members
From: Sunrise Yoga Studio
Subject: New morning class

Dear Members,

Many of you have asked for an earlier class, so we are happy to [1] one. From 1 March, our teacher Leah Stone will lead a class at 6:30 every weekday morning.

The class lasts forty-five minutes. [2] Mats are available at the studio, but you may bring [3] own.

There is space for only fifteen people, so please book your place [4]. You can do this on our Web site or at the front desk.

Sunrise Yoga Studio`,
qs:[["Chỗ trống [1]",["offer","offering","offered","offers"],"\"be happy to\" + động từ nguyên mẫu.","Động từ nguyên mẫu & V-ing"],
["Chỗ trống [2]",["This gives you time to get to work afterward.","Leah Stone was born in Canada.","The studio is closed in March.","Our evening teacher is on vacation."],"\"This\" chỉ việc lớp chỉ dài 45 phút.","Chèn câu"],
["Chỗ trống [3]",["your","you","yours","yourself"],"your own = của riêng bạn.","Đại từ"],
["Chỗ trống [4]",["early","hardly","nearly","lately"],"Chỉ có mười lăm chỗ nên cần đặt sớm.","Từ vựng"]]},
p7:[
{title:"Biển báo ở phòng giặt",text:`LAUNDRY ROOM: Please read!

• Open daily from 7 A.M. to 10 P.M.
• Machines take $1 and $2 coins only. The front office can change paper money.
• Do not leave your clothes in the machines. Clothes left for more than one hour will be put in the blue basket.
• Machine 4 is out of order. A new one will arrive on Friday.`,
qs:[["What can people do at the front office?",["Get coins","Buy soap","Leave their clothes","Repair a machine"],"\"The front office can change paper money\": đổi tiền giấy lấy xu.","Chi tiết"],
["What is true about Machine 4?",["It will be replaced","It is the newest machine","It takes paper money","It is only for blue clothes"],"Máy số 4 hỏng, máy mới sẽ đến vào thứ Sáu.","Diễn đạt lại"]]},
{title:"Email mời đi dã ngoại",text:`To: Accounting Team
From: Dora Hill
Subject: Picnic

Hello everyone,

Our team picnic will be on Saturday, 8 June, at Green Lake Park. Let's meet at the north gate at 11 A.M. Parking there is free on weekends.

The company will pay for sandwiches and drinks. Please bring something sweet to share. Families are welcome, but tell me how many people are coming by Wednesday so that I can order enough food.

If it rains, we will go bowling instead. I will send a message on Saturday morning before 9 if the plan changes.

Dora`,
qs:[["What are team members asked to bring?",["A dessert","Sandwiches","Drinks","A ball"],"\"Something sweet to share\": món ngọt.","Diễn đạt lại"],
["Why does Ms. Hill need an answer by Wednesday?",["To order the right amount of food","To reserve parking spaces","To choose a park","To pay for bowling"],"\"So that I can order enough food\".","Chi tiết"],
["What will happen if the weather is bad?",["The team will do another activity","The picnic will be on Sunday","The team will meet at the office","The picnic will start later"],"Trời mưa thì đi chơi bowling.","Diễn đạt lại"],
["What is suggested about Green Lake Park?",["Parking is not always free","It has a bowling alley","It opens at 11 A.M.","Families cannot enter"],"Chỗ đỗ xe miễn phí vào cuối tuần, tức là ngày thường có thể mất phí.","Suy luận"]]},
{title:"Hai văn bản: tờ rơi khóa học và email",text:`TOWN LANGUAGE CENTER: Summer courses

Spanish 1    Mon. and Wed.    6 P.M.      Room 3
Spanish 2    Tue. and Thu.    6 P.M.      Room 3
French 1     Mon. and Wed.    7:30 P.M.   Room 5
Japanese 1   Saturday         10 A.M.     Room 1

Each course is eight weeks long and costs $120. Students with a valid student card pay $90. Books are not included.

———

To: Town Language Center
From: Adam Reed
Subject: Summer courses

Hello,

I am a university student, and I would like to join a course this summer. I studied Spanish for one year at school, so I don't want to start from the beginning again. I work at a café on Saturdays and Sundays, but I am free every evening.

Can I buy the book at the center, or should I order it online?

Thank you,
Adam Reed`,
qs:[["How long are the courses?",["Eight weeks","Six weeks","Ten weeks","One year"],"\"Each course is eight weeks long\".","Chi tiết"],
["Which course is best for Mr. Reed?",["Spanish 2","Spanish 1","French 1","Japanese 1"],"Đã học tiếng Tây Ban Nha một năm và không muốn học lại từ đầu. (Đối chiếu hai văn bản.)","Đối chiếu"],
["How much will Mr. Reed most likely pay for his course?",["$90","$120","$60","$150"],"Adam là sinh viên, có thẻ sinh viên thì trả 90 đô. (Đối chiếu hai văn bản.)","Đối chiếu"],
["What does Mr. Reed do on weekends?",["He has a job","He studies Spanish","He plays sports","He visits his family"],"\"I work at a café on Saturdays and Sundays\".","Chi tiết"],
["What does Mr. Reed ask about?",["Where to get a book","When a course begins","How to find a room","Who the teacher is"],"Adam hỏi mua sách ở trung tâm hay đặt trên mạng.","Chi tiết"]]}]},

2:{name:"Đề số 2",lv:"Mức vừa",
p1:[["cafe","Some lamps are hanging above a counter.","Customers are seated at a table.","A worker is putting on an apron.","A woman is looking for something in her bag.","Ba chiếc đèn treo phía trên quầy. Nhân viên đang mặc sẵn tạp dề, còn \"putting on\" là đang mặc vào."],
["truck","One of the men is bending over some boxes.","The men are getting into a truck.","Some boxes are being weighed.","A truck is parked inside a garage.","Người bên trái đang cúi xuống chỗ các thùng hàng."],
["diner","There are flowers on the tables.","Some chairs are stacked against a wall.","A picture is being hung on a wall.","Plates are being cleared from a table.","Mỗi bàn có một lọ hoa. Tranh đã treo sẵn, không ai đang treo."]],
p2:`What time should I arrive for the interview?|Ten minutes early would be best.|It went very well, thank you for asking.|In the main office.|"What time" được trả lời bằng cách nói tương đối: sớm mười phút.
Why hasn't the heating been fixed?|The repair person comes tomorrow.|It's fixed to the wall next to the door.|A warm coat.|Lý do chưa sửa: ngày mai thợ mới đến. "fixed to" là gắn vào.
Didn't you order the salad?|No, I asked for the soup.|In alphabetical order.|The kitchen is over there.|Câu hỏi phủ định, trả lời như câu thường: No = không gọi salad.
Could you send me the address?|I'll text it to you now.|That's a very nice dress, too.|It's about five kilometers away.|Lời nhờ được đồng ý gián tiếp. "dress" bẫy âm "address".
Who approved these expenses?|It was the finance director.|They're too expensive.|Last Wednesday.|"Who" cần chức danh hoặc tên. "expensive" bẫy âm "expenses".
How long have you lived in this city?|Since I finished school.|It's about ten kilometers long.|It's a very lively little place.|"How long" hỏi khoảng thời gian, đáp bằng "since".
Do you want to drive, or shall I?|I'm happy to drive.|On the left side.|A long way.|Câu lựa chọn: tôi lái cũng được.
The elevator isn't working again.|I'll take the stairs, then.|He only works on Mondays and Fridays.|It's on the eighth floor.|Câu trần thuật nêu vấn đề, đáp bằng cách giải quyết.
Where can I leave my coat?|There's a closet by the door.|It's quite cold today.|He left an hour ago.|"Where" cần nơi chốn. "left" bẫy với "leave".
Isn't the store open on Sundays?|Only until noon.|I've already opened it.|Some new shoes.|Có mở, nhưng chỉ đến trưa. Từ "Yes" được lược đi.`,
talks:[
{part:3,title:"In danh thiếp",script:[
["Clerk","Hi, welcome to Swift Print. Picking up an order?"],
["Customer","Yes, business cards for Elena Vasquez. I ordered five hundred last Tuesday."],
["Clerk","Here they are. Have a look before you pay."],
["Customer","The color is lovely. Oh, wait. My e-mail address has a letter missing. I'm sure I typed it correctly."],
["Clerk","Let me check your order form. You're right, it's our mistake. We'll print them again for free. They'd be ready tomorrow by noon."],
["Customer","I'm flying to a trade fair tonight. Is there any way to do it sooner?"],
["Clerk","I can do a hundred while you wait, and mail the rest to your office."]],
qs:[["What is wrong with the cards?",["They contain a spelling error","They are the wrong color","There are too few of them","They are too expensive"],"Địa chỉ email bị thiếu một chữ cái."],
["Why is the customer in a hurry?",["She is leaving on a trip","The shop is about to close","She has a meeting at noon","Her office is moving"],"\"I'm flying to a trade fair tonight\"."],
["What does the clerk offer to do?",["Print some of the cards right away","Give back the full price","Deliver the cards to the airport","Design a new card"],"In ngay một trăm tấm, số còn lại gửi về văn phòng."]]},
{part:3,title:"Nước rỉ trong căn hộ",script:[
["Tenant","Mr. Novak? It's Sam from apartment 5B. There's water coming through my kitchen ceiling."],
["Manager","Oh dear. Is it a lot of water?"],
["Tenant","It's only dripping, but I've already filled one bucket since breakfast."],
["Manager","I think I know the reason. The family above you had a new dishwasher put in yesterday. I'll go up and turn off their water."],
["Tenant","Thanks. Will you need to come into my apartment as well? I leave for work at eleven."],
["Manager","Yes, I'd like to take some pictures for the insurance company. I'll be there in ten minutes."]],
qs:[["What problem does the tenant report?",["Water is leaking","A dishwasher is noisy","A door will not open","The heating is off"],"\"There's water coming through my kitchen ceiling\"."],
["What happened yesterday in the apartment above?",["A machine was installed","A pipe was painted","A family moved out","A window was broken"],"\"Had a new dishwasher put in yesterday\": lắp máy rửa bát mới."],
["Why does the manager want to visit the tenant's apartment?",["To take photographs","To collect the rent","To borrow a bucket","To measure the kitchen"],"Chụp ảnh gửi công ty bảo hiểm."]]},
{part:4,title:"Hướng dẫn nghe trong bảo tàng",script:[
["Guide","You are now standing in front of the oldest object in our museum, a wooden fishing boat that is almost two thousand years old. It was discovered in 1988 by two brothers who were digging a well on their farm. Because the boat had been covered with wet mud, the wood was in excellent condition. It took scientists eleven years to dry it slowly so that it would not break. Please do not use a flash when you take pictures here, as bright light can harm the wood. To hear about the tools that were found inside the boat, press the green button."]],
qs:[["Who found the boat?",["Two brothers","A group of scientists","A museum guide","Some fishermen"],"Hai anh em tìm thấy khi đào giếng trong trang trại."],
["What is mentioned about the drying of the boat?",["It took many years","It damaged the wood","It was done on a farm","It was very expensive"],"Mất mười một năm để làm khô từ từ."],
["What are visitors asked not to do?",["Use a camera flash","Touch the green button","Bring in food","Speak loudly"],"\"Please do not use a flash\". Vẫn được chụp ảnh."]]},
{part:4,title:"Giới thiệu khách mời trên đài",script:[
["Host","Welcome back to \"Small Business Hour.\" I'm Neil Barton. My guest today started her company with one sewing machine and a table in her parents' garage. Six years later, Amara Diallo's school bags are sold in more than two hundred shops. What makes them different? Each bag is made from old advertising banners that would otherwise be thrown away. In a moment, Amara will tell us how she found her first customers. Later, she'll answer questions from you, our listeners, so start sending them now through our Web site. But first, a short traffic update."]],
qs:[["What does Ms. Diallo's company make?",["Bags","Banners","Sewing machines","School uniforms"],"\"Amara Diallo's school bags\". Băng rôn quảng cáo là nguyên liệu."],
["What is special about the products?",["They are made from used materials","They are sold only online","They are made by students","They come with a guarantee"],"Làm từ băng rôn cũ đáng lẽ bị bỏ đi."],
["What will listeners hear next?",["A traffic report","An interview","A list of questions","A song"],"\"But first, a short traffic update\": bản tin giao thông trước, phỏng vấn sau."]]}],
p5:`The company has grown ------- since it opened its second factory.|rapidly|rapid|rapidity|more rapid|Từ loại|Bổ nghĩa cho động từ "has grown" cần trạng từ.
Employees ------- work on public holidays receive double pay.|who|whose|which|whom|Mệnh đề quan hệ|Thay cho người và làm chủ ngữ của "work": who.
Please return the signed form ------- Friday at the latest.|by|until|since|within|Liên từ & giới từ|Hạn chót: by + mốc thời gian.
Ms. Bauer is responsible ------- training all new drivers.|for|of|to|with|Liên từ & giới từ|responsible for = chịu trách nhiệm về.
If the package does not arrive tomorrow, we ------- you another one.|will send|sent|would send|have sent|Câu điều kiện|Điều kiện loại 1: If + hiện tại, will + V.
Mr. Haddad has decided to accept the job -------.|offer|offered|offering|to offer|Từ loại|job offer = lời mời làm việc, cụm danh từ.
The new printer is not only faster ------- also cheaper to use.|but|and|or|as|Liên từ & giới từ|Cặp not only ... but also.
Customers can ------- their orders at any time through our app.|track|teach|travel|attend|Từ vựng|track an order = theo dõi đơn hàng.
The road was closed ------- several hours after the storm.|for|since|during|while|Liên từ & giới từ|for + khoảng thời gian.
The number of visitors ------- risen every year since 2019.|has|have|are|having|Hòa hợp chủ vị|"The number of" đi với động từ số ít.`,
p6:{title:"Thư trả lời khiếu nại",text:`Dear Ms. Whitfield,

Thank you for your letter of 9 October. I was sorry to learn that the bed you ordered was delivered without its screws. I understand how [1] this must have been.

A set of screws was sent to you this morning by express mail. [2] If it does not, please call me directly at the number below.

We would also like to return your delivery fee. The money will be [3] to your account within five days.

[4] your patience, we have enclosed a voucher for $25. We hope to serve you again soon.

Sincerely,
Edwin Marsh, Customer Care`,
qs:[["Chỗ trống [1]",["frustrating","frustrated","frustrate","frustration"],"Sự việc \"gây bực mình\" dùng V-ing: frustrating. Người cảm thấy bực thì dùng frustrated.","Từ loại"],
["Chỗ trống [2]",["It should reach you by tomorrow afternoon.","The bed is available in three sizes.","Our store opened in 1995.","Please return the screws to us."],"\"If it does not\" ở câu sau nối với \"It should reach you\".","Chèn câu"],
["Chỗ trống [3]",["credited","crediting","credit","credits"],"will be + V3: được chuyển vào tài khoản.","Bị động"],
["Chỗ trống [4]",["In appreciation of","In spite of","In case of","Instead of"],"In appreciation of = để cảm ơn.","Từ vựng"]]},
p7:[
{title:"Mẩu tin rao vặt",text:`FOR SALE: Upright piano

Made in 1998, dark brown wood, very good condition. It was tuned in January by a professional. The bench is included.

We are moving to a smaller apartment at the end of May, so it must go before then. $450, or make us an offer. The buyer must arrange transportation. We're on the ground floor, so there are no stairs!

You are welcome to come and play it any evening after 6. Text Ruth at 555-0142.`,
qs:[["Why is the piano being sold?",["The owner will have less space","The owner bought a new one","It needs to be repaired","Nobody in the family plays it"],"Gia đình sắp chuyển đến căn hộ nhỏ hơn.","Diễn đạt lại"],
["What is NOT included in the price?",["Delivery","The bench","The piano","A recent tuning"],"\"The buyer must arrange transportation\": người mua tự lo vận chuyển.","Chi tiết NOT"],
["What is indicated about the price?",["It can be discussed","It will rise in May","It must be paid in cash","It was set by a professional"],"\"Or make us an offer\": có thể trả giá.","Suy luận"]]},
{title:"Bài báo về quán ăn trong bệnh viện",text:`Hospital Food That People Want to Eat

GLENWOOD (3 February) — Visitors to Glenwood Hospital have started doing something unusual: they come for lunch even when nobody in the family is sick.

The change began last spring, when the hospital hired chef Paolo Marchetti, who had spent fifteen years in hotel kitchens. He threw out the freezers and began buying vegetables from farms nearby. Meals for patients are now cooked to order, and they can choose from twelve dishes.

"We expected costs to go up," said hospital director Ann Shaw. "In fact, they went down, because patients finish their plates. We used to throw away a third of our food."

Two other hospitals have already sent their cooks to learn from Mr. Marchetti.`,
qs:[["What did Mr. Marchetti do before last spring?",["He cooked in hotels","He owned a farm","He directed a hospital","He taught cooking"],"\"Had spent fifteen years in hotel kitchens\".","Chi tiết"],
["Why have the hospital's food costs fallen?",["Less food is wasted","Portions are smaller","The farms give discounts","Fewer patients eat there"],"Bệnh nhân ăn hết suất, trước kia một phần ba thức ăn bị bỏ.","Diễn đạt lại"],
["What is suggested about the two other hospitals?",["They want to make similar changes","They are owned by Ms. Shaw","They have closed their kitchens","They offered Mr. Marchetti a job"],"Họ cử đầu bếp đến học hỏi.","Suy luận"]]},
{title:"Hai văn bản: chính sách đổi trả và email",text:`HALDEN OUTDOOR: Returns

• Unused items may be returned within 30 days for a full refund.
• After 30 days, we offer store credit only (up to 90 days).
• Boots may be returned after use if they are uncomfortable, but only within 14 days.
• Sale items can be exchanged but not refunded.
• Always include your order number.

———

To: returns@haldenoutdoor.example
From: Priya Nair
Date: 20 September
Subject: Order H-2207

Hello,

On 10 September, I received a pair of hiking boots and a rain jacket. I wore the boots on two short walks, and they hurt my heels badly. I would like to send them back and get my money back.

The jacket is a birthday gift for my brother. I haven't opened it yet. His birthday isn't until 1 November. If it doesn't fit him, what are my choices? Neither item was on sale.

Regards,
Priya Nair`,
qs:[["What must be included with every return?",["An order number","A photograph","The original box","A birthday card"],"\"Always include your order number\".","Chi tiết"],
["What will most likely happen with the boots?",["Ms. Nair will receive a refund","Ms. Nair will receive store credit","They will be repaired","They cannot be returned"],"Đã đi nhưng đau chân và mới mười ngày, trong hạn 14 ngày. (Đối chiếu hai văn bản.)","Đối chiếu"],
["What is suggested about the jacket?",["It has not been used","It is too small","It was sold at a lower price","It arrived late"],"\"I haven't opened it yet\".","Suy luận"],
["What could Ms. Nair get if she returns the jacket in November?",["Store credit","A full refund","Nothing","A pair of boots"],"Từ 10/9 đến tháng 11 là hơn 30 ngày nhưng chưa quá 90 ngày: chỉ được phiếu mua hàng. (Đối chiếu.)","Đối chiếu"],
["In the e-mail, the word \"badly\" is closest in meaning to",["seriously","wrongly","rudely","poorly"],"hurt badly = đau nhiều: seriously.","Từ đồng nghĩa"]]}]},

3:{name:"Đề số 3",lv:"Khó, nhiều câu đáp gián tiếp",
p1:[["busstop","A man is reading under a shelter.","Passengers are boarding a bus.","A bus is being repaired on the road.","A man is wiping off a bench.","Người đàn ông ngồi đọc báo dưới mái che trạm xe."],
["harbor","A lighthouse overlooks the water.","Some boats are being loaded with goods.","People are fishing from a dock.","Passengers are walking along a pier.","Tranh không có người, nên loại ngay các câu nhắc đến người hoặc việc đang được làm."],
["airport","Each of the travelers has a suitcase.","A suitcase is being placed on a scale.","The travelers are sitting in a waiting area.","A worker is cleaning a window.","Ba hành khách, mỗi người một vali."]],
p2:`When will the budget be announced?|We're still waiting for the final numbers.|In the conference room.|It was a small budget.|Đáp gián tiếp: chưa có số cuối nên chưa biết ngày.
Who's leading the workshop this afternoon?|Haven't you seen the e-mail?|It leads to the lobby downstairs.|It takes about two hours in all.|Đáp bằng câu hỏi ngược: thông tin có trong email.
How did the client like the design?|She wants to see one more version.|By express mail.|I'd like that, too.|Ý là khách chưa hoàn toàn hài lòng.
Why don't we share a taxi?|My wife is picking me up.|Because of all the traffic.|That was a fair price for a taxi.|"Why don't we" là lời rủ, không hỏi lý do. Đáp án từ chối gián tiếp.
Haven't the new chairs arrived yet?|They're still at the warehouse.|Please have a seat.|There are six of us in the family.|Chưa đến: vẫn còn ở kho. "have a seat" bẫy chủ đề ghế.
Would you rather present first or last?|Whichever you prefer.|It was a lovely present.|Yes, I would.|Để người kia chọn. "present" ở đáp án sai là món quà.
Where's the nearest place to charge my phone?|You can borrow my cable.|There's no charge for that.|It rang twice.|Không chỉ chỗ mà đề nghị cho mượn dây. "charge" bẫy nghĩa "phí".
We should replace the lobby carpet.|It is looking rather old.|He parked the car near the lobby.|In second place.|Đồng tình với đề xuất. "car" và "place" bẫy âm.
You don't need the projector today, do you?|No, go ahead and take it.|The project is finished at last.|We watched it on a big screen.|Hiểu ý người hỏi muốn mượn máy chiếu. "project" bẫy âm.
What's the quickest way to reach Ms. Ortega?|She usually answers her cell.|It's out of my reach.|A quick lunch.|"reach" ở đây là liên lạc với ai.`,
talks:[
{part:3,title:"Ba người chuẩn bị gian hàng",script:[
["Yvonne","The trade show opens in three days, and we still have no one who can explain the new camera in Portuguese."],
["Derek","What about Paulo from the Lisbon office? He helped us two years ago."],
["Yvonne","I called him. He'll be on his honeymoon."],
["Stella","My neighbor teaches Portuguese at the college. She doesn't know anything about cameras, though."],
["Derek","We've got three days. How hard can it be? I could teach her the main points tomorrow."],
["Yvonne","Fine, but let's have a printed guide as well, just in case. Stella, could you ask her tonight?"]],
qs:[["What problem are the speakers discussing?",["They need someone who speaks a certain language","A camera has stopped working","A trade show has been moved","Their office in Lisbon has closed"],"Cần người giới thiệu máy ảnh bằng tiếng Bồ Đào Nha."],
["Why is Paulo unavailable?",["He recently got married","He is teaching a class","He has left the company","He is ill"],"\"On his honeymoon\": đang đi tuần trăng mật."],
["What does Derek imply when he says, \"How hard can it be?\"",["He thinks there is enough time to train someone","He wants to know the price of a course","He believes the camera is too simple","He is worried about the event"],"Derek cho rằng dạy các ý chính trong ba ngày là làm được."]]},
{part:3,title:"Thương lượng với nhà cung cấp",script:[
["Buyer","Thanks for coming in, Ms. Falk. We're happy with your flour, but another supplier has offered us a price that's eight percent lower."],
["Supplier","I see. Do they also deliver before five in the morning?"],
["Buyer","That's the thing. They don't, and our bakers start at four thirty."],
["Supplier","I can't match eight percent. But if you signed for two years instead of one, I could take off five."],
["Buyer","Five would help. I'd have to run it by my partner, though. She handles the contracts."],
["Supplier","Of course. The offer stands until the end of the month. I'll put it in writing for her."]],
qs:[["What kind of business does the buyer most likely run?",["A bakery","A delivery company","A law firm","A farm"],"Mua bột mì, thợ bánh bắt đầu lúc bốn rưỡi sáng."],
["What does the supplier ask for in return for a discount?",["A longer contract","Faster payment","A larger order","Later deliveries"],"Ký hai năm thay vì một năm thì được giảm năm phần trăm."],
["What does the buyer need to do?",["Consult a colleague","Visit another supplier","Change the bakers' hours","Write a new offer"],"\"Run it by my partner\" = hỏi ý kiến người cùng làm chủ. Người viết đề nghị là nhà cung cấp."]]},
{part:4,title:"Báo cáo kết quả quý",script:[
["Manager","Let's look at the third quarter. Overall, sales rose four percent, which sounds fine until you see where the growth came from. Online orders went up by nearly a fifth, while our shops actually sold less than last year. The exception was the Porter Street shop. They started letting customers try products at a table by the entrance, and people stayed longer and bought more. I've asked their manager, Colette, to join us next week and walk us through it. Before then, I'd like each of you to visit Porter Street. Go as a customer, and write down three things we could copy."]],
qs:[["What does the speaker say about most of the shops?",["Their sales fell","They will be closed","Their staff are too few","They opened recently"],"\"Our shops actually sold less than last year\". Tăng trưởng đến từ đơn hàng trên mạng."],
["What did the Porter Street shop do?",["It let people test products","It lowered its prices","It moved its entrance","It started an online store"],"Cho khách dùng thử sản phẩm ở bàn gần cửa."],
["What are the listeners asked to do before next week?",["Visit a store and take notes","Write a sales report","Interview Colette","Buy three products"],"Đến Porter Street như khách hàng và ghi lại ba điều có thể học theo."]]},
{part:4,title:"Hướng dẫn an toàn cho khách thăm công trường",script:[
["Engineer","Before we go up to the roof garden, a few words about safety. The building is almost finished, but the elevator hasn't passed its inspection yet, so I'm afraid it's nine floors on foot. If that's a problem for anyone, my colleague Ines has a video of the garden in the office downstairs. Helmets stay on until we're back at the gate. I know they're not flattering. On the seventh floor, the painters are at work, so keep to the left, or you'll take some of our blue home with you. Any photographs are for private use only, since the owners haven't announced the opening date."]],
qs:[["Why will the visitors use the stairs?",["The elevator has not been approved","The elevator is full of paint","The stairs are quicker","The building has only two floors"],"Thang máy chưa qua kiểm định."],
["What can some visitors do downstairs?",["Watch a video","Buy a helmet","Meet the owners","Look at a painting"],"Ai không leo được chín tầng thì xem video vườn cùng Ines."],
["Why does the speaker mention \"our blue\"?",["To warn about wet paint","To describe the garden","To praise the painters","To explain a uniform"],"Đi sát bên trái kẻo quệt sơn xanh vào người: cảnh báo sơn còn ướt."]]}],
p5:`Had the shipment arrived on time, we ------- the display before the opening.|could have finished|can finish|will have finished|finished|Câu điều kiện|Đảo ngữ loại 3: Had + S + V3, could have + V3.
The proposal was rejected on the ------- that it was too costly.|grounds|causes|terms|points|Từ vựng|on the grounds that = với lý do là.
Not until the audit was finished ------- the mistake.|did anyone notice|anyone noticed|anyone did notice|noticed anyone|Phủ định|"Not until" đứng đầu câu thì vế chính đảo trợ động từ.
Mr. Sato's instructions were ------- clear that no one had any questions.|so|such|too|very|Liên từ & giới từ|so + tính từ + that.
The city plans to offer tax cuts to firms ------- in renewable energy.|investing|invested|invest|investment|Mệnh đề quan hệ|Rút gọn "firms that invest": dùng V-ing vì chủ động.
All ------- expenses must be approved by a supervisor in advance.|travel-related|travel-relating|travels-related|travel-relation|Từ loại|Tính từ ghép: danh từ + V3, travel-related = liên quan đến đi lại.
The new regulations will ------- effect at the beginning of the year.|take|make|do|get|Từ vựng|take effect = có hiệu lực.
------- experienced the applicant may be, everyone must complete the safety course.|However|Whatever|Although|Whenever|Liên từ & giới từ|However + tính từ = dù ... đến đâu.
The board recommended that the plant ------- closed until repairs are complete.|be|is|was|being|Động từ nguyên mẫu & V-ing|recommend that + S + động từ nguyên mẫu.
Of the four designs submitted, Ms. Quinn's was ------- the most practical.|by far|far away|so far|as far as|So sánh|by far nhấn mạnh so sánh nhất.`,
p6:{title:"Thông báo sáp nhập",text:`To: All staff
From: Margit Sorensen, Chief Executive
Subject: Joining forces with Tidewell

As many of you have read in the press, we have agreed to merge with Tidewell Shipping. I would like to explain what this [1] for you.

First, no jobs will be lost. The two companies operate in different regions, and there is very little [2] between our teams. Second, our name will not change. [3]

Over the next three months, a small group from both companies will study how we can work together. If you would like to share an idea with them, write to me directly. Every message will be read, [4] short.

I look forward to the journey ahead.`,
qs:[["Chỗ trống [1]",["means","meaning","mean","is meant"],"Chủ ngữ \"this\" số ít, hiện tại đơn: means.","Hòa hợp chủ vị"],
["Chỗ trống [2]",["overlap","oversight","overtime","overview"],"Hai công ty hoạt động ở vùng khác nhau nên ít chỗ trùng lặp: overlap.","Từ vựng"],
["Chỗ trống [3]",["Tidewell will become a division under our brand.","Shipping costs rose sharply last winter.","The press conference lasted an hour.","Several names were painted on the ships."],"Câu trước nói tên công ty không đổi, câu chèn giải thích Tidewell sẽ nằm dưới thương hiệu nào.","Chèn câu"],
["Chỗ trống [4]",["however","whatever","moreover","otherwise"],"however short = dù ngắn đến đâu.","Liên từ & giới từ"]]},
p7:[
{title:"Trao đổi trực tuyến về hợp đồng thuê",text:`Lorna Beck (10:31 A.M.)  Anton, the owner of the Mill Road building just wrote. He'll hold the space for us until Friday.
Anton Ruiz (10:33 A.M.)  That's tight. Did he say anything about the loading door?
Lorna Beck (10:34 A.M.)  He'll widen it, but only if we sign for five years.
Anton Ruiz (10:36 A.M.)  Our vans can't get through it as it is.
Lorna Beck (10:37 A.M.)  So we don't have much of a choice.
Anton Ruiz (10:39 A.M.)  We could look at the Dock Street place again. The rent was higher, but it's ready to use.
Lorna Beck (10:41 A.M.)  It was taken last week, I'm afraid.
Anton Ruiz (10:42 A.M.)  Then let's get the lawyer to read the Mill Road lease today.`,
qs:[["What is the problem with the Mill Road building?",["Its entrance is too narrow for some vehicles","Its rent has been raised","It has already been rented","It is far from Dock Street"],"Xe tải nhỏ không qua được cửa bốc hàng nếu chưa nới rộng.","Suy luận"],
["At 10:37 A.M., what does Ms. Beck most likely mean when she writes, \"So we don't have much of a choice\"?",["They will have to accept a five-year lease","They should buy smaller vans","They need to choose a new lawyer","They must reply to the owner by phone"],"Chủ nhà chỉ nới cửa nếu ký năm năm, mà cửa hiện tại không dùng được.","Hàm ý"],
["What will most likely happen next?",["A document will be reviewed","A building will be visited","A door will be measured","A van will be sold"],"\"Get the lawyer to read the Mill Road lease today\".","Diễn đạt lại"]]},
{title:"Bài viết về họp đứng",text:`Standing Up for Shorter Meetings

When software firm Quillon removed every chair from its meeting rooms, employees laughed. A year later, the average meeting there has dropped from fifty minutes to nineteen. —[1]—

Chief operating officer Hal Brandt admits that the idea was not popular at first. —[2]— "People told me their feet hurt," he says. "I told them that was the point."

Not everyone is convinced. Professor Mina Osei, who studies office behavior, warns that short meetings are not always good ones. In her research, teams that stood made decisions faster but were less likely to question a poor idea. —[3]— She suggests keeping chairs for discussions where the answer is not yet clear.

Quillon seems to have listened. —[4]— It is called the Slow Room, and it must be booked a week in advance.`,
qs:[["What is indicated about meetings at Quillon?",["They have become much shorter","They are held outdoors","They take place once a week","They were canceled for a year"],"Từ trung bình 50 phút xuống còn 19 phút.","Chi tiết"],
["What does Professor Osei suggest about teams that stand?",["They may accept bad ideas too easily","They dislike making decisions","They need more breaks","They work better with a leader"],"\"Less likely to question a poor idea\": ít khi phản biện ý tưởng dở.","Diễn đạt lại"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Last month, it put twelve comfortable chairs back into one of its rooms.\"",["[4]","[1]","[2]","[3]"],"\"It\" là Quillon, và câu sau \"It is called the Slow Room\" nói tiếp về căn phòng vừa nhắc.","Chèn câu"]]},
{title:"Ba văn bản: thông báo, lịch và email",text:`REGIONAL ENGINEERS' CONFERENCE: Notice to speakers
Speakers receive free admission on the day of their talk. Those who speak on both days also receive one free night at the Arden Hotel. Slides must reach us by 2 October. Talks may not exceed 40 minutes.

———

PROGRAM (draft)
Thursday, 12 October
10:00   Bridges in Cold Climates          Ivar Holm
11:00   Quieter Roads                      Celeste Moreau
Friday, 13 October
10:00   Teaching Young Engineers           Ivar Holm
11:00   Drones for Building Inspection     Tobias Lang

———

To: Conference Office
From: Celeste Moreau
Date: 28 September

Thank you for the draft program. Unfortunately, I have to be in court as an expert witness on the 12th. Mr. Lang has kindly agreed to change places with me, so could you switch our talks? My slides are attached. They are the same ones I used in Oslo, where I spoke for an hour, so I am still cutting them down. You will have the final version before your deadline.`,
qs:[["Who will receive a free night at a hotel?",["Mr. Holm","Ms. Moreau","Mr. Lang","All of the speakers"],"Chỉ Ivar Holm có bài nói cả hai ngày. (Đối chiếu văn bản 1 và 2.)","Đối chiếu"],
["Why does Ms. Moreau ask for a change?",["She has another obligation","She has not finished her research","She will be in Oslo","She prefers a later hour"],"Cô phải ra tòa làm nhân chứng chuyên môn ngày 12.","Diễn đạt lại"],
["When will Mr. Lang most likely give his talk?",["On Thursday at 11:00","On Friday at 11:00","On Thursday at 10:00","On Friday at 10:00"],"Đổi chỗ với cô Moreau, nên ông nói lúc 11 giờ thứ Năm. (Đối chiếu văn bản 2 và 3.)","Đối chiếu"],
["Why must Ms. Moreau shorten her presentation?",["There is a 40-minute limit","The audience will be small","Mr. Lang needs more time","Her slides were lost"],"Ở Oslo cô nói một tiếng, còn ở đây không quá 40 phút. (Đối chiếu văn bản 1 và 3.)","Đối chiếu"],
["By when will Ms. Moreau send her final slides?",["2 October","28 September","12 October","13 October"],"Trước hạn nộp của ban tổ chức là 2/10.","Đối chiếu"]]}]}
};
function buildExam(k){
  const x=EXAMS[k];x.ids=[];
  const add=(part,o)=>{const u={...o,id:`x${k}${x.sfx||""}-${x.ids.length+1}`,part,ex:+k};UNITS.push(u);prep(u);x.ids.push(u.id)};
  const q4=t=>t.map(q=>({q:q[0],o:q[1],e:q[2],tag:q[3]}));
  x.p1.forEach(a=>add(1,{scene:a[0],qs:[{q:"Chọn câu tả đúng bức tranh",o:a.slice(1,5),e:a[5],tag:"Tả tranh"}]}));
  rowsOf(x.p2).forEach(a=>add(2,{ask:a[0],qs:[{q:"Chọn câu đáp phù hợp nhất",o:a.slice(1,4),e:a[4],tag:"Hỏi đáp"}]}));
  x.talks.forEach(t=>add(t.part,{title:t.title,script:t.script,qs:q4(t.qs.map(q=>[...q,t.part==3?"Hội thoại":"Bài nói"]))}));
  rowsOf(x.p5).forEach(a=>add(5,{qs:[{q:a[0],o:a.slice(1,5),e:a[6],tag:a[5]}]}));
  add(6,{title:x.p6.title,text:x.p6.text,qs:q4(x.p6.qs)});
  x.p7.forEach(t=>add(7,{title:t.title,text:t.text,qs:q4(t.qs.map(q=>[q[0],q[1],q[2],"Đọc: "+q[3].toLowerCase().replace("not","NOT")]))}));
}
for(const k in EXAMS)buildExam(k);
