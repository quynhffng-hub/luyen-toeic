/* ---------- Kho Nói và Viết: bài luyện từng bước cho các dạng của đề, và bài theo dạng đề. Tất cả tự soạn.
   Id bài = loại + số thứ tự: chỉ thêm vào CUỐI mỗi danh sách để không lệch tiến độ ---------- */
const NV={};
{
const rows=(k,s)=>{let g="";NV[k]=[];s.trim().split("\n").forEach(l=>{if(l[0]=="@"){g=l.slice(1);return}NV[k].push({id:k+(NV[k].length+1),g,a:l.split("|")})})};

// Trọng âm: dấu ' đứng trước âm được nhấn | nghĩa
rows("st",`
@Từ hay gặp ở chỗ làm
'man-a-ger|người quản lý
em-ploy-'ee|nhân viên
'of-fice|văn phòng
'cus-tom-er|khách hàng
ap-'point-ment|cuộc hẹn
'cal-en-dar|lịch
'col-league|đồng nghiệp
de-'part-ment|phòng ban
'in-ter-view|cuộc phỏng vấn
'sal-a-ry|tiền lương
re-'ceipt|biên lai
e-'quip-ment|thiết bị
@Từ có đuôi -tion, -sion, -ic, -ity
in-for-'ma-tion|thông tin
pres-en-'ta-tion|bài thuyết trình
de-'ci-sion|quyết định
di-'rec-tion|hướng đi
ec-o-'nom-ic|thuộc về kinh tế
re-a-'lis-tic|thực tế
a-'bil-i-ty|khả năng
e-lec-'tric-i-ty|điện
op-por-'tu-ni-ty|cơ hội
res-er-'va-tion|việc đặt chỗ
@Động từ hai âm tiết
ar-'rive|đến nơi
be-'gin|bắt đầu
ex-'plain|giải thích
for-'get|quên
pre-'fer|thích hơn
'of-fer|đề nghị, mời
'vis-it|ghé thăm
'an-swer|trả lời
re-'pair|sửa chữa
de-'lay|trì hoãn
@Cùng gốc, khác trọng âm
'pho-to-graph|bức ảnh
pho-'tog-ra-pher|nhiếp ảnh gia
pho-to-'graph-ic|thuộc về nhiếp ảnh
e-'con-o-my|nền kinh tế
'pol-i-tics|chính trị
po-'lit-i-cal|thuộc về chính trị
com-pe-'ti-tion|cuộc thi, sự cạnh tranh
com-'pet-i-tive|có tính cạnh tranh
@Từ người Việt hay nhấn sai
ho-'tel|khách sạn
de-'vel-op|phát triển
cer-'tif-i-cate|giấy chứng nhận
'pur-chase|mua
em-'bar-rassed|xấu hổ, ngượng
'cat-a-log|quyển danh mục
u-'nique|độc đáo
cash-'ier|thu ngân
'fur-ni-ture|đồ nội thất
ma-'chine|máy móc`);

// Ngắt nghỉ, ngữ điệu: câu có dấu / ↗ ↘ | ghi chú
rows("ph",`
@Liệt kê
We sell apples, ↗ / oranges, ↗ / and bananas. ↘|Lên giọng ở từng món, xuống giọng ở món cuối.
Please bring a pen, ↗ / a notebook, ↗ / and your ID card. ↘|Đừng xuống giọng trước món cuối, người nghe sẽ tưởng đã hết câu.
The hotel has a pool, ↗ / a gym, ↗ / and two restaurants. ↘|Nghỉ thật ngắn ở mỗi dấu phẩy.
Our new phone is light, ↗ / fast, ↗ / and easy to use. ↘|Nhấn rõ ba tính từ: light, fast, easy.
You can pay by cash, ↗ / by card, ↗ / or by phone. ↘|or cũng giống and: lên giọng rồi xuống ở cuối.
We are open on Mondays, ↗ / Wednesdays, ↗ / and Saturdays. ↘|Đọc rõ âm z ở cuối các thứ trong tuần.
@Câu có hai vế
If you need any help, ↗ / please call the front desk. ↘|Hết vế if thì lên giọng nhẹ và nghỉ.
When the doors open, ↗ / please let other passengers off first. ↘|Vế when chưa trọn ý nên chưa xuống giọng.
Although the store is small, ↗ / it has everything you need. ↘|Nghỉ ở dấu phẩy, nhấn everything.
Before you leave, ↗ / don't forget to sign your name. ↘|Âm t cuối của don't đọc rất nhẹ, không thành tiếng riêng.
Because of the rain, ↗ / tonight's concert / will be held indoors. ↘|Cụm dài thì nghỉ thêm một nhịp sau chủ ngữ.
After the tour, ↗ / you may visit our gift shop / on the second floor. ↘|Không ngắt giữa gift và shop.
@Câu hỏi
Are you looking for a new job? ↗|Câu hỏi Yes/No: lên giọng ở cuối.
Would you like to save money this summer? ↗|Lên giọng ở summer.
Where can you find better prices? ↘|Câu hỏi có từ để hỏi: xuống giọng ở cuối.
How do you stay healthy / when you work all day? ↘|Bắt đầu bằng How nên xuống giọng.
Do you prefer tea ↗ / or coffee? ↘|Câu hỏi lựa chọn: lên ở vế đầu, xuống ở vế sau.
Have you ever wanted to learn the piano? ↗|Nhấn piano và lên giọng.
@Thông báo và quảng cáo
Attention, passengers. ↘ / Flight two oh six / is now ready for boarding. ↘|Số hiệu chuyến bay đọc từng số, nghỉ trước động từ.
Thank you for calling / Green Valley Bank. ↘|Nhấn tên riêng để người nghe bắt được.
For store hours, ↗ / press one. ↘|Mẫu câu tổng đài: nghỉ ở dấu phẩy, nhấn con số.
Don't miss our biggest sale of the year! ↘|Giọng vui, nhấn biggest và year.
Good evening, / and welcome to tonight's show. ↘|good evening đọc liền hai từ.
Our next speaker, / Doctor Maria Lopez, / is a famous writer. ↘|Phần chen giữa đọc hơi thấp giọng, nghỉ ở hai đầu.`);

// Tả tranh từng bước: tranh|câu hỏi|câu mẫu|câu mẫu khác
rows("pc",`
@Mở đầu: nơi chốn
copier|Where was this picture taken?|This picture was taken in an office.|I think this picture was taken in an office.
fishing|Where was this picture taken?|This picture was taken at a lake.|This is a picture of a quiet lake in the mountains.
florist|Where was this picture taken?|This picture was taken in a flower shop.|I think this is the inside of a flower shop.
beach|Where was this picture taken?|This picture was taken on a beach.|This is a picture of a sunny beach.
airport|Where was this picture taken?|This picture was taken at an airport.|I think this picture was taken at a check-in counter in an airport.
warehouse|Where was this picture taken?|This picture was taken in a warehouse.|This looks like a large warehouse.
garage|Where was this picture taken?|This picture was taken in a garage.|I think this is a car repair shop.
construct|Where was this picture taken?|This picture was taken at a construction site.|This is a picture of a construction site.
@Người đang làm gì
sweep|What is the woman doing?|The woman is sweeping the sidewalk with a broom.|She is cleaning the sidewalk in front of a shop.
moving|What are the two men doing?|The two men are carrying a sofa toward a house.|They are moving a sofa into a house.
artist|What is the woman doing?|The woman is painting a picture of a mountain.|She is standing in front of an easel and painting.
delivery|What is the man doing?|The man is giving a package to a woman.|He is delivering a package to a woman at her door.
library|What are the people doing?|They are sitting at a table and reading books.|A man and a woman are reading quietly at a table.
ladder|What is the man doing?|The man is standing on a ladder and painting a wall.|He is painting the wall with a roller.
music|What is the man on the stage doing?|The man is playing the guitar in front of a microphone.|He is sitting on a stool and playing the guitar.
gym|What are the two people doing?|The man is running on a treadmill, and the woman is lifting weights.|They are both exercising in a gym.
kitchen|What is the chef doing?|The chef is stirring something in a large pot.|He is cooking and stirring a pot with a wooden spoon.
classroom|What are the students doing?|The students are sitting at their desks, and two of them are raising their hands.|Two students are raising their hands to answer a question.
@Trang phục và ngoại hình
construct|What are the workers wearing?|The workers are wearing yellow helmets and orange vests.|Both of them have yellow helmets and orange vests on.
park|Describe the woman on the bicycle.|The woman on the bicycle is wearing a helmet.|She is wearing a helmet to stay safe.
copier|Describe the man at the machine.|The man at the machine is wearing glasses.|He has glasses, and he looks busy.
florist|What is the florist wearing?|The florist is wearing a green apron.|The person behind the counter has a green apron on.
shake|Describe the two men.|The two men are wearing suits, and they look professional.|Both men are dressed in suits.
delivery|What is the delivery man wearing?|The delivery man is wearing a red cap.|He has a red cap on.
@Đồ vật và vị trí
meeting|What is on the table?|There is a laptop and a cup on the table.|On the table, I can see an open laptop and a cup.
desk|What is on the desk?|There is a monitor, a lamp, and a plant on the desk.|On the desk, I can see a computer, a lamp, and a small plant.
diner|Describe the tables.|The tables are covered with white cloths, and there are flowers on them.|There are plates, glasses, and flowers on the tables.
beach|What is between the two chairs?|There is a small table with a drink between the two chairs.|Between the chairs, I can see a small table.
bikes|What is next to the wall?|Four bicycles are parked in a row next to the wall.|There are four bicycles next to a brick wall.
seminar|How are the chairs arranged?|The chairs are arranged in rows in front of a large screen.|There are rows of chairs facing a screen.
harbor|What can you see in the background?|In the background, I can see some hills and a white lighthouse.|There is a white lighthouse in the distance.
moving|What is on the grass?|There are some cardboard boxes and a lamp on the grass.|I can see several boxes and a floor lamp on the grass.
warehouse|What is behind the people?|Behind the people, there are tall shelves full of boxes.|There are many boxes on the shelves behind them.
laundry|What is on the floor?|There is a basket full of clothes on the floor.|I can see a basket of clothes on the floor.
@Cảm nhận và phỏng đoán
picnic|How do the people feel, in your opinion?|They look happy and relaxed.|It seems that they are having a good time.
platform|Why is the man looking at his watch, in your opinion?|Maybe he is checking the time because his train is late.|I think he is worried about the time.
seminar|What will happen in this room, in your opinion?|I think a seminar will start here soon.|Maybe people are going to listen to a talk in this room.
moving|What is happening in this family's life, in your opinion?|I think they are moving to a new house.|It looks like someone is moving in today.
shake|What has just happened, in your opinion?|I think the two men have just finished a meeting.|Maybe they have just agreed on a deal.
busstop|What is the weather like, and how do you know?|It is raining because the woman is holding an umbrella.|It must be a rainy day. The street is wet.
fishing|How does the man feel, in your opinion?|He seems calm because the lake is very quiet.|I think he is enjoying his free time.
living|What day is it, in your opinion?|I think it is the weekend because everyone is at home.|Maybe it is Sunday morning. The man looks relaxed.`);

// Trả lời phỏng vấn (câu 5-7): câu hỏi|câu mẫu. Nhóm có [30] thì nói 30 giây
rows("rs",`
@Thói quen (15 giây)
How often do you eat out, and who do you usually go with?|I eat out about twice a week, and I usually go with my coworkers.
What time do you usually get home, and what do you do first?|I usually get home at about six. The first thing I do is take a shower.
How do you usually keep in touch with your friends?|I usually send them messages, but I call my best friend every Sunday.
Where do you usually buy your clothes, and why there?|I usually buy them at a small shop near my house because the prices are low.
How many hours do you sleep on a normal night?|I sleep for about seven hours on a normal night. On weekends, I sleep a little longer.
What do you usually drink in the morning?|I usually drink a glass of warm water and then a cup of coffee.
@Lần gần nhất (15 giây)
When was the last time you went to a park, and what did you do there?|The last time was last Sunday. I walked around the lake with my dog.
When did you last buy something online, and what was it?|I last bought something online three days ago. It was a pair of running shoes.
What was the last movie you saw, and did you like it?|The last movie I saw was a comedy about two chefs. I liked it because it was very funny.
When was the last time you wrote a letter by hand?|I think it was five years ago. I wrote a thank-you letter to my teacher.
When did you last visit a doctor, and how long did you wait?|I last visited a doctor in March, and I waited for about half an hour.
What was the last thing you cooked?|The last thing I cooked was fried rice. I made it for my family last night.
@Số lượng, thời gian, khoảng cách (15 giây)
How far is the nearest supermarket from your home?|It is about one kilometer from my home, so I can walk there in fifteen minutes.
How much time do you spend on your phone every day?|I spend about three hours on my phone every day, mostly in the evening.
How much money do you usually spend on lunch?|I usually spend about two dollars on lunch. Sometimes I bring food from home.
How many books do you read in a year?|I read about five or six books in a year, usually during holidays.
How long have you lived in your town?|I have lived in my town for ten years. My family moved there when I was a child.
How long does it take you to get ready in the morning?|It takes me about forty minutes because I always have breakfast at home.
@Lựa chọn và lý do [30 giây]
Do you prefer shopping online or in a store? Why?|I prefer shopping in a store for two reasons. First, I can try things on before I pay. For example, last month I ordered a shirt online, and it was too small. Second, I can take my things home right away.
Would you rather have a morning class or an evening class? Why?|I would rather have a morning class because I have more energy at that time. In the evening, I am often tired after work, so it is hard to remember new words. Also, I like to keep my evenings free for my family.
Is it better to rent movies at home or go to a movie theater? Why?|I think it is better to watch movies at home. First, it is cheaper. A ticket costs four dollars, but at home my whole family can watch together for less. Second, we can stop the movie when we need a break.
Would you rather own a car or use public transportation? Why?|I would rather use public transportation. The bus in my city is cheap, and I don't have to look for a parking space. Besides, I can read or listen to music on the way. A car is comfortable, but it costs too much.
Do you like to plan your weekend, or do you decide at the last minute? Why?|I like to plan my weekend because I don't want to waste time. For example, if I book a table on Thursday, I don't have to wait in line on Saturday. I also make a short list of things to do at home.
Do you prefer reading news on paper or on a screen? Why?|I prefer reading news on a screen. It is faster, and I can choose the topics that interest me. For instance, I read about technology every morning on the bus. It also saves paper, which is good for the environment.
@Khuyên và mô tả [30 giây]
What should a visitor do in your city? Why?|A visitor should go to the old market in the morning. It is lively, and there are many kinds of local food to try. After that, I would suggest a walk along the river because the view is beautiful. Both places are free.
What makes a restaurant good, in your opinion?|In my opinion, a good restaurant needs fresh food and friendly staff. For example, there is a small noodle shop near my office. It is not fancy, but the soup is always hot, and the owner remembers my name. That is why I go back every week.
What kind of gym would you like to have in your neighborhood?|I would like a small gym that opens early in the morning. I start work at eight, so I need to exercise before that. It should also have a few classes, such as yoga or dancing, because I get bored when I exercise alone.
What could your company or school do to help people relax?|I think it could make a quiet room with some comfortable chairs and plants. People could rest there for ten minutes after lunch. As a result, they would have more energy in the afternoon. It would not cost much, either.
What is the most useful app on your phone, and why?|The most useful app on my phone is the map. I am not good at finding my way, so I use it almost every day. It also shows me which roads are busy. Last week, it helped me get to a meeting on time.
If you could improve one thing about your neighborhood, what would it be?|I would add more trees along the main street. In summer, it is very hot, and there is no shade for people who walk. Trees would make the street cooler and more beautiful. Children could also walk to school more comfortably.`);

// Đọc bảng thông tin (câu 8-10)
const TB=[
["Lịch buổi định hướng",`New Employee Orientation
Monday, September 8 · Training Room 2

9:00    Welcome (Rita Moss, HR)
9:30    Company history
10:30   Coffee break
10:45   Computer accounts (Dev Patel, IT)
12:00   Lunch, 4th floor cafeteria
1:00    Building tour
2:30    Questions and answers`,
 ["What time does the orientation start, and where is it?","It starts at nine o'clock in Training Room 2."],
 ["I heard that the building tour is in the morning. Is that right?","Actually, it isn't. The building tour is in the afternoon, at one o'clock."],
 ["What will we do before lunch?","Before lunch, you will do four things. First, Rita Moss will welcome you at nine. Then, at nine thirty, you will hear about the history of the company. After a short coffee break, Dev Patel will help you with your computer accounts at ten forty-five."]],
["Thực đơn đặt tiệc",`Olive Tree Catering: Lunch menu

Sandwich box        $9 per person
Pasta and salad     $12 per person
Hot buffet          $18 per person (20 people or more)

Drinks: juice, tea, and coffee included
Delivery: free within the city
Orders: at least 3 days in advance`,
 ["How much is the pasta and salad, and does it come with drinks?","It is twelve dollars per person, and drinks are included."],
 ["There are only ten of us. We can order the hot buffet, right?","I'm afraid you can't. The hot buffet is only for twenty people or more."],
 ["Can you tell me about delivery and when I need to order?","Sure. Delivery is free if you are within the city. You need to place your order at least three days in advance. For example, if your party is on Friday, please order by Tuesday."]],
["Lịch phỏng vấn",`Interview Schedule: Sales Assistant
Thursday, March 12 · Room 305

Time     Name             Experience
9:00     Carla Diaz       2 years, clothing store
9:45     Tom Reilly       none (recent graduate)
10:30    Yuki Tanaka      5 years, electronics store
11:15    Canceled
1:30     Samuel Adeyemi   3 years, supermarket`,
 ["Who is the first person, and what time is the interview?","The first person is Carla Diaz, and her interview is at nine o'clock."],
 ["I have an interview at eleven fifteen, don't I?","No, you don't. The interview at eleven fifteen has been canceled."],
 ["Which people have more than two years of experience?","Two people have more than two years of experience. Yuki Tanaka worked at an electronics store for five years, and that interview is at ten thirty. Samuel Adeyemi worked at a supermarket for three years, and that interview is at one thirty."]],
["Hóa đơn sửa xe",`Kelson Auto Repair
Customer: Brian Webb · Car: gray Senda

Oil change              $35
Two new front tires     $160
Brake check             free
Car wash                $10
Total                   $205

Ready for pickup: Wednesday after 3:00 P.M.
Shop hours: Mon–Sat 8:00–6:00`,
 ["When can I pick up my car?","You can pick it up on Wednesday after three o'clock."],
 ["I think you changed all four tires. Is that correct?","No, that's not correct. We changed only the two front tires."],
 ["Could you explain everything on my bill?","Of course. The oil change was thirty-five dollars, and the two new front tires were one hundred and sixty dollars. We also washed your car for ten dollars. The brake check was free, so the total is two hundred and five dollars."]],
["Lịch xe tham quan",`Harbor City Bus Tours

Tour            Leaves         Length     Price
Old Town        9:00, 1:00     2 hours    $15
Beaches         10:00          4 hours    $28 (lunch included)
City at Night   7:30           90 minutes $20 (Fri, Sat only)

All tours leave from Central Square.
Children under 6: free`,
 ["How long is the Old Town tour, and how much does it cost?","It takes two hours, and it costs fifteen dollars."],
 ["I'd like to take the night tour on Monday. Is that possible?","I'm sorry, but it isn't. The City at Night tour runs only on Fridays and Saturdays."],
 ["I'll be there with my four-year-old son. Can you tell me about the beach tour?","Sure. The beach tour leaves from Central Square at ten in the morning and takes four hours. It costs twenty-eight dollars, and lunch is included. Your son can go for free because he is under six."]],
["Danh sách phòng họp",`Meeting Rooms: Friday, June 20

Room       Seats   Equipment          Booked
Maple      6       TV screen          9:00–11:00
Pine       12      projector          all day
Cedar      20      projector, mics    1:00–3:00
Willow     4       none               not booked`,
 ["How many people can use the Cedar room, and what equipment does it have?","Twenty people can use it. It has a projector and microphones."],
 ["Can I use the Pine room on Friday afternoon?","Unfortunately, you can't. The Pine room is booked all day."],
 ["I need a room for five people at two o'clock. What do you suggest?","I suggest the Maple room. It has six seats and a TV screen. It is booked in the morning, from nine to eleven, but it is free after that. The Willow room is also free, but it is too small for five people."]],
["Lịch hội sách",`Lakeside Book Fair
Saturday, October 4 · Lakeside Park

10:00   Opening
10:30   Children's story hour (Tent A)
12:00   Cooking with books: Chef Ana Ruiz (Tent B)
2:00    Talk by writer Paul Hendry (Main Stage)
3:00    Mr. Hendry signs books
4:30    Used book sale, all books $1

Free entry. If it rains: Lakeside Library`,
 ["Where is the story hour for children, and when does it begin?","It is in Tent A, and it begins at ten thirty."],
 ["I heard that tickets are five dollars. Is that true?","No, it's not. Entry is free for everyone."],
 ["I'm a big fan of Paul Hendry. What will he do at the fair?","Paul Hendry will do two things. First, he will give a talk on the Main Stage at two o'clock. After that, at three o'clock, he will sign books, so please bring one with you."]],
["Bảng giá phòng tập",`Peak Fitness Membership

Plan       Monthly   Includes
Basic      $25       gym, weekdays only
Plus       $40       gym every day, pool
Family     $70       up to 4 people, gym, pool, classes

First month half price until January 31
Bring: photo ID
Personal trainer: $30 per hour`,
 ["What do I need to bring when I sign up?","You need to bring a photo ID."],
 ["With the Basic plan, I can use the gym on Sundays, right?","Actually, you can't. The Basic plan is for weekdays only."],
 ["There are three people in my family, and we all like swimming. Which plan is best for us?","The Family plan would be best for you. It is seventy dollars a month for up to four people, and it includes the gym, the pool, and classes. If you sign up before the end of January, you will get the first month for half price."]]
];
NV.tb=TB.flatMap(([ti,info,...q])=>q.map((x,i)=>({ti,info,g:["Tìm chi tiết (15 giây)","Đính chính thông tin sai (15 giây)","Tóm tắt nhiều mục (30 giây)"][i],q:x[0],m:x[1],sec:i==2?30:15}))).map((x,i)=>({id:"tb"+(i+1),...x}));

// Nghe tin nhắn, nêu lại vấn đề và đề xuất cách giải quyết: tên|tin nhắn|bài mẫu
rows("so",`
Máy pha cà phê hỏng|Hi, this is Olga from the second-floor office. The coffee machine has stopped working again, and it is the third time this month. We have important visitors tomorrow morning, and I don't know what to do. Could you call me back with an idea?|Hello, Olga. This is Nam. I understand that the coffee machine is broken again and that you have visitors tomorrow morning. Here is what I suggest. For tomorrow, let's order coffee and cakes from the café across the street. I can call them this afternoon. Then, next week, we should buy a new machine because repairing the old one costs too much. Please call me back if you have any questions. Thank you.
Giao nhầm hàng|Hello, my name is Frank Dorsey. I ordered twenty blue T-shirts for our company picnic, but this morning I received twenty red ones. The picnic is on Saturday, and today is Wednesday. Please tell me what you can do.|Hello, Mr. Dorsey. This is Lan from the T-shirt store. I'm very sorry that we sent you red T-shirts instead of blue ones. I know that your picnic is on Saturday, so we will act quickly. First, we will send twenty blue T-shirts by express mail today, and you will get them by Friday. Second, you don't have to pay for the delivery. You can give the red ones to our driver. Again, I apologize for the mistake.
Bãi xe quá đông|Good morning, this is Teresa Boyd in human resources. Many employees say that they can't find a parking space after eight thirty. Some of them arrive late to meetings because of this. We can't build a larger parking lot this year. Do you have any suggestions?|Hi, Teresa. This is Minh. You said that employees can't find parking spaces and that some are late for meetings. I have two ideas. First, we could give a small gift, such as a free lunch, to people who share a car. That way, there would be fewer cars. Second, some teams could start work at nine thirty instead of eight thirty. I can ask the staff which idea they like. Let me know what you think.
Diễn giả bị ốm|Hi, it's Greg. I have some bad news. Our main speaker for Friday's workshop is sick and can't come. Eighty people have already bought tickets. I really need your advice. Please call me as soon as you can.|Hi, Greg. This is Hoa. I'm sorry to hear that the main speaker is sick. Since eighty people have already bought tickets, I don't think we should cancel. Why don't we ask Ms. Park from the marketing team to speak? She gave a great talk last year. If she isn't free, we could ask the speaker to join us by video. I'll call Ms. Park right now, and I'll tell you her answer before noon.
Ít khách vào buổi sáng|Hello, this is Bella from Sunrise Bakery. Our afternoons are busy, but almost nobody comes in before ten. We bake fresh bread at six, and a lot of it is thrown away. How can we get more customers in the morning?|Hello, Bella. Thank you for your message. You said that very few customers come in the morning, so you have to throw bread away. I would suggest a breakfast deal. For example, you could sell coffee and a roll together for three dollars before nine o'clock. You could also take fresh bread to the offices near you and give people free samples. If they like it, they will come to your bakery. I hope this helps.
Mất ví ở khách sạn|Hi, this is Kevin Marsh. I stayed at your hotel last night in room 512, and I think I left my wallet there. I'm at the airport now, and my flight leaves in two hours. What should I do?|Hello, Mr. Marsh. This is the front desk. I understand that you left your wallet in room 512 and that your flight leaves in two hours. I will send someone to check the room immediately. If we find it, a hotel driver can bring it to the airport in about thirty minutes. If there isn't enough time, we will mail it to your home for free. Please tell me your airline so that the driver can find you.
Hai nhân viên cãi nhau|Hi, it's Diane. Two people on my team, Rob and Celine, don't get along. They disagree about everything, and our project is already a week behind. I don't want to lose either of them. What would you do?|Hi, Diane. This is Tuan. It sounds like Rob and Celine are having problems, and the project is a week late. If I were you, I would talk to each of them alone first and listen to both sides. After that, I would give them different parts of the project, so they don't have to agree on every detail. You could also have a short team meeting every morning to check the progress. I'm happy to join you if you want.
Mạng chậm|Good afternoon, this is Paul in the design department. The Internet has been very slow since Monday. It takes an hour to send one file to a customer, and we have to send ten files today. Can you help us?|Good afternoon, Paul. This is Mai from the IT team. I see that the Internet has been slow since Monday and that you need to send ten files today. For now, please bring the files to the third floor. The connection there is much faster, and you can use my computer. Meanwhile, I will check the equipment in your department. If I can't fix it by five o'clock, I will call the Internet company. Sorry for the trouble.`);

// Nêu ý kiến (câu 11), luyện từng ý: câu hỏi|gợi ý|bài mẫu
rows("or",`
@Công việc
Give one reason why working from home is a good idea.|không mất thời gian đi lại|One reason is that people don't waste time in traffic. For example, my sister used to spend two hours on the bus every day. Now she works from home, and she uses that time to exercise.
Give one reason why working from home is a bad idea.|khó trao đổi với đồng nghiệp|One reason is that it is harder to talk to coworkers. For example, when I have a small question in the office, I can ask someone right away. At home, I have to send a message and wait.
Give one reason why a good boss should listen to employees.|nhân viên hiểu công việc hằng ngày|One reason is that employees know the daily work best. For instance, at my cousin's restaurant, a waiter suggested a shorter menu. The boss agreed, and customers got their food much faster.
Give one reason why people change jobs.|muốn học điều mới|One reason is that people want to learn something new. My friend, for example, worked at a bank for five years. He left because he wanted to learn how to design websites, and now he is much happier.
Give one reason why meetings should be short.|người nghe mất tập trung|One reason is that people stop listening after a while. In my last job, some meetings lasted two hours, and nobody remembered the main points. When we changed to twenty minutes, everyone paid attention.
@Học tập
Give one reason why it is good to study with friends.|giải thích cho nhau|One reason is that friends can explain difficult things to each other. For example, I didn't understand a math lesson last year, but my classmate showed me an easier way, and I passed the test.
Give one reason why students should have a part-time job.|học cách quản lý tiền|One reason is that they learn how to manage money. When I was a student, I worked at a café on weekends. After that, I thought carefully before I bought anything because I knew how hard it was to earn money.
Give one reason why children should learn a foreign language early.|trẻ bắt chước âm tốt|One reason is that young children can copy sounds easily. My niece started learning English when she was four. Now she is eight, and her pronunciation is much better than mine.
Give one reason why homework is useful.|ôn lại bài|One reason is that homework helps students remember the lesson. For instance, if I practice new words on the same day, I can still use them a week later. If I don't, I forget most of them.
Give one reason why learning from videos can be difficult.|không hỏi được|One reason is that you can't ask questions. I once tried to learn the guitar from videos. My fingers were in the wrong place for a month because nobody told me.
@Đời sống
Give one reason why people should cook at home.|tốt cho sức khỏe|One reason is that home-cooked food is healthier. When my father started cooking at home, he used less salt and oil. After three months, his doctor said that his heart was much better.
Give one reason why living in a big city is exciting.|nhiều hoạt động|One reason is that there is always something to do. In my city, for example, I can go to a concert, a museum, or a night market on any weekend, and many of these events are free.
Give one reason why living in the countryside is better.|yên tĩnh, không khí sạch|One reason is that it is quiet and the air is clean. My grandparents live in a small village. Whenever I stay with them, I sleep well and wake up without an alarm clock.
Give one reason why people should save money every month.|có việc bất ngờ|One reason is that unexpected things can happen. Last year, my motorbike broke down, and the repair cost a lot. I didn't have to borrow money because I had saved a little every month.
Give one reason why pets are good for people.|bớt cô đơn|One reason is that pets help people feel less lonely. For example, my neighbor lives alone, but she has a small dog. She walks it every day, and she has made many friends in the park.
@Công nghệ và xã hội
Give one reason why cities need more buses.|giảm kẹt xe|One reason is that buses reduce traffic. One bus can carry forty people, and forty cars take up a whole street. If there were more buses in my city, I think people would get to work faster.
Give one reason why people should use less plastic.|rác khó phân hủy|One reason is that plastic stays in nature for a very long time. Last summer, I helped clean a beach, and we found bottles that were more than twenty years old.
Give one reason why shops should accept cards.|khách không cần mang tiền mặt|One reason is that many people don't carry cash anymore. Last week, I wanted to buy a coffee, but the shop took only cash. I left and went to another café.
Give one reason why smartphones can hurt friendships.|không nói chuyện với nhau|One reason is that people look at their screens instead of talking. When I have dinner with my friends, we put our phones in a bag. As a result, we have much better conversations.
Give one reason why museums should be free.|ai cũng được học|One reason is that everyone should have a chance to learn. A family of five often can't pay for five tickets. When the museum in my town became free, many more children started to visit.`);

/* ----- Viết ----- */
// Viết một câu trong email: tình huống|câu mẫu|câu mẫu khác
rows("ml",`
@Mở đầu
Cảm ơn ông Harris vì email về khóa đào tạo.|Thank you for your e-mail about the training course.|Thank you for contacting me about the training course.
Nói bạn viết thư để hỏi về căn hộ trong quảng cáo.|I am writing to ask about the apartment in your advertisement.|I am writing about the apartment that you advertised.
Xin lỗi vì trả lời muộn.|I apologize for my late reply.|I am sorry that it took me so long to answer.
Nói bạn rất vui khi biết tin về cửa hàng mới.|I was very happy to hear about the new store.|It was great to hear the news about your new store.
Nói bạn là khách hàng quen đã năm năm.|I have been a customer of yours for five years.|I have been shopping at your store for five years.
@Hỏi thông tin
Hỏi giá phòng cho hai người một đêm.|Could you please tell me the price of a double room for one night?|How much is a double room per night?
Hỏi buổi hội thảo kéo dài bao lâu.|I would like to know how long the seminar will last.|Could you tell me how long the seminar will be?
Hỏi có giảm giá cho nhóm không.|Do you offer a discount for groups?|Is there a special price for groups?
Hỏi cần mang theo giấy tờ gì.|What documents should I bring with me?|Could you let me know which documents I need to bring?
Hỏi hạn chót nộp đơn.|When is the deadline for applications?|Could you please tell me the deadline for applying?
@Nhờ và yêu cầu
Nhờ gửi lại hóa đơn.|Could you please send me the invoice again?|I would appreciate it if you could send the invoice again.
Yêu cầu hoàn tiền cho món hàng hỏng.|I would like to receive a refund for the broken item.|Could you please give me a refund for the damaged item?
Nhờ đổi cuộc họp sang chiều thứ Tư.|Would it be possible to move the meeting to Wednesday afternoon?|Could we change the meeting to Wednesday afternoon?
Nhờ trả lời trước thứ Sáu.|Please let me know your answer by Friday.|I would be grateful if you could reply by Friday.
Xin một phòng không hút thuốc.|I would like a nonsmoking room, please.|If possible, I would prefer a nonsmoking room.
@Báo vấn đề
Báo rằng hàng chưa đến dù đã đặt hai tuần trước.|I placed an order two weeks ago, but it has not arrived yet.|My order has not arrived, although I placed it two weeks ago.
Báo rằng có một cái ly bị vỡ khi mở hộp.|When I opened the box, one of the glasses was broken.|One of the glasses was already broken when I opened the box.
Báo rằng bạn bị tính tiền hai lần.|I was charged twice for the same item.|There is a mistake on my bill because I was charged twice.
Báo rằng bạn không thể dự họp vì phải đi công tác.|Unfortunately, I cannot attend the meeting because I will be on a business trip.|I am afraid that I will miss the meeting because of a business trip.
Báo rằng đường dẫn trên trang web không hoạt động.|The link on your website does not work.|I tried the link on your website, but it did not work.
@Đề xuất
Đề nghị tổ chức tiệc ở công viên.|I suggest that we have the party in the park.|How about having the party in the park?
Đề nghị bắt đầu sớm hơn 30 phút.|It might be better to start thirty minutes earlier.|I would suggest starting thirty minutes earlier.
Đề nghị khảo sát ý kiến nhân viên.|We could ask the employees for their opinions.|One idea is to do a short survey of the employees.
Đề nghị thuê thêm người vào cuối tuần.|I recommend hiring more people for the weekend.|Perhaps we should hire extra staff on weekends.
Đề nghị gặp nhau để bàn chi tiết.|Why don't we meet to discuss the details?|Perhaps we could meet and talk about the details.
@Kết thư
Nói bạn mong nhận được hồi âm.|I look forward to hearing from you.|I look forward to your reply.
Mời người nhận liên hệ nếu có câu hỏi.|Please contact me if you have any questions.|If you have any questions, please let me know.
Cảm ơn trước vì sự giúp đỡ.|Thank you in advance for your help.|Thank you very much for your help.
Nói bạn đính kèm sơ yếu lý lịch.|I have attached my résumé to this e-mail.|Please find my résumé attached.
Nói bạn mong gặp họ vào tuần sau.|I look forward to meeting you next week.|I hope to see you next week.`);

// Chọn câu hợp với email công việc: tình huống|đúng|sai|sai|giải thích
rows("to",`
@Câu quá thân mật
Nhờ khách hàng gửi địa chỉ.|Could you please send me your address?|Send me your address now, OK?|Hey, what's your address again? I need it soon.|Could you please + V là cách nhờ an toàn nhất.
Từ chối lời mời của đối tác.|Unfortunately, I will not be able to attend.|No way, I'm much too busy for that kind of party.|Nah, I can't make it, sorry about that!|Unfortunately báo trước tin không vui, giọng nhẹ hơn.
Mở đầu thư gửi người chưa quen.|Dear Mr. Coleman,|Hey there, Coleman!|What's up, Mr. Coleman?|Dear + Mr./Ms. + họ.
Kết thư gửi công ty.|Sincerely,|Bye for now, and take care!|Lots of love,|Sincerely hoặc Best regards. Lots of love chỉ dùng cho người thân.
Báo sẽ gửi tài liệu trễ.|I am sorry, but the report will be one day late.|My bad, you'll get the report tomorrow or so.|The report is late this time, so just wait for it.|Xin lỗi, nêu rõ trễ bao lâu.
Khen dịch vụ của khách sạn.|I was very pleased with your service.|Your service was super cool, guys, and I loved it!|You guys totally rock!|be pleased with = hài lòng với.
@Câu nghe ra lệnh, trách móc
Đòi lại tiền cho món hàng lỗi.|I would like to request a refund.|Give me my money back right now, or I'll be angry.|You must return my money, or else!|I would like to + V thay cho I want.
Nhắc đồng nghiệp gửi số liệu.|I was wondering if you have had time to finish the figures.|Why haven't you finished the figures yet?|You always forget to send me the figures.|I was wondering if... là lời nhắc nhẹ nhàng.
Nói khách điền thiếu mẫu đơn.|It seems that one part of the form is missing.|You forgot to fill in the form correctly, so look at it.|You made a mistake, so do the form again.|It seems that... tránh đổ lỗi trực tiếp.
Không đồng ý với ý kiến của sếp.|I understand your point, but I have a different idea.|I think that you are completely wrong about this.|That idea is bad, and it will never work.|Công nhận ý của người kia trước, rồi mới nêu ý mình.
Yêu cầu dời lịch hẹn.|Would it be possible to change the appointment?|You need to change the appointment for me, and do it today.|I want another day for the appointment.|Would it be possible to + V rất lịch sự.
Nhờ khách tắt điện thoại trong cuộc họp.|We would appreciate it if you could turn off your phone.|Turn off your phone when you are in here.|Phones are not OK with us in the meeting.|would appreciate it if + could.
@Câu không rõ ý
Hẹn thời gian gặp.|Are you available on Tuesday at 2 P.M.?|Are you free sometime, maybe next week or later?|Let's meet when the time is good for people.|Nêu ngày giờ cụ thể thì người nhận trả lời được ngay.
Nêu vấn đề với đơn hàng.|I ordered a black desk, but I received a white one.|There is something not right with the thing that I ordered.|I am not happy with my order at all.|Nói rõ đặt gì, nhận được gì.
Dòng tiêu đề cho thư xin nghỉ phép.|Subject: Vacation request, July 5 to 9|Subject: Hello from me, please read|Subject: A question about something|Tiêu đề nên có việc gì và khi nào.
Nói rõ bạn ứng tuyển vị trí nào.|I am applying for the position of office assistant.|I am interested in working at a company like yours.|I saw your advertisement last week, and I really need a job.|apply for the position of + tên vị trí.
Xác nhận sẽ tham gia hội thảo.|I am happy to confirm that I will attend the workshop.|I think that maybe I can go to the workshop if nothing happens.|The workshop sounds like a nice idea.|confirm that + câu khẳng định rõ ràng.
Cảm ơn về cuộc phỏng vấn.|Thank you for taking the time to interview me on Monday.|Thank you for that thing on Monday with everyone.|Monday was good, and I hope it was for you, too.|Nói rõ cảm ơn vì việc gì.`);

// Xếp các câu của email theo thứ tự: tên|câu 1|câu 2...
rows("eo",`
Hỏi về lớp vẽ|Dear Ms. Alvarez,|I saw your advertisement for a painting class, and I would like to join.|However, I have never painted before, so is the class suitable for beginners?|I would also like to know what materials I need to buy.|I look forward to hearing from you.|Sincerely, Hanh Le
Phàn nàn về đôi giày|Dear Customer Service,|On May 2, I bought a pair of shoes from your website.|When they arrived, I noticed that they were two different sizes.|I have attached a photo so that you can see the problem.|Could you please send me the correct pair this week?|Best regards, Quang Do
Xin nghỉ phép|Dear Mr. Webb,|I would like to take three days off, from June 10 to June 12.|My brother is getting married, and I need to help my family.|Before I leave, I will finish the monthly report.|During those days, Linh can answer any urgent questions.|Thank you for your understanding.
Mời dự tiệc chia tay|Hello, everyone,|As you know, Martin is leaving our company at the end of this month.|To thank him for his ten years of work, we are planning a small party.|It will be held on Thursday at five o'clock in the cafeteria.|If you can come, please tell me by Tuesday so that I can order enough food.|See you there, Rosa
Trả lời khách về đơn hàng trễ|Dear Mrs. Novak,|Thank you for your message about your order.|I am very sorry that it has not arrived yet.|The delay was caused by a problem at our warehouse.|Your package was sent this morning, and it should reach you tomorrow.|To apologize, we would like to offer you 10 percent off your next order.
Cảm ơn sau phỏng vấn|Dear Mr. Okada,|Thank you for meeting with me yesterday about the sales position.|I enjoyed learning about your team and its plans for next year.|After our talk, I am even more interested in the job.|If you need any more information, please let me know.|I hope to hear from you soon.
Đặt phòng họp ở khách sạn|Dear Grand Lake Hotel,|Our company is planning a one-day meeting for thirty people in September.|We would like to rent a room with a projector and a screen.|In addition, we will need lunch for everyone.|Could you please send me a price for all of this?|Best regards, Thao Vu
Góp ý với quản lý tòa nhà|Dear Building Manager,|I live in apartment 7B, and I am writing about the elevator.|It has stopped working three times this month.|This is especially hard for my neighbor, who uses a wheelchair.|I suggest that you replace the old parts instead of repairing them again.|Please tell us when the work will be done.
Đổi lịch hẹn nha sĩ|Dear Dr. Simmons,|I have an appointment with you next Monday at nine o'clock.|Unfortunately, I have just learned that I must travel for work that day.|Would it be possible to see you on Wednesday or Thursday instead?|Either morning would be fine for me.|I apologize for the change, and thank you for your help.
Giới thiệu nhân viên mới|Dear team,|I am pleased to tell you that Priya Nair will join us on Monday.|She has worked in marketing for six years, most recently at a travel company.|In her new role, she will look after our website.|Please stop by her desk and introduce yourselves.|I am sure you will all make her feel welcome.`);

// Dàn ý bài luận: đề|câu hỏi|đúng|sai|sai|giải thích
rows("ts",`
@Câu nêu luận điểm
Is it better to live near work?|Câu mở bài nào nêu ý kiến rõ nhất?|In my opinion, living near work is better because it saves time and money.|Many people live near their work, and many other people live far from it.|This essay is about where people live and where they work every day.|Câu luận điểm phải chọn một phía và báo trước lý do.
Should students wear uniforms?|Câu mở bài nào nêu ý kiến rõ nhất?|I believe students should wear uniforms for two main reasons.|Uniforms are clothes that students wear every day at some schools.|Some uniforms are blue, while others are green or gray.|Hai câu sai chỉ nêu sự thật, không có ý kiến.
Should companies give free lunches?|Câu mở bài nào nêu ý kiến rõ nhất?|I think free lunches are a good idea because they keep employees healthy and happy.|Lunch is a meal that people eat in the middle of the day.|There are good things and bad things about lunch at companies, as we all know.|"good things and bad things" chưa cho biết người viết nghĩ gì.
Is travel the best way to learn?|Câu mở bài nào nêu ý kiến rõ nhất?|Although books are useful, I believe that people learn more by traveling.|People travel by plane, train, bus, and sometimes by ship.|I am going to write about travel and books and learning in this essay.|Although ở đầu giúp nhắc ý ngược lại rồi nêu ý mình.
Should shops close on Sundays?|Câu mở bài nào nêu ý kiến rõ nhất?|In my view, shops should stay open on Sundays for the good of customers.|On Sundays, some shops are open all day, and some other shops are closed.|I went to a shop last Sunday, but it was closed.|In my view = in my opinion.
@Ví dụ khớp với lý do
Lý do: Exercise reduces stress.|Ví dụ nào làm rõ lý do này?|After I started running, I felt calmer during busy weeks at work.|My running shoes were expensive, but they are very comfortable.|There are three gyms in my town, and the newest one also has a large pool.|Ví dụ phải cho thấy tập thể dục thì bớt căng thẳng.
Lý do: Working in a team brings new ideas.|Ví dụ nào làm rõ lý do này?|A new member of our team suggested a design that nobody had thought of.|My team has seven members, and we all sit together on the third floor.|I sometimes finish my work faster when I am alone.|Câu thứ ba còn chống lại lý do.
Lý do: Online shopping saves time.|Ví dụ nào làm rõ lý do này?|I ordered a week of groceries in ten minutes while I was on the bus.|I once bought a jacket online, but the color was different from the picture.|Many online shops sell shoes, books, and electronics.|Có con số "ten minutes" nên ví dụ rất rõ.
Lý do: Children need time to play outside.|Ví dụ nào làm rõ lý do này?|My son sleeps better on days when he plays in the park.|My son's favorite toy is a small wooden train from his uncle.|The park near our house has twelve old trees.|Ví dụ cho thấy lợi ích của việc chơi ngoài trời.
Lý do: A high salary does not always make people happy.|Ví dụ nào làm rõ lý do này?|My uncle earned a lot at a bank, but he quit because he never saw his children.|My uncle works at a bank in the center of the city.|A high salary can pay for a bigger house, a new car, and long trips to other countries.|Người lương cao vẫn bỏ việc: đúng ý cần chứng minh.
@Từ nối giữa các ý
The bus is cheap. ___, it is better for the environment.|Chọn từ nối đúng.|In addition|However|For example|Thêm một lý do cùng chiều: In addition.
Many people like big cities. ___, I prefer small towns.|Chọn từ nối đúng.|However|Therefore|For instance|Hai ý trái ngược: However.
Our office moved closer to the station. ___, fewer people arrive late.|Chọn từ nối đúng.|As a result|On the other hand|In addition|Câu sau là kết quả của câu trước.
There are many ways to save water. ___, you can take shorter showers.|Chọn từ nối đúng.|For example|In conclusion|However|Câu sau là một cách cụ thể.
Some students learn well alone. ___, others need a group.|Chọn từ nối đúng.|On the other hand|For example|As a result|So sánh hai nhóm khác nhau.
The plan is expensive. ___, it will take three years. For these reasons, I am against it.|Chọn từ nối đúng.|Moreover|However|Instead|Hai lý do cùng chiều để phản đối.
@Câu kết bài
Đề: Is it better to work in a small company?|Câu kết nào phù hợp nhất?|In conclusion, I would choose a small company because I can learn more and know everyone.|In conclusion, a third reason is that small companies have small offices and few desks.|In conclusion, I am not sure which one is better, so please decide for yourself.|Kết bài nhắc lại ý kiến và lý do, không thêm lý do mới.
Đề: Should people read more books?|Câu kết nào phù hợp nhất?|For these reasons, I believe that people should make time to read every day.|For example, my favorite book is about a boy and a horse.|Next, I will explain why people should read more books in their free time.|For example và Next không dùng để kết bài.
Đề: Should cities build more parks?|Câu kết nào phù hợp nhất?|To sum up, more parks would make cities healthier and more pleasant places to live.|To sum up, there is a park near my house, and it has a small lake.|To sum up, some people in cities also like shopping malls, cafés, and movie theaters.|To sum up + tóm lại ý chính.
Đề: Do phones make life better?|Câu kết nào phù hợp nhất?|Overall, phones have made my life easier, although we should use them carefully.|Overall, my phone is black, and I bought it two years ago.|Overall, phones were invented a long time ago by clever people.|Câu kết có thể nhắc một điểm hạn chế nhỏ, miễn là ý chính vẫn rõ.`);

// Phát triển ý: câu chủ đề|gợi ý|bài mẫu
rows("ev",`
@Công việc
Flexible working hours help employees.|Ai được lợi, trong trường hợp nào? / Một ví dụ có tên, có thời gian / Kết quả ra sao?|Flexible working hours help employees, especially those with families. For example, my coworker Thu takes her son to school every morning. When our office opened at eight, she was often late and worried. Now she can start at nine and finish at six. As a result, she works better, and she no longer feels stressed.
Learning new skills is important for every worker.|Vì sao công việc thay đổi? / Ví dụ về một người học kỹ năng mới / Kết quả|Learning new skills is important for every worker because jobs change quickly. My uncle, for instance, repaired cars for twenty years. When electric cars became popular, he took an evening course about them. Today, he is the only person in his garage who can repair these cars, and his salary has gone up.
A clean office makes people work better.|Bừa bộn gây ra chuyện gì? / Ví dụ / Kết quả|A clean office makes people work better because they can find things quickly. In my old office, there were papers on every desk, and we lost an important contract. After that, our manager asked us to clean our desks every Friday. We never lost a document again, and the room felt much more pleasant.
Working with difficult people can teach us something.|Học được điều gì? / Ví dụ / Bài học|Working with difficult people can teach us to be patient. In my first job, one customer complained about everything. At first, I was upset. Then I learned to listen carefully and ask short questions. In the end, he became one of our best customers, and I became much better at my job.
@Học tập
Reading every day improves language skills.|Vì sao? / Bạn hoặc người quen đọc gì, bao lâu? / Kết quả|Reading every day improves language skills because we see the same words many times. Last year, I started to read one short article in English before bed. In the beginning, I had to look up almost every word. After six months, I could understand most articles without a dictionary, and my writing was better, too.
Students should do group projects.|Kỹ năng nào học được? / Ví dụ / Kết quả|Students should do group projects because they learn how to share work. In my last year of school, four of us made a short film about our town. One person wrote the story, and another used the camera. We argued sometimes, but we learned to listen to each other. These skills are useful in any job.
Taking breaks helps students learn.|Vì sao não cần nghỉ? / Ví dụ / Kết quả|Taking breaks helps students learn because nobody can pay attention for hours. When I prepared for my exams, I used to study all evening without stopping. I was tired, and I forgot everything. Then I began to rest for ten minutes every hour. I studied less, but I remembered more.
@Đời sống
People should walk more.|Lợi ích / Ví dụ / Kết quả|People should walk more because it is an easy way to stay healthy. My mother does not like sports, but she walks around the lake every morning. She has done this for two years. She sleeps well, and she has made several new friends on her walks. It does not cost her anything.
Eating with the family is a good habit.|Vì sao? / Bữa ăn ở nhà bạn / Cảm giác|Eating with the family is a good habit because it gives people time to talk. In my home, we turn off the television at dinner, and everyone tells one story about the day. Last month, my brother told us about a problem at school during dinner. We were able to help him before it became serious.
Traveling alone can make people more confident.|Phải tự làm những gì? / Ví dụ / Kết quả|Traveling alone can make people more confident because they have to solve problems by themselves. Two years ago, I went to Hue on my own. I missed my bus and lost my map on the first day. I had to ask strangers for help. By the end of the trip, I was not afraid to talk to anyone.
Small shops are important for a town.|Khác siêu thị ở điểm nào? / Ví dụ / Kết quả|Small shops are important for a town because the owners know their customers. The lady at the shop on my street keeps fresh bread for my grandmother every day. When my grandmother did not come one morning, the lady called us. A large supermarket could never do that.
@Công nghệ và xã hội
Technology saves time for busy people.|Công nghệ nào? / Trước và sau / Kết quả|Technology saves time for busy people. A few years ago, I had to go to the bank and wait in line to pay my bills. It often took an hour. Now I can pay everything on my phone in five minutes. I use the extra time to study English or play with my daughter.
Cities should have more places for bicycles.|Vấn đề hiện nay / Giải pháp / Kết quả|Cities should have more places for bicycles because many people are afraid to ride on busy roads. In my city, there was no bicycle lane until last year. After the city built one along the river, I saw many more people on bicycles. The air is cleaner, and the streets are quieter.
Being kind to strangers makes a community better.|Một việc nhỏ / Ví dụ / Ảnh hưởng|Being kind to strangers makes a community better because kindness is easy to pass on. One rainy evening, a stranger shared her umbrella with me and walked with me to my door. The next week, I helped a tourist who was lost. If everyone does one small thing like this, people will feel safer.`);

/* ----- Bài theo dạng đề, chỉ có trong kho ----- */
TASKS.push(...[
...[
["n1","Tin nhắn thoại của nhà hàng","Thank you for calling the Lemon Tree Restaurant. We are closed right now, but we will be happy to help you tomorrow. Our opening hours are from eleven A.M. to ten P.M., Tuesday through Sunday. To book a table, please leave your name, your phone number, and the number of guests after the tone."],
["n2","Quảng cáo cửa hàng nội thất","Is your living room too dark, too crowded, or just too old? Visit Hartman's Furniture this weekend for our biggest sale of the season! All sofas, tables, and lamps are thirty percent off. Our friendly designers will help you choose the perfect style, and delivery is free within the city. Don't wait. The sale ends on Sunday!"],
["n3","Thông báo trên máy bay","Good afternoon, ladies and gentlemen. This is your captain speaking. In about twenty minutes, we will begin our descent into Vancouver. The weather is cool and cloudy, with a light wind from the west. Please return to your seats, fasten your seat belts, and put away all large items. Thank you for flying with us today."],
["n4","Dự báo thời tiết","Now, here is the weather for the weekend. Saturday will be sunny and warm, so it will be a perfect day for the beach, the park, or a walk in the hills. On Sunday, however, heavy rain is expected in the afternoon. If you are planning to travel, please check the roads before you leave home."],
["n5","Hướng dẫn tham quan nhà máy","Welcome to the Bellamy Chocolate Factory. My name is Oscar, and I'll be your guide this morning. During the tour, you will see how we roast, mix, and wrap our famous chocolates. For your safety, please wear the hats that we have given you. At the end, everyone will receive a small box of chocolates to take home."],
["n6","Giới thiệu chương trình radio","You are listening to City Morning on ninety-eight point five FM. Coming up in the next hour, we will talk to a local farmer, a young musician, and the owner of a very unusual hotel. But first, let's find out what is happening on the roads. Here is Amanda Fields with the traffic report."]
].map(([i,title,text])=>({id:"s-read-"+i,type:"read",title,text})),
...[
["copier","This picture was taken in an office. In the middle, a man with glasses is using a photocopier. He is pressing a button on the machine. Next to him, a woman is holding a stack of papers. I think she is waiting for her turn. In the background, I can see a bulletin board on the wall and a plant in the corner. They look busy."],
["fishing","This picture was taken at a lake. In the foreground, a man in a hat is sitting at the end of a wooden dock, and he is fishing. Next to him, there is a bucket with a fish in it. Two ducks are swimming on the water. In the background, I can see some mountains. The place looks very peaceful, and I think the man is enjoying his day off."],
["florist","This picture was taken in a flower shop. On one side of the counter, a florist in a green apron is handing some flowers to a customer. The customer is standing in front of the counter. There is also a cash register on the counter. Behind them, there are many buckets of colorful flowers on the shelves. Maybe the flowers are a gift for someone."],
["moving","This picture was taken outside a house. In the middle, two men are carrying a sofa together. It looks heavy. On the left, there is a moving van, and its back doors are open. On the grass, I can see several cardboard boxes and a floor lamp. I think a family is moving into this house today."],
["beach","This picture was taken on a beach on a sunny day. In the middle, there are two empty chairs under a large striped umbrella. Between the chairs, there is a small table with a drink on it. In the background, I can see a sailboat on the sea. There are no people in the picture. It looks like a perfect place to relax."],
["seminar","This is a picture of a seminar room. There are no people in it. In the foreground, many chairs are arranged in rows, and they are facing a large screen. On the left, there is a stand with a microphone. A projector is hanging from the ceiling. The room is clean and quiet. I think a seminar is going to start soon."],
["bikes","This picture was taken on a street. In the foreground, four bicycles are parked in a row next to a brick wall. One of them has a basket full of flowers. On the wall, there is a sign for bicycle parking. Above the bicycles, I can see two windows with flower boxes. The street looks pretty, and I think it is in a small town."],
["delivery","This picture was taken in front of a house. On one side, a delivery man in a red cap is handing a package to a woman. The woman is standing at her front door. There is a doormat in front of the door and a mailbox by the path. In the background, a white van is parked on the street. Maybe the woman bought something online."]
].map(([s,m],i)=>({id:`s-pic-n${i+1}`,type:"pic",title:picT(s),scene:s,model:[m]})),
...[
["Điện thoại di động","Imagine that a phone company wants to learn more about its customers. You have agreed to take part in a telephone interview about mobile phones.",
 ["How long have you had your phone, and where did you buy it?","What do you use your phone for most often?","If you bought a new phone, what would be the most important thing for you? Why?"],
 ["I have had my phone for two years. I bought it at an electronics store near my house.","I use it most often to send messages to my friends and to watch short videos.","The most important thing for me would be the battery. I am outside all day for work, and I can't always charge my phone. My phone now lasts only five hours, so I have to carry a heavy charger. If the battery lasted two days, my life would be much easier. The price is also important, but a good battery comes first."]],
["Tập thể dục","Imagine that a health magazine is preparing an article. You have agreed to take part in a telephone interview about exercise.",
 ["How often do you exercise, and what do you do?","Where is the best place to exercise in your area?","Do you prefer to exercise alone or with other people? Why?"],
 ["I exercise three times a week. I usually go running or play badminton.","The best place is the park near the river because it is large and has many trees.","I prefer to exercise with other people. First, it is more fun because we can talk and laugh. Second, my friends make me keep going. For example, last winter I wanted to stop running because it was cold, but my friend waited for me every morning, so I couldn't stay in bed."]],
["Du lịch trong nước","Imagine that a travel website is doing a survey. You have agreed to take part in a telephone interview about short trips.",
 ["When was the last time you took a short trip, and where did you go?","Who do you usually travel with?","Is it better to stay in a hotel or with a local family when you travel? Why?"],
 ["The last time was in July. I went to a small town by the sea for three days.","I usually travel with two friends from university. We have the same hobbies.","I think it is better to stay with a local family. You can eat home-cooked food and learn how people really live. On my last trip, the family showed us a quiet beach that was not on any map. A hotel may be more comfortable, but you don't remember it for very long."]],
["Đồ ăn mang về","Imagine that a food delivery company is planning a new service. You have agreed to take part in a telephone interview about ordering food.",
 ["How often do you order food, and what do you usually order?","How long are you willing to wait for your food?","What could a delivery company do to make its service better?"],
 ["I order food about once a week, and I usually order noodles or fried chicken.","I am willing to wait for about thirty minutes. If it takes longer, the food gets cold.","I think a delivery company should show the real time when the food will arrive. Sometimes the app says twenty minutes, but I wait for almost an hour. It should also use paper boxes instead of plastic ones because that is better for the environment. If a company did these two things, I would use it more often."]],
["Khu phố của bạn","Imagine that someone from another country is going to move to your town. You are having a telephone conversation about your neighborhood.",
 ["What kinds of shops are there in your neighborhood?","What is the best way to travel around your town?","I have two small children. Is your neighborhood a good place for them? Why or why not?"],
 ["There is a small supermarket, a bakery, a bookshop, and many cafés.","The best way is by motorbike because the roads are small. There are also two bus lines.","Yes, I think it is a very good place for children. There is a primary school only five minutes away, so they can walk there. There is also a park with a playground, and many families go there in the evening. In addition, the streets are quiet at night. I'm sure your children will make friends quickly."]],
["Học kỹ năng mới","Imagine that a community center is planning new classes. You have agreed to take part in a telephone interview about learning new skills.",
 ["What was the last new skill you learned, and who taught you?","What time of day would be best for you to take a class?","Which class would you choose: cooking, photography, or public speaking? Why?"],
 ["The last skill I learned was swimming. My cousin taught me last summer.","The evening would be best for me, after seven o'clock, because I work until six.","I would choose public speaking. At work, I have to give a short presentation every month, and I always feel nervous. If I took a class, I could practice in front of other people and get advice from a teacher. It would help me in my job, and I could also use this skill at weddings and family events."]]
].map(([title,intro,ask,model],i)=>({id:`s-resp-n${i+1}`,type:"resp",title,intro,ask,model})),
...[
["Lịch khóa học nhiếp ảnh",`Riverside Art School: Photography Course
Tuesdays, 6:30–8:30 P.M. · Room 12

May 6     Using your camera (Elena Marsh)
May 13    Light and color (Elena Marsh)
May 20    No class
May 27    Taking pictures of people (guest: Joe Lim)
June 3    Outdoor trip to Riverside Bridge
June 10   Student show, main hall

Cost: $120 (bring your own camera)`,"Hello, I'm interested in your photography course. I have a few questions, and I hope you can help me.",
 ["What day of the week is the course, and what time does it start?","I understand that the school will give me a camera. Is that right?","I may miss the classes in May. What will happen in June?"],
 ["The course is on Tuesdays, and it starts at six thirty in the evening.","I'm afraid that's not right. You need to bring your own camera.","There are two events in June. On June third, the class will take an outdoor trip to Riverside Bridge. Then, on June tenth, there will be a student show in the main hall, where you can see everyone's pictures."]],
["Chương trình tiệc cuối năm",`Annual Staff Party
Friday, December 19 · Hotel Bellevue, Garden Hall

6:00   Doors open, drinks
6:45   Speech by the president, Ms. Ortega
7:00   Dinner
8:15   Employee awards
8:45   Live music by the Blue Lamps
11:00  End of party

Each employee may bring one guest.
Shuttle bus from the office: 5:30 and 6:15`,"Hi, this is Marcus from accounting. I can't find the e-mail about the staff party. Could you give me some information?",
 ["Where is the party, and what time do the doors open?","I'd like to bring my wife and my two sons. Is that OK?","What will happen after dinner?"],
 ["The party is in the Garden Hall at the Hotel Bellevue. The doors open at six o'clock.","I'm sorry, but each employee may bring only one guest. So you can bring your wife, but not your sons.","After dinner, there are two things on the program. At eight fifteen, the employee awards will be given. Then, at eight forty-five, a band called the Blue Lamps will play live music. The party will end at eleven o'clock."]],
["Bản lý lịch ứng viên",`Résumé: Daniel Osei
Position wanted: Assistant hotel manager

Education
  Degree in Tourism, Weston College, 2019
Work experience
  2021–now     Front desk supervisor, Palm Court Hotel
  2019–2021    Receptionist, City Inn
Languages
  English, French, basic Spanish
Other skills
  First aid certificate, driver's license`,"Hello, I'm interviewing Daniel Osei this afternoon, but I left his résumé at home. Can you tell me a few things about him?",
 ["Where did he study, and when did he finish?","He works at City Inn now, doesn't he?","We have many guests from other countries. What languages and other skills does he have?"],
 ["He studied tourism at Weston College, and he finished in 2019.","No, he doesn't. He worked there until 2021. Now he is a front desk supervisor at the Palm Court Hotel.","He speaks English and French, and he also knows basic Spanish. In addition, he has a first aid certificate and a driver's license. These skills could be very useful for our guests."]],
["Lịch triển lãm thương mại",`Green Home Trade Show
March 21–22 · Exhibition Center, Hall C

Saturday, March 21
10:00   Doors open
11:00   Talk: Solar Power at Home (Ivan Petrov)
2:00    Show: Kitchens of the Future
Sunday, March 22
10:00   Doors open
11:30   Talk: Saving Water (Dr. Grace Kim)
3:00    Workshop: Build a Garden Box (limit: 15 people)

Tickets: $8 per day, $14 for both days`,"Hi, I'm thinking about visiting the Green Home Trade Show. Can I ask you some questions?",
 ["Where is the trade show, and what are the dates?","I heard that a ticket for both days is sixteen dollars. Is that correct?","I can only come on Sunday. What can I see on that day?"],
 ["It is in Hall C at the Exhibition Center, on March twenty-first and twenty-second.","No, that's not correct. A ticket for both days is only fourteen dollars.","On Sunday, the doors open at ten. At eleven thirty, Dr. Grace Kim will give a talk about saving water. Then, at three o'clock, there is a workshop where you can build a garden box. Only fifteen people can join the workshop, so please come early."]]
].map(([title,info,intro,ask,model],i)=>({id:`s-info-n${i+1}`,type:"info",title,info,intro,ask,model})),
...[
["Ăn ngoài hay nấu ở nhà","Some people prefer to eat at restaurants. Others prefer to cook at home. Which do you prefer? Give reasons and examples to support your opinion.",
 "I prefer to cook at home for two reasons. First, it is cheaper. For example, a dinner for my family at a restaurant costs about thirty dollars, but I can make the same meal at home for ten. We use the money we save to travel in summer. Second, cooking brings my family together. My daughter washes the vegetables, and my husband sets the table. We talk about our day while we work. Restaurants are nice for special days, but for these reasons, I would rather cook at home."],
["Quản lý trẻ hay lớn tuổi","Do you agree or disagree with the following statement? Young people can be good managers. Give reasons and examples to support your opinion.",
 "I agree that young people can be good managers. First of all, they often have new ideas. My manager is only twenty-eight. When she joined us, she changed our long weekly meeting into a short daily one, and now we solve problems much faster. In addition, young managers understand technology well. She taught the whole team to use a new program in two days. Of course, experience is important, but people can learn from their coworkers. That is why I believe age is not a problem."],
["Cấm dùng điện thoại trong họp","Do you think that employees should be allowed to use their phones during meetings? Give reasons and examples to support your opinion.",
 "I don't think employees should be allowed to use their phones during meetings. The first reason is that phones make people stop listening. At my last job, one coworker always read messages in meetings, and we had to repeat everything for him. The second reason is that it is not polite to the speaker. When I gave my first presentation, two people were looking at their screens, and I felt terrible. If there is an emergency, people can leave the room. For these reasons, phones should be put away."],
["Mua đồ mới hay đồ cũ","Some people like to buy used things. Others buy only new things. Which do you think is better? Give reasons and examples to support your opinion.",
 "In my opinion, it is better to buy used things when it is possible. One reason is the price. Last year, I bought a used desk for fifteen dollars. A new one would cost at least eighty. Another reason is that it is good for the environment. If we use things for a longer time, we throw away less. My bicycle, for instance, had two owners before me, and it still works perfectly. I would buy some things new, such as shoes, but in general, I think used things are a smart choice."],
["Thi cử có cần thiết","Do you agree or disagree with the following statement? Tests are a good way to measure what people know. Give reasons and examples to support your opinion.",
 "I disagree that tests are always a good way to measure what people know. First, some people get nervous. My brother speaks English very well, but he gets low scores because he is afraid of exams. Second, tests often show only what we remember, not what we can do. I got a good score in my driving theory test, but I couldn't park a car until I practiced for weeks. I think projects and real tasks show people's skills better. That is why I don't completely trust tests."],
["Khách hàng luôn đúng","Do you agree or disagree with the following statement? The customer is always right. Give reasons and examples to support your opinion.",
 "I disagree with this statement for two reasons. First, customers sometimes make mistakes. When I worked at a phone shop, a man said that his phone was broken, but he had only turned off the sound. I explained it politely, and he laughed. Second, employees need respect, too. If a manager always agrees with rude customers, good workers will leave. I think a company should listen to every customer carefully, but it should also be honest. In short, customers are important, but they are not always right."]
].map(([title,q,m],i)=>({id:`s-op-n${i+1}`,type:"op",title,ask:[q],model:[m]})),
...[
["meeting","laptop / on","There is an open laptop on the table."],
["cafe","menu / wall","There is a large menu on the wall of the café."],
["warehouse","box / shelf","Many boxes are stacked on the tall shelves."],
["busstop","bench / and","A man is sitting on a bench and reading a newspaper."],
["park","sit / with","A man is sitting on a bench with his dog."],
["kitchen","vegetable / counter","There are some vegetables on the kitchen counter."],
["ladder","hold / while","A woman is holding the ladder while a man paints the wall."],
["harbor","boat / tie","Three small boats are tied to the dock."],
["market","man / look at","A man is looking at a piece of fruit in the supermarket."],
["library","lamp / table","There is a lamp on the table between the two people."],
["airport","traveler / line","Three travelers are standing in line at the check-in counter."],
["diner","chair / around","There are empty chairs around the tables."],
["truck","box / ground","Several boxes are stacked on the ground next to the truck."],
["street","tree / along","There are many trees along the street."],
["music","listen / while","Three people are listening while a man plays the guitar."],
["crosswalk","car / because","The car has stopped because some people are crossing the street."],
["gym","run / and","A man is running on a treadmill, and a woman is lifting weights."],
["fishing","duck / water","Two ducks are swimming on the water near the dock."],
["living","cat / next to","A cat is sleeping next to the man on the sofa."],
["delivery","van / behind","A white van is parked on the street behind the delivery man."]
].map(([s,w,m],i)=>({id:`w-sent-n${i+1}`,type:"sent",title:picT(s),scene:s,words:w,ask:[`Viết MỘT câu tả tranh, dùng: ${w}`],model:[m]})),
...[
["Khai trương phòng tập",`From: Vigor Gym
To: Residents of Oak Street
Subject: We are opening soon!

Vigor Gym will open on Oak Street on April 2. We offer modern equipment, group classes, and a children's room. If you become a member before the opening, you will receive a special price. Please write to us if you would like to know more.`,"Respond to the e-mail as someone who lives on Oak Street. In your e-mail, ask THREE questions about the gym.",
 "Dear Vigor Gym,\n\nI was happy to read that a new gym is opening on Oak Street. I live only two minutes away, so I am thinking about becoming a member.\n\nBefore I decide, I have three questions. First, how much does a membership cost if I join before April 2? Second, what time do you open in the morning? I start work at eight, so I would like to exercise early. Finally, is there an extra charge for the children's room? My son is five years old, and he would come with me on weekends.\n\nThank you for your help. I look forward to your reply.\n\nBest regards,\nNgoc Tran"],
["Chuyển văn phòng",`From: Helen Cho, Office Manager
To: All staff
Subject: Moving to the new office

As you know, our office will move to the Tower Building at the end of next month. We want the move to be as easy as possible. Please tell me if you see any problems with the plan, and share your ideas with me.`,"Respond to the e-mail as an employee. In your e-mail, describe ONE problem and make TWO suggestions.",
 "Dear Ms. Cho,\n\nThank you for your message about the move. I am excited about working in the Tower Building, but I see one problem. The end of next month is the busiest time for the accounting team. We have to finish all the reports by the 30th, and it will be hard to do that if our computers are in boxes.\n\nI have two suggestions. First, could the accounting team move one week later than the other teams? Second, I think each person should put a label with his or her name on every box. In my last company, we did not do this, and many things were lost.\n\nPlease let me know if I can help you with the plan.\n\nSincerely,\nBao Nguyen"],
["Sách mượn quá hạn",`From: Westfield Public Library
To: Hoang Le
Subject: Late books

Dear Hoang Le,

Our records show that you have two books that were due on October 3. You must pay a late fee of $6. If you believe there has been a mistake, please contact us and explain.`,"Respond to the e-mail as Hoang Le. In your e-mail, explain what happened, give ONE piece of information, and make ONE request.",
 "Dear Westfield Public Library,\n\nThank you for your e-mail about the two late books. I think there has been a mistake. I returned both books on October 1, two days before they were due.\n\nThe library was already closed when I arrived, so I put the books in the return box next to the front door. It was a Wednesday evening, at about eight thirty. The titles are \"Easy Gardens\" and \"A Short History of Tea.\"\n\nCould you please check the return box and your shelves again? If you find the books, I would be grateful if you could cancel the late fee.\n\nThank you for your help.\n\nSincerely,\nHoang Le"],
["Tìm diễn giả cho câu lạc bộ",`From: Amir Rahman
To: Mai Pham
Subject: Our business club

Dear Mai,

I run a small business club that meets on the first Monday of every month. A friend told me that you opened an online shop last year. Would you be able to speak at our next meeting? It would take about thirty minutes. Please let me know what you think.`,"Respond to the e-mail as Mai Pham. In your e-mail, say that you cannot come on that date, give ONE reason, and make TWO suggestions.",
 "Dear Amir,\n\nThank you very much for inviting me to speak at your business club. I would love to share my experience, but unfortunately, I cannot come next Monday. I will be in Bangkok that week to meet some of the people who make my products.\n\nHowever, I have two suggestions. I could speak at your meeting in the following month instead because I will be at home then. If you need a speaker right away, you could ask my friend Duc. He opened a coffee shop three years ago, and he is a very funny speaker. I can send you his e-mail address.\n\nI hope we can meet soon.\n\nBest regards,\nMai Pham"],
["Góp ý về chuyến tham quan",`From: Skyline Tours
To: Linh Vo
Subject: How was your trip?

Dear Linh Vo,

Thank you for joining our Mountain Village tour last weekend. We are always trying to improve, so we would like to hear your opinion. What did you enjoy, and what could we do better?`,"Respond to the e-mail as Linh Vo. In your e-mail, describe TWO things that you enjoyed and ONE thing that should be improved.",
 "Dear Skyline Tours,\n\nThank you for a wonderful weekend. My husband and I had a great time in the mountains.\n\nThere were two things that we really enjoyed. First, our guide, Khoa, was excellent. He told us many interesting stories about the village, and he was always patient with our questions. Second, the lunch at the farmhouse was delicious. All the vegetables came from the garden behind the house.\n\nThere is one thing that you could improve. The bus was too small for twenty people, and there was no room for our bags. A larger bus would make the four-hour trip much more comfortable.\n\nWe hope to travel with you again next year.\n\nBest regards,\nLinh Vo"]
].map(([title,info,q,m],i)=>({id:`w-mail-n${i+1}`,type:"mail",title,info,ask:[q],model:[m]})),
...[
["Làm việc nhiều giờ hơn, nghỉ nhiều ngày hơn","Some companies let their employees work four long days instead of five normal days. Do you think this is a good idea? Give reasons and examples to support your opinion. (at least 300 words)",
"In most companies, people work eight hours a day from Monday to Friday. Recently, however, some companies have started to let their employees work four long days and then rest for three. Some managers worry that people will be too tired, but in my opinion, the four-day week is an excellent idea for both workers and companies.\n\nThe first reason is that a longer weekend gives people time to really rest. With only two days off, many people spend Saturday cleaning, shopping, and paying bills. By the time they finish, it is already Sunday evening. My cousin's company changed to a four-day week last year. Now she does her housework on Friday, and she spends the whole weekend with her two children. She told me that she no longer feels sad on Sunday nights, and she goes to work on Monday with new energy.\n\nThe second reason is that companies can save time and money. When an office is closed for one more day each week, it uses less electricity and water. Employees also travel to work four times instead of five, so they spend less on gas and less time in traffic. In addition, long days can be good for difficult tasks. In my job, for example, I need about thirty minutes every morning just to prepare my computer and read messages. If I worked four days, I would do this only four times, and I would have more time for important work.\n\nOf course, a ten-hour day is not easy, and it may not be possible in every job. Hospitals and shops, for instance, must stay open every day. Even so, these places could let different groups of workers take different days off.\n\nIn conclusion, I strongly believe that a four-day week is a good idea. It helps people rest properly, and it helps companies use their time and money better. More companies should give it a try."],
["Kỹ năng quan trọng nhất ở chỗ làm","What is the most important skill for success at work: communication, technical knowledge, or time management? Give reasons and examples to support your opinion. (at least 300 words)",
"People need many different skills to be successful at work. They have to understand their job, use their time well, and get along with others. All of these are useful, but I believe that communication is the most important skill of all.\n\nFirst of all, almost every job is done with other people. Even if a person has excellent technical knowledge, it is worth very little if he or she cannot explain it. A few years ago, I worked with a computer engineer who was extremely clever. He could solve any problem in minutes. Unfortunately, his e-mails were impossible to understand, and he became angry when people asked questions. After a while, nobody wanted to work with him. Another engineer knew less, but she listened carefully and explained everything in simple words. In the end, she became the leader of the team.\n\nIn addition, good communication prevents mistakes. Many problems at work happen because someone did not ask a question or did not share information. For example, my uncle runs a small printing company. Once, an employee was not sure about the size of a poster, but he was too shy to call the customer. The company printed five hundred posters in the wrong size and lost a lot of money. One short phone call could have saved them. Since then, my uncle has asked his employees to repeat every order to the customer before they begin.\n\nSome people may say that time management is more important because a late project can hurt a company. I agree that time matters. However, when people communicate well, they can share the work, ask for help early, and finish on time.\n\nIn conclusion, technical knowledge and time management are both valuable, but communication connects everything. It helps people work together and avoid costly mistakes. For these reasons, I think it is the most important skill for success at work."],
["Du lịch hay mua đồ","Some people spend their extra money on things, such as clothes or phones. Others spend it on experiences, such as trips or concerts. Which do you think is better? Give reasons and examples to support your opinion. (at least 300 words)",
"When people have some extra money at the end of the month, they have to decide how to use it. Many of them buy new clothes, phones, or furniture. Others prefer to pay for trips, concerts, or classes. In my opinion, it is better to spend money on experiences than on things.\n\nThe main reason is that experiences stay with us for a long time. When I got my first salary, I bought an expensive phone. I was excited for about two weeks. After that, it was just a phone, and three years later I threw it away. The next year, I used the same amount of money to travel to Da Lat with my parents. It was the first time that my mother had ever seen a pine forest. We still talk about that trip at almost every family dinner, and we laugh about the day we got lost in the rain. The phone is gone, but the memory is still with us.\n\nAnother reason is that experiences help us grow. When we travel or join a class, we meet new people and learn new things. My friend Huy, for example, was a very shy person. Last year, instead of buying a new motorbike, he paid for a cooking course. He had to work with strangers every week, and he slowly became more confident. Today he cooks for his friends every Sunday, and he is planning to open a small restaurant. A motorbike could not have changed his life in this way.\n\nIt is true that some things are necessary. We all need good shoes and a computer that works. I do not think that people should travel if they cannot pay their rent. But when our basic needs are met, one more shirt will not make us happier.\n\nTo sum up, I believe that experiences are a better way to spend extra money. They give us memories that last, and they help us become better people."],
["Công ty có nên trả tiền cho nhân viên học","Do you agree or disagree with the following statement? Companies should pay for their employees to take classes. Give reasons and examples to support your opinion. (at least 300 words)",
"Learning does not end when people finish school. Many employees want to study a language, learn a new computer program, or improve their speaking skills. However, classes can be expensive. I agree that companies should pay for their employees to take classes because this helps both sides.\n\nTo begin with, employees who learn new skills do better work. The world of business changes quickly, and what we learned five years ago may not be enough today. My sister works for a small travel company. Two years ago, her company paid for her to take an evening course in Japanese. It cost the company about four hundred dollars. Since then, she has been able to answer questions from Japanese visitors, and the number of customers from Japan has doubled. The company got its money back in only a few months.\n\nMoreover, people want to stay at a company that cares about their future. When good employees leave, the company has to find new people and train them, and this takes a lot of time and money. In my previous job, there was no training at all, and almost everyone left within a year. In my present job, each person can choose one class every year, and the company pays for it. As a result, most of my coworkers have been here for more than five years. They feel that the company believes in them, so they work hard in return.\n\nSome managers are afraid that employees will take a class and then move to a different company. This can happen, but there is an easy answer. A company can ask people to stay for at least one year after the course. This rule is fair to everyone.\n\nIn conclusion, I agree that companies should pay for classes. Employees become more skillful, and they stay longer. A class is not just a gift to a worker. It is one of the best ways for a company to prepare for the future."]
].map(([title,q,m],i)=>({id:`w-essay-n${i+1}`,type:"essay",title,ask:[q],model:[m]}))
].map(t=>({...t,kho:1})));
}
