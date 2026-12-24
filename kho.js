// Kho bài tập theo kỹ năng, không chia theo Part của đề thi. Nội dung tự soạn.
// Id bài = loại + số thứ tự: chỉ thêm vào CUỐI mỗi danh sách để không lệch tiến độ.

// Cặp âm dễ nhầm: @nhóm rồi từ 1|từ 2|câu để đọc
const PAIRS=`
@i ngắn và i dài (ship, sheep)
ship|sheep|The sheep are on the ship.
live|leave|I live here, but I leave tomorrow.
sit|seat|Please sit in this seat.
fill|feel|I feel tired when I fill out forms.
bit|beat|He beat me by a little bit.
rich|reach|Rich people can reach the island by plane.
slip|sleep|Don't slip when you are half asleep.
chip|cheap|These potato chips are cheap.
@e và a bẹt (men, man)
men|man|One man spoke to three men.
bed|bad|I had a bad night in that bed.
send|sand|Please send me a photo of the sand.
pen|pan|The pen fell into the pan.
said|sad|She said the movie was sad.
bet|bat|I bet this is your bat.
left|laughed|He laughed and then left.
guess|gas|I guess we need more gas.
@s và sh (sea, she)
sea|she|She lives by the sea.
sign|shine|The sign will shine at night.
seat|sheet|There is a sheet on the seat.
save|shave|I save time when I shave at night.
same|shame|It is a shame we have the same coat.
sock|shock|Finding only one sock was a shock.
sell|shell|They sell shell necklaces.
suit|shoot|He wore a suit to the photo shoot.
@th và t, s, d (think, sink)
think|sink|I think the sink is broken.
three|tree|There are three birds in the tree.
thin|tin|The tin box has a thin lid.
thank|tank|Thank you for filling the tank.
math|mass|We measured mass in math class.
they|day|They work every day.
then|den|Then the fox ran into its den.
mouth|mouse|The cat has a mouse in its mouth.
@Âm cuối t, d, k, p (cart, card)
cart|card|Put the card in the cart.
right|ride|This is the right bus to ride.
neat|need|I need a neat room.
back|bag|Your bag is in the back.
cap|cab|I left my cap in the cab.
seat|seed|There is a seed on your seat.
lock|log|Lock the door before you log out.
rope|robe|The rope is under the robe.
@Âm cuối s và không có s (price, pry)
nice|night|Have a nice night.
rice|right|The rice is on the right.
place|plate|Place the plate on the table.
house|how|How big is the house?
peace|pea|He ate his pea soup in peace.
class|clap|The class began to clap.
force|four|It took a force of four men.
once|one|I once had one like that.
@r và l (right, light)
right|light|Turn right at the light.
road|load|The truck has a heavy load for this road.
rice|lice|Rice is food, but lice are insects.
wrong|long|You waited too long in the wrong line.
fry|fly|Don't let a fly land on the French fry.
pray|play|They pray in the morning and play after lunch.
correct|collect|Collect the tests and correct them.
arrive|alive|The fish must arrive alive.
@ch và sh, j (chair, share)
chair|share|We have to share a chair.
watch|wash|Watch me wash the car.
cheap|jeep|That old jeep was cheap.
choose|shoes|Choose your shoes carefully.
catch|cash|I need cash to catch a taxi.
rich|ridge|A rich man built a house on the ridge.
chop|shop|Buy a pork chop at the shop.
cheese|she's|She's eating cheese.`;

// Nghe số: @nhóm rồi câu nghe|đúng|sai|sai|sai (đáp án sai là số nghe gần giống)
const NUMS=`
@Giờ
The bus leaves at 3:15.|3:15|3:50|2:15|3:05
My class starts at 7:40.|7:40|7:14|11:40|7:04
Let's meet at 6:30.|6:30|6:13|6:03|5:30
The bank closes at 4:50.|4:50|4:15|5:50|4:05
Dinner is at a quarter past eight.|8:15|7:45|8:45|8:50
The movie begins at half past nine.|9:30|8:30|9:13|10:30
It's a quarter to six now.|5:45|6:15|6:45|5:15
The train arrives at ten to five.|4:50|5:10|10:05|4:10
Call me at twenty past one.|1:20|12:40|1:12|2:20
The gym opens at 5:30 in the morning.|5:30|5:13|9:30|5:03
@Giá tiền
The shirt costs fifteen dollars.|$15|$50|$5|$55
It's nineteen ninety-nine.|$19.99|$90.99|$19.19|$90.19
Your total is thirty-four dollars and fifty cents.|$34.50|$34.15|$44.50|$30.45
The ticket is sixty dollars.|$60|$16|$6|$66
That will be eighteen dollars, please.|$18|$80|$8|$88
The rent is six hundred and fifty dollars a month.|$650|$615|$560|$6,050
The laptop is on sale for nine hundred and thirteen dollars.|$913|$930|$903|$9,013
They paid two thousand four hundred dollars.|$2,400|$24,000|$2,040|$2,014
Coffee is two seventy-five.|$2.75|$2.57|$75.20|$2.17
The repair cost forty dollars.|$40|$14|$4|$44
@Ngày tháng
My birthday is on May third.|3/5|13/5|30/5|3/3
The meeting is on June thirtieth.|30/6|13/6|30/7|3/6
We moved in on the first of August.|1/8|1/4|21/8|31/8
The store opens on October twelfth.|12/10|20/10|12/8|2/10
The deadline is March twenty-second.|22/3|22/5|2/3|27/3
Our flight is on the fifteenth of July.|15/7|5/7|15/6|25/7
The sale ends on September ninth.|9/9|19/9|9/12|29/9
She was born on January thirteenth.|13/1|30/1|3/1|13/6
The festival is on November fifth.|5/11|15/11|5/7|25/11
Classes begin on February nineteenth.|19/2|9/2|29/2|19/12
@Số phòng, số điện thoại
Your room number is three oh four.|304|340|314|3004
Please go to gate seventeen.|17|70|7|77
He lives at one eighteen Pine Street.|118|180|108|181
Call five five five, oh one four two.|555-0142|555-0124|555-1042|555-4102
My extension is four sixteen.|416|460|406|4016
Take bus number thirty-eight.|38|83|30|308
The office is on the fourteenth floor.|14|40|4|24
Her number is five five five, oh one nine six.|555-0196|555-0169|555-1096|555-0916
Your order number is two nine nine one.|2991|2919|9291|2911
Platform twelve is on your left.|12|20|2|22
@Số lượng
About ninety people came.|90|19|9|99
We need thirteen chairs.|13|30|3|33
There are two hundred and fifty students.|250|215|2,500|205
The town has twelve thousand people.|12,000|20,000|1,200|2,000
I read seventy pages last night.|70|17|7|77
The box weighs sixteen kilos.|16|60|6|66
The bridge is four hundred and forty meters long.|440|414|404|4,040
Sales went up by eight percent.|8%|80%|18%|88%
Only a third of the class passed.|1/3|3/4|13|1/4
Half of the forty seats are empty.|20|40|14|80`;

// Nghe hiểu: chuyện đời thường. lv 1 dễ, 2 vừa, 3 khó. script: [người, lời]; qs: [câu hỏi,[đúng,sai,sai],giải thích]
const HEARS=[
{lv:1,title:"Mất chìa khóa",script:[["Anna","Dad, have you seen my keys?"],["Dad","Did you look in the kitchen?"],["Anna","Yes, and in my bag. They aren't there."],["Dad","What about your blue coat? You wore it yesterday."],["Anna","Oh, here they are! Thanks, Dad."]],
qs:[["What is Anna looking for?",["Her keys","Her bag","Her coat"],"\"Have you seen my keys?\""],["Where does she find them?",["In her coat","In the kitchen","In her bag"],"Bố nhắc chiếc áo khoác xanh, rồi Anna nói \"here they are\"."]]},
{lv:1,title:"Gọi món ở quán",script:[["Waiter","Hi, are you ready to order?"],["Customer","Yes. I'll have the chicken soup and a green salad."],["Waiter","Anything to drink?"],["Customer","Just water, please. No ice."],["Waiter","Sure. The soup will take about ten minutes."]],
qs:[["What does the customer order to eat?",["Soup and a salad","Chicken and rice","A sandwich"],"\"The chicken soup and a green salad\"."],["How does the customer want the water?",["Without ice","Hot","With lemon"],"\"No ice\" = không đá."]]},
{lv:1,title:"Buổi sáng của Minh",script:[["Minh","I get up at six every day. First, I drink a glass of water, and then I run in the park for half an hour. I have breakfast with my sister at seven. She likes eggs, but I usually have noodles. I leave for work at a quarter to eight."]],
qs:[["What does Minh do before breakfast?",["He goes running","He cooks eggs","He calls his sister"],"Uống nước, chạy bộ nửa tiếng, rồi mới ăn sáng lúc bảy giờ."],["What time does he leave for work?",["7:45","8:15","7:00"],"\"A quarter to eight\" = 7:45."]]},
{lv:1,title:"Thời tiết cuối tuần",script:[["Lucy","Are we still going to the beach on Saturday?"],["Ben","I don't think so. It's going to rain all day."],["Lucy","Oh no. How about Sunday?"],["Ben","Sunday looks sunny and warm."],["Lucy","Great, let's go then. I'll bring some sandwiches."]],
qs:[["Why do they change the day?",["Because of rain","Because Ben is working","Because it is too hot"],"Thứ Bảy mưa cả ngày."],["What will Lucy bring?",["Food","An umbrella","A ball"],"\"Sandwiches\" được nói lại thành \"food\"."]]},
{lv:1,title:"Hỏi đường",script:[["Tourist","Excuse me, how do I get to the museum?"],["Local","Go straight for two blocks and turn left at the bank. The museum is across from the park."],["Tourist","Can I walk there?"],["Local","Yes, it takes about ten minutes."]],
qs:[["Where should the tourist turn left?",["At the bank","At the park","At the museum"],"\"Turn left at the bank\"."],["How will the tourist probably get there?",["On foot","By bus","By taxi"],"Người dân nói đi bộ khoảng mười phút là tới."]]},
{lv:2,title:"Trả lại đôi giày",script:[["Clerk","Hello, how can I help you?"],["Shopper","I bought these shoes here on Monday, but they hurt my feet."],["Clerk","I'm sorry to hear that. Would you like a bigger size?"],["Shopper","I tried one, but I don't think this style suits me. Could I just get my money back?"],["Clerk","Of course. Do you have the receipt?"],["Shopper","It's on my phone. Let me find it."]],
qs:[["What is wrong with the shoes?",["They are uncomfortable","They are the wrong color","They are damaged"],"\"They hurt my feet\": đi đau chân, tức là không thoải mái."],["What does the shopper want?",["A refund","A larger pair","A different color"],"\"Get my money back\" = refund."],["What will the shopper do next?",["Show the receipt","Try on another pair","Pay by card"],"Khách đang tìm biên lai trên điện thoại."]]},
{lv:2,title:"Người bạn cùng phòng mới",script:[["Sara","So how is your new roommate?"],["Tom","He's friendly, and he cooks really well. But he practices the drums at night."],["Sara","Have you talked to him about it?"],["Tom","Not yet. I don't want to start an argument in the first week."],["Sara","Just tell him you have to get up early. He might not know that it bothers you."]],
qs:[["What does Tom complain about?",["Noise at night","Bad food","A messy kitchen"],"Bạn cùng phòng tập trống vào ban đêm."],["Why hasn't Tom said anything?",["He wants to avoid a fight","He is never at home","He forgot"],"\"I don't want to start an argument\"."],["What does Sara suggest?",["Explaining the problem","Moving to another place","Buying a pair of earplugs"],"Nói với cậu ấy là mình phải dậy sớm."]]},
{lv:2,title:"Tin nhắn thoại của mẹ",script:[["Mom","Hi, sweetie, it's Mom. I'm at the station, but my train is forty minutes late, so don't pick me up at five. I think I'll arrive around twenty to six. Could you turn on the oven before you leave home? The lasagna is already in there. See you soon."]],
qs:[["What time will Mom probably arrive?",["At 5:40","At 5:00","At 6:20"],"\"Twenty to six\" = 5:40."],["What does she ask her child to do?",["Turn on the oven","Buy dinner","Call the station"],"\"Could you turn on the oven...?\""],["Where is the lasagna?",["In the oven","On the table","In the refrigerator"],"\"Already in there\": trong lò."]]},
{lv:2,title:"Học bơi ở tuổi ba mươi",script:[["Mai","I learned to swim when I was thirty. At first, I was embarrassed because all the other students were children. The teacher told me to forget about them and just breathe. After two months, I could swim across the pool. Now I go every Tuesday, and my back doesn't hurt anymore."]],
qs:[["Why was Mai embarrassed?",["She was much older than her classmates","She did not have the right swimsuit","She arrived late for the first class"],"Các học viên khác đều là trẻ con."],["What is one result of her swimming?",["Her back feels better","She became a teacher","She lost her fear of heights"],"\"My back doesn't hurt anymore\"."],["How often does she swim now?",["Once a week","Every day","Twice a month"],"\"Every Tuesday\" = mỗi tuần một lần."]]},
{lv:2,title:"Chọn quà sinh nhật",script:[["Leo","It's Grandma's birthday next week. Any ideas?"],["Kim","We could get her a tablet so she can video-call us."],["Leo","She never uses the one she has. What about a plant?"],["Kim","She'd love that, but she's going away for a month. Who would water it?"],["Leo","Good point. Then let's make a photo book. She can take it with her."]],
qs:[["Why do they reject the tablet?",["Grandma already has one","It costs too much","It is hard to find"],"\"She never uses the one she has\": bà đã có rồi."],["What is the problem with a plant?",["Grandma will be away","Grandma dislikes plants","It is too heavy"],"Bà đi vắng một tháng, không ai tưới."],["What will they give her?",["A photo book","A plant","A trip"],"\"Let's make a photo book\"."]]},
{lv:3,title:"Bỏ phố về quê",script:[["Host","You left a well-paid job in the city to grow mushrooms. Do people think you're crazy?"],["Guest","My parents certainly did. I'd just been promoted, and they were proud of me."],["Host","So what made you do it?"],["Guest","One evening I realized I hadn't seen daylight all week. I went to the office in the dark and came home in the dark."],["Host","Do you earn as much now?"],["Guest","Not even close. But I spend far less, and I sleep like a baby."]],
qs:[["Why did the guest quit the city job?",["Working hours left no time for daily life","The salary was too low for a big city","The company closed its main office"],"Cả tuần không thấy ánh sáng mặt trời: đi làm và về nhà đều lúc trời tối."],["What does \"Not even close\" mean here?",["The guest earns much less now","The farm is far from the city","The guest is not sure about it"],"Trả lời câu \"kiếm được bằng trước không?\": còn kém xa."],["How does the guest feel about the change?",["Satisfied","Regretful","Bored"],"Chi tiêu ít hơn và ngủ ngon: hài lòng."]]},
{lv:3,title:"Chiếc xe đạp cũ",script:[["Nina","That bike must be older than you are. Why don't you get a new one?"],["Paul","It was my grandfather's. He rode it to school during the war."],["Nina","But the brakes barely work."],["Paul","That's why I'm taking it to Mr. Hall. He says he can fix the brakes without changing the way it looks."],["Nina","I hope he doesn't charge more than the bike is worth."],["Paul","To me, that would be impossible."]],
qs:[["Why does Paul keep the bicycle?",["It belonged to a family member","It is very fast","He cannot afford another"],"Xe của ông nội."],["What will Mr. Hall do?",["Repair the brakes","Paint the bike","Buy the bike"],"\"He can fix the brakes\"."],["What does Paul mean by \"that would be impossible\"?",["The bike is priceless to him","The repair will fail","Mr. Hall works for free"],"Không giá nào cao hơn giá trị chiếc xe với Paul: nó vô giá."]]},
{lv:3,title:"Vì sao ta quên tên người khác",script:[["Speaker","You meet someone, you shake hands, and ten seconds later the name is gone. Your memory is probably fine. The real problem is attention. While the other person is speaking, you are busy thinking about what to say next, so the name never gets stored at all. The solution is simple. Repeat the name aloud, as in, nice to meet you, Carlos. Then connect it to a picture in your mind. It feels silly, but it works."]],
qs:[["According to the speaker, why do people forget names?",["They are not really listening","They have poor memories","They meet too many people"],"\"The real problem is attention\"."],["What does the speaker recommend doing first?",["Saying the name out loud","Writing the name down","Asking for a business card"],"\"Repeat the name aloud\"."],["What does the speaker say about connecting a name to a picture?",["It may feel strange, but it is effective","It takes many weeks of practice to learn","It works only for children, not for adults"],"\"It feels silly, but it works\"."]]},
{lv:3,title:"Chuyến bay bị lỡ",script:[["Rita","You're back early. I thought you were in Rome!"],["Dan","I never left. I got to the airport two hours before the flight, had a coffee, and relaxed."],["Rita","So what happened?"],["Dan","I was at the wrong airport. By the time I noticed, it was too late to cross the city."],["Rita","Oh, Dan. Did you lose the whole ticket?"],["Dan","They let me move it to next month for a small fee. I've already put the right airport in my calendar, in capital letters."]],
qs:[["Why did Dan miss his flight?",["He went to the wrong airport","He woke up too late to go","The traffic was too heavy"],"\"I was at the wrong airport\"."],["What happened to his ticket?",["It was changed to a later date","The airline returned his money","It was no longer possible to use"],"\"They let me move it to next month\"."],["What is suggested about Dan?",["He does not want to repeat the mistake","He has become afraid of flying alone","He has decided to cancel the whole trip"],"Anh ấy ghi đúng sân bay vào lịch bằng chữ in hoa."]]},
{lv:1,title:"Ở hiệu thuốc",script:[["Pharmacist","Good evening. What can I do for you?"],["Customer","I have a sore throat and a small cough."],["Pharmacist","Take this medicine twice a day, after meals. And drink warm water."],["Customer","Can I take it before I drive?"],["Pharmacist","Yes, it won't make you sleepy."]],
qs:[["How often should the customer take the medicine?",["Twice a day","Once a day","Before every meal"],"\"Twice a day, after meals\"."],["What does the pharmacist say about the medicine?",["It is safe before driving","It tastes bad","It makes people sleepy"],"Thuốc không gây buồn ngủ nên lái xe được."]]},
{lv:1,title:"Đặt lịch cắt tóc",script:[["Salon","Bella Hair, good morning."],["Nick","Hi, I'd like a haircut on Friday afternoon."],["Salon","We have two o'clock or four thirty."],["Nick","I finish work at four, so the second one, please."],["Salon","Great. Can I have your name?"],["Nick","It's Nick Brown."]],
qs:[["What time is the appointment?",["4:30","2:00","4:00"],"Nick chọn giờ thứ hai: bốn giờ rưỡi. 4:00 là giờ tan làm."],["Why can't Nick come at two?",["He is working","He is at school","The salon is closed"],"\"I finish work at four\"."]]},
{lv:1,title:"Chú chó mới",script:[["Ella","We got a dog last month. His name is Biscuit, and he is only five months old. He sleeps in the kitchen because he likes the warm floor. Every morning, my brother walks him, and I feed him after school. He is very sweet, but he eats our shoes!"]],
qs:[["Where does Biscuit sleep?",["In the kitchen","In Ella's room","In the garden"],"\"He sleeps in the kitchen\"."],["What is Ella's job?",["Giving the dog food","Walking the dog","Washing the dog"],"Em/anh trai dắt chó đi dạo, còn Ella cho ăn."],["What does the dog do wrong?",["He damages shoes","He makes noise","He runs away"],"\"He eats our shoes\": cắn hỏng giày."]]},
{lv:1,title:"Mua vé xem phim",script:[["Clerk","Next, please."],["Woman","Three tickets for the seven o'clock show. Two adults and one child."],["Clerk","Adults are ten dollars, and children are six. That's twenty-six dollars."],["Woman","Here you are. Which room is it?"],["Clerk","Room five, on the second floor."]],
qs:[["How much does the woman pay?",["$26","$30","$16"],"Hai người lớn 20 đô cộng một trẻ em 6 đô."],["Where is the movie?",["In room five","In room two","In room seven"],"\"Room five, on the second floor\". Hai là số tầng, bảy là giờ chiếu."]]},
{lv:1,title:"Thông báo trên xe buýt",script:[["Driver","Good morning, everyone. This is bus number nine to the zoo. Because of road work, we will not stop at City Hall today. If you want City Hall, please get off at the library and walk two minutes. The next stop is the hospital."]],
qs:[["Where does this bus go?",["To the zoo","To the airport","To the school"],"\"Bus number nine to the zoo\"."],["Where should people going to City Hall get off?",["At the library","At the hospital","At the zoo"],"Xuống ở thư viện rồi đi bộ hai phút."]]},
{lv:2,title:"Đổi ca làm",script:[["Maria","Jake, could you do me a favor? I'm working on Saturday evening, but my cousin is getting married."],["Jake","This Saturday? I have basketball at six."],["Maria","The shift doesn't start until eight. And I'll take your Sunday morning."],["Jake","So I could sleep late on Sunday? Deal."],["Maria","You're the best. I'll tell the manager right away."]],
qs:[["Why does Maria want to change her shift?",["She has a wedding to attend","She has a basketball game","She wants to sleep late"],"\"My cousin is getting married\"."],["When will Maria work instead?",["On Sunday morning","On Saturday evening","On Friday night"],"\"I'll take your Sunday morning\"."],["What will Maria do next?",["Speak to the manager","Call her cousin","Go home"],"\"I'll tell the manager right away\"."]]},
{lv:2,title:"Bản tin địa phương",script:[["Reporter","Good evening. The old swimming pool on Lake Street will open again on June first, after two years of repairs. The city has added a children's area and new changing rooms. Tickets will cost four dollars, but entry is free during the first weekend. The mayor said the work was finished late because of the wet winter."]],
qs:[["What is the news about?",["A pool that will reopen","A new school","A winter festival"],"Hồ bơi cũ mở lại sau hai năm sửa chữa."],["Why was the work late?",["The weather was wet","There was no money","The workers left"],"\"Because of the wet winter\"."],["What is special about the first weekend?",["People can enter for free","The mayor will swim","Only children can enter"],"\"Entry is free during the first weekend\"."]]},
{lv:2,title:"Thuê căn hộ",script:[["Agent","So, this is the living room. It gets sun all afternoon."],["Ivy","It's lovely. Is the furniture included?"],["Agent","Only the sofa and the kitchen table. You'd need your own bed."],["Ivy","That's fine. What about the noise? I see a bar downstairs."],["Agent","It closes at nine, and the bedroom faces the other side."],["Ivy","Good. Can I bring my sister to see it tomorrow?"]],
qs:[["What would Ivy have to buy?",["A bed","A sofa","A kitchen table"],"Chỉ có sẵn ghế sofa và bàn bếp."],["What is Ivy worried about?",["Noise from a bar","The high rent","The lack of sun"],"\"What about the noise? I see a bar downstairs\"."],["What does Ivy want to do?",["Visit again with someone","Sign the contract today","Look at another building"],"Muốn đưa chị/em gái đến xem vào ngày mai."]]},
{lv:2,title:"Học chơi đàn qua mạng",script:[["Sam","I tried to learn the piano from videos for a year. I could play three songs, and I thought I was doing well. Then a friend who teaches music watched me and said my hands were in the wrong position. I had to start again from zero. Now I take one real lesson a month, and I use the videos for practice in between. It's the best of both worlds."]],
qs:[["What problem did Sam's friend notice?",["His hand position was wrong","His piano was out of tune","He was playing much too fast"],"\"My hands were in the wrong position\"."],["How does Sam learn now?",["With both a teacher and videos","With new videos every single day","With a teacher three times a week"],"Mỗi tháng một buổi học thật, xen kẽ tự tập qua video."],["How often does Sam have a lesson?",["Every month","Every week","Every day"],"\"One real lesson a month\"."]]},
{lv:2,title:"Kế hoạch đi cắm trại",script:[["Zoe","I've packed the tent, the lamp, and the food. Did you check the car?"],["Will","I did. We need gas, but we can stop on the way."],["Zoe","My sister says there's no signal at the lake, so we should save the map on our phones."],["Will","I've got a paper one from my dad. It never runs out of battery."],["Zoe","Perfect. Let's leave at six so that we get a good spot by the water."]],
qs:[["What do they need to get on the way?",["Gas","Food","A lamp"],"\"We need gas, but we can stop on the way\"."],["What is true about the lake?",["Phones may not work there","It is close to their home","Camping is not allowed"],"\"There's no signal at the lake\"."],["Why do they want to leave early?",["To choose a good place","To avoid the heat","To meet Zoe's sister"],"\"So that we get a good spot by the water\"."]]},
{lv:2,title:"Để quên ô trên tàu",script:[["Officer","Lost property office. How can I help?"],["Man","I left an umbrella on the 8:20 train from Oxford this morning."],["Officer","We have eleven umbrellas from today. What does yours look like?"],["Man","It's black."],["Officer","So are nine of these."],["Man","Oh. Well, the handle is shaped like a duck."],["Officer","Ah! Yes, that one is right here on my desk."]],
qs:[["What did the man lose?",["An umbrella","A bag","A train ticket"],"\"I left an umbrella on the train\"."],["Why is the color not helpful?",["Many of the umbrellas are black","The man forgot the color","The office is dark"],"Chín trong mười một cái ô đều màu đen."],["How does the officer recognize the umbrella?",["By its handle","By its size","By a name on it"],"Tay cầm hình con vịt."]]},
{lv:3,title:"Phỏng vấn người thợ bánh",script:[["Host","Your bakery has won three prizes this year. What's the secret?"],["Baker","People expect me to say a special flour. Honestly, it's time. Our dough rests for two days."],["Host","Two days? Isn't that expensive?"],["Baker","It is. My accountant hates it. We could sell three times as much if we hurried."],["Host","Have you ever been tempted?"],["Baker","Once, before a holiday. We cut the time in half. Nobody complained, but nobody came back to say it was wonderful, either. That was enough for me."]],
qs:[["What makes the bread special, according to the baker?",["Letting the dough rest","Using a rare kind of flour","Baking in an old family oven"],"\"Honestly, it's time\": bột nghỉ hai ngày."],["Why does the accountant dislike the method?",["It limits sales","It is dangerous","It wastes flour"],"Làm nhanh thì bán được gấp ba."],["What did the baker learn from the holiday experiment?",["Average bread does not excite customers","Customers prefer cheap bread","Faster baking causes complaints"],"Không ai phàn nàn, nhưng cũng không ai quay lại khen."]]},
{lv:3,title:"Tranh luận về họp hành",script:[["Priya","I'd like to try a week with no meetings at all."],["Owen","None? How would we make decisions?"],["Priya","In writing. Whoever has a proposal shares a page, and everyone comments by the end of the day."],["Owen","That suits people who write well. Hana barely says a word in e-mails, but she's brilliant in a discussion."],["Priya","That's fair. What if we kept one meeting, on Wednesday, and tried writing for the rest?"],["Owen","I could live with that. But let's ask Hana before we announce it."]],
qs:[["What is Owen's main concern?",["Some people express themselves better by speaking","Writing everything down would take far too long","Managers would make decisions without telling anyone"],"Hana ít viết nhưng thảo luận rất giỏi."],["What do they agree on?",["Keeping a single weekly meeting","Canceling every meeting for good","Holding a short meeting every day"],"Giữ một cuộc họp vào thứ Tư."],["What does \"I could live with that\" mean?",["The idea is acceptable","The idea is perfect","The idea is impossible"],"Chấp nhận được, dù chưa thật thích."]]},
{lv:3,title:"Vì sao biển báo đường đổi phông chữ",script:[["Speaker","Good design is often invisible. Take road signs. A driver at highway speed has perhaps three seconds to read one. In the nineteen fifties, British engineers tested new signs by placing them on top of a car and driving it toward volunteers sitting in an airfield. They discovered that words in small letters were easier to recognize than words in all capitals, because each word has its own shape. Most drivers have never thought about this. That, I would argue, is proof that it works."]],
qs:[["How did the engineers test the signs?",["They drove them toward volunteers","They showed photographs to drivers","They asked drivers questions by mail"],"Đặt biển trên nóc xe rồi chạy về phía tình nguyện viên."],["Why are small letters easier to recognize?",["Words have different shapes","They need less paint and space","They look brighter in the dark"],"\"Each word has its own shape\"."],["What is the speaker's main point?",["The best design goes unnoticed","Drivers should slow down","Signs need more color"],"Câu đầu và câu cuối: thiết kế tốt thường vô hình."]]},
{lv:3,title:"Trả lại món quà",script:[["Grace","I need advice. My aunt knitted me a sweater, and it's awful."],["Theo","Just say thank you and put it in a drawer."],["Grace","I did. But she's coming on Sunday, and she'll expect to see it on me."],["Theo","Then wear it for one afternoon. What's the worst that could happen?"],["Grace","She'll think I love it and make me the matching hat."],["Theo","In that case, tell her it's so precious that you only wear it at home."],["Grace","Theo, she's coming to my home."]],
qs:[["What is Grace's problem?",["She received a gift she dislikes","She lost a sweater her aunt made","She forgot her aunt's birthday"],"Dì đan tặng chiếc áo mà Grace thấy xấu."],["What is Grace afraid will happen if she wears it?",["She will get another gift like it","Her aunt will take it back","Theo will laugh"],"\"Make me the matching hat\"."],["Why won't Theo's last idea work?",["The aunt will be at Grace's home","The sweater is too small for her","The hat will not be ready in time"],"Theo khuyên nói chỉ mặc ở nhà, nhưng dì lại đến chính nhà Grace."]]},
{lv:3,title:"Tin nhắn từ thợ sửa mái",script:[["Roofer","Hello, Mrs. Allen, it's Doug about your roof. I've got good news and bad news. The leak itself is small, and I could patch it tomorrow for around ninety dollars. The trouble is, the wood underneath is soft, and a patch would probably last one winter at most. Replacing that section would be closer to eight hundred. If it were my house, I wouldn't put it off, but there's no danger right now, so take a day or two to think about it. I'll hold Thursday for you either way."]],
qs:[["What is the bad news?",["The wood under the roof is damaged","The leak is much larger than expected","Doug is not available until winter"],"\"The wood underneath is soft\": gỗ bên dưới đã mục."],["What does Doug recommend?",["Doing the larger repair soon","Waiting until next winter","Calling another company"],"\"If it were my house, I wouldn't put it off\"."],["What does Doug say about Thursday?",["He is keeping it free for Mrs. Allen","He will send her the bill on that day","He will be on vacation until then"],"\"I'll hold Thursday for you either way\"."]]}
];

// Nói theo tình huống: @nhóm rồi tình huống|câu mẫu|câu mẫu khác
const SAYS=`
@Chào hỏi & làm quen
Bạn gặp đồng nghiệp mới lần đầu. Hãy chào và giới thiệu tên.|Hi, I'm Lan. Nice to meet you.|Hello, my name is Lan. It's great to have you here.
Hỏi một người bạn mới xem họ làm nghề gì.|What do you do?|What kind of work do you do?
Bạn không nghe kịp. Nhờ người kia nói lại.|Sorry, could you say that again?|I'm sorry, I didn't catch that.
Kết thúc cuộc trò chuyện vì bạn phải đi.|It was nice talking to you, but I have to go now.|I'd better get going. See you soon.
Hỏi người bạn lâu ngày gặp lại dạo này thế nào.|Long time no see! How have you been?|It's been a while. How's everything?
@Nhờ vả & đề nghị
Nhờ bạn cùng phòng đóng cửa sổ giúp.|Could you close the window, please?|Would you mind closing the window?
Xin phép sếp về sớm một tiếng hôm nay.|May I leave an hour early today?|Would it be all right if I left an hour early today?
Ngỏ ý giúp một người đang xách nhiều đồ.|Do you need a hand with that?|Let me help you with those bags.
Mượn bạn cái sạc điện thoại.|Can I borrow your charger for a minute?|Do you have a charger I could use?
Rủ bạn đi ăn trưa.|Do you want to get lunch together?|How about having lunch together?
@Mua sắm & ăn uống
Hỏi nhân viên xem áo này có cỡ lớn hơn không.|Do you have this shirt in a larger size?|Does this shirt come in a bigger size?
Gọi một cốc cà phê sữa mang đi.|Can I get a coffee with milk to go, please?|I'd like a coffee with milk to go.
Báo phục vụ rằng họ mang nhầm món.|Excuse me, I think this is the wrong order.|Sorry, this isn't what I ordered.
Hỏi có thể trả bằng thẻ không.|Can I pay by card?|Do you take credit cards?
Nói bạn bị dị ứng đậu phộng và hỏi món này có đậu phộng không.|I'm allergic to peanuts. Does this dish have any peanuts in it?|Are there peanuts in this? I'm allergic to them.
@Đi lại
Hỏi đường đến ga gần nhất.|Excuse me, where is the nearest station?|Could you tell me how to get to the nearest station?
Báo lễ tân rằng bạn đã đặt phòng tên Nguyen.|Hello, I have a reservation under Nguyen.|Hi, I booked a room. The name is Nguyen.
Báo lễ tân máy lạnh trong phòng bị hỏng.|The air conditioner in my room isn't working.|There's a problem with the air conditioner in my room.
Hỏi tài xế xe buýt xem xe này có đến trung tâm không.|Does this bus go downtown?|Is this the right bus for the city center?
Nói bạn bị mất hành lý ở sân bay.|My suitcase didn't arrive. Can you help me?|I can't find my luggage. Where should I report it?
@Ở chỗ làm
Gọi điện xin nghỉ vì bị ốm.|I'm not feeling well, so I can't come in today.|I'd like to take a sick day today.
Báo sếp rằng báo cáo sẽ trễ một ngày.|I'm afraid the report will be one day late.|I need one more day to finish the report.
Đề nghị dời cuộc họp sang thứ Năm.|Could we move the meeting to Thursday?|Would Thursday work for the meeting instead?
Khen bài thuyết trình của đồng nghiệp.|Great presentation! It was very clear.|You did a really good job on that presentation.
Trả lời điện thoại và nói người cần gặp đang họp.|I'm sorry, she's in a meeting. Can I take a message?|He's in a meeting right now. Would you like to leave a message?
@Cảm xúc & ý kiến
Xin lỗi bạn vì đến trễ, nói lý do kẹt xe.|I'm sorry I'm late. The traffic was terrible.|Sorry to keep you waiting. I got stuck in traffic.
Chúc mừng bạn vừa có việc mới.|Congratulations on your new job!|I heard about your new job. That's wonderful!
An ủi người bạn vừa thi trượt.|I'm sorry to hear that. You'll do better next time.|Don't worry. You can try again.
Lịch sự nói bạn không đồng ý.|I see your point, but I think differently.|I'm not sure I agree with that.
Từ chối lời mời đi xem phim vì bận.|I'd love to, but I'm busy tonight.|Thanks for asking, but I can't make it tonight.`;

// Hỏi đáp hằng ngày: @nhóm rồi câu hỏi|câu trả lời mẫu
const ASKS=`
@Bản thân
Can you tell me a little about yourself?|My name is Huy, and I'm from Da Nang. I work as a sales assistant. In my free time, I like playing badminton.
What do you usually do in the evening?|I usually cook dinner with my family. After that, I watch a show or read for an hour before bed.
What are you good at?|I'm good at drawing. I started when I was eight, and now I sometimes design posters for my friends.
What is something you want to change about your daily life?|I want to go to bed earlier. I often use my phone until midnight, so I feel tired in the morning.
Who do you admire, and why?|I admire my mother because she works hard and is always cheerful. She taught me to be patient.
@Gia đình & nhà cửa
How many people are there in your family?|There are four people in my family: my parents, my younger brother, and me.
What is your favorite room at home, and why?|My favorite room is the kitchen because it is bright, and my family always talks there.
Who does most of the cooking in your home?|My father does most of the cooking. He makes excellent fish soup.
Do you prefer living in a house or an apartment? Why?|I prefer living in an apartment because it is safe and easy to clean. Also, my neighbors are friendly.
Describe the neighborhood you live in.|I live in a quiet neighborhood near a market. There are many small cafés, and the streets are full of trees.
@Sở thích
What kind of music do you listen to?|I mostly listen to pop music because it gives me energy. When I study, I prefer soft piano music.
What did you do last weekend?|Last weekend, I visited my grandparents in the countryside. We picked mangoes and had a big lunch.
Do you like cooking? Why or why not?|Yes, I do. Cooking helps me relax, and I can save money by eating at home.
What is the best movie you have seen recently?|I recently watched a movie about a lost dog. It was funny and sad at the same time.
How do you like to spend a rainy day?|I like to stay home, make hot chocolate, and read a book by the window.
@Học tập & công việc
Why are you learning English?|I'm learning English because I want a better job. I'd also like to travel without a guide.
What was your favorite subject at school?|My favorite subject was history because my teacher told great stories.
What do you like about your job or studies?|I like my coworkers the most. We help each other, so the work never feels too hard.
How do you deal with stress?|When I feel stressed, I go for a walk. If the problem is big, I talk to a close friend.
Would you rather work in the morning or at night? Why?|I'd rather work in the morning because my mind is clear, and the office is quiet.
@Kế hoạch & trải nghiệm
What are your plans for next year?|Next year, I plan to take the TOEIC test and find a job at an international company.
Tell me about a trip you enjoyed.|Two years ago, I went to Da Lat with my friends. The weather was cool, and we rode bicycles around the lake.
If you could live anywhere, where would you live?|I would live near the sea because I love swimming. I would open a small coffee shop there.
What would you do with a free day tomorrow?|I would sleep late, meet my best friend for lunch, and then go to the cinema.
Tell me about a time you helped someone.|Last month, I helped an old man find his bus. He couldn't read the signs, so I waited with him.`;

// Nói một phút: tên|đề|gợi ý|bài mẫu
const TALK1=`
Một món ăn bạn yêu thích|Talk about a dish you love.|Món gì, có gì trong đó / Ăn khi nào, với ai / Vì sao thích|My favorite dish is pho, a noodle soup from Vietnam. It has rice noodles, beef, and fresh herbs. I usually eat it for breakfast at a small shop near my house. The owner knows me, so she always gives me extra vegetables. I love pho because the soup is hot and light. It also reminds me of my grandmother, who made it every Sunday. If you visit my city, you should try it.
Một người quan trọng với bạn|Describe a person who is important to you.|Người đó là ai, trông thế nào / Tính cách / Một kỷ niệm|An important person in my life is my older sister. She is tall, and she has short hair and a big smile. She is very patient. When I was at school, I was bad at math, so she helped me every night. Once, I failed a test and cried. She bought me ice cream and said that one test was not the end of the world. I still think about that when I have a problem.
Một nơi bạn hay đến|Talk about a place you often visit.|Ở đâu, đi bằng gì / Bạn làm gì ở đó / Cảm giác|I often visit a small library in my neighborhood. It takes me ten minutes to walk there. I usually go on Saturday mornings, when it is quiet. I sit near the window, study English, and sometimes read comic books. The staff are kind, and it is free. I feel calm there because nobody is in a hurry. For me, it is the best place to start the weekend.
Một món đồ bạn không thể thiếu|Talk about an object you use every day.|Là gì, có từ khi nào / Dùng để làm gì / Nếu mất thì sao|An object I use every day is my old bicycle. My father gave it to me five years ago. I ride it to work, to the market, and to my friends' houses. It saves me money, and it keeps me healthy. Last month it was broken for three days, and I had to take the bus. I was late twice! That was when I understood how much I need it.
Một kỳ nghỉ đáng nhớ|Describe a holiday you remember well.|Đi đâu, với ai / Chuyện gì xảy ra / Học được gì|Last summer, I went to an island with three friends. On the first day, it rained, and our hotel lost our booking. We were tired and angry. Then a local woman offered us a room in her house. She cooked fresh fish for us and told us stories about the island. The next day was sunny, and we went swimming. I learned that a bad start can turn into a great trip.
Một thói quen tốt|Talk about a good habit you have or want to have.|Thói quen gì / Bắt đầu thế nào / Lợi ích|A good habit I have is writing three sentences in English every night. I started six months ago because I was afraid of writing. In the beginning, I wrote very simple things, such as what I ate. Now I can write about my feelings and plans. It takes only five minutes. My grammar is better, and I also remember my days more clearly. I hope to continue this habit for many years.
Ưu và nhược của điện thoại|Talk about the good and bad sides of smartphones.|Hai điểm tốt / Hai điểm xấu / Bạn làm gì|Smartphones have good and bad sides. On the one hand, they are very useful. I can call my family, find my way, and learn new words anywhere. On the other hand, they waste a lot of time. I sometimes open my phone to check the weather and close it an hour later. They can also hurt our eyes and our sleep. So I don't use my phone after ten o'clock.
Một kỹ năng muốn học|Talk about a skill you would like to learn.|Kỹ năng gì / Vì sao / Sẽ học thế nào|I would like to learn to play the guitar. I love music, but I can't play anything. My uncle plays very well, and at family parties everyone sings with him. I want to do that too. I plan to borrow his old guitar and watch free lessons online. I will practice for fifteen minutes a day. I know my fingers will hurt at first, but I think it will be worth it.
Sống ở thành phố hay nông thôn|Is it better to live in a city or in the countryside?|Chọn một bên / Hai lý do / Ví dụ|I think it is better to live in a city. First, there are more jobs. My cousin looked for work in our village for a year, but she found a job in the city in two weeks. Second, hospitals and schools are close. The countryside has clean air, and I enjoy visiting it. However, for young people who want to learn and grow, I believe the city is the better choice.
Một lần bạn mắc lỗi|Talk about a mistake you made and what you learned.|Chuyện gì / Kết quả / Bài học|Last year, I sent an e-mail to the wrong person. I was in a hurry, and I wrote about a gift for my manager. Unfortunately, I sent it to my manager. She laughed, but I was so embarrassed that I wanted to hide. Since then, I have always checked the name before I press send. I learned that a few seconds of care can save you a lot of trouble.`;

// Đọc hiểu đời thường và báo chí ngắn: type nhóm; qs: [câu hỏi,[đúng,sai,sai],giải thích, kỹ năng]
const READS=[
{lv:1,title:"Giấy nhắn trên tủ lạnh",text:`Hi Sam,

I'm at yoga until 7. There's soup in the blue pot. Please heat it slowly, and don't eat the cake! It's for Aunt Rosa's birthday tomorrow.

Can you also feed the cat? The food is under the sink.

Love,
Mom`,qs:[["Who is the cake for?",["Aunt Rosa","Sam","The cat"],"\"It's for Aunt Rosa's birthday\".","Chi tiết"],["What does Mom ask Sam to do?",["Feed the cat","Buy a cake","Wash the pot"],"\"Can you also feed the cat?\"","Chi tiết"]]},
{lv:1,title:"Con mèo trong thư viện",text:`Three years ago, a small gray cat walked into the town library and fell asleep on a chair. The staff looked for its owner, but nobody came.

They named the cat Page. Now Page greets visitors every morning and sits with children while they read. Some children who used to be afraid of reading aloud now read to Page because, they say, "she never laughs at us."`,qs:[["Why does the cat live in the library?",["Nobody came to take it home","The staff bought it for the children","A child asked them to keep it"],"Không ai đến nhận mèo.","Chi tiết"],["Why do some children like reading to Page?",["They do not feel embarrassed","They get a small prize for it","They can choose shorter books"],"\"She never laughs at us\": không sợ bị cười.","Suy luận"],["What is the best title for this text?",["A Special Library Helper","How to Train a Cat","A Lost Book"],"Cả bài nói về con mèo giúp ích ở thư viện.","Ý chính"]]},
{lv:1,title:"Công thức sinh tố chuối",text:`Banana Smoothie (for two people)

You need: 2 bananas, 1 cup of milk, 1 spoon of honey, some ice.

1. Cut the bananas into small pieces and freeze them for an hour.
2. Put everything in a blender.
3. Blend for 30 seconds. If it is too thick, add a little more milk.
4. Drink it right away. It turns brown if you leave it too long.`,qs:[["What should you do first?",["Cut the bananas","Add the milk","Turn on the blender"],"Bước 1: cắt chuối rồi làm đông.","Chi tiết"],["What can you do if the smoothie is too thick?",["Add milk","Add ice","Blend it longer"],"\"Add a little more milk\".","Chi tiết"],["Why should you drink it quickly?",["Its color changes","It melts the glass","It becomes too sweet"],"\"It turns brown\": đổi màu nâu.","Chi tiết"]]},
{lv:1,title:"Tin nhắn hẹn bạn",text:`Jen: Are you coming to the concert tonight?
Omar: I want to, but my car won't start.
Jen: I can drive. What time should I pick you up?
Omar: The doors open at 7, so how about 6:15?
Jen: Traffic is terrible on Fridays. Let's make it 5:45.
Omar: OK. I'll buy dinner to say thanks!`,qs:[["What is Omar's problem?",["His car is not working","He has no ticket","He is sick"],"\"My car won't start\".","Chi tiết"],["When will Jen pick Omar up?",["At 5:45","At 6:15","At 7:00"],"Jen đổi thành 5:45 vì sợ kẹt xe.","Chi tiết"],["Why will Omar buy dinner?",["To thank Jen","Because it is his birthday","Because he lost a bet"],"\"To say thanks\".","Chi tiết"]]},
{lv:2,title:"Thử một tuần không điện thoại",text:`Last month, I put my smartphone in a drawer for seven days and used an old phone that could only make calls.

The first two days were awful. I reached for my pocket every few minutes, even though it was empty. By Wednesday, something had changed. I noticed the birds outside my window. I finished a novel that had been sitting on my shelf since 2021.

It wasn't all pleasant, though. I got lost twice, and I missed a dinner because the invitation was sent to a group chat. When the week ended, I took my phone back. But I now leave it in the kitchen at night, and I have never slept better.`,qs:[["What is the text mainly about?",["An experiment with less technology","Problems with an old phone","Advice on buying a smartphone"],"Tác giả thử sống bảy ngày không điện thoại thông minh.","Ý chính"],["Why did the writer miss a dinner?",["The writer did not see the invitation","The writer got lost on the way there","The writer wanted to finish a novel"],"Lời mời gửi trong nhóm chat mà điện thoại cũ không xem được.","Chi tiết"],["What does the writer do differently now?",["Keeps the phone out of the bedroom at night","Uses the old phone for every call","Turns the phone off every Wednesday"],"\"I now leave it in the kitchen at night\".","Suy luận"]]},
{lv:2,title:"Quán cà phê sửa đồ",text:`On the first Sunday of every month, the Green Street community hall fills with broken toasters, torn jackets, and silent radios. This is the Repair Café, where volunteers fix things for free while the owners drink coffee and watch.

"We don't just repair objects," says organizer Beth Lowe, a retired engineer. "We teach people that they can do it themselves." Visitors are asked to sit beside the volunteer and, if possible, hold the screwdriver.

Not everything can be saved. About one item in three goes home still broken. Even so, Lowe estimates that the café has kept two tons of waste out of the ground since it opened.`,qs:[["What happens at the Repair Café?",["Volunteers help people fix things","People buy and sell used machines","Engineers give classes for a fee"],"Tình nguyện viên sửa đồ miễn phí cùng chủ đồ.","Ý chính"],["What are visitors encouraged to do?",["Take part in the repair","Pay for the parts","Bring coffee"],"Được mời ngồi cạnh và tự cầm tua vít.","Suy luận"],["The phrase \"Even so\" is closest in meaning to",["Despite that","Because of that","For example"],"Dù một phần ba không sửa được, quán vẫn giảm nhiều rác: ý tương phản.","Đoán nghĩa từ"]]},
{lv:2,title:"Email cho hàng xóm",text:`Subject: Saturday

Dear neighbors,

My daughter is turning eighteen this Saturday, and we are having a party in our garden from 4 P.M. There will be music, but I promise it will stop by 10.

If you have a baby or an early shift on Sunday and the noise worries you, please knock on my door before then. We can turn the speakers toward the road.

Better yet, come and join us! There will be far too much food, as my husband has never learned to cook for fewer than fifty people.

Warmly,
Elena (number 12)`,qs:[["Why did Elena write the e-mail?",["To tell neighbors about possible noise","To complain about a neighbor's party","To ask neighbors to bring some food"],"Báo trước về bữa tiệc có nhạc và mời hàng xóm.","Mục đích"],["What should worried neighbors do?",["Speak to Elena before Saturday","Call the police after ten o'clock","Move their own speakers inside"],"\"Please knock on my door before then\".","Chi tiết"],["What does Elena suggest about her husband?",["He always cooks too much","He cannot cook","He has fifty friends"],"Chưa từng biết nấu cho ít hơn năm mươi người: nói đùa là luôn nấu quá nhiều.","Suy luận"]]},
{lv:2,title:"Vì sao hành làm ta khóc",text:`Onions do not want to be eaten. When you cut one, you break its cells, and two substances that are normally kept apart mix together. They form a light gas that rises toward your face. When the gas meets the water in your eyes, it stings, and your eyes produce tears to wash it away.

Cooks have many tricks. Putting the onion in the refrigerator first slows the reaction. A sharp knife helps as well, since it damages fewer cells. Holding bread in your mouth, on the other hand, probably does nothing except make you hungry.`,qs:[["What makes the eyes sting?",["A gas from the onion","The smell of the knife","Cold air"],"Khí nhẹ bay lên gặp nước mắt.","Chi tiết"],["Why does a sharp knife help?",["It breaks fewer cells","It makes the onion colder","It keeps the gas inside"],"\"It damages fewer cells\".","Chi tiết"],["What does the writer think about the bread trick?",["It is not useful","It is the best method","It is dangerous"],"\"Probably does nothing\".","Suy luận"]]},
{lv:2,title:"Nội quy hồ bơi",text:`HILLSIDE POOL: PLEASE READ

• Shower before you enter the water.
• Children under 8 must be with an adult at all times.
• The deep end is for swimmers who have passed our 50-meter test. Ask a lifeguard to take the test. It is free.
• No glass bottles anywhere in the pool area.
• During thunderstorms, everyone must leave the water. The pool reopens 30 minutes after the last thunder.

Lost something? Check the box at the front desk. Items are given to charity after two weeks.`,qs:[["Who can use the deep end?",["People who passed a swimming test","Children who come with an adult","Anyone who has showered first"],"Người đã qua bài kiểm tra 50 mét.","Chi tiết"],["What happens during a thunderstorm?",["Swimmers must get out","The test is free","The pool closes for the day"],"Rời hồ; hồ mở lại 30 phút sau tiếng sấm cuối.","Chi tiết"],["What happens to items not collected in two weeks?",["They are donated","They are sold","They are thrown away"],"\"Given to charity\" = donated.","Diễn đạt lại"]]},
{lv:3,title:"Lợi ích của sự buồn chán",text:`Most of us treat boredom like a small illness: at the first sign, we reach for a cure, usually a screen. Yet several psychologists now argue that we are throwing away something valuable.

In one well-known type of study, volunteers are given a dull task, such as copying numbers from a telephone book, and are then asked to think of uses for an ordinary object. They tend to come up with more ideas than people who skipped the dull part. The explanation may be that a mind with nothing to do starts to wander, and wandering minds make unexpected connections.

None of this means that a tedious job is good for you. Boredom that lasts for months is linked to poor health. The benefit seems to come in small doses: a bus ride without headphones, a queue without a phone. The next time you have nothing to do, the researchers suggest, try doing exactly that.`,qs:[["What is the main idea of the text?",["Short periods of boredom can be useful","Boredom is a kind of serious illness","Screens help people have more ideas"],"Buồn chán ở liều nhỏ giúp đầu óc sáng tạo.","Ý chính"],["What did the bored volunteers do better?",["They thought of more ideas","They copied numbers faster","They remembered names"],"\"Come up with more ideas\".","Chi tiết"],["What does \"try doing exactly that\" mean?",["Do nothing","Find a new hobby","Read the research"],"\"That\" thay cho \"nothing\": hãy thử không làm gì cả.","Đoán nghĩa từ"]]},
{lv:3,title:"Ngôi làng chuyển nhà",text:`When the mine under the Swedish town of Kiruna made the ground unstable, the residents faced a choice: close the mine, which employed much of the town, or move the town itself. They chose to move.

The project began in the early 2000s and will take decades. Many buildings are simply being replaced by new ones about three kilometers to the east. A few are too loved to be knocked down. The red wooden church, more than a hundred years old, was lifted and driven slowly along a specially widened road.

Not everyone is happy. Rents in the new center are higher, and some older people say they feel like tourists in their own town. Still, few suggest that there was a better option. "You can love a street," one shopkeeper said, "but you can't live on a street with a hole under it."`,qs:[["Why is the town being moved?",["The ground is no longer safe","The rents are too high","Tourists asked for it"],"Mỏ làm nền đất không ổn định.","Chi tiết"],["How was the church treated differently from many other buildings?",["It was moved in one piece","It was replaced by a new one","It was sold"],"Nhà thờ được nâng lên và chở đi, không bị phá.","Suy luận"],["What does the shopkeeper mean?",["Moving is sad but necessary","The street is beautiful","The mine should close"],"Yêu con phố nhưng không thể sống trên cái hố: đành phải chuyển.","Suy luận"]]},
{lv:3,title:"Thư gửi biên tập viên",text:`Dear Editor,

Your article "Tear Down the Old Cinema" (3 May) made one good point: the building is expensive to repair. It then ignored several better ones.

First, the figures you printed came from the company that hopes to build apartments on the site. It is hardly surprising that its estimate was high. An independent engineer hired by our group put the cost at about half that amount.

Second, you described the cinema as "empty most nights." That is true, but only because the city closed the upper floor in 2019, leaving us with sixty seats. Before that, we sold out every Friday.

I do not ask your readers to be sentimental. I ask them to look at the numbers, provided someone shows them the right ones.

Harriet Osei
Friends of the Regal Cinema`,qs:[["What is the purpose of the letter?",["To argue against an article","To advertise a film","To apologize for a mistake"],"Phản bác bài báo đòi phá rạp chiếu phim.","Mục đích"],["What does the writer suggest about the company's estimate?",["It may not be fair","It is too low","It was a printing error"],"Công ty muốn xây căn hộ nên báo giá cao là \"hardly surprising\": có thể thiên vị.","Suy luận"],["Why is the cinema often empty, according to the writer?",["Part of it was closed by the city","The films it shows are too old","The tickets cost more than before"],"Thành phố đóng tầng trên năm 2019.","Chi tiết"]]},
{lv:1,title:"Biển báo ở tiệm bánh",text:`SUNNY BAKERY

Open: Tuesday to Sunday, 7 A.M. to 3 P.M.
Closed on Mondays

Fresh bread is ready at 7:30.
After 2 P.M., all cakes are half price.

Please do not bring dogs inside. There is water for them by the door.`,qs:[["When is the bakery closed all day?",["On Monday","On Tuesday","On Sunday"],"\"Closed on Mondays\".","Chi tiết"],["When are cakes cheaper?",["After 2 P.M.","Before 7:30 A.M.","On weekends"],"Sau 2 giờ chiều giảm nửa giá.","Chi tiết"],["Where is the water for dogs?",["Next to the door","In the kitchen","On the tables"],"\"By the door\" = cạnh cửa.","Diễn đạt lại"]]},
{lv:1,title:"Bưu thiếp từ Đà Nẵng",text:`Dear Grandpa,

We are in Da Nang! The beach is beautiful, and the water is warm. Yesterday we rode bikes to a mountain with a big cave. Dad was afraid of the bats, but I wasn't.

Tomorrow we are taking a boat trip. I bought you a hat. It's a secret, so don't tell Mom that I told you!

Love,
Bi`,qs:[["What did the family do yesterday?",["They visited a cave","They went on a boat","They bought a bike"],"Hôm qua đạp xe đến núi có hang; đi thuyền là ngày mai.","Chi tiết"],["Who was afraid of the bats?",["Dad","Bi","Grandpa"],"\"Dad was afraid of the bats\".","Chi tiết"],["What will Grandpa get?",["A hat","A boat","A picture"],"\"I bought you a hat\".","Chi tiết"]]},
{lv:1,title:"Tin rao bán xe đạp",text:`FOR SALE: Girl's bicycle

Color: purple. Good for ages 6 to 9.
We bought it two years ago, but our daughter is too tall for it now.
The bell is broken. Everything else works well.
Price: $35. We can include a helmet for $5 more.

Call Peter after 6 P.M. at 555-0173.`,qs:[["Why is the family selling the bicycle?",["Their daughter has grown","The brakes are too old","They are moving to a new house"],"\"Our daughter is too tall for it now\".","Suy luận"],["What is wrong with the bicycle?",["The bell does not work","The color is gone","The wheels are flat"],"\"The bell is broken\".","Chi tiết"],["How much are the bicycle and helmet together?",["$40","$35","$30"],"35 đô cộng thêm 5 đô.","Chi tiết"]]},
{lv:1,title:"Người giao sữa cuối cùng",text:`Mr. Dale is seventy-one years old, and he is the last milkman in his town. He gets up at two in the morning and drives a small electric truck. By seven, he has brought milk to eighty houses.

He doesn't need the money. "Many of my customers live alone," he says. "If yesterday's bottle is still at the door, I knock. Twice, someone needed a doctor."`,qs:[["What does Mr. Dale do?",["He delivers milk","He is a doctor","He sells trucks"],"Milkman = người giao sữa.","Chi tiết"],["When does he start his day?",["At 2 A.M.","At 7 A.M.","At 8 A.M."],"\"He gets up at two in the morning\".","Chi tiết"],["Why does he continue to work?",["He cares about his customers","He needs money","He likes driving at night"],"Ông để ý giúp những người sống một mình.","Suy luận"]]},
{lv:1,title:"Quy định mượn đồ chơi",text:`TOY LIBRARY: How it works

1. Join at the desk. It costs $10 a year for each family.
2. Choose up to three toys.
3. Keep them for two weeks.
4. Clean the toys before you bring them back.

Is something broken? Don't worry. Tell us, and we will try to fix it. You only pay if you lose a toy.`,qs:[["How many toys can a family take at one time?",["Three","Two","Ten"],"\"Up to three toys\" = tối đa ba.","Chi tiết"],["What must people do before they return the toys?",["Clean them","Fix them","Pay for them"],"Bước 4: làm sạch trước khi trả.","Chi tiết"],["When do people have to pay for a toy?",["When it is lost","When it is broken","When it is dirty"],"\"You only pay if you lose a toy\".","Chi tiết"]]},
{lv:1,title:"Nhật ký ngày đầu đi làm",text:`Monday

Today was my first day at the hotel. I arrived at 6:45 because I was afraid of being late. My boss, Ms. Reed, showed me the rooms, and then I learned to make a bed in three minutes. My first one took fifteen!

At lunch, I sat alone at first. Then a cook named Tuan gave me some soup and asked about my family. I was very tired when I got home, but I'm happy. Tomorrow I will wear better shoes.`,qs:[["Where does the writer work?",["At a hotel","At a hospital","At a shoe store"],"\"My first day at the hotel\".","Chi tiết"],["What did Tuan do?",["He was kind to the writer","He taught the writer to make beds","He was late"],"Mời súp và hỏi thăm gia đình.","Suy luận"],["What can we guess about the writer's shoes?",["They were uncomfortable","They were new","They were expensive"],"\"Tomorrow I will wear better shoes\": giày hôm nay không thoải mái.","Suy luận"]]},
{lv:2,title:"Đánh giá khách sạn",text:`★★★☆☆  "Great staff, thin walls"

We spent three nights at the Garden Inn in October. The location is perfect: the old town is five minutes away on foot, and there is a bakery right across the street, which is lucky because the hotel breakfast is just toast and coffee.

The staff could not have been kinder. When my husband felt ill, the receptionist drove to the pharmacy herself.

Unfortunately, we heard every word our neighbors said, and they liked to talk until two. If you sleep well anywhere, book it. If you don't, bring earplugs or ask for a room on the top floor.`,qs:[["What did the writer dislike most?",["The noise at night","The rude staff","The distance from town"],"Tường mỏng, nghe hàng xóm nói chuyện tới hai giờ sáng.","Suy luận"],["Why does the writer mention the bakery?",["The hotel breakfast is simple","The street outside is very noisy","The hotel gets its bread there"],"Bữa sáng chỉ có bánh mì nướng và cà phê, may có tiệm bánh đối diện.","Suy luận"],["\"The staff could not have been kinder\" means that the staff were",["extremely kind","not kind enough","kind only once"],"Không thể tử tế hơn được nữa = cực kỳ tử tế.","Đoán nghĩa từ"]]},
{lv:2,title:"Hỏi đáp: có nên ngủ trưa",text:`ASK THE DOCTOR

Q: I feel sleepy every day at around two. Is it bad to take a nap?

A: Not at all. It is normal for your energy to drop in the early afternoon, even if you skip lunch. A short nap can improve your memory and mood.

Keep it under thirty minutes, though. If you sleep longer, your body enters a deeper stage of sleep, and you may wake up feeling worse than before. Try not to nap after three, either, or you may lie awake at night.

If you need a nap every day even after eight hours of sleep, talk to your own doctor.`,qs:[["What does the doctor say about feeling sleepy after lunch?",["It is normal","It is a sign of illness","It is caused by food"],"\"It is normal for your energy to drop\", kể cả khi bỏ bữa trưa.","Chi tiết"],["Why should naps be short?",["Long naps can leave you more tired","Long naps are bad for memory","Offices do not allow them"],"Ngủ lâu dễ dậy mệt hơn trước.","Chi tiết"],["Who should see a doctor?",["People who sleep enough but still need daily naps","People who nap for twenty minutes once a week","People who feel sleepy only when they skip lunch"],"Đủ tám tiếng mà ngày nào cũng cần ngủ trưa.","Chi tiết"]]},
{lv:2,title:"Khu vườn trên mái nhà",text:`When Rosa Delgado moved into her apartment building, the roof held nothing but old antennas and pigeons. Today, tomatoes, beans, and even two lemon trees grow there.

It was not easy to begin. The owner was worried about the weight, so Rosa paid an engineer to check the roof. Then she knocked on every door in the building. Of forty families, only three agreed to help.

That changed after the first harvest, when Rosa left a bag of tomatoes outside each apartment with a note: "There is room for you." By spring, nineteen families had their own boxes. "I came for the vegetables," says one neighbor. "I stayed because I finally know people's names."`,qs:[["Why did Rosa hire an engineer?",["To make sure the roof was strong enough","To take down the antennas on the roof","To plan an elevator for the building"],"Chủ nhà lo mái không chịu nổi sức nặng.","Suy luận"],["What made more families join?",["A gift of tomatoes","A rule from the owner","A newspaper article"],"Rosa để túi cà chua trước mỗi căn hộ kèm lời mời.","Chi tiết"],["What does the neighbor value most now?",["Knowing the other residents","Saving money on vegetables","Having a quiet place to rest"],"\"I stayed because I finally know people's names\".","Suy luận"]]},
{lv:2,title:"Thông báo mất nước",text:`WATER NOTICE: Maple Street, numbers 1 to 60

On Thursday, 14 November, we will replace an old pipe under your street. There will be no water from 9 A.M. until about 4 P.M.

Before Thursday, please fill some bottles for drinking and a bucket for the toilet. Turn off your washing machine.

When the water returns, it may look brown for a few minutes. This is not dangerous. Let the cold tap run until the water is clear.

Residents over 75 or with a medical need can have bottled water delivered. Call 555-0120 by Tuesday.`,qs:[["Why will the water be turned off?",["A pipe is being changed","The water is dangerous","A bill was not paid"],"\"We will replace an old pipe\".","Chi tiết"],["What should residents do if the water looks brown?",["Let it run for a while","Call the company","Boil it"],"Mở vòi nước lạnh đến khi nước trong.","Chi tiết"],["What is true about bottled water?",["Some residents can request it","Everyone will receive it","It must be bought at the shop"],"Người trên 75 tuổi hoặc có nhu cầu y tế, gọi trước thứ Ba.","Chi tiết"]]},
{lv:2,title:"Chuyện chiếc bút bi",text:`Before the 1940s, most people wrote with fountain pens, which leaked, dried out, and left wet ink on the page. A Hungarian journalist, László Bíró, noticed that the ink used to print newspapers dried almost at once. He tried putting it in his pen, but it was too thick to flow.

With his brother György, who was a chemist, he found an answer: a tiny metal ball at the tip. As the ball rolls, it picks up ink on one side and leaves it on the paper on the other.

The first models were expensive. Today, billions are sold each year, and in several countries people still call the pen a "biro."`,qs:[["What gave Bíró the idea?",["Newspaper ink dried quickly","His pen was stolen","His brother sold metal balls"],"Mực in báo khô gần như ngay lập tức.","Chi tiết"],["What problem did the metal ball solve?",["Thick ink could not flow","Paper was too thin","Pens were too heavy"],"Mực in báo quá đặc nên không chảy được trong bút thường.","Suy luận"],["What does the last sentence show?",["The inventor's name became a common word","Pens are still too expensive for many people","Few people outside Hungary use these pens"],"\"Biro\" lấy từ tên Bíró.","Suy luận"]]},
{lv:2,title:"Email nhắc trả sách",text:`From: Westfield Library
To: Daniel Novak
Subject: Your books

Dear Daniel,

Two of your books were due on 2 March: "Cooking for One" and "A Short History of Maps." We no longer charge late fees, so you owe nothing.

However, another reader is waiting for the second book. Could you return it by Friday? You may keep the first one until the end of the month if you wish. Just reply "renew" to this message.

If you have already returned them, please ignore this e-mail and accept our thanks.

Westfield Library`,qs:[["Which book is needed soon?",["The one about maps","The one about cooking","Both books"],"\"The second book\" là cuốn về bản đồ.","Đối chiếu"],["What should Daniel do to keep the other book?",["Answer the e-mail","Pay a fee","Visit the library"],"Trả lời thư bằng chữ \"renew\".","Chi tiết"],["What has changed at the library?",["Late fees have been removed","It now closes early on Fridays","Readers can borrow only two books"],"\"We no longer charge late fees\".","Chi tiết"]]},
{lv:3,title:"Khi bản đồ nói dối",text:`On most world maps, Greenland looks roughly as large as Africa. In reality, Africa is about fourteen times bigger. The mapmaker was not careless. A round planet simply cannot be flattened without stretching something, much as an orange peel tears when you press it onto a table.

The familiar map, designed by Gerardus Mercator in 1569, was made for sailors. It keeps directions accurate, so a captain could draw a straight line and follow it. The price of that accuracy is size: the farther a place is from the equator, the larger it appears.

Other maps correct the sizes but bend the shapes. None is wrong, exactly; each answers a different question. The mistake is to forget that a question was asked at all.`,qs:[["Why does the writer mention an orange peel?",["To show why flat maps must change something","To describe the colors used on early maps","To explain what sailors ate on long trips"],"Vỏ cam ép phẳng sẽ rách, giống như quả địa cầu trải phẳng phải biến dạng.","Suy luận"],["What was Mercator's map good for?",["Following a direction at sea","Comparing the size of countries","Teaching children"],"Giữ đúng phương hướng cho thủy thủ.","Chi tiết"],["What is the writer's conclusion?",["Every map is made for a purpose","Old maps should be thrown away","Only one map is correct"],"\"Each answers a different question\".","Ý chính"]]},
{lv:3,title:"Bốn ngày làm việc",text:`When a small software firm in Leeds moved to a four-day week, its founder, Amir Shah, expected two things: happier staff and lower output. He was half right.

Output held steady. Shah believes the reason is not that people worked harder but that they stopped doing things nobody needed. A weekly report that took five hours turned out to have no readers. Meetings shrank from an hour to twenty minutes.

There have been costs. Clients who called on Fridays were annoyed until the firm arranged for one person to be on duty. Two employees also said the remaining days felt too intense, and one of them left.

Would Shah go back? "No," he says. "But I would warn others that the free day is not a gift. You pay for it from Monday to Thursday."`,qs:[["What does \"He was half right\" mean?",["Staff were happier, but output did not fall","Output rose, but the staff were not happier","Half of the staff were happier than before"],"Hai dự đoán: nhân viên vui hơn (đúng) và sản lượng giảm (sai).","Suy luận"],["According to Shah, how did the firm keep its output?",["By cutting unnecessary tasks","By hiring one more employee","By making everyone work faster"],"Bỏ những việc không ai cần, như báo cáo không người đọc.","Chi tiết"],["What does Shah mean by \"You pay for it\"?",["The other days are more demanding","Employees receive a lower salary","The firm loses money every Friday"],"Bốn ngày còn lại phải làm việc căng hơn.","Đoán nghĩa từ"]]},
{lv:3,title:"Hai ý kiến về thư viện không sách",text:`The town council wants to replace half of the library's shelves with computers. We asked two residents.

Marta, teacher: My students already spend their days in front of screens. What they lack is a place where a book can find them by accident. You search online for what you already want. On a shelf, you discover what you didn't know you wanted.

Greg, job center adviser: I love novels, but the people I help need to fill out forms, and most forms are online now. Some of them have no computer at home. For them, the library is not about reading. It is the only door that is open.

Both told us they would support a third option: keeping the shelves and extending the building.`,qs:[["What does Marta like about shelves?",["People can discover unexpected books","They are cheaper than computers","They keep students quiet"],"\"You discover what you didn't know you wanted\".","Suy luận"],["Why does Greg want more computers?",["Some people have no other access to online forms","Most people prefer computers to reading novels","Students need more screens for their school work"],"Có người không có máy tính ở nhà mà đơn từ đều trên mạng.","Chi tiết"],["On what do Marta and Greg agree?",["Making the library bigger","Removing the shelves","Closing the library"],"Cả hai ủng hộ giữ kệ sách và mở rộng tòa nhà.","Đối chiếu"]]},
{lv:3,title:"Truyện ngắn: Người lạ trên tàu",text:`The old man sat down opposite me and placed a small wooden box on his knees. He did not read or look out of the window. He only held the box, with both hands, as if it might wake up.

After an hour, I could not bear it any longer. "Is it valuable?" I asked.

"Not to anyone else," he said. He opened the lid. Inside lay a rusty key.

"It's for a house in the town where I was born. The house was pulled down years ago. A parking lot stands there now." He closed the lid gently. "Every spring I go back and stand in the kitchen."

"The parking lot," I said.

"Space forty-two," he answered, and smiled. "There is usually a red car in it."`,qs:[["Why does the old man travel every spring?",["To remember his childhood home","To give a key to the new owner","To look for a car he once lost"],"Ông quay lại nơi từng là căn nhà nơi ông sinh ra.","Suy luận"],["What does \"stand in the kitchen\" really mean?",["He stands where the kitchen used to be","He visits the new house on that street","He cooks a meal for his old neighbors"],"Nhà đã bị phá, chỗ bếp giờ là ô đỗ xe số 42.","Đoán nghĩa từ"],["How does the old man seem to feel?",["Peaceful, though a little sad","Angry at what the town did","Afraid that the key was stolen"],"Ông mỉm cười và đóng nắp nhẹ nhàng.","Suy luận"]]},
{lv:3,title:"Vì sao xếp hàng bên cạnh luôn nhanh hơn",text:`You choose a line at the supermarket, and at once the one beside you begins to move faster. Is it bad luck? Mostly, it is arithmetic.

Suppose there are three lines, each equally likely to be the quickest. The chance that you picked the best one is only one in three. Two times out of three, some other line will beat yours, however wisely you chose.

Memory makes matters worse. When our line moves well, we think about dinner and forget it. When it stops, we look around, compare, and remember.

Some stores have solved the problem with a single long line that feeds every register. The average wait is about the same or slightly shorter, but nobody can be overtaken. Oddly enough, customers often say they prefer it even when they wait longer.`,qs:[["According to the text, why is another line usually faster?",["There are more other lines than yours","Cashiers dislike some customers","People choose without thinking"],"Có ba hàng thì hai phần ba khả năng hàng nhanh nhất không phải hàng của bạn.","Suy luận"],["What role does memory play?",["We remember slow lines better","We forget what to buy","We remember fast lines better"],"Hàng nhanh thì quên, hàng chậm thì nhớ.","Chi tiết"],["Why do customers like the single line?",["It feels fair","It is always much faster","It is shorter"],"\"Nobody can be overtaken\": không ai bị vượt.","Suy luận"]]},
{lv:3,title:"Chính sách hoàn tiền của khóa học",text:`REFUNDS AND CHANGES

Full refund: if you cancel at least 14 days before the course begins.
Half refund: if you cancel between 13 and 3 days before the course begins.
No refund: if you cancel later than that or do not attend.

Instead of canceling, you may transfer your place to another person at any time before the first class, free of charge. You may also move to a later course once; a second change costs $25.

If we cancel a course, you will receive a full refund within ten days, whatever the reason. We are not responsible for travel or hotel costs.

Medical emergencies are considered individually. Please send a doctor's letter.`,qs:[["Lina cancels one week before her course. What will she receive?",["Half of her money","All of her money","Nothing"],"Bảy ngày nằm trong khoảng 13 đến 3 ngày: hoàn một nửa.","Suy luận"],["The day before the course, Paul cannot come. What can he do without losing his place's value?",["Give the place to a friend","Ask for a full refund","Cancel by phone"],"Được chuyển chỗ cho người khác miễn phí bất cứ lúc nào trước buổi đầu.","Suy luận"],["What will the school NOT pay for if it cancels a course?",["A student's hotel","The course fee","Fees paid by card"],"\"We are not responsible for travel or hotel costs\".","Chi tiết"]]}
];

// Câu cùng nghĩa: câu gốc|cùng nghĩa|sai|sai|giải thích
const PARA=`
The meeting was put off until Friday.|The meeting was postponed until Friday.|The meeting was canceled on Friday.|The meeting ended on Friday.|put off = postpone = hoãn.
She rarely eats meat.|She does not often eat meat.|She never eats meat.|She eats meat every day.|rarely = hiếm khi, không phải không bao giờ.
There are no rooms left at the hotel.|The hotel is fully booked.|The hotel is closed.|The hotel has only one room.|Hết phòng = kín chỗ.
You don't have to wear a tie.|A tie is not necessary.|You must not wear a tie.|You forgot your tie.|don't have to = không cần; must not = cấm.
The shop is within walking distance.|You can get to the shop on foot.|The shop is far away.|The shop sells walking shoes.|within walking distance = đi bộ tới được.
He used to live in Hue.|He lived in Hue in the past.|He is used to Hue.|He still lives in Hue.|used to + V = trước đây từng, giờ không còn.
I'm running out of time.|I don't have much time left.|I'm running very fast.|I have plenty of time.|run out of = sắp hết.
The price includes breakfast.|You don't pay extra for breakfast.|Breakfast is expensive.|Breakfast is not served.|include = đã gồm.
Hardly anyone came to the party.|Very few people came to the party.|Everyone came to the party.|Nobody liked the party.|hardly anyone = hầu như không ai.
The flight was delayed because of fog.|Fog made the flight late.|The flight was canceled because of fog.|The plane left early to avoid fog.|because of + danh từ: sương mù là nguyên nhân.
You'd better see a doctor.|You should see a doctor.|You are better now.|You saw a doctor.|had better + V = nên.
It took me two hours to get there.|I spent two hours traveling there.|I stayed there for two hours.|I arrived at two o'clock.|It takes + thời gian + to V.
The movie wasn't as good as the book.|The book was better than the movie.|The movie was better than the book.|The book and the movie were equally good.|not as good as = kém hơn.
Unless you hurry, you'll miss the bus.|If you don't hurry, you'll miss the bus.|If you hurry, you'll miss the bus.|You hurried but missed the bus.|unless = if ... not.
She has been a nurse for ten years.|She became a nurse ten years ago.|She will be a nurse in ten years.|She stopped being a nurse ten years ago.|Hiện tại hoàn thành + for: bắt đầu từ trước, giờ vẫn làm.
Feel free to call me anytime.|You are welcome to call me.|Calls are free.|Please don't call me.|feel free to = cứ tự nhiên.
The tickets sold out in an hour.|All the tickets were gone in an hour.|The tickets were on sale for an hour only.|One ticket was sold every hour.|sell out = bán hết.
He is too young to drive.|He is not old enough to drive.|He drives very well for his age.|He is a young driver.|too ... to = quá ... đến mức không thể.
My phone is out of order.|My phone isn't working.|I ordered a phone.|My phone is on the table.|out of order = hỏng.
Do you mind if I sit here?|Can I sit here?|Do you want to sit here?|Did someone sit here?|Do you mind if = xin phép.
The new law takes effect in July.|The new law starts in July.|The new law ends in July.|The law was written in July.|take effect = có hiệu lực.
I'm looking forward to the trip.|I'm excited about the trip.|I'm looking for a trip.|I'm worried about the trip.|look forward to = mong chờ.
Although it was cold, they went swimming.|They went swimming in spite of the cold.|They didn't swim because it was cold.|It was cold after they swam.|although + mệnh đề = in spite of + danh từ.
The car needs repairing.|Someone should fix the car.|The car has been fixed.|The car is fixing something.|need + V-ing mang nghĩa bị động.
Only staff may use this door.|Visitors cannot use this door.|Staff cannot use this door.|Everyone may use this door.|Only staff = chỉ nhân viên.
He turned down the job.|He refused the job.|He got the job.|He lost the job.|turn down = từ chối.
It might rain this afternoon.|There is a chance of rain this afternoon.|It will certainly rain this afternoon.|It rained this afternoon.|might = có thể, chưa chắc.
Neither of my brothers drives.|Both of my brothers do not drive.|One of my brothers drives.|My brothers share a car.|neither = cả hai đều không.
We had our house painted.|Someone painted our house for us.|We painted our house ourselves.|We bought a painted house.|have + vật + V3 = thuê người làm.
She succeeded in finding a job.|She managed to find a job.|She tried but didn't find a job.|She is looking for a job.|succeed in + V-ing = manage to + V.
The more you practice, the better you get.|You improve as you practice.|You are better than before without practice.|Practice is better than talent.|the more ..., the better ... = càng ... càng ...
He can't have seen us.|I'm sure he didn't see us.|He saw us.|He isn't allowed to see us.|can't have + V3 = chắc chắn đã không.
Children get in for half price.|Children pay 50 percent of the fee.|Children get in free.|Half of the visitors are children.|half price = giảm một nửa.
I would have helped if you had asked.|You didn't ask, so I didn't help.|You asked, and I helped.|I will help if you ask.|Điều kiện loại 3: việc đã không xảy ra.
The show is worth watching.|I recommend the show.|The show is expensive.|I missed the show.|worth + V-ing = đáng để.
By the time we arrived, the film had started.|The film started before we arrived.|The film started when we arrived.|We arrived before the film started.|had + V3 xảy ra trước.`;

// Sắp xếp câu thành đoạn: tên|câu 1|câu 2|...
const PARAS=`
Bữa tối cháy|Last night, I decided to cook dinner for my parents.|First, I put the rice on the stove.|Then my friend called, and we talked for half an hour.|When I finally went back, the kitchen was full of smoke.|In the end, we ordered pizza and laughed about it.
Cách trồng húng quế|Growing basil at home is easy.|To begin, fill a small pot with soil.|Next, put a few seeds on top and add some water.|After about a week, you will see the first green leaves.|Once the plant is tall enough, you can use it in your cooking.
Chiếc ví rơi|On my way to work, I found a wallet on the bus.|There was some money in it, but no phone number.|However, I noticed a library card with a name on it.|So I took the wallet to the library, and they called the owner.|She was so happy that she brought me a cake the next day.
Vì sao nên đi bộ|Walking is one of the best forms of exercise.|One reason is that it costs nothing.|Another reason is that people of any age can do it.|In addition, a short walk can improve your mood.|For all these reasons, doctors often recommend it.
Buổi phỏng vấn đầu tiên|I will never forget my first job interview.|I arrived an hour early because I was so nervous.|While I was waiting, I talked to a kind woman in the lobby.|A few minutes later, I walked into the room and saw her again.|She was the manager, and she offered me the job.
Lịch sử chiếc ô|For a long time, umbrellas were used mainly for shade.|They protected important people from the sun.|Later, people began to cover them with oil or wax.|This change made them useful in the rain as well.|Today, almost every home has at least one.
Email xin đổi lịch|Dear Mr. Hill,|Thank you for arranging our meeting on Monday.|Unfortunately, I have a doctor's appointment at that time.|Would you be available on Tuesday morning instead?|I am sorry for the trouble, and I look forward to your reply.
Chú chó đón tàu|A man named Mr. Ito took the train to work every day.|His dog always walked with him to the station.|In the evening, the dog came back alone to meet him.|One day the train was three hours late.|Even so, the dog was still sitting there when Mr. Ito got off.
Tiết kiệm tiền|Many people find it hard to save money.|A simple solution is to start with a very small amount.|For example, you could put away one dollar a day.|This may not sound like much, but it adds up to 365 dollars a year.|After that, saving more will feel natural.
Chuyển nhà|Moving to a new home takes careful planning.|A month before the move, make a list of everything you own.|Then decide what to keep and what to give away.|During the last week, pack the things you rarely use.|Finally, on moving day, keep your keys and documents with you.
Lớp học trực tuyến|Online classes have become popular in recent years.|Their main advantage is that you can study anywhere.|On the other hand, it is easy to lose focus at home.|To solve this problem, some students study together on video calls.|As a result, they feel less lonely and finish more lessons.
Tuyết đầu mùa|When Linh woke up, the street was strangely quiet.|She opened the curtain and saw that everything was white.|It was the first snow she had ever seen.|She ran outside without even putting on her gloves.|Ten minutes later, she came back in with cold hands and a huge smile.`;

// Sửa câu sai: @điểm ngữ pháp rồi câu sai|câu đúng|giải thích. Nhiều đáp án đúng cách nhau bằng " / "
const FIXES=`
@Từ loại
She speaks English very good.|She speaks English very well.|Bổ nghĩa cho động từ "speaks" cần trạng từ: well.
He is a carefully driver.|He is a careful driver.|Trước danh từ "driver" cần tính từ.
The decide was difficult.|The decision was difficult.|Sau "The" cần danh từ: decision.
I felt sadly after the movie.|I felt sad after the movie.|Sau "feel" dùng tính từ.
Please drive slow and careful.|Please drive slowly and carefully.|Bổ nghĩa động từ cần trạng từ -ly.
@Thì
I am knowing the answer.|I know the answer.|Động từ trạng thái "know" không dùng tiếp diễn.
She live in Hanoi since 2018.|She has lived in Hanoi since 2018. / She has been living in Hanoi since 2018.|"since" đi với hiện tại hoàn thành.
I have seen him yesterday.|I saw him yesterday.|"yesterday" cần quá khứ đơn.
When I got home, my wife cooks dinner.|When I got home, my wife was cooking dinner.|Việc đang diễn ra trong quá khứ: was + V-ing.
I will call you when I will arrive.|I will call you when I arrive.|Sau "when" chỉ tương lai dùng hiện tại đơn.
@Bị động
This house built in 1990.|This house was built in 1990.|Ngôi nhà "được xây": was built.
The letter was wrote by Ann.|The letter was written by Ann.|Bị động dùng V3: written.
English is speak in many countries.|English is spoken in many countries.|Bị động dùng V3: spoken.
The rooms are clean every day by staff.|The rooms are cleaned every day by staff.|Phòng "được dọn": are cleaned.
My bike was stole last night.|My bike was stolen last night.|Bị động dùng V3: stolen.
@Liên từ & giới từ
Although it rained, but we went out.|Although it rained, we went out. / It rained, but we went out.|"Although" và "but" không đi cùng nhau.
Because he was tired, so he went to bed.|Because he was tired, he went to bed. / He was tired, so he went to bed.|"Because" và "so" không đi cùng nhau.
I was born in May 5th.|I was born on May 5th.|Ngày cụ thể dùng "on".
We arrived to the airport early.|We arrived at the airport early.|arrive at + địa điểm.
Despite he was sick, he worked.|Although he was sick, he worked. / Despite being sick, he worked.|"Despite" không đi với mệnh đề.
@Đại từ
Me and my brother like football.|My brother and I like football.|Làm chủ ngữ phải dùng "I".
This book is my, not your.|This book is mine, not yours.|Đứng một mình dùng mine, yours.
Everyone should bring they lunch.|Everyone should bring their lunch.|Trước danh từ dùng "their".
She hurt her while cooking.|She hurt herself while cooking.|Tự làm đau mình: herself.
Give the keys to he.|Give the keys to him.|Sau giới từ dùng tân ngữ: him.
@Mệnh đề quan hệ
The man which called you is my uncle.|The man who called you is my uncle. / The man that called you is my uncle.|Thay cho người dùng "who".
This is the book who I bought.|This is the book that I bought. / This is the book which I bought. / This is the book I bought.|Thay cho vật dùng that hoặc which.
I met a girl who her father is a pilot.|I met a girl whose father is a pilot.|Quan hệ sở hữu dùng "whose".
The town where I visited was small.|The town that I visited was small. / The town which I visited was small. / The town I visited was small.|"visited" thiếu tân ngữ nên dùng that hoặc which.
@Câu điều kiện
If it will rain, we will stay home.|If it rains, we will stay home.|Sau "if" loại 1 dùng hiện tại đơn.
If I have more time, I would travel.|If I had more time, I would travel. / If I have more time, I will travel.|Loại 2: if + quá khứ, would + V.
If you had told me, I would help you.|If you had told me, I would have helped you.|Loại 3: would have + V3.
Unless you don't study, you will fail.|Unless you study, you will fail. / If you don't study, you will fail.|"Unless" đã mang nghĩa phủ định.
@Hòa hợp chủ vị
My brother have two cats.|My brother has two cats.|Chủ ngữ số ít dùng "has".
There is many people here.|There are many people here.|"people" là số nhiều.
Everyone in my class like music.|Everyone in my class likes music.|"Everyone" chia số ít.
The news are good today.|The news is good today.|"news" không đếm được, chia số ít.
One of my friends live in Japan.|One of my friends lives in Japan.|"One of" chia số ít.
@Động từ nguyên mẫu & V-ing
I enjoy to read at night.|I enjoy reading at night.|enjoy + V-ing.
She wants buying a car.|She wants to buy a car.|want + to V.
He stopped to smoke last year because of his health.|He stopped smoking last year because of his health.|Bỏ hẳn việc gì: stop + V-ing.
Thank you for help me.|Thank you for helping me.|Sau giới từ dùng V-ing.
My mother made me to clean my room.|My mother made me clean my room.|make + người + V không "to".
@So sánh
Today is more hot than yesterday.|Today is hotter than yesterday.|Tính từ ngắn thêm -er.
She is the most tall girl in class.|She is the tallest girl in class.|Tính từ ngắn: the + -est.
My phone is better then yours.|My phone is better than yours.|than = hơn; then = sau đó.
This is the more expensive hotel in town.|This is the most expensive hotel in town.|So sánh nhất dùng "the most".
He runs as faster as me.|He runs as fast as me. / He runs as fast as I do.|as + nguyên cấp + as.
@Từ hạn định
I don't have many money.|I don't have much money.|"money" không đếm được.
There are much cars on the road.|There are many cars on the road. / There are a lot of cars on the road.|"cars" đếm được số nhiều.
She gave me an advice.|She gave me some advice. / She gave me a piece of advice.|"advice" không đếm được.
Every students must wear a badge.|Every student must wear a badge. / All students must wear a badge.|"Every" + danh từ số ít.
I need a informations about the class.|I need some information about the class. / I need information about the class.|"information" không đếm được.
@Trợ động từ
You must to show your ticket.|You must show your ticket.|Sau must là V nguyên mẫu, không "to".
She can speaks three languages.|She can speak three languages.|Sau can động từ không chia.
You had better to see a doctor.|You had better see a doctor.|had better + V.
We will can help you tomorrow.|We will be able to help you tomorrow.|Không dùng will can, dùng will be able to.
He should not to drive tonight.|He should not drive tonight.|should not + V.
@Danh từ đếm được
The luggages are very heavy.|The luggage is very heavy.|"luggage" không đếm được, động từ số ít.
How much people came to the concert?|How many people came to the concert?|"people" là số nhiều đếm được.
I have a good news for you.|I have good news for you. / I have some good news for you.|"news" không đi với "a".
We bought new equipments for the kitchen.|We bought new equipment for the kitchen.|"equipment" không có số nhiều.
There are three childs in the pool.|There are three children in the pool.|child có số nhiều là children.
@Phủ định
I don't have no money.|I don't have any money. / I have no money.|Hai lần phủ định trong một câu.
She doesn't never eat fish.|She never eats fish. / She doesn't ever eat fish.|never đã là phủ định.
He told me to not touch the wire.|He told me not to touch the wire.|Đặt not trước to V.
We didn't went out last night.|We didn't go out last night.|Sau didn't là động từ nguyên mẫu.
I can't hardly see the road.|I can hardly see the road.|hardly đã mang nghĩa phủ định.`;

// Nối hai câu: câu 1|câu 2|từ phải dùng|đáp án (nhiều đáp án cách bằng " / ")|giải thích
const JOINS=`
It was raining.|We went for a walk.|although|Although it was raining, we went for a walk. / We went for a walk although it was raining.|although + mệnh đề, hai ý trái ngược.
I was tired.|I went to bed early.|so|I was tired, so I went to bed early.|so nêu kết quả.
She missed the bus.|She woke up late.|because|She missed the bus because she woke up late. / Because she woke up late, she missed the bus.|because nêu nguyên nhân.
He finished his homework.|Then he watched TV.|after|After he finished his homework, he watched TV. / He watched TV after he finished his homework.|after + việc xảy ra trước.
Turn off the lights.|You leave the room.|before|Turn off the lights before you leave the room. / Before you leave the room, turn off the lights.|before + việc xảy ra sau.
I have a friend.|She speaks four languages.|who|I have a friend who speaks four languages.|who thay cho "she".
This is the phone.|I bought it last week.|that|This is the phone that I bought last week.|that thay cho "it", bỏ "it".
That is the man.|His car was stolen.|whose|That is the man whose car was stolen.|whose thay cho "his".
The soup is hot.|I can't eat it.|too|The soup is too hot to eat. / The soup is too hot for me to eat.|too + tính từ + to V.
He is tall.|He can reach the shelf.|enough|He is tall enough to reach the shelf.|tính từ + enough + to V.
The movie was boring.|We left early.|so ... that|The movie was so boring that we left early.|so + tính từ + that.
You don't study.|You will fail the test.|if|If you don't study, you will fail the test. / You will fail the test if you don't study.|Điều kiện loại 1.
I was cooking.|The phone rang.|when|I was cooking when the phone rang. / When the phone rang, I was cooking.|Quá khứ tiếp diễn bị xen ngang.
She drinks tea.|She doesn't drink coffee.|instead of|She drinks tea instead of coffee.|instead of + danh từ.
Tom likes jazz.|Mary likes jazz too.|both|Both Tom and Mary like jazz.|Both A and B + động từ số nhiều.
I don't like onions.|I don't like garlic.|neither ... nor|I like neither onions nor garlic.|neither A nor B đã mang nghĩa phủ định.
He took a taxi.|He wanted to arrive on time.|to|He took a taxi to arrive on time.|to + V chỉ mục đích.
My room is small.|Your room is smaller.|than|Your room is smaller than my room. / Your room is smaller than mine.|So sánh hơn + than.
We stayed home.|The weather was bad.|because of|We stayed home because of the bad weather. / Because of the bad weather, we stayed home.|because of + cụm danh từ.
She was ill.|She went to work.|despite|Despite being ill, she went to work. / She went to work despite being ill.|despite + V-ing hoặc danh từ.
I will wait here.|You come back.|until|I will wait here until you come back.|until + hiện tại đơn.
This is the house.|I was born in it.|where|This is the house where I was born.|where thay cho "in it".
He not only sings.|He also writes songs.|not only ... but also|He not only sings but also writes songs. / He not only sings but he also writes songs.|not only A but also B.
I arrived.|Everyone had already left.|by the time|By the time I arrived, everyone had already left. / Everyone had already left by the time I arrived.|by the time + quá khứ đơn, had + V3.`;

// Viết đoạn ngắn: nhóm@tên|đề|dàn ý|bài mẫu|số từ tối thiểu
const WRITES=`
Dễ@Giới thiệu bản thân|Write about yourself: your name, your job or studies, and what you like.|Tên, quê quán / Công việc hoặc ngành học / Hai sở thích / Một mục tiêu|My name is Trang, and I come from Can Tho. I am studying tourism at a college in Ho Chi Minh City. In my free time, I like taking photos and trying street food. I also help at a small hotel on weekends. In the future, I want to become a tour guide and show my country to visitors.|40
Dễ@Một ngày của bạn|Describe what you do on a normal day.|Buổi sáng / Buổi trưa, chiều / Buổi tối / Dùng first, then, after that|I usually wake up at six thirty. First, I take a shower and have bread and eggs for breakfast. Then I ride my motorbike to the office. I work from eight to five, and I have lunch with my coworkers. After that, I go to the gym. In the evening, I cook, call my parents, and go to bed at eleven.|40
Dễ@Phòng của bạn|Describe your room.|Kích thước, màu / Có những đồ gì, ở đâu (there is, next to) / Điều bạn thích nhất|My room is small but bright. The walls are light yellow. There is a bed next to the window and a desk opposite the door. On the desk, there are some books and a lamp. I have two plants on the shelf. My favorite thing is the window because I can see the river from it.|40
Dễ@Tin nhắn xin lỗi|You cannot go to your friend's birthday party. Write a message to say sorry.|Xin lỗi / Lý do / Đề nghị bù|Hi Hoa, I'm so sorry, but I can't come to your party on Saturday. My grandmother is in the hospital, and my family is going to visit her. I really wanted to be there. Can I take you to dinner next week instead? I have a present for you. Happy birthday, and have a wonderful time!|40
Vừa@Kể về một chuyến đi|Write about a trip you took. What happened, and how did you feel?|Đi đâu, khi nào, với ai / Chuyện chính theo thứ tự / Cảm xúc / Dùng quá khứ đơn|Last April, my friends and I went to Sa Pa by night train. When we arrived, it was so foggy that we could not see the mountains. We were disappointed, but we decided to walk to a village anyway. Around noon, the fog suddenly cleared, and the whole valley appeared below us. Nobody said a word for a minute. In the evening, we had hot soup with a local family. It was a short trip, but I still look at the photos when I feel stressed.|70
Vừa@Đánh giá một nhà hàng|Write a review of a restaurant or café you know.|Tên, vị trí / Đồ ăn / Phục vụ, giá / Có giới thiệu không|Moon Café is a small place behind the central market. I went there last Sunday with my sister. The coconut coffee was excellent, and the banana cake was still warm. The staff were friendly, although we had to wait twenty minutes for a table. Prices are reasonable: we paid about five dollars for two people. The only problem is the noise from the street. I recommend going early in the morning, when it is quiet.|70
Vừa@Lời khuyên cho người mới học|A friend wants to learn English but does not know how to start. Give some advice.|Hai hoặc ba lời khuyên / Ví dụ cho từng ý / Câu động viên|If you want to learn English, you should start with small steps. First, study for fifteen minutes every day instead of three hours on Sunday. Short lessons are easier to remember. Second, listen to easy podcasts while you cook or travel. You don't have to understand every word. Finally, don't be afraid of making mistakes. When I started, I mixed up "he" and "she" all the time, but people still understood me. You can do it!|70
Vừa@Than phiền lịch sự|You bought headphones online, but they stopped working after two days. Write to the store.|Mua gì, khi nào / Vấn đề / Yêu cầu / Lời kết lịch sự|Dear Sir or Madam,\\n\\nI bought a pair of headphones from your website on March 3. They worked well at first, but the left side stopped working after two days. I have tried them with another phone, and the problem is the same.\\n\\nCould you please send me a new pair or give me a refund? I still have the box and the receipt.\\n\\nI look forward to your reply.\\n\\nYours faithfully,\\nLan Pham|70
Khó@Mạng xã hội có lợi hay hại|Do social media sites do more good than harm? Give your opinion.|Nêu ý kiến / Lý do 1 + ví dụ / Lý do 2 + ví dụ / Ý ngược lại / Kết luận|In my opinion, social media does more good than harm if we use it carefully. First, it keeps people connected. My aunt lives in Germany, and she sees photos of our family every day. Before social media, she had to wait months for a letter. Second, it helps small businesses. My neighbor sells homemade soap, and most of her customers find her online. It is true that some people compare themselves with others and feel unhappy. However, we can solve this problem by limiting our time and following useful pages. For these reasons, I believe the benefits are greater than the dangers.|100
Khó@Có nên cấm xe máy ở trung tâm|Should cities ban motorbikes from the center? Give your opinion.|Đồng ý hay không / Hai lý do / Đề xuất giải pháp / Kết luận|I do not think cities should ban motorbikes from the center right now. The main reason is that many people depend on them. For example, delivery drivers and street sellers would lose their income. In addition, public transportation is not good enough yet. In my city, the last bus leaves at eight in the evening. Of course, motorbikes cause noise and pollution, so we cannot do nothing. A better solution would be to build more bus lines first and to support electric bikes. Once people have a real choice, a ban might be fair.|100
Khó@Kể một câu chuyện có kết bất ngờ|Write a short story that begins with: The phone rang at midnight.|Mở đầu / Tăng căng thẳng / Bất ngờ / Kết|The phone rang at midnight. I looked at the screen, but I did not know the number. "Hello?" I said. Nobody answered. I could only hear someone breathing. I turned on every light in the house and checked the door. Then the phone rang again. This time, I heard a small voice. "Grandpa, I can't sleep. Can you tell me the story about the bear?" I am twenty-six years old, and I am nobody's grandpa. But the child sounded so lonely that I sat down on the floor and began, "Once upon a time, there was a very sleepy bear."|100
Khó@Thay đổi muốn thấy ở nơi bạn sống|What is one change that would improve your town? Explain.|Vấn đề hiện tại / Thay đổi / Lợi ích / Cách thực hiện|One change that would improve my town is a public library. At the moment, students who live in small houses have no quiet place to study, so many of them sit in cafés for hours. A library would give them free books, computers, and a safe place to meet. It would also help older people, who often feel lonely during the day. The town does not need to build anything new, because the old post office has been empty for years. With some paint, shelves, and volunteers, it could open within a few months.|100`;
