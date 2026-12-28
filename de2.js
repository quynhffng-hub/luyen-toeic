/* ---------- Đề thi thử số 4, 5, 6: cùng cấu trúc với de.js, đều tự viết. Đáp án đúng luôn viết đầu tiên ---------- */
Object.assign(EXAMS,{
4:{name:"Đề số 4",lv:"Dễ, ngang Đề số 1",
p1:[["kitchen","Some pans are hanging on a wall.","A man is washing some vegetables.","A window is being opened.","A man is setting a table.","Ba chiếc chảo treo trên tường. Người đầu bếp đang khuấy nồi, không rửa rau."],
["garden","A woman is kneeling on the grass.","A man is climbing a tree.","They are sitting in front of a house.","Some flowers are being put in a vase.","Người phụ nữ quỳ trên cỏ để trồng cây. \"kneel\" = quỳ gối."],
["music","Some people are sitting on the ground.","Some people are dancing near a stage.","A man is playing the piano.","Chairs are being arranged in rows.","Ba khán giả ngồi trên cỏ. Nhạc cụ trong tranh là đàn guitar, không phải piano."]],
p2:`Whose bag is this?|I think it's Karen's.|It's very heavy.|In a paper bag.|"Whose" hỏi của ai, cần tên người có 's.
What color did you paint the kitchen?|Light yellow.|Next weekend.|It's a small kitchen.|"What color" hỏi màu sắc.
When is your dentist appointment?|Tomorrow at four.|On Hill Street.|He's a good dentist.|"When" hỏi thời gian.
Do you have a pen I could borrow?|Here you are.|I wrote it yesterday.|No, it's open.|Đưa đồ cho người khác: "Here you are". "open" bẫy âm "pen".
How do you usually get to work?|By bus.|Around eight o'clock.|I like my job.|"How ... get to" hỏi phương tiện.
Who is that man by the elevator?|That's our new accountant.|On the second floor.|He's leaving soon.|"Who" hỏi người đó là ai: chức danh.
Can I bring you anything else?|Just the check, please.|She brought her sister.|Nowhere else.|Câu của người phục vụ. "the check" = hóa đơn.
Did you lock the back door?|Yes, a few minutes ago.|My back hurts.|It's nine o'clock.|"lock" và "o'clock" nghe gần giống, "back" có hai nghĩa.
Is the lunch meeting today or tomorrow?|It's tomorrow.|Yes, it is.|I had some rice.|Câu lựa chọn không trả lời Yes/No.
Why don't we take a short walk?|That sounds nice.|Because it's short.|He works downtown.|"Why don't we" là lời rủ. "work" bẫy âm "walk".`,
talks:[
{part:3,title:"Mua vé xem phim",script:[
["Clerk","Hello. Which film would you like to see?"],
["Customer","Two tickets for \"The Long River\" at seven fifteen, please."],
["Clerk","I'm sorry, that one is full. There are still seats at nine thirty, or you could see it tomorrow."],
["Customer","Nine thirty is too late. My son has school in the morning. Tomorrow at seven fifteen, then."],
["Clerk","All right. If your son is under twelve, his ticket is half price."],
["Customer","He's ten. That's good to know. Can I pay by card?"]],
qs:[["What is the problem?",["A show is sold out","A machine is broken","A film is too long","A ticket was lost"],"\"That one is full\": suất 7:15 tối nay hết chỗ."],
["Why does the customer not want the later show?",["A child must get up early","The seats are too expensive","The last bus leaves at nine","The customer has to work"],"\"My son has school in the morning\"."],
["What does the clerk say about children's tickets?",["They cost less","They are free","They must be bought online","They are only for afternoon shows"],"\"His ticket is half price\": nửa giá cho trẻ dưới mười hai tuổi."]]},
{part:3,title:"Ngày đầu đi làm",script:[
["Paul","Hi, you must be Sofia. I'm Paul. I'll show you around this morning."],
["Sofia","Nice to meet you, Paul. Should I leave my things here?"],
["Paul","Yes, this is your desk. Your computer will come this afternoon, so let's start with the building."],
["Sofia","Great. Is there somewhere to keep my lunch cold?"],
["Paul","There's a refrigerator in the kitchen, just down the hall. Write your name on your box, or somebody might eat it!"],
["Sofia","Thanks for the advice!"]],
qs:[["What is Paul doing?",["Helping a new employee","Interviewing Sofia for a job","Repairing a computer","Cooking lunch"],"Paul đưa Sofia đi xem nơi làm việc trong ngày đầu."],
["What will arrive in the afternoon?",["A computer","A desk","A refrigerator","A box of files"],"\"Your computer will come this afternoon\"."],
["What does Paul tell Sofia to do?",["Put her name on her lunch","Eat in the hall","Clean the kitchen","Come back after lunch"],"\"Write your name on your box\"."]]},
{part:4,title:"Thông báo của hồ bơi công viên nước",script:[
["Announcer","Good morning, and welcome to Splash Park! The water is warm today, and the sun is out, so please remember your sun cream. The big slide will open at eleven, not ten, because we are cleaning it now. Children under eight must be with an adult at all times. If you get hungry, the snack bar near the entrance sells pizza, fruit, and ice cream. Have a wonderful day!"]],
qs:[["What does the speaker say about the big slide?",["It will open later than usual","It is closed all day","It is only for adults","It is near the entrance"],"Mở lúc mười một giờ thay vì mười giờ vì đang được dọn."],
["Who must stay with an adult?",["Children under eight","Children under eleven","All visitors on the slide","People who cannot swim"],"\"Children under eight must be with an adult\". Mười một là giờ mở cầu trượt."],
["What can people buy near the entrance?",["Food","Sun cream","Swimsuits","Towels"],"Quầy ăn nhẹ bán pizza, trái cây và kem."]]},
{part:4,title:"Tin nhắn thoại từ tiệm giặt là",script:[
["Caller","Hello, this is a message for Mr. Dale. This is Nina from Quick Clean on Pine Street. Your two shirts are ready, but we need one more day for the jacket. There's a coffee stain on the sleeve, and we have to wash it a second time. You can pick up everything together tomorrow after three. We're open until seven. The total is eighteen dollars. Thank you!"]],
qs:[["What kind of business is Nina calling from?",["A laundry service","A coffee shop","A clothing store","A repair shop"],"Giặt áo sơ mi và áo khoác. \"coffee\" chỉ là vết bẩn."],
["Why is the jacket not ready?",["It has to be cleaned again","It is missing a button","It was sent to another shop","The owner has not paid"],"Có vết cà phê trên tay áo nên phải giặt lần hai."],
["When can Mr. Dale collect all of his clothes?",["Tomorrow after three","Today at seven","Tomorrow morning","In two days"],"\"Pick up everything together tomorrow after three\". Bảy giờ là giờ đóng cửa."]]}],
p5:`Ms. Park ------- the report every Monday morning.|writes|write|writing|to write|Thì|"every Monday" là thói quen, chủ ngữ số ít nên thêm -s.
The new café is ------- the bank and the post office.|between|among|during|above|Liên từ & giới từ|between A and B = ở giữa A và B.
Our customers like the ------- service at this hotel.|excellent|excellently|excellence|excel|Từ loại|Trước danh từ "service" cần tính từ.
Please call me ------- you arrive at the station.|when|what|who|which|Liên từ & giới từ|when + mệnh đề: khi bạn đến ga.
There are not ------- chairs in the meeting room.|enough|much|every|a little|Từ hạn định|enough đi với danh từ đếm được số nhiều. much và a little đi với không đếm được.
Mr. Ali is the ------- employee in our department.|youngest|younger|young|more young|So sánh|"the ... in our department" cần so sánh nhất.
The windows ------- yesterday by a professional company.|were cleaned|cleaned|are cleaned|cleaning|Bị động|"yesterday" và "by": quá khứ bị động.
Many people enjoy ------- lunch outside in the summer.|eating|eat|to eating|eaten|Động từ nguyên mẫu & V-ing|enjoy + V-ing.
The museum does not charge an entrance -------.|fee|tax|bill|debt|Từ vựng|entrance fee = phí vào cửa.
Mr. and Mrs. Grant built the house by -------.|themselves|himself|them|their|Đại từ|Chủ ngữ là hai người: by themselves = tự họ.`,
p6:{title:"Thông báo ở thư viện",text:`Dear Readers,

The Elm Street Library will have new opening hours from 2 September. We will be open [1] 9 A.M. to 8 P.M. on weekdays and until 5 P.M. on Saturdays.

We are also starting a story hour for young children. [2] A different librarian will read each week, and no booking is needed.

Finally, please remember to return your books on time. If you need a book for longer, you can [3] the loan on our Web site. It is quick and [4].

The Library Team`,
qs:[["Chỗ trống [1]",["from","at","since","on"],"from ... to ... = từ ... đến ....","Liên từ & giới từ"],
["Chỗ trống [2]",["It will take place every Wednesday at 10 A.M.","The library was painted last summer.","Adults may borrow up to ten books.","The parking area is behind the building."],"\"It\" là story hour, câu sau nói mỗi tuần một người đọc.","Chèn câu"],
["Chỗ trống [3]",["extend","expand","explain","expect"],"extend the loan = gia hạn mượn sách.","Từ vựng"],
["Chỗ trống [4]",["easy","easily","ease","easier than"],"\"quick and ...\" sau \"is\" cần tính từ song song.","Từ loại"]]},
p7:[
{title:"Tin nhắn điện thoại",text:`Maya (5:12 P.M.)  I'm at the supermarket. Do we need milk?
Jon (5:13 P.M.)  Yes, and eggs, please. I'm making a cake for Grandma tonight.
Maya (5:14 P.M.)  Sure. Do you have enough sugar?
Jon (5:15 P.M.)  Plenty. But could you get some candles? I can't find ours.
Maya (5:16 P.M.)  No problem. Home in half an hour.`,
qs:[["Why does Jon need eggs?",["To bake a cake","To make breakfast","To give to a neighbor","To replace broken ones"],"\"I'm making a cake for Grandma tonight\".","Chi tiết"],
["At 5:15 P.M., what does Jon mean when he writes, \"Plenty\"?",["There is a lot of sugar at home","He wants a large cake","Maya should buy more sugar","He has invited many people"],"Trả lời câu \"Do you have enough sugar?\": có nhiều đường rồi.","Hàm ý"]]},
{title:"Quảng cáo căn hộ cho thuê",text:`FOR RENT: Sunny two-bedroom apartment

• Third floor, with elevator
• Large kitchen with a new oven and refrigerator
• Five minutes on foot from Central Station
• Small balcony with a view of the park

Rent: $900 a month. Water is included, but electricity is not. Available from 1 August. Sorry, no pets.

To see the apartment, call Mr. Wood on 555-0118 after 5 P.M. on weekdays or at any time on weekends.`,
qs:[["What is indicated about the apartment?",["It is close to public transportation","It is on the ground floor","It has three bedrooms","It has a private garden"],"Đi bộ năm phút tới ga Central.","Diễn đạt lại"],
["What must the renter pay in addition to the rent?",["Electricity","Water","A cleaning fee","Parking"],"\"Water is included, but electricity is not\".","Chi tiết"],
["Who would NOT be able to rent the apartment?",["A person with a dog","A family with one child","A person without a car","A student"],"\"Sorry, no pets\".","Chi tiết NOT"],
["When can people call Mr. Wood on Tuesday?",["At 6 P.M.","At 9 A.M.","At noon","At 3 P.M."],"Thứ Ba là ngày thường, chỉ gọi được sau 5 giờ chiều.","Suy luận"]]},
{title:"Hai văn bản: lịch xe buýt và email",text:`CITY TOUR BUS

Red Line     Old Town and Castle           1 hour       $12
Blue Line    River and Harbor              2 hours      $18
Green Line   Museums and Art Gallery       3 hours      $20

Buses leave from City Hall at 10 A.M. and 2 P.M. every day.
Children under six ride free.

———

To: Lucy
From: Hannah
Subject: Saturday

Hi Lucy,

I'm so happy that you and little Max are visiting on Saturday! My dance class finishes at noon, so let's meet for lunch at 12:30 and then take a tour bus. I know you love boats, so I chose the one that goes along the water. Max is only four, so he doesn't need a ticket.

After the tour, I have to go straight home, because my parents are coming for dinner at six.

See you soon,
Hannah`,
qs:[["Where do the buses leave from?",["City Hall","The castle","The harbor","The train station"],"\"Buses leave from City Hall\".","Chi tiết"],
["Which tour did Hannah choose?",["The Blue Line","The Red Line","The Green Line","A boat tour"],"\"The one that goes along the water\": tuyến River and Harbor. (Đối chiếu hai văn bản.)","Đối chiếu"],
["What time will Hannah and Lucy most likely take the bus?",["At 2 P.M.","At 10 A.M.","At 12:30 P.M.","At 6 P.M."],"Ăn trưa lúc 12:30 nên đi chuyến 2 giờ chiều. (Đối chiếu.)","Đối chiếu"],
["How much will the two women pay in total for the tour?",["$36","$18","$54","$24"],"Hai vé người lớn 18 đô, Max bốn tuổi đi miễn phí: 36 đô. (Đối chiếu.)","Đối chiếu"],
["Why does Hannah have to go home after the tour?",["Her parents are visiting","She has a class","Max will be tired","Her train leaves at six"],"\"My parents are coming for dinner at six\".","Chi tiết"]]}]},

5:{name:"Đề số 5",lv:"Mức vừa, ngang Đề số 2",
p1:[["market","There are some items in a shopping cart.","A man is putting boxes on a shelf.","A woman is paying for her groceries.","Some fruit is being weighed.","Xe đẩy có vài món hàng. Người đàn ông cầm trái cây, không xếp hộp lên kệ."],
["shake","One of the people is holding a folder.","They are seated on a sofa.","A man is signing a document.","A plant is being moved to a corner.","Người phụ nữ phía sau cầm bìa hồ sơ màu vàng. Ghế sofa không có ai ngồi."],
["artist","A cat is resting on a stool.","A woman is washing some brushes.","A picture is being taken off a wall.","Paint is being poured into a bucket.","Con mèo nằm ngủ trên ghế đẩu bên phải."]],
p2:`Where should I put these boxes?|Just leave them by the door.|About ten kilos each.|He's waiting in the next room.|"Where" hỏi chỗ đặt đồ. "leave" ở đây là để lại.
Has the mail arrived yet?|I haven't checked.|He's a tall man.|By airplane.|Đáp gián tiếp: chưa kiểm tra. "male" và "mail" đồng âm.
What did you think of the training session?|It was longer than I expected.|The train leaves from platform five.|No, I thought so.|"training" bẫy chủ đề tàu hỏa (train).
Who should I give this form to?|Leave it with the receptionist.|It's a formal event.|For about a month.|"Who" được đáp bằng câu mệnh lệnh có chức danh. "formal" bẫy âm "form".
How often does the filter need changing?|Every six months or so.|It's near the sink.|I don't have any change.|"How often" hỏi tần suất. "change" bẫy nghĩa tiền lẻ.
Aren't you coming to the concert tonight?|I have to work late.|It was wonderful, thanks.|He bought a new guitar.|Từ chối gián tiếp bằng lý do. "It was" sai thì vì buổi diễn chưa xảy ra.
Would you mind closing the blinds?|Not at all.|I've changed my mind.|The shop closes at six.|"Would you mind" đồng ý bằng "Not at all". "mind" và "close" là bẫy lặp từ.
Which flight are you taking to Denver?|The one at noon.|It takes three hours.|With my supervisor.|"Which" chỉ một chuyến cụ thể: The one ....
This coffee tastes a little strange.|Maybe the milk is old.|Two sugars for me, please.|He's a stranger around here.|Câu trần thuật nêu vấn đề, đáp bằng phỏng đoán nguyên nhân.
You've finished the sales report, haven't you?|I'm adding the last chart now.|They're on sale this week.|A radio reporter.|Đáp gián tiếp: sắp xong. "sale" và "reporter" bẫy âm.`,
talks:[
{part:3,title:"Chọn quán cho buổi họp khách",script:[
["Ruben","Grace, where should we take the clients from Osaka on Thursday night?"],
["Grace","I'd suggest Lantern House. The food's great, and it has private rooms."],
["Ruben","I called them. The private rooms are taken until next week."],
["Grace","Hmm. What about the rooftop place at the Regent Hotel? Two of the clients are staying there anyway."],
["Ruben","It's supposed to rain, though."],
["Grace","They've got a glass roof now. I was there last month in a storm, and we didn't even notice."],
["Ruben","Perfect. I'll reserve a table for eight."]],
qs:[["What are the speakers trying to do?",["Choose a place for a dinner","Book a hotel room","Plan a trip to Osaka","Prepare a presentation"],"Chọn nơi mời khách ăn tối thứ Năm."],
["Why can they not use Lantern House?",["Its private rooms are booked","It is too far from the hotel","It is closed on Thursdays","The food is too expensive"],"\"The private rooms are taken until next week\"."],
["Why does Grace mention a storm?",["To show that a place is protected from rain","To explain why she was late","To suggest changing the date","To complain about a restaurant"],"Quán trên sân thượng có mái kính nên mưa cũng không sao."]]},
{part:3,title:"Đăng ký khóa bơi",script:[
["Instructor","Eastgate Pool, Dennis speaking."],
["Parent","Hello. I'd like to sign up my daughter for swimming lessons. She's seven."],
["Instructor","Has she had lessons before?"],
["Parent","Yes, in our old town, for about six months. She can swim twenty meters, but she's nervous in deep water."],
["Instructor","Then I'd put her in Level Two. Before we decide, though, one of our teachers would like to watch her swim for ten minutes. Could you come by on Saturday?"],
["Parent","Saturday's fine. Is there anything we should bring?"],
["Instructor","Just a swim cap. Everyone has to wear one, but we sell them here if you don't have one."]],
qs:[["Why is the parent calling?",["To arrange lessons for a child","To apply for a teaching job","To ask about opening hours","To report a lost swim cap"],"Đăng ký lớp bơi cho con gái."],
["What will most likely happen on Saturday?",["A teacher will check the girl's skills","The girl will join a competition","The family will move house","The pool will be closed"],"Giáo viên xem cô bé bơi mười phút rồi mới xếp lớp."],
["What is said about swim caps?",["They are required","They are free","They are only for beginners","They are sold online"],"\"Everyone has to wear one\": bắt buộc. Có bán tại hồ, không miễn phí."]]},
{part:4,title:"Podcast về tiết kiệm thời gian",script:[
["Host","Hello and welcome to \"Better Mornings.\" Last week, many of you wrote to say that you never have time for breakfast. So I tried an experiment. For ten days, I put everything I needed on the table the night before: bowl, spoon, fruit, even the coffee cup. It took me two minutes in the evening, and it saved me almost fifteen in the morning. Try it this week and tell me how it goes. Next time, I'll be talking with a sleep doctor about why we press that snooze button. But now, a word from our sponsor."]],
qs:[["What problem did listeners write about?",["Having no time for breakfast","Sleeping badly","Drinking too much coffee","Arriving late for work"],"\"You never have time for breakfast\"."],
["What did the speaker do for ten days?",["Prepared things in the evening","Woke up fifteen minutes earlier","Skipped a meal","Visited a doctor"],"Bày sẵn bát, thìa, trái cây, cốc từ tối hôm trước."],
["What will be the topic of the next program?",["A sleeping habit","Healthy recipes","Saving money","Evening exercise"],"Nói chuyện với bác sĩ giấc ngủ về việc bấm nút báo thức lại."]]},
{part:4,title:"Phát biểu nhận giải",script:[
["Winner","Thank you so much. When I opened Harbor Bikes eight years ago, I had one tool box and no customers. My first repair was for a neighbor, who paid me in apple pie! Tonight, you've named us Small Business of the Year, and I can hardly believe it. This award really belongs to my team. When the flood closed our street in March, they carried two hundred bicycles up the stairs by hand. We'll celebrate properly on Sunday. Come by the shop between ten and two, and we'll check your brakes for free."]],
qs:[["What was the speaker's first payment?",["Some food","A tool box","A bicycle","An award"],"\"Paid me in apple pie\": trả bằng bánh táo."],
["What did the employees do in March?",["They saved the bicycles from water","They repaired two hundred bicycles","They opened a second shop","They cleaned the street"],"Khi có lũ, họ khiêng hai trăm chiếc xe lên cầu thang."],
["What is being offered on Sunday?",["A free safety check","A cooking class","A discount on new bikes","A neighborhood race"],"\"We'll check your brakes for free\"."]]}],
p5:`The training manual was ------- updated to include the new safety rules.|recently|recent|recency|more recent|Từ loại|Giữa "was" và V3 "updated" cần trạng từ.
Ms. Lowe asked her assistant ------- a taxi for the guests.|to call|calling|called|calls|Động từ nguyên mẫu & V-ing|ask someone to do something.
Neither the manager ------- her deputy was available for comment.|nor|or|and|but|Liên từ & giới từ|Cặp neither ... nor.
The factory has been operating at full ------- since June.|capacity|ability|quality|property|Từ vựng|at full capacity = hết công suất.
Only passengers ------- boarding passes have been checked may enter this area.|whose|who|which|whom|Mệnh đề quan hệ|"boarding passes" là của hành khách: whose.
We would hire more staff if we ------- a larger office.|had|have|will have|had had|Câu điều kiện|Loại 2, giả định trái với hiện tại: If + quá khứ đơn.
The seminar was ------- informative that many people stayed to ask questions.|so|such|very|too|Liên từ & giới từ|so + tính từ + that.
Each of the rooms ------- a private balcony.|has|have|are having|having|Hòa hợp chủ vị|"Each of" + danh từ số nhiều, động từ số ít.
The company will ------- all travel costs for invited speakers.|cover|carry|catch|collect|Từ vựng|cover the costs = chi trả chi phí.
By the time the guests arrived, the staff ------- all the tables.|had set|have set|will set|sets|Thì|Việc xảy ra trước một mốc quá khứ: had + V3.`,
p6:{title:"Email xác nhận chuyến tham quan",text:`Dear Mr. Okoro,

Thank you for booking a group visit to Larkfield Farm. We look forward to [1] your students on 14 May.

The tour will begin at 10 A.M. and take about two hours. Because parts of the farm are muddy, we recommend that everyone [2] waterproof shoes.

After the tour, students can taste our homemade cheese. [3] If any of your students have food allergies, please let us know by 7 May.

A deposit of $50 is required to [4] your booking. You may pay the rest on the day of your visit.

Best regards,
Tilda Larkfield`,
qs:[["Chỗ trống [1]",["welcoming","welcome","be welcomed","welcomed"],"look forward to + V-ing.","Động từ nguyên mẫu & V-ing"],
["Chỗ trống [2]",["wear","wears","wore","wearing"],"recommend that + S + động từ nguyên mẫu.","Động từ nguyên mẫu & V-ing"],
["Chỗ trống [3]",["It is made with milk from our own goats.","The farm shop closes at 5 P.M.","The students will travel by bus.","Our tractor was built in the 1960s."],"\"It\" là pho mát vừa nhắc. Câu sau hỏi về dị ứng thức ăn nên cần nói về món nếm.","Chèn câu"],
["Chỗ trống [4]",["secure","insure","assure","measure"],"secure a booking = giữ chắc chỗ đặt.","Từ vựng"]]},
p7:[
{title:"Thông báo thu hồi sản phẩm",text:`IMPORTANT NOTICE: Warmly Electric Kettle, Model K20

We have learned that the handle of the K20 kettle may become loose after several months of use. This could cause hot water to spill. No one has been hurt, but we ask customers to stop using this model at once.

Kettles made between January and April of this year are affected. The date is printed on the bottom.

You do not need a receipt. Take the kettle to any store that sells our products, and you will be given a new Model K25, which has a stronger handle. If you would rather have your money back, call 555-0190.`,
qs:[["What is wrong with the kettle?",["A part may come loose","It heats water too slowly","It makes a loud noise","The lid does not close"],"Tay cầm có thể bị lỏng.","Diễn đạt lại"],
["How can customers learn whether their kettle is affected?",["By looking at the bottom of it","By checking the receipt","By filling it with water","By visiting a Web site"],"Ngày sản xuất in dưới đáy ấm.","Chi tiết"],
["Why should customers call the number?",["To request a refund","To order a new handle","To report an injury","To find the nearest store"],"\"If you would rather have your money back\": muốn hoàn tiền thì gọi.","Diễn đạt lại"]]},
{title:"Bài báo về chợ đêm",text:`Night Market Lights Up Empty Parking Lot

BRENTON (8 June) — On most evenings, the parking lot behind Brenton Station is dark and empty. On Fridays, it now smells of grilled corn and fresh bread.

The Brenton Night Market started in April with nine stalls. Last week, there were forty-one. "We had to turn people away," said organizer Felix Adeyemi, a former train driver who noticed how many travelers were looking for something to eat after work.

Not all neighbors were pleased at first. Several complained about noise, so the music now stops at nine. Mr. Adeyemi also hires local teenagers to pick up litter when the market closes.

The city has given permission for the market to continue until October. After that, Mr. Adeyemi hopes to move it into the old station hall for the winter.`,
qs:[["What does Mr. Adeyemi mean when he says, \"We had to turn people away\"?",["There was no space for more stalls","The market was closed early","Visitors could not find the station","The parking lot was full of cars"],"Từ chín lên bốn mươi mốt quầy, nhiều người xin thêm mà không còn chỗ.","Hàm ý"],
["What did Mr. Adeyemi do in the past?",["He worked for the railway","He owned a bakery","He was a musician","He worked for the city"],"\"A former train driver\".","Diễn đạt lại"],
["What was done to satisfy the neighbors?",["Music ends at a set time","The market was moved","The number of stalls was reduced","Free food was given out"],"\"The music now stops at nine\".","Chi tiết"]]},
{title:"Hai văn bản: đánh giá và phản hồi",text:`Review: PERRY'S PLUMBING
★★★☆☆  Written by Janet Osborne, 11 April

I called Perry's on Monday because my shower had no hot water. The woman on the phone was friendly and promised that someone would come between 8 and 10 the next morning. The plumber, Craig, didn't arrive until 11:30, and I missed a meeting. However, he was polite and skilled, and he fixed the shower in twenty minutes. He even noticed a small leak under my sink and repaired it at no charge. I'd give five stars for the work and one for the timing.

———

Reply from the owner, 12 April

Dear Ms. Osborne,

Thank you for your honest review, and I apologize for the late arrival. Craig was helping an elderly customer whose kitchen was flooding. That was the right decision, but someone from our office should have called you, and nobody did. From this week, customers will receive a text message whenever a plumber is running late.

I would like to take $30 off your bill. Please expect a new one by Friday.

Hugh Perry`,
qs:[["Why did Ms. Osborne call Perry's Plumbing?",["Her shower was not working properly","Her sink was leaking","Her kitchen was flooding","Her bill was wrong"],"Vòi sen không có nước nóng. Chỗ rò dưới bồn là do thợ phát hiện thêm.","Chi tiết"],
["On what day did Craig visit Ms. Osborne?",["Tuesday","Monday","Wednesday","Friday"],"Gọi hôm thứ Hai, hẹn sáng hôm sau.","Suy luận"],
["Why was Craig late?",["He was dealing with an emergency","He went to the wrong address","He had a meeting","His car broke down"],"Giúp một khách lớn tuổi có bếp bị ngập. (Đối chiếu hai văn bản.)","Đối chiếu"],
["What does Mr. Perry say his company did wrong?",["It failed to inform a customer","It sent an inexperienced worker","It charged for a free repair","It lost a phone number"],"\"Someone from our office should have called you, and nobody did\".","Diễn đạt lại"],
["What will Ms. Osborne receive by Friday?",["A lower bill","A text message","A new shower","A visit from Mr. Perry"],"Giảm 30 đô và gửi hóa đơn mới trước thứ Sáu.","Diễn đạt lại"]]}]},

6:{name:"Đề số 6",lv:"Khó, ngang Đề số 3",
p1:[["ladder","A worker is standing on a ladder.","A woman is carrying a ladder outside.","Some paint cans are being stacked.","A wall is being taken down.","Người thợ đứng trên thang để sơn tường."],
["street","There are trees along the road.","Some cars are being washed.","Pedestrians are waiting to cross the road.","A traffic light is being installed.","Tranh không có người, nên loại các câu có người hoặc việc đang được làm. Cây trồng dọc theo đường."],
["warehouse","Boxes are stacked on a cart.","A woman is sealing a package.","Some shelves are being assembled.","A man is lifting a box onto a shelf.","Các thùng hàng xếp chồng trên xe đẩy. Người đàn ông đẩy xe, không nhấc thùng lên kệ."]],
p2:`Why was the launch moved to September?|You'd better ask the marketing team.|Yes, we had a very large lunch that day.|To the second floor.|Đáp gián tiếp: không biết, hãy hỏi đội marketing. "lunch" bẫy âm "launch".
How soon can you send a technician?|We're short-staffed this week.|She went to a technical school.|I sent it to you yesterday morning.|Ý là không thể sớm vì thiếu người.
Do you know who's replacing Ms. Tanaka?|They're still interviewing.|The place is quite nice.|She's been there for years.|Chưa chọn được người. "place" bẫy âm "replacing".
Shouldn't we wait for the others before we order?|They said to start without them.|In numerical order.|No, the other one.|Không cần đợi. "order" bẫy nghĩa "thứ tự".
Would it be cheaper to rent the equipment or buy it?|That depends on how often we'd use it.|Yes, much cheaper.|The rent is due on Friday.|Câu lựa chọn, đáp bằng "depends". Không trả lời Yes.
I heard you're moving to the Madrid office.|Nothing's been decided yet.|The movie was too long for me.|It's an official letter from Madrid.|Câu trần thuật xác nhận tin đồn. "movie" bẫy âm "moving".
Where do you keep the spare batteries?|I used the last ones this morning.|He plays baseball.|For about two hours.|Ý là hết pin rồi, không trả lời đúng chỗ để.
Wasn't the invoice supposed to go out last week?|The client changed the order.|She has a very clear voice.|I suppose it's colder outside.|Giải thích lý do bị trễ. "voice" và "suppose" bẫy âm.
How about inviting Mr. Lindqvist to speak?|He charges quite a lot.|It's about fifteen minutes.|He speaks Swedish at home.|Từ chối khéo vì phí cao.
When are you going to have that tooth looked at?|I keep putting it off.|Two of them, actually.|It looks fine on you.|"put off" = trì hoãn: vẫn chưa đi khám.`,
talks:[
{part:3,title:"Ba người bàn về bao bì",script:[
["Nils","I've got the results from the customer survey. People love the tea, but almost half said the box is difficult to open."],
["Carmen","I've been saying that since spring!"],
["Nils","You have. The question is what we do with the thirty thousand boxes in storage."],
["Ivy","What if we add a small sticker that shows where to pull? It's not elegant, but it'd cost next to nothing."],
["Carmen","And in the meantime, I could finish the design for the new box. The printer needs six weeks."],
["Nils","Ivy, could you get a price for the stickers by tomorrow? I'd like to bring both ideas to the director."]],
qs:[["What did the survey show?",["Customers have trouble with the packaging","Customers dislike the taste of the tea","The tea is too expensive","The boxes are too small"],"Gần một nửa nói hộp khó mở."],
["What does Carmen imply when she says, \"I've been saying that since spring\"?",["Her opinion was not acted on","She conducted the survey","She does not like the new design","The survey took too long"],"Cô đã nêu vấn đề từ lâu mà không ai làm gì."],
["What is Ivy asked to do?",["Find out a cost","Design a sticker","Count the boxes","Meet with the director"],"\"Get a price for the stickers by tomorrow\"."]]},
{part:3,title:"Trao đổi về bài báo sai",script:[
["Reader","I'm calling about the article on page four of today's paper. It says our theater is closing."],
["Editor","Yes, the Orpheum. Is something wrong with it?"],
["Reader","Quite a lot, I'm afraid. We're closing for three weeks to replace the seats. We've had calls all morning from people who want their money back."],
["Editor","Oh, I'm terribly sorry. The headline must have been shortened. I'll have the online version corrected within the hour."],
["Reader","I appreciate that, but most of our audience reads the printed paper."],
["Editor","Then we'll run a correction tomorrow, on page two, where it'll be seen. And let me send a photographer when the new seats go in."]],
qs:[["Why is the caller upset?",["Some information was misleading","A review was negative","A photograph was not returned","An advertisement was too expensive"],"Báo viết nhà hát đóng cửa, thật ra chỉ đóng ba tuần để thay ghế."],
["What have some people been asking the theater for?",["Refunds","New seats","Free newspapers","Interviews"],"\"People who want their money back\"."],
["What does the editor promise to do tomorrow?",["Print a correction","Visit the theater","Update the Web site","Shorten an article"],"Bản in đính chính vào ngày mai. Bản trên mạng sửa ngay trong một giờ tới."]]},
{part:4,title:"Tin nhắn thoại về kết quả thử nghiệm",script:[
["Caller","Hi, Renata, it's Owen in the test kitchen. I've tried your recipe for the frozen soup four times now. The flavor is exactly what we wanted. The trouble is the potatoes. Once they've been frozen, they turn to powder, and no amount of cream hides it. I switched to white beans in the last batch, and three people here thought they were potatoes until I told them. I'm not asking you to rewrite everything. Just come down and have a spoonful before you say no. I'm here until six, and there's plenty left."]],
qs:[["What is the caller's concern?",["The texture of an ingredient","The taste of a soup","The cost of some beans","The size of a freezer"],"Khoai tây đông lạnh bị bở thành bột. Hương vị thì đúng ý."],
["What is implied about the white beans?",["They are a good substitute","They are difficult to find","They take longer to cook","They were ordered by mistake"],"Ba người ăn tưởng là khoai tây."],
["What does the caller ask Renata to do?",["Taste something","Rewrite a recipe","Buy more potatoes","Speak to three people"],"\"Come down and have a spoonful\"."]]},
{part:4,title:"Hướng dẫn trong buổi tham quan nhà máy điện gió",script:[
["Guide","If everyone can hear me over the wind, we'll begin. There are thirty-six turbines on this hill, and together they supply about twenty thousand homes. People often ask what happens when there's no wind. The honest answer is that we buy power from our neighbors, just as they buy from us on days like today. You may have read that the farm is going to double in size. That was the plan, but the study of bird movements won't be finished until autumn, and nothing will be built before then. Now, watch your hats. I've lost three this year."]],
qs:[["What is suggested about the weather during the tour?",["It is very windy","It is raining","It is unusually calm","It is foggy"],"Phải nói to hơn tiếng gió, và \"watch your hats\"."],
["What does the speaker say about the plan to expand?",["It depends on some research","It has been canceled","It has already started","It is opposed by neighbors"],"Phải chờ nghiên cứu về đường bay của chim xong vào mùa thu."],
["Why does the speaker mention hats?",["To give a friendly warning","To advertise a gift shop","To describe a uniform","To ask for help finding one"],"Nhắc khách giữ mũ kẻo gió thổi bay."]]}],
p5:`Seldom ------- such a detailed proposal from a first-time supplier.|have we received|we have received|we received|received we|Phủ định|"Seldom" đứng đầu câu thì đảo trợ động từ lên trước chủ ngữ.
The two departments will share the cost -------.|equally|equal|equality|equaled|Từ loại|Bổ nghĩa cho động từ "share" cần trạng từ.
Ms. Ferro will act as director ------- a permanent replacement is found.|until|by|unless|despite|Liên từ & giới từ|until + mệnh đề = cho đến khi.
The results were ------- with those of earlier studies.|consistent|constant|content|confident|Từ vựng|consistent with = phù hợp, nhất quán với.
Were the price ------- by ten percent, we would sign the contract today.|reduced|reducing|reduce|reduction|Câu điều kiện|Đảo ngữ loại 2: Were + S + V3 (nếu giá được giảm).
The hotel, ------- was built in 1902, has kept its original staircase.|which|that|who|where|Mệnh đề quan hệ|Mệnh đề có dấu phẩy, thay cho vật: which. "that" không dùng sau dấu phẩy.
Mr. Obi's success is largely ------- to his careful planning.|due|able|because|proud|Từ vựng|be due to = là nhờ, là do.
The committee insisted that every document ------- in both languages.|be printed|is printed|was printed|prints|Bị động|insist that + S + nguyên mẫu, dạng bị động: be printed.
Demand for the product has been higher than -------.|expected|expecting|expect|expectation|So sánh|than expected = so với dự kiến.
The warranty is ------- only if the product is registered within 30 days.|valid|solid|vital|vivid|Từ vựng|valid = có hiệu lực.`,
p6:{title:"Bài viết trên bản tin công ty",text:`A Quieter Office

When we moved to an open office last year, many of you told us that you found it hard to concentrate. We listened. [1] the past two months, our facilities team has tested several solutions.

Starting on Monday, the east side of the third floor will be a silent area. Phone calls and conversations will not be allowed there. [2] You do not need to reserve a seat, but please do not leave your belongings on a desk [3] you are away for more than an hour.

We know that no single change will please everyone. We therefore plan to [4] the arrangement in three months, and we would welcome your comments before then.`,
qs:[["Chỗ trống [1]",["Over","Until","Between","Beside"],"Over the past two months = trong suốt hai tháng qua.","Liên từ & giới từ"],
["Chỗ trống [2]",["For those, please use the small rooms by the stairs.","The third floor has a view of the river.","Monday is a public holiday this year.","The phones were replaced last spring."],"\"those\" thay cho phone calls and conversations ở câu trước.","Chèn câu"],
["Chỗ trống [3]",["if","so","whether","that"],"if + mệnh đề: nếu bạn đi quá một tiếng.","Liên từ & giới từ"],
["Chỗ trống [4]",["review","revive","reveal","retrieve"],"review the arrangement = xem xét lại cách sắp xếp.","Từ vựng"]]},
p7:[
{title:"Thư của hiệu trưởng trường nấu ăn",text:`Dear Graduates,

Ten years ago, the first class of the Voss Culinary Institute cooked its final exam in a rented church kitchen. There were seven of you. This spring, one hundred and four students will graduate from our own building.

To mark the anniversary, I am putting together a cookbook. I would like each graduate to send one recipe, together with a few lines about where it comes from. It does not have to be elegant. The dish you make when you are tired is often more interesting than the one you serve to critics.

All profits will go to a fund for students who could not otherwise pay for their studies. Recipes should reach me by 30 June.

With pride,
Ingrid Voss`,
qs:[["Why did Ms. Voss write the letter?",["To ask for contributions to a book","To invite graduates to an exam","To announce a move to a new building","To advertise a restaurant"],"Mời cựu học viên gửi công thức cho sách nấu ăn.","Mục đích"],
["What does Ms. Voss suggest about the recipes?",["Simple dishes are welcome","They must be original inventions","They will be judged by critics","They should come from the final exam"],"\"It does not have to be elegant\".","Suy luận"],
["How will the money be used?",["To help students with costs","To rent a kitchen","To repair the building","To pay the graduates"],"Quỹ cho học viên không đủ tiền học.","Diễn đạt lại"]]},
{title:"Bài viết về cửa hàng sửa đồ",text:`The Shop That Wants You to Buy Less

In a narrow street in Kelso sits a store with nothing for sale. Customers of Second Wind bring in what is broken, from toasters to teddy bears, and leave with it working. —[1]—

Owner Dagny Holt spent twenty years designing washing machines. "I was told to make them last eight years," she recalls. "I knew how to make them last thirty." —[2]— She resigned the following month.

Repairs are priced by time rather than by the value of the item, which means that some customers pay more than a replacement would cost. Surprisingly few object. —[3]— "It was my mother's," is the explanation Ms. Holt hears most often.

She now teaches a class on the last Saturday of each month. —[4]— "If I do this well," she says, "I'll have no customers left."`,
qs:[["Why most likely did Ms. Holt leave her former job?",["She disagreed with how products were made","She was offered a higher salary","She wanted to live in Kelso","She had been there for only eight years"],"Bà bị yêu cầu làm máy chỉ bền tám năm dù biết cách làm bền ba mươi năm.","Suy luận"],
["What is indicated about the cost of repairs?",["It depends on how long the work takes","It is always lower than a new item","It is paid once a month","It depends on the age of the item"],"\"Priced by time rather than by the value of the item\".","Diễn đạt lại"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Participants learn to replace a plug, sew on a button, and mend a chair.\"",["[4]","[1]","[2]","[3]"],"\"Participants\" là người học lớp thứ Bảy vừa nhắc ở câu trước vị trí [4].","Chèn câu"]]},
{title:"Ba văn bản: thông báo, đơn đăng ký và email",text:`HOLLIS CITY COUNCIL: Community Garden Grants
Grants of up to $2,000 are available to neighborhood groups.
• Groups must have at least ten members.
• The land must be open to the public at least three days a week.
• Money may be spent on plants, tools, and paths, but not on wages.
Apply by 31 January. Decisions will be announced on 1 March.

———

APPLICATION
Group: Tanner Street Gardeners       Members: 14
Open to the public: Saturday and Sunday
Amount requested: $1,850
Planned use: fruit trees $700, tools $450, stone path $700
Contact: Desmond Pike

———

To: Desmond Pike
From: Aisha Rahman, Hollis City Council
Date: 9 February

Dear Mr. Pike,

Thank you for your application, which the committee liked very much. Before we can approve it, however, one detail must be changed to meet our conditions. If you can confirm the change by 20 February, your group will be included in the announcement.

One member of the committee also wondered whether you had considered gravel for the path. It would cost about half as much as stone, and you could use the difference for a water tank.

Aisha Rahman`,
qs:[["What can the grants NOT be used for?",["Paying workers","Buying trees","Making a path","Buying tools"],"\"Not on wages\".","Chi tiết NOT"],
["What will the Tanner Street Gardeners most likely have to change?",["The number of days they are open","The number of their members","The amount they requested","The date of their application"],"Chỉ mở hai ngày, trong khi yêu cầu ít nhất ba ngày một tuần. (Đối chiếu văn bản 1 và 2.)","Đối chiếu"],
["When will the group most likely receive a final decision?",["On 1 March","On 20 February","On 31 January","On 9 February"],"\"Included in the announcement\", tức ngày 1/3. (Đối chiếu văn bản 1 và 3.)","Đối chiếu"],
["About how much would a gravel path cost?",["$350","$700","$450","$1,400"],"Đường đá 700 đô, sỏi khoảng một nửa. (Đối chiếu văn bản 2 và 3.)","Đối chiếu"],
["What does Ms. Rahman suggest buying?",["A water tank","More fruit trees","A fence","New tools"],"\"You could use the difference for a water tank\".","Chi tiết"]]}]}
});
[4,5,6].forEach(buildExam);
