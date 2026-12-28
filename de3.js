/* ---------- Đề thi thử số 7, 8, 9: cùng cấu trúc với de.js, đều tự viết. Đáp án đúng luôn viết đầu tiên ---------- */
Object.assign(EXAMS,{
7:{name:"Đề số 7",lv:"Dễ, ngang Đề số 1 và 4",
p1:[["desk","Some binders are on a shelf.","A man is watering a plant.","A man is moving a chair.","A clock is being put on a desk.","Trên kệ có một dãy bìa hồ sơ. Đồng hồ treo trên tường, không ai đang đặt nó."],
["sweep","There are flowerpots next to a door.","A woman is locking a door.","A window is being cleaned.","Leaves are being put into a bag.","Hai chậu hoa đặt cạnh cửa. Lá đang được quét, chưa cho vào túi."],
["park","A woman is wearing a helmet.","A man is walking a dog.","A bicycle is being repaired.","Some people are rowing a boat.","Người phụ nữ đi xe đạp đội mũ bảo hiểm. Người đàn ông ngồi, không dắt chó đi dạo."]],
p2:`Where did you buy that jacket?|At the shop near my office.|It was on Sunday.|Yes, it's warm.|"Where" hỏi nơi chốn.
What time does the train leave?|In ten minutes.|From platform two.|To the airport.|"What time" hỏi giờ. "In ten minutes" = mười phút nữa.
Who made this soup?|My brother did.|It's very hot.|With tomatoes.|"Who" cần tên người.
Do you want some help with those bags?|Yes, please.|They're in the closet.|He's helpful.|Nhận lời giúp: "Yes, please".
How much is this notebook?|Three dollars.|Two hundred pages.|It's on the table.|"How much" hỏi giá.
Why are you leaving so early?|I have a doctor's appointment.|At half past two.|It's the door on the left side.|"Why" cần lý do. "left" bẫy với "leaving".
Which room is the class in?|Room twelve.|It's a glass door.|At ten o'clock.|"Which room" cần tên phòng. "glass" bẫy âm "class".
Is Mr. Bell in his office?|No, he's at lunch.|It's a nice office.|Yes, I rang the bell.|Hỏi có mặt hay không. "bell" lặp lại tên riêng để bẫy.
Can you turn down the music?|Sorry, is it too loud?|Turn right at the corner.|I like that song, too.|Lời nhờ: xin lỗi và chuẩn bị vặn nhỏ. "turn" bẫy nghĩa "rẽ".
Do you prefer coffee or juice?|Juice, please.|Yes, I do.|In a cup.|Câu lựa chọn: chọn một món, không trả lời Yes/No.`,
talks:[
{part:3,title:"Hỏi đường đến bưu điện",script:[
["Visitor","Excuse me, is there a post office around here?"],
["Resident","Yes, but it's a ten-minute walk. Go straight, and turn left at the bakery. It's across from the school."],
["Visitor","Do you know if it's open now? It's almost five."],
["Resident","It closes at five thirty, so you have enough time. But if you only need stamps, the bakery sells them, too."],
["Visitor","Really? That's perfect. I just want to send two postcards."]],
qs:[["Where is the post office?",["Across from a school","Behind a bakery","Next to a bank","Inside a station"],"\"It's across from the school\". Tiệm bánh là chỗ rẽ trái."],
["What time does the post office close?",["At five thirty","At five","At six","At ten"],"\"It closes at five thirty\". Bây giờ là gần năm giờ."],
["What will the visitor most likely do next?",["Go to the bakery","Mail a large box","Walk to the school","Wait until tomorrow"],"Chỉ cần mua tem, mà tiệm bánh có bán."]]},
{part:3,title:"Máy tính chạy chậm",script:[
["Irene","Kofi, are you busy? My computer is very slow today."],
["Kofi","When did you last turn it off?"],
["Irene","Hmm, maybe two weeks ago? I usually just close it and go home."],
["Kofi","That's probably the reason. Save your work, and then start it again."],
["Irene","Okay. Oh, it says it needs twenty minutes for an update."],
["Kofi","Then it's a good time for a coffee. Come on, I'm going to the kitchen now."]],
qs:[["What is Irene's problem?",["Her computer is not working well","She lost some files","She forgot her password","Her coffee is cold"],"\"My computer is very slow today\"."],
["What does Kofi tell Irene to do?",["Restart her computer","Buy a new computer","Go home early","Call a repair shop"],"\"Save your work, and then start it again\"."],
["What will the speakers probably do next?",["Have a drink","Write a report","Clean the kitchen","Close the office"],"Trong lúc chờ cập nhật, Kofi rủ đi uống cà phê."]]},
{part:4,title:"Thông báo trên máy bay",script:[
["Attendant","Good evening, everyone. We will be landing in Oslo in about thirty minutes. The local time is now eight fifteen, and it is snowing lightly, so please have your coats ready. We will now collect any cups and trays. If you are taking another flight tonight, our staff will meet you at the gate and show you where to go. Thank you for flying with us, and have a pleasant evening."]],
qs:[["What is the weather like in Oslo?",["It is snowing","It is sunny","It is raining","It is windy"],"\"It is snowing lightly\"."],
["What will the staff do now?",["Pick up cups and trays","Serve a hot meal","Give out coats","Check passports"],"\"We will now collect any cups and trays\"."],
["Who will be met at the gate?",["Passengers with another flight","Passengers with children","Passengers without coats","All of the passengers"],"\"If you are taking another flight tonight, our staff will meet you at the gate\"."]]},
{part:4,title:"Tin nhắn thoại rủ đi xem nhà",script:[
["Caller","Hi, Theo, it's Marta. I have good news! I found an apartment that I really like. It's on Lake Street, only two bus stops from my job. The kitchen is small, but the living room is big and bright. I'm going to see it again on Thursday at six, and I'd love to hear what you think. Could you come with me? If you're free, meet me outside the pharmacy on the corner. Call me tonight!"]],
qs:[["What does Marta like about the apartment?",["The living room","The kitchen","The price","The garden"],"\"The living room is big and bright\". Bếp thì nhỏ."],
["Why does Marta want Theo to come on Thursday?",["To give his opinion","To carry some furniture","To meet her boss","To drive her home"],"\"I'd love to hear what you think\"."],
["Where does Marta suggest meeting?",["In front of a pharmacy","At a bus stop","At her office","By the lake"],"\"Meet me outside the pharmacy on the corner\"."]]}],
p5:`Mr. Ortiz is looking ------- a new apartment near his office.|for|at|after|up|Liên từ & giới từ|look for = tìm kiếm.
The children ------- football in the park every Saturday.|play|plays|playing|to play|Thì|"every Saturday" là thói quen; chủ ngữ số nhiều nên không thêm -s.
This suitcase is too ------- for me to carry.|heavy|heavily|heaviness|heavier|Từ loại|too + tính từ + to V.
Ms. Yoon speaks English very -------.|well|good|better|best|Từ loại|Bổ nghĩa cho động từ "speaks" cần trạng từ: well.
The office will be closed ------- Monday because of the holiday.|on|in|at|for|Liên từ & giới từ|on + thứ trong tuần.
We ------- dinner when the phone rang.|were having|are having|have|have had|Thì|Việc đang xảy ra thì việc khác xen vào: were having.
How ------- people came to the opening party?|many|much|long|often|Từ hạn định|"people" đếm được số nhiều: how many.
Please write your name and ------- on this form.|address|addressing|addressed|addresses to|Từ loại|name and address: hai danh từ song song.
Tickets can ------- at the front desk.|be bought|buy|bought|buying|Bị động|Vé "được mua": can be + V3.
You should bring an umbrella because it ------- rain this afternoon.|might|must to|has|does|Trợ động từ|might + động từ nguyên mẫu: có thể mưa.`,
p6:{title:"Email về buổi chụp ảnh",text:`To: All staff
From: Gina Porter
Subject: Photo day

Hello everyone,

A photographer will visit our office [1] Thursday, 16 May. She will take a new picture of each employee for our Web site.

Every photo takes about five minutes. [2] Please find your name on it and come to Room 6 at that time.

You do not have to wear a suit, but please choose [3] in one color. Clothes with small lines or dots do not look [4] in photographs.

If you will be away that day, please let me know.

Gina`,
qs:[["Chỗ trống [1]",["on","in","at","to"],"on + thứ, ngày tháng.","Liên từ & giới từ"],
["Chỗ trống [2]",["There is a schedule on the kitchen door.","The Web site was made last year.","Room 6 has a large table.","The photographer lives near the office."],"\"your name on it\" ở câu sau: \"it\" là tờ lịch.","Chèn câu"],
["Chỗ trống [3]",["something","anything else","nobody","everyone"],"something in one color = thứ gì đó một màu.","Đại từ"],
["Chỗ trống [4]",["good","well done","goodness","goodly"],"look + tính từ: look good.","Từ loại"]]},
p7:[
{title:"Phiếu bảo hành",text:`TOMLIN WATCHES: Two-Year Guarantee

Name: Carla Reyes
Date bought: 3 May
Model: Classic 40

We will repair your watch for free for two years if it stops working. The guarantee does not cover broken glass, lost straps, or water damage.

Please keep this card. You will need to show it if you ask for a repair.`,
qs:[["What does the guarantee cover?",["A watch that stops working","A broken glass","A lost strap","A watch damaged by water"],"\"We will repair your watch for free ... if it stops working\".","Chi tiết"],
["What does Ms. Reyes need to do?",["Keep the card","Pay for a repair","Send a photograph","Return the watch in May"],"Cần xuất trình thẻ khi xin sửa.","Chi tiết"]]},
{title:"Email cảm ơn hàng xóm",text:`To: Walter Finn
From: Ji-woo Han
Subject: Thank you!

Dear Mr. Finn,

Thank you so much for taking care of our house last week. The plants look better than before we left! Our cat, Momo, usually hides from people, but you wrote that she sat next to you every evening. I was very surprised.

We brought you a box of tea from our trip. I rang your doorbell this morning, but you were out, so I will try again after work.

You also said that the garden gate was making a noise. My husband will repair it on Sunday.

Best wishes,
Ji-woo`,
qs:[["Why did Ms. Han write the e-mail?",["To thank a neighbor","To sell some plants","To ask about a lost cat","To invite someone to dinner"],"Cảm ơn ông Finn đã trông nhà.","Mục đích"],
["What surprised Ms. Han?",["Her cat was friendly to Mr. Finn","Her plants had died","The gate was open","Mr. Finn does not drink tea"],"Mèo Momo thường trốn người lạ, vậy mà tối nào cũng ngồi cạnh ông Finn.","Diễn đạt lại"],
["What will Ms. Han do after work?",["Visit Mr. Finn","Buy some tea","Fix a gate","Water the garden"],"Sáng nay ông Finn đi vắng nên cô sẽ thử lại sau giờ làm.","Suy luận"],
["What will happen on Sunday?",["A gate will be repaired","A family will go on a trip","A cat will see a doctor","A doorbell will be changed"],"\"My husband will repair it on Sunday\".","Chi tiết"]]},
{title:"Hai văn bản: thực đơn và tin nhắn",text:`ROSIE'S LUNCH BOX: This week

Monday       Chicken rice
Tuesday      Vegetable noodles
Wednesday    Fish and potatoes
Thursday     Beef soup with bread
Friday       Cheese pizza

Each lunch box: $8. Order before 9 A.M. for the same day.
Order five or more and get free cookies!

———

From: Ken
To: Rosie's Lunch Box
Sent: 8:20 A.M.

Hi Rosie,

Could we have six lunch boxes today, please? I'm so happy that it's noodle day! One of my coworkers can't eat nuts. Are there any nuts in the cookies?

We're in a meeting until 12:15, so please leave the boxes with Dan at the front desk.

Thanks,
Ken`,
qs:[["How much does one lunch box cost?",["$8","$5","$6","$9"],"\"Each lunch box: $8\".","Chi tiết"],
["On what day did Ken send his message?",["Tuesday","Monday","Wednesday","Friday"],"Hôm có món mì là thứ Ba. (Đối chiếu hai văn bản.)","Đối chiếu"],
["What will Ken's group receive for free?",["Cookies","Drinks","Bread","Delivery"],"Đặt sáu hộp, từ năm hộp trở lên được tặng bánh quy. (Đối chiếu.)","Đối chiếu"],
["What does Ken ask about?",["What is in some food","When the food will arrive","How to pay","Where the shop is"],"Hỏi bánh quy có hạt không.","Diễn đạt lại"],
["Who is Dan most likely?",["A receptionist","A cook","A driver","A customer of Ken's"],"Dan ngồi ở bàn lễ tân (front desk).","Suy luận"]]}]},

8:{name:"Đề số 8",lv:"Mức vừa, ngang Đề số 2 và 5",
p1:[["cafe","Some baked goods are on display.","A man is sweeping the floor.","A menu is being written on a board.","A woman is pouring some coffee.","Bánh được bày trong tủ kính. Bảng thực đơn đã viết sẵn, không ai đang viết."],
["library","A lamp has been placed on a table.","A person is reaching for a book on a high shelf.","Some books are being put in boxes.","A table is being wiped.","Chiếc đèn xanh đặt giữa bàn. \"has been placed\" = đã được đặt, chỉ trạng thái."],
["truck","The back of a truck is open.","A truck is being painted.","A man is closing a gate.","Some boxes are being unpacked.","Thùng xe đang mở để chất hàng. Các hộp đang được chất lên, không phải dỡ ra."]],
p2:`When can we expect the test results?|By the end of the week.|It was a difficult test.|At the clinic.|"When" được đáp bằng hạn chót: by + mốc thời gian.
Who's in charge of ordering supplies?|That would be Kendra.|There's no extra charge.|In the supply room.|"in charge of" = phụ trách. "charge" bẫy nghĩa "phí".
Why is the parking lot so empty?|It's a public holiday.|A large parking space.|I'll park it for you.|"Why" cần lý do.
Do you think we should repaint the lobby?|It could use a fresh look.|My hobby is painting.|Yes, a painter from Italy.|Đồng tình gián tiếp. "hobby" bẫy âm "lobby".
How was your flight?|A little bumpy, but fine.|Gate twenty-three.|About six hundred dollars.|"How was" hỏi cảm nhận. "bumpy" = xóc.
Isn't this Ms. Farrell's umbrella?|No, hers is blue.|It's going to rain.|I'll tell her tomorrow.|Câu hỏi phủ định về chủ nhân: của cô ấy màu xanh.
Could you proofread this letter for me?|Sure, when do you need it back?|I've read that book.|It's proof of payment.|Nhận lời và hỏi thêm thời hạn. "proof" bẫy âm "proofread".
Where's the best place to have lunch around here?|I always bring my own.|Around twelve thirty.|It was delicious, thanks.|Đáp gián tiếp: không biết vì tự mang cơm.
The meeting's been moved to Room 5, hasn't it?|That's what the sign says.|He moved here in May.|Five people, I think.|Xác nhận gián tiếp: biển ghi như vậy.
I can't open the file you sent me.|Let me send it in a different format.|It's in the filing cabinet.|The shop opens at ten.|Câu trần thuật nêu vấn đề, đáp bằng cách giải quyết.`,
talks:[
{part:3,title:"Gia hạn thời gian làm dự án",script:[
["Leila","Marcus, do you have a second? It's about the brochure for the Winslow Hotel."],
["Marcus","Sure. It's due on Friday, isn't it?"],
["Leila","It is, but the hotel only sent us half of the photographs. They're waiting for a clear day to take pictures of the beach."],
["Marcus","And the forecast says rain all week. Have you told them that we can't finish without the pictures?"],
["Leila","I called this morning. They're fine with next Wednesday, as long as they can approve the text first."],
["Marcus","Good. Send them the text today, then. I'll tell the printer to expect the job a few days later."]],
qs:[["What is causing a delay?",["Some photographs have not been taken","A printer is not working","A hotel is being repaired","Some text was deleted"],"Khách sạn chờ ngày nắng để chụp bãi biển."],
["What does the hotel want to do before next Wednesday?",["Check the text","Visit the office","Change the price","Print the brochure"],"\"As long as they can approve the text first\"."],
["What will Marcus do?",["Contact a printing company","Take some pictures","Call the hotel","Write the brochure"],"\"I'll tell the printer to expect the job a few days later\". \"printer\" ở đây là nhà in."]]},
{part:3,title:"Trả sách quá hạn",script:[
["Librarian","These are three weeks overdue, so there's a fee of six dollars, I'm afraid."],
["Borrower","Oh, no. I broke my leg last month, and I couldn't leave the house."],
["Librarian","I'm sorry to hear that. You know, you can extend your loans by phone or on our Web site."],
["Borrower","I had no idea. I've always done everything in person."],
["Librarian","In that case, let me remove the fee this time. And if you'd like, we have a volunteer who brings books to people's homes. It's free."],
["Borrower","That's very kind. My leg is better now, but my mother would love that. She's ninety-one."]],
qs:[["Why were the books returned late?",["The borrower was injured","The borrower lost them","The library was closed","The Web site was not working"],"Người mượn bị gãy chân, không ra khỏi nhà được."],
["What does the librarian agree to do?",["Cancel a charge","Extend a loan","Order a new book","Visit the borrower"],"\"Let me remove the fee this time\"."],
["What does the borrower say about the home service?",["It would be useful for a relative","It is too expensive","It should be offered by phone","It was difficult to find"],"\"My mother would love that\"."]]},
{part:4,title:"Hướng dẫn trước buổi hội thảo nấu ăn",script:[
["Instructor","Welcome, everyone. I'm Chef Lorenzo, and tonight we're making fresh pasta from scratch. It sounds difficult, but if you can make a snowball, you can make pasta. You'll work in pairs, so please find a partner now. On each table, you'll see flour, eggs, and a rolling pin. Don't touch the red knives yet. They're extremely sharp, and I'd like to show you how to hold them first. At the end, we'll all sit down and eat together. Oh, and the recipe is printed on your apron, so you can't forget it at home!"]],
qs:[["Why does the speaker mention a snowball?",["To say that a task is easy","To describe the weather","To introduce a dessert","To explain a tool"],"Ai nặn được quả bóng tuyết thì làm được mì: ý là không khó."],
["What are the listeners asked to do first?",["Find a partner","Break some eggs","Pick up a knife","Read a recipe"],"\"Please find a partner now\"."],
["What is said about the aprons?",["They show a recipe","They must be returned","They are red","They are for sale"],"\"The recipe is printed on your apron\"."]]},
{part:4,title:"Tin tức địa phương về cây cầu",script:[
["Reporter","And now to Ferndale, where the old iron bridge has finally reopened after fourteen months of repairs. The project was supposed to take eight months, but workers discovered that two of the supports needed to be completely replaced. During that time, drivers had to go around by Millbrook, which added twenty minutes to their trip. Shop owners on the east side say they lost many customers. To bring them back, the town is offering free parking there until the end of June. Heavy trucks, however, will still have to use the highway."]],
qs:[["Why did the repairs take longer than planned?",["An unexpected problem was found","The workers were on vacation","The weather was bad","There was not enough money"],"Phát hiện hai trụ đỡ phải thay hoàn toàn."],
["What is the town doing to help businesses?",["Providing free parking","Building a new road","Giving out discount cards","Holding a street festival"],"Miễn phí đỗ xe phía đông đến hết tháng Sáu."],
["Who is not allowed to use the bridge?",["Drivers of heavy trucks","Cyclists","People from Millbrook","Bus passengers"],"\"Heavy trucks ... will still have to use the highway\"."]]}],
p5:`The hotel offers a ------- view of the mountains from every room.|spectacular|spectacularly|spectacle|spectator|Từ loại|Trước danh từ "view" cần tính từ.
Mr. Lindholm has worked here longer than anyone ------- in the department.|else|other|another|more|Đại từ|anyone else = bất cứ ai khác.
All employees are expected to ------- the safety rules at all times.|follow|allow|borrow|hollow|Từ vựng|follow the rules = tuân theo quy định.
------- the instructions carefully before you use the machine.|Read|Reading|To read|Reads|Động từ nguyên mẫu & V-ing|Câu mệnh lệnh bắt đầu bằng động từ nguyên mẫu.
The new software makes it possible ------- several files at once.|to open|opening|open|opened|Động từ nguyên mẫu & V-ing|make it + tính từ + to V.
The road to the airport, ------- was widened last year, is much safer now.|which|what|where|who|Mệnh đề quan hệ|Thay cho "the road" trong mệnh đề có dấu phẩy: which.
Ms. Adler was given a prize for her ------- to the community.|contribution|contribute|contributed|contributing|Từ loại|Sau "her" cần danh từ.
The price includes breakfast but ------- drinks from the minibar.|not|nor|none|never|Phủ định|but not + danh từ: nhưng không gồm.
Sales of winter coats dropped ------- the unusually warm weather.|because of|because|although|so that|Liên từ & giới từ|Sau là cụm danh từ, chỉ lý do: because of.
Several guests complained that the music was ------- loud.|too|enough|such|many|Liên từ & giới từ|too + tính từ = quá mức.`,
p6:{title:"Thông báo của công ty điện",text:`NOTICE TO RESIDENTS OF CEDAR LANE

On Wednesday, 9 October, our engineers will replace an old power line on your street. [1], there will be no electricity between 9 A.M. and 1 P.M.

We suggest that you turn off computers and televisions before the work begins. Food in a refrigerator will stay cold for about four hours [2] the door is kept closed.

[3] If that happens, the work will be moved to the following day, and we will inform you by text message.

We are sorry for the inconvenience and thank you for your [4].

Northern Light Power`,
qs:[["Chỗ trống [1]",["As a result","For example","On the other hand","In addition"],"Vì thay đường dây nên mất điện: As a result = do đó.","Liên từ & giới từ"],
["Chỗ trống [2]",["as long as","as well as","in case of","even so"],"as long as + mệnh đề = miễn là.","Liên từ & giới từ"],
["Chỗ trống [3]",["Our team cannot work safely in heavy rain.","The new line is made of copper.","Your bill will arrive next month.","Cedar Lane has forty houses."],"\"If that happens\" cần một tình huống có thể làm dời lịch: mưa lớn.","Chèn câu"],
["Chỗ trống [4]",["understanding","understand","understood","understandable"],"Sau \"your\" cần danh từ: understanding = sự thông cảm.","Từ loại"]]},
p7:[
{title:"Lời mời dùng thử ứng dụng",text:`Be one of our first users!

Nimble Notes is a new app that turns your handwriting into typed text. Before we launch it in September, we are looking for 200 people to try it and tell us what they think.

What we ask: Use the app at least three times a week for one month, and fill out a short questionnaire every Friday.

What you get: One year of Nimble Notes Premium at no cost (normally $48).

You need a tablet with a digital pen. The app does not work on phones yet.

Sign up at nimblenotes.example by 10 July. If more than 200 people apply, we will choose names at random.`,
qs:[["What is the purpose of the notice?",["To find people to test a product","To advertise a sale on tablets","To hire app designers","To announce a price increase"],"Tìm 200 người dùng thử ứng dụng.","Mục đích"],
["What must participants do every Friday?",["Answer some questions","Write by hand for an hour","Attend a meeting","Update the app"],"\"Fill out a short questionnaire every Friday\".","Diễn đạt lại"],
["What is suggested about the app?",["A phone version may come later","It costs $48 a month","It was launched in July","It needs no special equipment"],"\"The app does not work on phones yet\": chữ \"yet\" gợi ý sau này sẽ có.","Suy luận"]]},
{title:"Bài báo về người làm vườn trên mái",text:`Lettuce From the Tenth Floor

From the street, the Harcourt Building looks like any other office block. But on its roof, Bettina Kraus grows enough lettuce, herbs, and tomatoes to supply eleven restaurants.

Ms. Kraus used to deliver vegetables from farms outside the city. "I spent four hours a day in traffic, and the lettuce arrived tired," she says. In 2021, she persuaded the building's owner to rent her the empty roof. He agreed on one condition: that office workers could eat lunch among the plants.

The arrangement has worked well for both sides. The plants keep the top floor cool, which has cut the building's electricity bill by a fifth. And Ms. Kraus now delivers everything by bicycle.

She is currently looking for a second roof.`,
qs:[["What was Ms. Kraus's previous job?",["Delivering vegetables","Managing an office","Cooking in a restaurant","Selling bicycles"],"\"Used to deliver vegetables from farms outside the city\".","Chi tiết"],
["What did the building's owner ask for?",["Permission for workers to use the space","A share of the vegetables","A higher rent","A new electricity system"],"Điều kiện: nhân viên văn phòng được ăn trưa giữa vườn.","Diễn đạt lại"],
["How has the building benefited from the garden?",["It uses less energy","It has more tenants","It attracts tourists","It has a new restaurant"],"Tầng trên mát hơn, hóa đơn điện giảm một phần năm.","Diễn đạt lại"]]},
{title:"Hai văn bản: chương trình khách hàng và email",text:`BRIGHTWAY GYM: Membership plans

Plan        Monthly fee    Includes
Basic       $25            Gym floor, weekdays only
Plus        $40            Gym floor, any day; two classes a month
Complete    $60            Gym floor, any day; unlimited classes; sauna

• You can move to a higher plan at any time.
• You can move to a lower plan only after three months.
• Members may freeze their membership for up to two months a year for $5 a month.

———

To: info@brightwaygym.example
From: Noor Rashid
Date: 14 March
Subject: My membership

Hello,

I joined on 1 February and have the Plus plan. I love the dance classes, but two a month is not enough for me. I would like to go every week. Could you change my plan from 1 April?

I also have a question. I will be working abroad from 1 July to 31 August. Do I have to pay the full price while I am away?

Thank you,
Noor Rashid`,
qs:[["What is true about the Basic plan?",["It cannot be used on weekends","It includes one class","It is only for new members","It can be frozen for free"],"\"Gym floor, weekdays only\".","Diễn đạt lại"],
["How much will Ms. Rashid pay per month from April?",["$60","$40","$25","$65"],"Muốn tập lớp nhảy mỗi tuần thì cần gói Complete, 60 đô. (Đối chiếu hai văn bản.)","Đối chiếu"],
["Why can Ms. Rashid change her plan in April?",["She is choosing a higher plan","She has been a member for three months","She will pay an extra fee","She is going abroad"],"Lên gói cao hơn thì đổi lúc nào cũng được. Cô mới tham gia hai tháng. (Đối chiếu.)","Đối chiếu"],
["How much will Ms. Rashid most likely pay in total for July and August?",["$10","$5","$60","$120"],"Tạm ngưng hai tháng, mỗi tháng 5 đô: 10 đô. (Đối chiếu.)","Đối chiếu"],
["What does Ms. Rashid enjoy at the gym?",["Dance classes","The sauna","The gym floor","Swimming"],"\"I love the dance classes\".","Chi tiết"]]}]},

9:{name:"Đề số 9",lv:"Khó, ngang Đề số 3 và 6",
p1:[["meeting","A chart is displayed on a board.","A woman is closing the curtains.","A laptop is being put into a bag.","People are shaking hands across a table.","Biểu đồ cột đang hiện trên bảng. Laptop để trên bàn, không ai đang cất."],
["airport","An airplane can be seen through a window.","Passengers are getting off an airplane.","A woman is packing a suitcase.","The travelers are seated in a row.","Nhìn qua cửa sổ thấy một chiếc máy bay. Các hành khách đang đứng."],
["busstop","A woman is holding an umbrella.","People are getting into a taxi.","A bench is being painted.","A man is hanging up his coat.","Người phụ nữ cầm ô màu hồng đứng dưới mưa."]],
p2:`Who's going to tell the staff about the pay cut?|I was hoping you would.|It was a smaller amount.|They're at the staff entrance.|Đáp khéo: mong người hỏi làm việc đó.
Has the board made up its mind yet?|They're meeting as we speak.|I'd like the wooden one, please.|Mine is upstairs.|Chưa: họ đang họp ngay lúc này. "mine" bẫy âm "mind".
Why isn't the new menu on the Web site?|Didn't Hugo upload it?|There are two main dishes.|It's a beautiful sight, isn't it?|Đáp bằng câu hỏi ngược tỏ ý ngạc nhiên. "sight" đồng âm "site".
Shall we go over the contract once more?|I think we've covered everything.|She's over there by the front door.|A new contractor.|Từ chối khéo: đã xem hết rồi. "go over" = xem lại.
How far along is the renovation?|The walls are up, at least.|About five kilometers.|A long hallway.|"How far along" hỏi tiến độ, không hỏi khoảng cách.
You're not taking the job in Lyon, are you?|My family wouldn't hear of it.|It's a job for at least two people.|The train takes about two hours.|Không nhận: gia đình nhất định không chịu.
What if the caterer cancels again?|There's a deli across the street.|I can sell it for you at a good price.|On page eight.|Đưa ra phương án dự phòng. "sell" bẫy âm "cancels".
Do you want the good news or the bad news?|Get the worst over with.|Yes, I read the news online.|That's very good to hear, thanks.|Câu lựa chọn: muốn nghe tin xấu trước cho xong.
I thought the deadline was the fifteenth.|It was, until this morning.|A fifty-dollar fine.|Along the fence line.|Hạn vừa bị đổi sáng nay. "fifty" bẫy âm "fifteenth".
Would it help if I spoke to the landlord?|It couldn't hurt.|On the land by the river.|He speaks loudly.|"It couldn't hurt" = cứ thử, không mất gì.`,
talks:[
{part:3,title:"Ba người bàn về giờ mở cửa",script:[
["Joanne","So, the numbers are in. Opening on Sundays brought in eleven percent more customers."],
["Pavel","But not eleven percent more money. We paid extra wages, and people mostly came to look."],
["Rita","They looked on Sunday and bought on Monday. I recognized half the faces."],
["Joanne","Can we prove that, though?"],
["Rita","We could hand out a coupon on Sundays that's only good during the week. Then we'd see how many come back."],
["Pavel","Now that I'd like to see. Let's try it for a month before we decide."]],
qs:[["What are the speakers discussing?",["Whether to stay open on Sundays","How to hire more workers","Where to print coupons","When to raise prices"],"Xem việc mở cửa Chủ nhật có đáng không."],
["What does Rita believe about the Sunday visitors?",["They return later to buy things","They spend too much time in the store","They are mostly tourists","They prefer to shop online"],"\"They looked on Sunday and bought on Monday\"."],
["What is the purpose of the coupons?",["To measure repeat visits","To reward loyal employees","To sell old products","To attract new suppliers"],"Phiếu chỉ dùng trong tuần, để đếm xem bao nhiêu khách quay lại."]]},
{part:3,title:"Kiểm tra bản dịch",script:[
["Client","Ms. Aoki, I've had a chance to look at the translation of our user guide. It reads beautifully."],
["Translator","Thank you. I sense there's a \"but\" coming."],
["Client","A small one. In section four, the English says to press the button twice. My colleague in Osaka tells me the Japanese says to hold it for two seconds."],
["Translator","Let me see. Oh, I followed the draft you sent in March. Was that line changed afterward?"],
["Client","It was, now that you mention it. We never sent you the final version, did we?"],
["Translator","I don't believe so. Send it over, and I'll compare the two line by line. I won't charge you for the extra time."]],
qs:[["What does the translator mean when she says, \"I sense there's a 'but' coming\"?",["She expects to hear a problem","She wants to interrupt the client","She disagrees with the client","She has found a grammar mistake"],"Khen xong thường đến phần chê: cô đoán sắp có góp ý."],
["What caused the mistake in the translation?",["The translator had an old version","The translator was in a hurry","A colleague gave wrong advice","A button was broken"],"Cô dịch theo bản nháp tháng Ba, sau đó câu ấy đã đổi."],
["What does the translator offer to do?",["Check the document at no cost","Travel to Osaka","Rewrite the English guide","Return part of her fee"],"\"I'll compare the two line by line. I won't charge you\"."]]},
{part:4,title:"Phát biểu khai mạc triển lãm",script:[
["Curator","Good evening. When we began planning this exhibition, we asked two hundred museums for objects that had been broken and mended. Most of them were puzzled. A few were offended. But look around you. This bowl was dropped in 1790 and joined with silver. That violin has been repaired nineteen times, and it was played on the radio last week. We tend to hide our repairs. The people who owned these things did not. You're welcome to pick up the objects on the yellow tables. As for everything else, I'd ask you not to add to our collection of broken things."]],
qs:[["What is the theme of the exhibition?",["Repaired objects","Musical instruments","Silver bowls","Famous collectors"],"Các món đồ từng vỡ và được sửa lại."],
["What is implied about the violin?",["It can still be used","It is the oldest object","It was made for a radio station","It has never been damaged"],"Sửa mười chín lần nhưng tuần trước vẫn được chơi trên đài."],
["What does the speaker ask the listeners to do at the end?",["Avoid touching most of the objects","Donate broken items","Sit at the yellow tables","Buy something from the collection"],"Nói đùa: đừng làm vỡ thêm. Chỉ được cầm đồ trên bàn màu vàng."]]},
{part:4,title:"Tin nhắn thoại từ kiến trúc sư",script:[
["Caller","Good afternoon, Mr. Thorne. Simone Achebe here, about the clinic. The city has approved everything except the front steps. They want a ramp, and frankly, they're right. I should have pushed harder for one in the beginning. There are two ways to do it. We could put it on the left and lose three parking spaces, or bring it around the side, which keeps the parking but means moving the big oak tree. I know how you feel about that tree. I've drawn up both, and they'll be in your in-box within the hour. The city needs an answer by the twentieth, so there's a little time to think."]],
qs:[["What did the city ask for?",["A change to an entrance","A larger parking area","The planting of a tree","A higher fee"],"Thành phố yêu cầu có lối dốc thay vì chỉ có bậc thềm."],
["What does the caller imply about Mr. Thorne?",["He would not want the tree to be moved","He dislikes the city's decision","He drives to work every day","He has already chosen a plan"],"\"I know how you feel about that tree\"."],
["What will Mr. Thorne receive soon?",["Two drawings","A visit from the city","A signed approval","A list of prices"],"\"I've drawn up both, and they'll be in your in-box within the hour\"."]]}],
p5:`Rarely ------- a first novel receive so much attention from critics.|does|has|is|do|Phủ định|"Rarely" đứng đầu câu, động từ "receive" nguyên mẫu nên dùng does.
The findings, ------- published in full, will be shared with all member hospitals.|once|during|despite|upon|Liên từ & giới từ|once published = once they are published: ngay khi được công bố.
Mr. Vance spoke so ------- that even his opponents were moved.|persuasively|persuasive|persuasion|persuade|Từ loại|Bổ nghĩa cho động từ "spoke" cần trạng từ.
The vineyard ------- its success to a combination of soil and patience.|owes|pays|lends|gives|Từ vựng|owe something to = có được nhờ.
Had we known about the strike, we ------- another route.|would have chosen|will choose|had chosen|chose|Câu điều kiện|Đảo ngữ loại 3: Had + S + V3, would have + V3.
It is essential that each visitor ------- in at the security desk.|sign|signs|signed|signing|Động từ nguyên mẫu & V-ing|It is essential that + S + động từ nguyên mẫu.
The two samples are so similar that experts can ------- tell them apart.|barely|nearly|closely|merely|Từ vựng|can barely = hầu như không thể.
Employees may choose ------- schedule suits their family life best.|whichever|whoever|however|wherever|Mệnh đề quan hệ|whichever + danh từ = bất cứ lịch nào.
The report raises more questions than it -------.|answers|answer|answering|is answered|So sánh|Vế sau than lặp cấu trúc: it answers.
The merger is ------- to approval by the shareholders.|subject|object|project|reject|Từ vựng|subject to = còn phụ thuộc vào.`,
p6:{title:"Thư của tổng biên tập tạp chí",text:`Dear Subscribers,

After forty-two years in print, Field and Shore will become a digital magazine in January. This was not a decision that we made [1].

The cost of paper has doubled since 2020, while the number of printed copies we sell has fallen by half. [2] Without the savings, we could not afford to send reporters to the places we write about.

Your subscription will continue [3] you do nothing. If you would prefer a refund for the remaining months, simply return the enclosed card.

Some of you have kept every issue since the first. To you I can only say that our final printed edition, out in December, will be one [4] a place on the shelf.

Augusta Lind, Editor`,
qs:[["Chỗ trống [1]",["lightly","brightly","shortly","slightly"],"not make a decision lightly = không quyết định một cách dễ dàng.","Từ vựng"],
["Chỗ trống [2]",["Moving online will allow us to protect our journalism.","Our first issue showed a lighthouse on the cover.","Reporters should send their expenses to me.","Paper can be recycled up to seven times."],"Câu sau có \"the savings\": khoản tiết kiệm được nhờ chuyển sang bản số.","Chèn câu"],
["Chỗ trống [3]",["even if","as though","so that","rather than"],"even if you do nothing = kể cả khi bạn không làm gì.","Liên từ & giới từ"],
["Chỗ trống [4]",["deserving","deserved","deserves","deserve"],"Rút gọn \"one that deserves\": dùng V-ing.","Mệnh đề quan hệ"]]},
p7:[
{title:"Trao đổi giữa các đồng nghiệp về lô hàng",text:`Bruno Sala (3:40 P.M.)  The Hendricks people just called. They're asking for their samples a day early.
Winnie Cho (3:42 P.M.)  Tomorrow? The blue fabric is still drying.
Bruno Sala (3:43 P.M.)  Could we send the green and the gray now, and the blue on Thursday as planned?
Winnie Cho (3:45 P.M.)  We could, but the blue is the one they care about.
Bruno Sala (3:46 P.M.)  Fair point.
Winnie Cho (3:48 P.M.)  Let me put a fan on it overnight. If it's dry by seven, I'll drive everything over myself. It's on my way in.
Bruno Sala (3:49 P.M.)  You're a lifesaver. I'll let them know it'll be morning at the earliest.`,
qs:[["What does Hendricks want?",["An earlier delivery","A different color","A lower price","A visit to the factory"],"\"They're asking for their samples a day early\".","Diễn đạt lại"],
["At 3:46 P.M., what does Mr. Sala most likely mean when he writes, \"Fair point\"?",["He agrees that sending only two samples would not help","He thinks the price is reasonable","He believes the client is being unfair","He prefers the gray fabric"],"Khách cần nhất màu xanh dương, nên gửi trước hai màu kia không giải quyết được gì.","Hàm ý"],
["What is suggested about Ms. Cho?",["She passes the client's office on her way to work","She works at night","She designed the blue fabric","She has never met the client"],"\"It's on my way in\": tiện đường đi làm.","Suy luận"]]},
{title:"Bài viết về tiếng ồn dưới biển",text:`Slower Ships, Louder Whales

Two summers ago, shipping companies using the Strait of Orme agreed to an unusual request: to sail more slowly for three months. —[1]— Marine biologist Leif Tangen wanted to learn whether quieter engines would change the behavior of the whales that feed there.

The results surprised even him. Within two weeks, the whales were calling to one another over distances three times as great as before. —[2]— Mothers also spent more time feeding and less time searching for their young.

For the companies, the cost was smaller than feared. Each trip took about forty minutes longer, but the ships burned considerably less fuel. —[3]— Nine of the eleven firms have since made the lower speed permanent.

Dr. Tangen is careful not to promise too much. —[4]— "One quiet strait is not a quiet ocean," he says.`,
qs:[["Why were the ships asked to slow down?",["For a scientific study","To avoid bad weather","To save the companies money","Because of an accident"],"Nhà sinh vật học muốn biết tiếng ồn ảnh hưởng đến cá voi ra sao.","Chi tiết"],
["What is indicated about most of the shipping companies?",["They continue to sail at a reduced speed","They refused to take part","They lost a great deal of money","They have changed their route"],"Chín trong mười một hãng giữ hẳn tốc độ thấp.","Diễn đạt lại"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"In some cases, the savings were greater than the cost of the delay.\"",["[3]","[1]","[2]","[4]"],"\"the savings\" là tiền nhiên liệu tiết kiệm được, vừa nhắc ở câu trước vị trí [3].","Chèn câu"]]},
{title:"Ba văn bản: quy định, đơn yêu cầu và email",text:`CALDER UNIVERSITY PRESS: Permission to use images
• Classroom use: free, but the photographer must be named.
• Books and magazines: $75 per image for up to 5,000 copies; $140 per image for more than 5,000.
• Requests must be received at least four weeks before the date of printing.
• Images marked "H" belong to private owners. We cannot give permission for these.

———

REQUEST FORM
Name: Tomas Riedl, Bergweg Travel Magazine
Images: No. 118, No. 204H, No. 367
Number of copies: 8,000
Date of printing: 1 June
Date of request: 22 April

———

To: Tomas Riedl
From: Philippa Dunne
Date: 24 April

Dear Mr. Riedl,

Thank you for your request. I am able to approve two of your three images, and an invoice is attached. For the third, you would have to write to the family who owns it. I would be glad to pass on your letter.

May I also mention that No. 367 is often printed the wrong way around? The church tower should be on the left. The photographer, who is now 88, notices every time.

Philippa Dunne`,
qs:[["What is required of teachers who use the images?",["They must name the photographer","They must pay $75","They must apply four weeks ahead","They must return the images"],"Dùng trong lớp học thì miễn phí nhưng phải ghi tên người chụp.","Chi tiết"],
["Which image does Ms. Dunne NOT approve?",["No. 204H","No. 118","No. 367","All of them"],"Ảnh có chữ H thuộc sở hữu tư nhân. (Đối chiếu văn bản 1, 2 và 3.)","Đối chiếu"],
["What is the total amount on the invoice?",["$280","$150","$420","$140"],"Hai ảnh, in 8.000 bản nên mỗi ảnh 140 đô: 280 đô. (Đối chiếu.)","Đối chiếu"],
["What does Ms. Dunne offer to do?",["Forward a letter","Call the photographer","Correct an image","Reduce a fee"],"\"I would be glad to pass on your letter\".","Diễn đạt lại"],
["What does Ms. Dunne warn Mr. Riedl about?",["Printing a picture in reverse","Missing a deadline","Misspelling a name","Using too many copies"],"Ảnh 367 hay bị in ngược trái phải.","Diễn đạt lại"]]}]}
});
[7,8,9].forEach(buildExam);
