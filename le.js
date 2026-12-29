/* ---------- Kho bài: Bài lẻ, phần Nghe và Đọc. Bốn chặng điểm, mỗi bài làm trong 5 đến 10 phút. Đều tự soạn.
   Cách ghi: "# part|tên bài" mở một bài. Part 1, 2, 5 mỗi dòng một câu; các part khác mỗi "## tên" là một hội thoại, bài nói hoặc bài đọc,
   gồm =script (lời thoại), =text (văn bản), =q (câu hỏi). Đáp án đúng luôn viết đầu tiên.
   Id = e + part + số thứ tự: chỉ thêm bài mới vào khối LETHEM ở CUỐI file để giữ tiến độ ---------- */
const LE=[]; // {id, ch: chặng 0-3, part, ti: tên bài, u: danh sách id trong UNITS}
{
const N={},B={},SF={1:"j",2:"b",3:"n",4:"f",5:"i",6:"j",7:""}; // SF: chữ thêm vào id để vị trí đáp án A, B, C, D rải đều, không đổi sau khi đã đưa lên web
const add=(ch,part,o)=>{N[part]=(N[part]||0)+1;const u={...o,id:`e${part}${SF[part]}-${N[part]}`,part,kho:1,le:ch+1,...(ch>1&&[3,4,7].includes(part)?{hard:1}:{})};UNITS.push(u);prep(u);return u.id};
const le=(ch,s)=>s.trim().split(/^# /m).filter(Boolean).forEach(b=>{
  const i=b.indexOf("\n"),[p,ti]=b.slice(0,i).split("|"),part=+p,body=b.slice(i+1).trim(),u=[];
  if([1,2,5].includes(part))body.split("\n").filter(Boolean).forEach(l=>{const a=l.split("|");
    u.push(add(ch,part,part==1?{scene:a[0],qs:[{q:"Chọn câu tả đúng bức tranh",o:a.slice(1,5),e:a[5],tag:"Tả tranh"}]}:part==2?{ask:a[0],qs:[{q:"Chọn câu đáp phù hợp nhất",o:a.slice(1,4),e:a[4],tag:"Hỏi đáp"}]}:{qs:[{q:a[0],o:a.slice(1,5),e:a[6],tag:a[5]}]}))});
  else body.split(/^## /m).filter(Boolean).forEach(t=>{const[title,...ls]=t.split("\n"),sec={};let c="";
    ls.forEach(l=>{if(/^=(text|script|q)$/.test(l))sec[c=l.slice(1)]=[];else sec[c].push(l)});
    u.push(add(ch,part,{title,...(sec.script?{script:sec.script.filter(Boolean).map(l=>{const i=l.indexOf(": ");return[l.slice(0,i),l.slice(i+2)]})}:{}),...(sec.text?{text:sec.text.join("\n").trim()}:{}),
      qs:sec.q.filter(Boolean).map(l=>{const a=l.split("|");return{q:a[0],o:a.slice(1,5),e:a[5],tag:part==3?"Hội thoại":part==4?"Bài nói":a[6]}})}))});
  B[part]=(B[part]||0)+1;LE.push({id:`le${part}-${B[part]}`,ch,part,ti,u});
});

/* ===================== CHẶNG 400 ĐẾN 500 ===================== */
le(0,`
# 1|Người đang làm gì
kitchen|A man is wearing a white hat.|A man is washing some plates.|A man is eating at a table.|A woman is opening a refrigerator.|Người đầu bếp đội mũ trắng. Không có đĩa bẩn, cũng không ai ngồi ăn.
music|A man is holding a guitar.|A woman is playing the piano.|Some people are dancing near the stage.|Some chairs are on the grass.|Anh ngồi trên sân khấu ôm đàn guitar. Khán giả ngồi trên cỏ, không có ghế.
snow|The man has a shovel.|The man is driving a car.|The child is sitting on the roof.|The trees have many flowers.|shovel = cái xẻng, anh dùng để xúc tuyết.
gas|There is a car at a gas station.|The woman is driving the car.|The man is getting into the car.|There are two buses at a stop.|Xe đậu ở trạm xăng. Người đàn ông đứng bơm xăng, cô gái lau kính.
sweep|The woman is using a broom.|The woman is closing an umbrella.|The woman is picking flowers.|The woman is painting a door.|broom = cây chổi: cô đang quét vỉa hè trước tiệm.

# 2|Who, When, Where
Who took this photo?|My sister did.|In front of the lake.|Last summer.|"Who" cần người. "did" thay cho "took".
When is the next train to Dover?|At twenty past six.|From the platform over there.|It's a fast train.|"When" cần thời gian. "platform" trả lời cho Where.
Where do you keep the cups?|On the shelf above the sink.|I drink two cups a day.|Yes, keep it.|"Where" cần nơi chốn: trên kệ phía trên bồn rửa.
Who's sitting at your desk?|That's our new assistant.|It's by the window.|I sat down for a minute.|"Who" cần người: trợ lý mới.
When did you learn to cook?|When I was ten.|Rice and vegetables.|In a big pot.|"did" hỏi quá khứ: hồi mười tuổi.
Where is Mr. Yamada from?|A small town near Osaka.|Since last Monday.|He's a very nice man.|"Where ... from" hỏi quê quán.
Who has the key to the meeting room?|Ask the receptionist.|At half past three tomorrow.|It's the largest room.|Đáp gián tiếp: hỏi cô lễ tân.
When do you want your coffee?|After lunch, please.|With a little sugar.|At the new café.|"When" cần thời gian: sau bữa trưa.

# 2|Từ nghe giống nhau
Did you write this letter?|No, Paul did.|Turn right here.|It's lighter now.|"write" đọc giống hệt "right". Đáp án nói Paul viết.
Is there any meat in the soup?|Only a little chicken.|We meet every Friday.|The soap is on the sink.|"meat" đọc giống "meet", "soup" gần giống "soap".
How was the weather in Rome?|It was sunny.|I don't know whether he's coming.|The room is on the left.|"weather" đọc giống "whether", "Rome" gần giống "room".
Can you hear the music?|Yes, it's too loud.|I've lived here for a year.|He's in the museum.|"hear" đọc giống "here", "music" gần giống "museum".
Where can I buy a new pair of gloves?|There's a shop on Hill Street.|I love this pear.|By the end of this month, please.|"pair" đọc giống "pear", "buy" đọc giống "by".
Do you know our new neighbor?|Yes, she's a teacher.|No, there's no snow today.|I'll go at four.|"know" đọc giống "no", còn "snow" bẫy âm.
Which road goes to the sea?|The one on the left.|I can see it from here.|She rode a horse.|"sea" đọc giống "see", "road" đọc giống "rode".
Would you like a piece of cake?|Yes, please. It looks great.|It's nice and peaceful here.|I'll take care of it.|"piece" bẫy với "peaceful", "cake" bẫy với "take care".

# 3|Trên phố và trong tiệm quần áo
## Lạc đường tới rạp chiếu phim
=script
Woman: Excuse me. Is there a movie theater near here? My phone says it's on this street, but I can't find it.
Man: Oh, the old one closed last year. The new one is on Park Avenue.
Woman: Is it far? My movie starts at seven.
Man: No, it's only five minutes on foot. Go straight, and turn left at the bank. You'll see a big blue sign.
Woman: Left at the bank. Thank you!
Man: You're welcome. Oh, and use the side door. There's always a long line at the front.
=q
What is the woman looking for?|A movie theater|A bank|A phone store|A bus stop|"Is there a movie theater near here?"|
What does the man say about the old theater?|It is closed|It is very far|It is behind a bank|It has a blue sign|"the old one closed last year": one = rạp chiếu phim.|
What does the man tell the woman to do?|Use a different door|Take a bus|Buy a ticket online|Come back tomorrow|Cửa trước đông nên vào bằng cửa bên hông.|
## Chiếc váy quá dài
=script
Ms. Ruiz: Hello. I bought this dress here yesterday, but it's too long for me.
Clerk: Would you like a smaller size?
Ms. Ruiz: No, the size is fine. It's only the length. Can you make it shorter?
Clerk: Yes, we can. It's eight dollars, and it'll be ready on Friday.
Ms. Ruiz: That's good. I need it on Saturday for my brother's wedding.
Clerk: Then please put it on, and I'll see how much we have to cut.
=q
What is the problem with the dress?|It is too long|It is too small|It is dirty|It is the wrong color|"it's too long for me". Cỡ thì vừa.|
What will Ms. Ruiz do on Saturday?|Go to a wedding|Go to work|Pick up the dress|Buy a present|Đám cưới anh trai vào thứ Bảy. Thứ Sáu mới là ngày lấy váy.|
What will Ms. Ruiz do next?|Try on the dress|Pay for a new dress|Call her brother|Leave the shop|put it on = try on: mặc vào để đo.|

# 4|Tin nhắn và thông báo ngắn
## Tin nhắn báo sách đã về
=script
Speaker: Hi, Mr. Barnes. This is Kelly from Green Door Books. The book about birds that you wanted is here now. It's twenty-two dollars. We're open today until six, and tomorrow we open at ten. We can keep the book for you until Saturday. If you can't come, please call me, and I'll send it to your house. Thank you, and have a nice day.
=q
Why is the speaker calling?|A book has arrived|A store is closing|A bill was not paid|A bird is lost|Cuốn sách ông muốn mua đã về tới tiệm.|
How long will the store keep the book?|Until Saturday|Until six o'clock today|Until ten tomorrow|For one month|"We can keep the book for you until Saturday."|
What can Mr. Barnes ask Kelly to do?|Send the book to his home|Change the price|Open the store early|Read the book to him|"I'll send it to your house": gửi tới nhà nếu ông không tới được.|
## Thông báo ở bến xe
=script
Speaker: Attention, please. The nine fifteen bus to Lakewood will be twenty minutes late because of heavy rain. It will now leave from stop number six, not from stop number four. If you are going to Hilltown, your bus is on time, and you can get on now. The waiting room is open, and it's warm in there. You can get free tea at the information desk. We're sorry for the wait.
=q
Why is the bus to Lakewood late?|The weather is bad|The driver is sick|There is a lot of traffic|The bus is broken|heavy rain = mưa lớn: thời tiết xấu.|
Where will the bus to Lakewood leave from?|Stop number six|Stop number four|Stop number nine|The information desk|Đổi từ bến số bốn sang bến số sáu.|
What can people do now?|Get on the bus to Hilltown|Get on the bus to Lakewood|Buy cheaper tickets|Get a free lunch|Xe đi Hilltown đúng giờ, lên xe được rồi. Chỉ có trà là miễn phí.|

# 5|Đại từ và danh từ đếm được
Ms. Lee forgot her pen, so I gave her one of -------.|mine|my|me|I|Đại từ|one of mine = một cây trong số bút của tôi.
The twins cooked dinner by -------.|themselves|them|their|they|Đại từ|by themselves = tự làm lấy, không ai giúp.
That red car is not ours; it is -------.|theirs|their|them|they|Đại từ|Không có danh từ phía sau: theirs = của họ.
My boss and I have lunch together, and ------- always choose the same table.|we|us|our|ours|Đại từ|Làm chủ ngữ của "choose": we.
How ------- sugar do you put in your tea?|much|many|few|long|Danh từ đếm được|"sugar" không đếm được: How much.
There are three ------- in the parking lot.|trucks|truck|a truck|trucking|Danh từ đếm được|"three" đi với danh từ số nhiều.
Could you give me some ------- about the hotel?|information|informations|an information|informing|Danh từ đếm được|"information" không đếm được, không thêm -s, không có "an".
We bought two ------- of bread for the party.|loaves|loaf|bread|slice|Danh từ đếm được|loaf đổi sang số nhiều là loaves: hai ổ bánh mì.

# 5|Thì và hòa hợp chủ vị
Mr. Cho ------- the plants every morning before breakfast.|waters|water|watering|have watered|Hòa hợp chủ vị|"Mr. Cho" số ít, "every morning": waters.
The books on the top shelf ------- very old.|are|is|be|was|Hòa hợp chủ vị|Chủ ngữ là "The books", không phải "shelf": are.
Everyone in our office ------- the new coffee.|likes|like|liking|are liking|Hòa hợp chủ vị|"Everyone" luôn chia số ít: likes.
Shh! The baby -------.|is sleeping|sleeps|slept|sleep|Thì|Việc đang xảy ra lúc nói: is + V-ing.
We ------- to the mountains two years ago.|went|go|have gone|will go|Thì|"two years ago" là quá khứ đơn: went.
Ms. Paz ------- in Madrid since January.|has worked|works|worked|is working|Thì|since + mốc thời gian: hiện tại hoàn thành.
I promise that I ------- you tomorrow evening.|will call|called|calls|have called|Thì|"tomorrow evening" là tương lai: will + động từ.
They ------- dinner when the doorbell rang.|were having|have|had have|will have|Thì|Việc đang diễn ra trong quá khứ: were + V-ing.

# 5|Từ loại và so sánh
Mr. Ito is a very ------- driver.|careful|carefully|care|carefulness|Từ loại|Trước danh từ "driver" cần tính từ.
Please speak ------- so that everybody can hear you.|loudly|loud|louder than|loudness|Từ loại|Bổ nghĩa cho động từ "speak": trạng từ.
The ------- of the new store took three months.|building|build|built|builds|Từ loại|Giữa "The" và "of" cần danh từ: việc xây dựng.
The soup smells -------.|delicious|deliciously|delight|more deliciously|Từ loại|Sau "smell" dùng tính từ: ngửi thấy thơm ngon.
This box is ------- than that one.|lighter|light|lightest|more light|So sánh|Có "than", tính từ ngắn thêm -er.
Lake Orin is the ------- lake in the country.|deepest|deeper|deep|most deep|So sánh|the + so sánh nhất của tính từ ngắn: deepest.
My new job is ------- interesting than my old one.|more|most|much|many|So sánh|Tính từ dài: more interesting than.
Your answer is as good ------- mine.|as|than|like|so|So sánh|as + tính từ + as = bằng nhau.

# 6|Giấy dán ở phòng khám răng
## Phòng khám răng đổi chỗ
=text
WE ARE MOVING!

After ten years on Pine Street, our dental office [1] to a larger building next month. The new address is 45 Station Road, next to the library.

Our first day there will be Monday, May 4. [2] You can park there for free.

If you have an appointment in May, please [3] to the new address.

Our phone number will be the same. We look forward to seeing [4] in our new rooms!

Dr. Elsa Lind
=q
Chỗ trống [1]|will move|moved|moves|has moved|"next month" là tương lai: will + động từ.|Thì
Chỗ trống [2]|There is a big parking lot behind the building.|The library has many books.|Please brush your teeth every day.|We opened on Pine Street ten years ago.|"You can park there": there phải là bãi đậu xe vừa nhắc.|Chèn câu
Chỗ trống [3]|come|coming|came|to come|Sau "please" dùng động từ nguyên mẫu: câu yêu cầu.|Từ loại
Chỗ trống [4]|you|your|yours|yourself|Sau động từ "seeing" cần tân ngữ: you.|Đại từ

# 7|Hai bài đọc thật ngắn
## Vé gửi đồ ở bãi biển
=text
SUNNY BEACH LOCKERS

Locker number: 27
Date: July 18
Time: 10:20 A.M.

• $3 for the whole day
• Please take your things before 7 P.M.
• If you lose this ticket, you have to pay $10.

Our showers are free. You can find them behind the lockers.
=q
By what time must people empty their lockers?|7 P.M.|10:20 A.M.|3 P.M.|10 P.M.|"Please take your things before 7 P.M."|Đọc: chi tiết
What costs ten dollars?|Losing the ticket|Using a locker|Taking a shower|Staying until evening|Mất vé thì trả 10 đô. Tắm miễn phí, thuê tủ 3 đô.|Đọc: chi tiết
## Tin nhắn trước tiệm bánh
=text
Nick (8:40 A.M.)
I'm at the bakery now. They don't have any chocolate cake!

Julia (8:41 A.M.)
Oh, no. Grandma's party is at two!

Nick (8:42 A.M.)
They have a lemon cake and an apple cake.

Julia (8:43 A.M.)
She has a lemon tree in her garden. She eats lemons every day!

Nick (8:44 A.M.)
Good point. I'll take the other one.
=q
Why are Nick and Julia buying a cake?|There is a party today|Julia is hungry|Nick works at a bakery|The cake is cheap|"Grandma's party is at two!"|Đọc: chi tiết
What cake will Nick buy?|An apple cake|A lemon cake|A chocolate cake|No cake|Bà ngày nào cũng ăn chanh nên Nick lấy cái còn lại: bánh táo.|Đọc: suy luận

# 7|Hai văn bản: phim ngoài trời
## Hai văn bản: phim ngoài trời và tin nhắn
=text
MOVIES IN THE PARK
Every Friday in August

August 7       Dogs on a Train
August 14      The Blue House
August 21      My Uncle Is a Chef
August 28      Snow in July

• All movies start at 8:30 P.M.
• It's free! Bring your own chair or blanket.
• If it rains, we will show the movie on Saturday.

———

Hi, Vera!

Do you want to go to the park with me and the children next Friday? They're showing the movie about the dogs. Leo has talked about nothing else for days!

I'll bring two blankets and some fruit. Could you bring something to drink? Let's meet at the gate at eight.

I hope it doesn't rain. We're going to my parents' house on Saturday.

Tara
=q
How much does it cost to see a movie?|Nothing|$8|$30|$7|"It's free!" = không mất tiền.|Đọc: diễn đạt lại
What date does Tara want to go to the park?|August 7|August 14|August 21|August 28|Phim về mấy chú chó là Dogs on a Train, ngày 7 tháng 8. (Đối chiếu.)|Đọc: đối chiếu
What does Tara ask Vera to bring?|Drinks|Chairs|Blankets|Fruit|"Could you bring something to drink?"|Đọc: chi tiết
What happens if it rains on Friday?|Tara cannot see the movie|The movie will start later|The movie will be in a house|Vera will drive|Mưa thì chiếu thứ Bảy, mà hôm đó Tara về nhà bố mẹ. (Đối chiếu.)|Đọc: đối chiếu
`);

/* ===================== CHẶNG 500 ĐẾN 600 ===================== */
le(1,`
# 1|Người và đồ vật
shoes|Some shoes are displayed on shelves.|A man is paying for some shoes.|A woman is leaving the store with a box.|Some boxes are being carried upstairs.|are displayed = được bày ra. Hộp giày xếp yên trên sàn.
studio|There are some papers on a desk.|A man is turning off the lights.|Some cameras are being put into boxes.|A woman is drawing a map on a wall.|Trên bàn có giấy và hai cái cốc. Bản đồ thời tiết là hình trên màn hình.
artist|A woman is holding a brush.|A cat is playing on the floor.|A painting is being carried out of a room.|A woman is washing her hands.|Cô cầm cọ vẽ. Con mèo ngủ trên ghế, không chơi dưới sàn.
pool|A woman is standing at the edge of a pool.|A lifeguard is jumping into the water.|Some children are sitting on a bench.|A fence is being repaired.|edge = mép hồ. Trên băng ghế chỉ có khăn.
camp|A woman is seated on a log.|A man is rolling up a tent.|A man is fishing in a lake.|Some firewood is being cut with a saw.|be seated = đang ngồi. log = khúc gỗ. Lều vẫn dựng yên.

# 2|Câu hỏi đuôi và câu hỏi phủ định
You've met our accountant, haven't you?|Yes, at the summer party.|I'll count to ten.|The meeting was short.|Có, gặp ở tiệc hè. "count" bẫy âm với "accountant".
Isn't the bank open on Saturdays?|Yes, but only until noon.|By the river bank.|I opened the letter.|Có mở nhưng chỉ tới trưa. "bank" ở câu hai là bờ sông.
The bus stops here, doesn't it?|Not after nine o'clock.|It's a full stop.|I'll take the bus, too.|Sau chín giờ thì không dừng nữa.
Didn't you order a salad?|No, I wanted the soup.|The salad was delicious.|The names are in the right order.|Không, tôi gọi súp. "order" ở câu ba = thứ tự.
Ms. Hart isn't coming, is she?|She changed her mind.|She comes from Canada.|Yes, it was.|Cô đổi ý, tức là giờ cô sẽ tới.
Hasn't the new sofa been delivered yet?|It's out in the hallway.|The delivery was free of charge.|I haven't been there.|Sofa nằm ngoài hành lang, tức là đã tới.
This jacket is on sale, isn't it?|No, only the blue ones are.|We sail every weekend.|It's a warm jacket.|Chỉ áo màu xanh mới giảm giá. "sail" đọc giống "sale".
Shouldn't we call a taxi?|It's quicker to walk.|She called me yesterday.|The taxi driver was friendly.|Không cần, đi bộ còn nhanh hơn.

# 2|Nhờ, mời và đề nghị
Could you water my plants while I'm away?|Sure. How often?|They're in the garden.|I'd like some water.|Nhận lời rồi hỏi bao lâu tưới một lần.
Why don't we go outside for a minute?|Good idea. I need some air.|Because it was still inside.|It's my second one.|"Why don't we" là lời đề nghị, không hỏi lý do.
Would you like to join our cooking club?|When does it meet?|Yes, he's a cook.|I've already joined the pieces.|Hỏi lại giờ sinh hoạt: đang quan tâm.
Can I borrow your ladder this weekend?|It's in the garage.|I wrote a letter.|At the end of the week.|Đáp gián tiếp là được: thang ở nhà xe. "letter" bẫy âm "ladder".
How about meeting at the café instead?|That works for me.|About forty people.|I met him last year.|That works for me = được đó.
Would you mind turning the heat down?|No, I'm warm, too.|The post office is down the hill.|Yes, I made up my mind.|"No" ở đây = không phiền gì, tức là đồng ý.
Let's invite the interns to lunch.|I'll book a bigger table.|They're quite young.|Lunch was very good.|Đồng ý bằng hành động: đặt bàn lớn hơn.
Shall I carry that for you?|Thanks, but it's not heavy.|I don't care.|We sell carrots, too.|Từ chối lịch sự: cái này không nặng.

# 3|Dọn dẹp và chuyển đồ
## Chuyển bể cá sang văn phòng mới
=script
Mr. Dahl: Hello. Our company is moving to the building across the street, and we have a very large fish tank. Could you help us with that?
Agent: Yes, we move fish tanks quite often. How many fish are there?
Mr. Dahl: Fourteen. The oldest one is nine years old, and everybody in the office loves her.
Agent: Then we'd better take care of her! We put the fish in special bags and move them first. The tank has to be empty when we carry it.
Mr. Dahl: How long will the fish be in the bags?
Agent: Not more than two hours. But please don't feed them on the day before.
Mr. Dahl: I'll put a note on the tank. Someone always gives them cookies.
=q
What does the man need help with?|Moving a fish tank|Buying some fish|Cleaning an office|Finding a new building|Công ty dời sang tòa nhà bên kia đường và có bể cá rất lớn.|
What does the woman say about the tank?|It must be empty|It is too old|It must be sold|It is too small for fourteen fish|"The tank has to be empty when we carry it."|
Why will the man write a note?|So that nobody feeds the fish|To thank his colleagues|So that the woman can find the tank|To remember a phone number|Trước ngày chuyển không được cho cá ăn, mà ai đó hay cho cá ăn bánh quy.|
## Ba người dọn kho cuối tháng
=script
Sven: Does anybody know what's in these six boxes? They've been here since I started.
Amina: They're old catalogs. We can't throw them away because there are customers' addresses in some of them.
Sven: So we have to keep them forever?
Rory: No, there's a company that destroys paper safely. My wife's office uses them. They come with a truck and do it right in front of the building.
Amina: That sounds perfect. How much does it cost?
Rory: I don't know. I'll ask her tonight.
Sven: Great. And what about this plastic Christmas tree? It's July!
Amina: Leave it. Mr. Bloom puts his coat on it every morning.
=q
What is in the boxes?|Old catalogs|Christmas decorations|Office furniture|New coats|"They're old catalogs."|
Why can't the speakers throw the boxes away?|They contain private information|They are too heavy|They belong to a customer|They were very expensive|Bên trong có địa chỉ của khách hàng.|
What will Rory do tonight?|Ask about a price|Drive a truck|Destroy some paper|Call Mr. Bloom|Anh hỏi vợ xem dịch vụ hủy giấy tốn bao nhiêu.|

# 4|Một thông báo, một quảng cáo
## Mất điện ở khu chợ
=script
Speaker: Good afternoon, everybody. As you've noticed, the lights in the market hall have just gone out. Please stay calm. The electric company tells us that the problem is in the street, and they expect to fix it within half an hour. The main doors don't open without electricity, so please use the green doors next to the fish stands. If you want to stay, that's fine. The sellers can't take cards at the moment, but they're happy to take cash. And to those of you with an ice cream from Rosa's stand: Rosa says that everything has to be eaten before it melts, so the next hundred cones are free!
=q
What is the problem?|There is no electricity|The market is too crowded|A door is broken|A street is closed|"the lights ... have just gone out": mất điện.|
How can people leave the hall?|Through the green doors|Through the main doors|Through the fish shop's kitchen|They have to wait|Cửa chính cần điện mới mở nên đi cửa xanh cạnh quầy cá.|
Why is Rosa giving away ice cream?|It would melt|It is her birthday|She has too many customers|She is closing her stand forever|Không có điện thì tủ lạnh ngừng, kem sẽ chảy.|
## Ứng dụng tìm chỗ yên tĩnh
=script
Speaker: Do you work better when it's quiet? Then you need Hush, the app that finds silent places near you. Libraries, small parks, cafés without music: Hush knows them all. Our members measure the noise with their phones, so you can see how loud a place is right now, before you go there. The app is free for the first month, and after that, it's two dollars a month. Do you know a good quiet place? Add it to the map, and you'll get another free month. But maybe you'd rather keep it a secret. We'd understand. Hush. Finally, some peace.
=q
What does the app do?|It shows where it is quiet|It plays relaxing music|It finds cheap cafés|It turns off phones|Ứng dụng tìm những chỗ yên tĩnh gần mình.|
Where does the information come from?|From the users|From libraries|From the police|From café owners|"Our members measure the noise with their phones."|
How can users get a free month?|By adding a place|By inviting a friend|By turning off the sound|By writing to the company|Thêm một chỗ yên tĩnh lên bản đồ thì được thêm một tháng.|

# 5|Bị động
The windows ------- twice a year by a local company.|are cleaned|clean|are cleaning|cleaned|Bị động|Cửa sổ được lau, có "by": are + V3.
Your order ------- tomorrow morning.|will be shipped|will ship it|ships|is shipping it|Bị động|Đơn hàng được gửi, "tomorrow": will be + V3.
This church ------- in 1742.|was built|built|is built|has built|Bị động|Mốc quá khứ, nhà thờ được xây: was + V3.
All the tickets have already ------- sold.|been|be|being|were|Bị động|Hiện tại hoàn thành bị động: have been + V3.
The conference room is ------- painted this week.|being|been|be|to be|Bị động|Đang được sơn: is being + V3.
Phones must ------- before the show begins.|be switched off|switch off|switched off|switching off|Bị động|Sau "must", điện thoại được tắt: be + V3.
Mr. Gray ------- to the customer service team last month.|was moved|moved him|moves|has been moving|Bị động|Ông được chuyển sang đội khác tháng trước: was + V3.
The letter was ------- by all three directors.|signed|signing|sign|signature|Bị động|was + V3: được ký bởi ba giám đốc.

# 5|V-ing hay to V, và câu điều kiện
We are planning ------- a second store in the fall.|to open|opening|open|opened|Động từ nguyên mẫu & V-ing|plan + to V.
Would you mind ------- a little to the left?|moving|to move|move|moved|Động từ nguyên mẫu & V-ing|mind + V-ing.
Mr. Silva stopped ------- coffee last year, and he sleeps much better now.|drinking|to drink|drink|drank|Động từ nguyên mẫu & V-ing|stop + V-ing = bỏ hẳn. stop to V = dừng lại để làm gì.
Remember ------- the oven before you leave the house.|to turn off|turning off|turn off|turned off|Động từ nguyên mẫu & V-ing|remember + to V = nhớ phải làm gì.
If it ------- tonight, we will leave the car at home.|snows|will snow|snowed|snow|Câu điều kiện|If + hiện tại đơn, will + động từ.
If I ------- you, I would accept the offer.|were|am|will be|have been|Câu điều kiện|If I were you = nếu tôi là bạn.
We ------- earlier if we had known about the traffic.|would have left|will leave|leave|had left|Câu điều kiện|If + had V3, would have + V3.
Please don't call me ------- it is really important.|unless|if|when|so|Câu điều kiện|unless = trừ khi.

# 5|Mệnh đề quan hệ và từ hạn định
The man ------- repaired our roof lives on Oak Lane.|who|which|whose|whom|Mệnh đề quan hệ|Thay cho người, làm chủ ngữ của "repaired": who.
I'm looking for a bag ------- has room for a laptop.|that|who|where|what|Mệnh đề quan hệ|Thay cho vật, làm chủ ngữ của "has": that.
The artist ------- paintings are in the lobby is only nineteen.|whose|who|which|that|Mệnh đề quan hệ|Tranh của họa sĩ: whose + danh từ.
The year ------- the company was founded is printed on every box.|when|where|which|who|Mệnh đề quan hệ|Chỉ thời gian, vế sau đủ ý: when.
------- of the guests arrived by train.|Most|Almost|Every|Much|Từ hạn định|Most of the + danh từ số nhiều.
There are ------- seats left, so please hurry.|only a few|only a little|much|every|Từ hạn định|"seats" đếm được số nhiều: a few.
------- visitor receives a free map.|Each|All|Many|Several|Từ hạn định|"visitor" số ít, "receives": Each.
We don't have ------- time, but we can answer one more question.|much|many|a few|several|Từ hạn định|"time" không đếm được, câu phủ định: much.

# 6|Thư của nhà hát
## Thư xin lỗi vì buổi diễn bị hủy
=text
Dear Mr. Falk,

We are very sorry that the performance of *The Long Winter* on March 8 [1] at the last minute. Our lead actress lost her voice just one hour before the show.

You can use your tickets for [2] other performance this season. Just call our ticket office and tell us which date you would prefer.

[3] In that case, please send us your tickets by April 15.

As a small thank-you for your patience, we would like to invite you to a free drink the next time you [4] us.

Best regards,
Ines Carvalho
Harbor Theater
=q
Chỗ trống [1]|was canceled|canceled|is canceling|has canceled|Buổi diễn bị hủy trong quá khứ: was + V3.|Bị động
Chỗ trống [2]|any|many|few|all|any other + danh từ số ít = bất cứ buổi nào khác.|Từ hạn định
Chỗ trống [3]|If you would rather have your money back, that is possible, too.|The theater was built ninety years ago.|Our actress is feeling much better now.|The play is about a family in Norway.|"In that case, please send us your tickets": trường hợp muốn lấy lại tiền.|Chèn câu
Chỗ trống [4]|visit|will visit|visited|visiting|Sau "the next time" nói về tương lai dùng hiện tại đơn.|Thì

# 7|Phiếu mời và email ngắn
## Phiếu mời đo mắt miễn phí
=text
CLEARVIEW OPTICIANS
A free eye test for you!

When did you last have your eyes tested? Experts say that adults should do it every two years.

Bring this card to our store on Mill Street by October 31, and we will test your eyes for free (normal price: $25).

• The test takes about 20 minutes. Please make an appointment.
• Do you need new glasses? With this card, you will also get 15% off.
• One card per person
=q
What do people have to do before the test?|Make an appointment|Buy new glasses|Pay $25|Wait for two years|"Please make an appointment" = hẹn trước.|Đọc: chi tiết
What is indicated about the card?|It can also be used to save money on glasses|It can be shared with a friend|It must be mailed to the store|It is valid for two years|Có thẻ thì mua kính cũng được giảm 15%.|Đọc: diễn đạt lại
## Email xin đổi ca trực
=text
To: Lionel Baptiste
From: Kim Sorensen
Date: June 2
Subject: Saturday shift

Hi Lionel,

I know that you made the schedule only yesterday, and I'm sorry to ask for a change already. On Saturday, I'm supposed to work at the front desk from noon to eight. But my son's school play is that evening, and he's the tree. It's a small part, but he has been practicing for weeks!

Marisa works in the morning, and she says that she'd be happy to switch with me. Would that be all right with you?

If not, could I at least leave at six?

Thanks a lot,
Kim
=q
Why does Ms. Sorensen want to change her shift?|To see her son in a play|To take her son to the doctor|To practice for a play|To visit Marisa|Con trai cô đóng vai cái cây trong vở kịch ở trường tối thứ Bảy.|Đọc: diễn đạt lại
What does Ms. Sorensen suggest?|Working in the morning|Working on Sunday|Closing the front desk early|Asking a new employee|Marisa làm ca sáng và chịu đổi với cô.|Đọc: suy luận

# 7|Hai văn bản: in ảnh lên cốc
## Hai văn bản: bảng giá in cốc và email
=text
MUG MAGIC
Your photo on a mug!

1 to 9 mugs           $12 each
10 to 49 mugs         $9 each
50 mugs or more       $7 each

• Send us your photo by e-mail. It should be larger than 2 MB.
• Your mugs will be ready in five working days.
• Need them faster? For an extra $20, we can do it in two working days.
• Colors inside the mug: white, yellow, red, or green

———

To: Mug Magic
From: Priya Nair
Date: Monday, November 9
Subject: Mugs for our team

Hello,

I would like to order 12 mugs with the attached photo. It shows our whole team at the lake last summer. (The wet man in the middle is our director. He didn't jump. He fell.)

He is retiring on Thursday, and we want to give the mugs to everyone at his party, so we need them on Wednesday. I hope that is still possible.

We'd like green inside, please. If the photo is too small, let me know, and I'll send you a larger one.

Could you put two of the mugs in a gift box? Those are for him and his wife.

Thank you!

Priya Nair
=q
How much does Ms. Nair have to pay for each mug?|$9|$12|$7|$20|Đặt 12 cái nằm trong nhóm 10 tới 49: 9 đô. (Đối chiếu.)|Đọc: đối chiếu
What is the photo of?|A group of colleagues|A gift box|A new office|A retirement party|"our whole team at the lake last summer."|Đọc: diễn đạt lại
What will Ms. Nair probably have to do?|Pay an extra $20|Choose another color|Order more mugs|Wait for five days|Thứ Hai đặt, thứ Tư cần: phải dùng dịch vụ hai ngày, thêm 20 đô. (Đối chiếu.)|Đọc: đối chiếu
What will happen on Thursday?|A party will be held|A team will go to a lake|The mugs will be ordered|A new director will start|Tiệc chia tay giám đốc nghỉ hưu vào thứ Năm.|Đọc: diễn đạt lại
What does Ms. Nair say about the director?|He fell into the water|He took the photo|He likes green mugs|He is not married|"He didn't jump. He fell": ông trượt chân ngã xuống hồ.|Đọc: suy luận
`);

/* ===================== CHẶNG 600 ĐẾN 700 ===================== */
le(2,`
# 1|Đồ vật và trạng thái
carwash|A towel has been hung over a fence.|The windows of a car are being rolled down.|A bucket is being emptied into a drain.|A man is opening the hood of a car.|has been hung = đã được vắt lên. Người đàn ông rửa nắp máy chứ không mở.
ferry|A life ring is mounted on a wall.|Some passengers are boarding a ferry.|A bench is being folded up.|A seagull is standing on a suitcase.|mounted = gắn cố định. Hành khách đã ở trên boong rồi.
checkout|An empty basket has been left on the floor.|Some bread is being sliced.|A shopper is pushing a cart out of a store.|A bag is being filled with apples.|Giỏ rỗng để dưới sàn. Bánh mì và táo còn nằm trên băng chuyền.
recycle|There are trees behind a low wall.|Some bins are being emptied into a truck.|A man is tying up some boxes.|Some newspapers are scattered on the ground.|scattered = vương vãi. Chồng báo đang nằm gọn trên tay người đàn ông.
roof|A truck has been parked beside a house.|A chimney is being torn down.|A ladder is being carried around a corner.|Some tiles are falling off a roof.|Xe tải đậu cạnh nhà. Ngói xếp gọn gần ống khói, không rơi.

# 2|Câu đáp gián tiếp
Is the marketing report ready?|I'm printing it as we speak.|It's a very busy market on weekends.|I've read all of his books.|Gần xong, đang in. "market" bẫy âm "marketing".
Who's going to replace Mr. Lowell?|They haven't even advertised the job.|He lives at the same place as his brother.|I'll put it back later.|Chưa đăng tuyển, tức là chưa biết ai.
When does the lease on this office end?|I'd have to look at the contract.|At least four people work in there.|On the seventh floor.|Phải xem hợp đồng đã. "At least" bẫy âm "lease".
Where should I send the invoice?|Didn't they give you an address?|Her voice sounds very pleasant on the phone.|By the end of the month.|Hỏi ngược lại: họ chưa cho địa chỉ sao? "voice" bẫy âm "invoice".
Can we still change the color of the logo?|The brochures were printed last week.|It's a colorful garden.|I need some change for the coffee machine.|Đã in xong tuần trước, tức là muộn rồi.
Do you want to share a room at the conference?|I'm driving home every evening.|We have plenty of room in the car for bags.|He shared the news with us.|Tối nào tôi cũng lái xe về, tức là không cần phòng.
How much longer will the presentation take?|There are only two slides left.|It's longer than the other one.|I took it to the cleaners.|Còn hai trang nữa, tức là sắp xong.
Have you decided which car to buy?|My brother's selling me his.|I parked it over there.|By card, please.|Không mua xe mới nữa vì anh trai bán lại xe cho.

# 2|Đáp lại một câu kể
The air conditioner is dripping on my desk.|Let's move you over there for today.|I'll take the stairs.|It's a fair price for such a small desk.|Nghe báo hỏng thì đưa cách giải quyết: dời chỗ hôm nay.
The spreadsheet won't open on my computer.|Try it with the newer version.|The door was locked when I came.|I'll file my nails later.|Gợi ý mở bằng phiên bản mới hơn.
Nobody signed up for the evening workshop.|Maybe mornings suit people better.|I saw a sign on the front door this evening.|The shop closes at eight.|Đưa ra lý do: có lẽ mọi người hợp buổi sáng hơn.
We've run out of visitor badges.|I'll have some more made.|She runs in the park every evening.|The visit went well.|have + vật + V3 = cho người làm thêm thẻ.
I heard you're transferring to the Dublin office.|Not until the spring.|The transfer fee is low.|I've never been to Berlin.|Đúng, nhưng tới mùa xuân mới đi.
The client wants everything a week earlier.|Then we'll need two more people.|Last week was very quiet.|She wants the red one.|Nêu điều kiện: phải thêm hai người thì mới kịp.
That was the best training session I've attended.|I'll pass that on to the instructor.|The train was late again on Monday morning.|It's the best before date.|Lời khen thì hứa chuyển lại cho người dạy.
Someone has parked in my space again.|It's probably one of the painters.|There's a lovely park nearby.|I need more space for my books.|Đoán ra ai đậu xe: chắc là thợ sơn.

# 3|Chuyện lạ ở chỗ làm
## Ngăn kéo bí mật trong chiếc bàn cũ
=script
Eleanor: Good morning. I bought a writing desk from you in May, and I've just found a hidden drawer in it. There was an envelope inside with nine old bank notes.
Mr. Pryce: Good heavens! I've had that desk in my shop for two years, and I never noticed a thing.
Eleanor: I feel that I ought to return them to the family. Do you remember who sold it to you?
Mr. Pryce: It came from a house on Orchard Hill, when the old doctor passed away. His granddaughter handled everything. I must have her number somewhere.
Eleanor: Could you call her for me? She doesn't know who I am.
Mr. Pryce: Of course. Though I should warn you, the notes may be worth more to a collector than the desk itself.
Eleanor: All the more reason for her to have them.
=q
What has the woman discovered?|Some money|A letter|A photograph|A key|bank notes = tiền giấy, nằm trong ngăn kéo bí mật.|
What does the woman ask the man to do?|Contact someone for her|Buy the writing desk back|Repair a drawer|Find a collector|"Could you call her for me?": gọi cho cháu gái ông bác sĩ.|
What does the woman mean when she says, "All the more reason for her to have them"?|She still wants to return the notes|She would like to sell the notes|She thinks the desk was too expensive|She does not trust the man|Tiền càng có giá thì càng nên trả lại cho gia đình.|
## Tấm biển "cấm chụp hình" làm khách chụp nhiều hơn
=script
Magnus: Have you seen this month's numbers from the front desk, Oriana? Since we put up the "No Photographs" sign next to the staircase, we've had more visitors taking pictures of it than ever before.
Oriana: That doesn't surprise me. Before the sign, nobody knew that there was anything special about it.
Magnus: So what do we do? Take it down?
Oriana: I'd put up a different one. "Please hold on to the railing." The reason we don't want photos is that people stop halfway and somebody bumps into them.
Magnus: You mean we should ask for what we actually want?
Oriana: Exactly. And we could mark a spot at the bottom where people can take a photo safely.
Magnus: I'll have both signs made by Friday.
=q
What happened after a sign was put up?|More pictures were taken|Fewer visitors came|Someone fell down the stairs|The sign was stolen|Biển cấm lại làm mọi người chú ý tới cầu thang và chụp nhiều hơn.|
According to the woman, what is the real problem?|People stand still on the stairs|The photos are of poor quality|The staircase is too old|The railing is broken|Khách dừng giữa chừng để chụp nên người sau va vào.|
What will the man do by Friday?|Order two signs|Remove the staircase|Count the visitors|Take some pictures|Biển nhắc vịn tay và biển chỉ chỗ chụp: hai tấm.|

# 4|Một bản tin, một bài nói
## Ngọn hải đăng bán giá một đô
=script
Speaker: Would you like to buy a lighthouse for one dollar? The town of Cape Merrow is serious about the offer. Its lighthouse has stood empty since 1998, and the town can't afford the repairs, which are expected to cost at least four hundred thousand dollars. So the price is low, but the conditions are strict. The buyer has five years to restore the building, and the tower must be open to the public on at least twenty days a year. More than nine hundred people have already asked for the documents. The mayor isn't impressed by the number. "Nine hundred people have asked," she says. "Seven have asked about the roof." Offers can be handed in until the end of September.
=q
Why is the lighthouse so cheap?|It needs expensive repairs|It is very small|It is a long way from the town|It is only for rent|Sửa tốn ít nhất bốn trăm nghìn đô mà thị trấn không có tiền.|
What must the buyer do?|Let people visit the tower|Live in the lighthouse|Pay within a year|Turn on the light every night|Phải mở cửa cho dân vào ít nhất hai mươi ngày mỗi năm.|
What does the mayor suggest?|Only a few people are serious|Too many people want the lighthouse|The roof is in good condition|The price should be higher|Chín trăm người hỏi, chỉ bảy người hỏi tới cái mái: ít ai thật lòng.|
## Ghi biên bản họp chỉ ba dòng
=script
Speaker: I used to take beautiful notes. Four pages after every meeting, with colors. Then one day, I hid a sentence on page three: "The first person who reads this gets a free lunch." That was six years ago. I still haven't paid for that lunch. So now, my notes have three lines. What did we decide? Who does what? And by when? If I can't fill in those three lines, I write, "We decided nothing," and I send that to everyone. You wouldn't believe how much better the next meeting is. I'd like you to try this today. You've all brought notes from a recent meeting. Please exchange them with the person next to you, and turn your partner's notes into three lines.
=q
Why did the speaker hide a sentence in his notes?|To find out if anyone read them|To make his colleagues laugh|To invite the whole team|To hide a mistake|Hứa bữa trưa miễn phí cho người đọc tới, mà sáu năm chưa ai tới đòi.|
What does the speaker recommend?|Writing much less|Using more colors|Taking turns with the notes|Recording every meeting|Từ bốn trang còn ba dòng: quyết gì, ai làm, bao giờ xong.|
What are the listeners asked to do?|Shorten somebody else's notes|Read their own notes aloud|Plan a meeting|Have lunch together|Đổi ghi chép với người bên cạnh rồi rút còn ba dòng.|

# 5|Mệnh đề phân từ
Passengers ------- to Lisbon should go to Gate 14.|traveling|traveled|travel|travels|Mệnh đề phân từ|Rút gọn "who are traveling": chủ động dùng V-ing.
The furniture ------- in our workshop is sold all over Europe.|made|making|makes|make|Mệnh đề phân từ|Rút gọn "that is made": bị động dùng V3.
------- from a distance, the building looks like a ship.|Seen|Seeing|See|To see|Mệnh đề phân từ|Tòa nhà được nhìn từ xa: V3.
------- all the applications, the manager invited five people to an interview.|Having read|Read|Being read|To be read|Mệnh đề phân từ|Đọc xong rồi mới mời: Having + V3.
Not ------- the address, Mr. Alves called the office for directions.|knowing|known|knows|know|Mệnh đề phân từ|Vì không biết: Not + V-ing.
When ------- your seat, please keep the receipt.|reserving|reserved|reserve|reserves|Mệnh đề phân từ|When + V-ing khi cùng chủ ngữ (you).
The road ------- the two villages will be closed for repairs.|connecting|connected|connects|connect|Mệnh đề phân từ|Rút gọn "that connects": con đường nối hai làng.
Unless otherwise -------, all of our rooms are nonsmoking.|stated|stating|state|states|Mệnh đề phân từ|Unless otherwise stated = trừ khi có ghi khác, cụm cố định.

# 5|Mệnh đề danh từ và cấu trúc song song
I wonder ------- the store will accept a credit card.|if|what|which|that|Mệnh đề danh từ|wonder if = tự hỏi không biết có ... hay không.
------- surprised everyone was the low price of the house.|What|That|Which|It|Mệnh đề danh từ|What + động từ = điều mà. Cả cụm làm chủ ngữ của "was".
Could you tell me where the nearest pharmacy -------?|is|is it|does|are|Mệnh đề danh từ|Câu hỏi gián tiếp giữ thứ tự chủ ngữ rồi động từ, không đảo.
The report shows ------- most customers prefer paper bags.|that|what|which|who|Mệnh đề danh từ|show that + mệnh đề đầy đủ.
The new phone is light, cheap, and -------.|reliable|reliably|rely|reliability|Cấu trúc song song|light, cheap đều là tính từ: reliable.
Ms. Ono spends her weekends hiking, reading, and ------- her neighbors.|helping|helps|to help|help|Cấu trúc song song|hiking, reading, helping: ba V-ing.
You can either pay now ------- wait for the bill.|or|and|nor|but|Cấu trúc song song|either ... or ... = hoặc ... hoặc.
The job requires not only patience ------- a sense of humor.|but also|and also|as well|so that|Cấu trúc song song|not only ... but also ... = không chỉ mà còn.

# 5|Từ công sở dễ nhầm
The bad weather did not ------- our plans.|affect|effect|effective|affection|Từ vựng|affect là động từ = ảnh hưởng. effect là danh từ.
Please ------- that all the doors are locked.|ensure|insure|assure|unsure|Từ vựng|ensure that = bảo đảm rằng. insure = mua bảo hiểm, assure cần tân ngữ người.
Mr. Haas is ------- for the safety of the whole building.|responsible|responsive|response|responding|Từ vựng|responsible for = chịu trách nhiệm. responsive = phản ứng nhanh.
The hotel offers a ------- breakfast to all guests.|complimentary|complementary|compliment|complaining|Từ vựng|complimentary = miễn phí. complementary = bổ sung cho nhau.
Prices will ------- by about three percent next year.|rise|raise|arise|arouse|Từ vựng|rise không cần tân ngữ. raise phải có tân ngữ.
We need to hire more ------- before the holiday season.|personnel|personal|person|personally|Từ vựng|personnel = nhân sự. personal = cá nhân.
The two reports are ------- the same, but one has more photos.|virtually|visually|visibly|variously|Từ vựng|virtually the same = gần như giống hệt.
Let me give you a piece of -------: never sign a contract on a Friday evening.|advice|advise|advisor|advisable|Từ vựng|advice là danh từ không đếm được, advise là động từ.

# 6|Họp không máy tính
## Bản ghi nhớ về cuộc họp không máy tính
=text
To: All team leaders
From: Anton Bielski
Subject: Meetings without laptops

Starting on Monday, we will hold our weekly planning meeting without laptops and phones. We are doing this [1] too many of us have been answering e-mails instead of listening.

I know that some of you use your laptop to take notes. [2] They will be placed on the table before each meeting.

If you are expecting an urgent call, please tell [3] is leading the meeting, and leave your phone with our assistant. She will come and get you.

We will try this for six weeks. After that, we will discuss whether the meetings have become shorter, better, or simply [4].

Anton
=q
Chỗ trống [1]|because|because of|despite|in order|Sau chỗ trống là mệnh đề nêu lý do: because.|Liên từ & giới từ
Chỗ trống [2]|For this reason, we will provide pens and paper.|Laptops can be repaired on the second floor.|Our last meeting took three hours.|The notes must not be shown to customers.|"They will be placed on the table": they = giấy bút.|Chèn câu
Chỗ trống [3]|whoever|whomever|whatever|whose|Làm chủ ngữ của "is leading": bất cứ ai đang chủ trì.|Mệnh đề danh từ
Chỗ trống [4]|quieter|quietly|quiet than|quietness|shorter, better, quieter: ba tính từ so sánh hơn song song.|Cấu trúc song song

# 7|Một bài báo, một cuộc trò chuyện
## Bài báo về thị trấn đổi tên đường
=text
GOODBYE, FIRST STREET

For almost a century, the streets of Pendle Rock had numbers instead of names. That was practical but dull, and it caused a good deal of confusion, since the town has a First Street, a First Avenue, and a First Lane. Twice last year, an ambulance went to the wrong one.

So the town council asked the residents to choose new names. The rules were simple: no living persons, no brands, and nothing longer than fifteen letters. More than 600 suggestions came in, and one of them, "Long Boring Road," nearly won.

In the end, most streets were named after something that used to be there, such as Tannery Lane and Orchard Street. The new signs will go up in May. Letters with the old addresses will still be delivered for two years.

Not everybody is happy. "I've lived at 1 First Street all my life," says Mabel Dunn, 90. "Now I'm supposed to live at 1 Goose Lane. I don't remember any geese."
=q
What problem was caused by the old street names?|Ambulances got lost|Letters were too long for the signs|Tourists complained|Signs were stolen|ambulance = xe cứu thương, hai lần tới nhầm chỗ.|Đọc: diễn đạt lại
What was NOT allowed in the new names?|The name of a company|The name of a bird|The name of a tree|A name of two words|"no brands" = không dùng tên thương hiệu.|Đọc: chi tiết NOT
What is suggested about Ms. Dunn?|She doubts that the new name makes sense|She proposed the name Goose Lane to the council|She has just moved to the town|She has received no mail since May|Tên đường lấy theo thứ từng có ở đó, mà bà không nhớ có con ngỗng nào.|Đọc: suy luận
## Trò chuyện về chiếc ghế của sếp
=text
Dagny Holm (9:12 A.M.)
Has anyone seen Mr. Tanaka's chair? His office is empty, apart from the desk.

Pablo Reyes (9:13 A.M.)
The big brown one? I saw two men carrying it to the elevator at half past eight.

Dagny Holm (9:14 A.M.)
What? Who were they?

Pablo Reyes (9:15 A.M.)
They had blue jackets. I even held the door open for them.

Ruth Adler (9:17 A.M.)
Blue jackets? That's the repair service. I ordered them for the chair with the broken wheel.

Dagny Holm (9:18 A.M.)
But that's mine! I'm sitting on it right now.

Ruth Adler (9:19 A.M.)
Oh, no. I wrote "third floor, room at the end." There are two ends.

Pablo Reyes (9:20 A.M.)
He'll be here at ten. He can have my chair. I'd like to stand today, anyway.
=q
What happened to Mr. Tanaka's chair?|It was picked up by mistake|It was stolen by a visitor|It was sold to a colleague|It was thrown away|Thợ sửa lấy nhầm ghế vì ghi chú chỉ phòng không rõ.|Đọc: suy luận
At 9:19 A.M., what does Ms. Adler most likely mean when she writes, "There are two ends"?|Her instructions were not clear|The repair will take longer|The chair has two broken wheels|She does not know the building|"room at the end" mà hành lang có hai đầu nên thợ vào nhầm phòng.|Đọc: hàm ý
What does Mr. Reyes offer to do?|Give up his seat|Repair a wheel|Call Mr. Tanaka|Carry the chair back|"He can have my chair": nhường ghế cho sếp.|Đọc: diễn đạt lại

# 7|Hai văn bản: họp qua video
## Hai văn bản: quy định họp qua video và email góp ý
=text
VIDEO MEETINGS: FIVE RULES

1. No video meeting may last longer than 45 minutes.
2. Send the list of topics at least one day before.
3. Nobody has to turn on the camera.
4. Do not record a meeting unless everyone has agreed to it.
5. There are no video meetings before 9 A.M. or after 4 P.M., Berlin time.

These rules apply from February 1.

———

To: Hedda Kranz, Personnel
From: Rohan Mehta, Chennai office
Date: January 20
Subject: The new rules

Dear Hedda,

Thank you for the new rules. My team especially likes the third one. Several of us work at the kitchen table, and our families will be grateful.

There is only one that I am worried about. When it is nine o'clock in Berlin, it is already half past one in the afternoon here. By four o'clock in Berlin, it is half past eight in the evening, and we would like to be at home. In summer, it is an hour better, but still not good. Could the last meetings with us start by noon, Berlin time?

I would also like to suggest a sixth rule: if a question can be answered in two sentences, there should be no meeting at all. We tried this in December, and the number of our meetings fell from eleven a week to four.

Best wishes,
Rohan
=q
What is the purpose of the first document?|To set limits for online meetings|To introduce new software|To invite staff to a meeting|To explain how to record a call|Năm quy định cho họp qua video.|Đọc: mục đích
What do Mr. Mehta's colleagues like?|They can keep their cameras off|They can record all of the meetings|They can work fewer hours|They get a list of topics|Điều 3: không ai phải bật camera. (Đối chiếu.)|Đọc: đối chiếu
Which rule is Mr. Mehta worried about?|Rule 5|Rule 1|Rule 2|Rule 4|Ông nói chuyện giờ Berlin và giờ Chennai: điều 5. (Đối chiếu.)|Đọc: đối chiếu
What does Mr. Mehta suggest for simple questions?|Not having a meeting|Calling in the evening|Asking the personnel department|Waiting until summer|Trả lời được trong hai câu thì khỏi họp.|Đọc: diễn đạt lại
What was the result of the trial in December?|There were fewer meetings|Meetings became even longer|More people took part|Families complained|Từ mười một cuộc một tuần xuống còn bốn.|Đọc: diễn đạt lại
`);

/* ===================== CHẶNG 700 ĐẾN 750+ ===================== */
le(3,`
# 1|Từ ít gặp trong câu tả tranh
hotel|A vase has been placed on a counter.|A luggage cart is being unloaded.|A guest is filling out a registration form.|Keys are being handed out to a group.|Bình hoa đặt trên quầy. Chỉ một vị khách đang nhận thẻ phòng.
greenhouse|A wheelbarrow has been filled with soil.|Some pots are being arranged on a shelf.|Plants are being loaded into a wheelbarrow.|A hose is being coiled on the floor.|wheelbarrow = xe cút kít, chở đầy đất. Chậu rỗng xếp dưới gầm bàn.
window|Two workers are suspended outside a building.|A pane of glass is being replaced.|Some blinds are being installed in an office.|A worker is climbing through an open window.|suspended = treo lơ lửng trên sàn thao tác. pane = tấm kính.
photo|A child is clutching a balloon.|A photographer is folding up a tripod.|Some people are strolling across a bridge.|A bag is being picked up off the grass.|clutch = nắm chặt. Chiếc cầu đá phía sau không có ai.
solar|The workers are wearing protective headgear.|A drill is being taken out of its case.|A ladder is being taken out of a truck.|Some panels are being lowered to the ground.|protective headgear = mũ bảo hộ. Thang đang dựa vào nhà.

# 2|Ý ngầm và nói đùa
Did the board like your proposal?|They want a cheaper one by Monday.|The keyboard is newer than the screen.|Yes, she proposed in Paris.|Không hẳn: họ muốn bản rẻ hơn. "keyboard" bẫy với "board".
Is Leonard always this quiet?|Wait until someone mentions football.|The hotel was quieter than the one in Rome.|He's quite tall.|Nhắc tới bóng đá là anh nói không ngừng.
How's the new coffee in the break room?|I've switched to tea.|It broke last week.|Two sugars, please.|Ngầm chê: tôi chuyển sang uống trà rồi.
Shouldn't we wait for the elevator?|Have you ever seen it move?|I waited on ten tables.|It's an elevated position on the hill.|Đùa rằng thang máy có bao giờ chạy đâu, đi bộ thôi.
Can I get a discount if I buy two?|We'd be out of business by Friday.|I counted three of them.|They're both open on Sundays until noon.|Từ chối bằng câu đùa: giảm nữa thì tôi phá sản.
What did Isabel think of the hotel?|She's asked for her money back.|It's right next to the old opera house.|She thinks about it often.|Đòi lại tiền, tức là rất tệ.
Will the merger affect our department?|I'd keep my résumé up to date.|The emergency exit is there.|It has a strong effect on plants.|Khuyên cập nhật hồ sơ xin việc: có thể bị cắt giảm.
Are you going to finish that sandwich?|I was wondering when you'd ask.|The Finnish team won the game last night.|It's a sandy beach.|Biết bạn thèm rồi: cứ lấy đi. "Finnish" đọc giống "finish".

# 2|Thành ngữ hay gặp ở công ty
Are we still on for Thursday?|Yes, my office at ten.|It's on the top floor.|I turned it on already.|be still on = vẫn giữ hẹn chứ. Đáp: đúng, mười giờ ở phòng tôi.
Could you fill me in on the meeting?|There isn't much to tell.|I filled the tank on the way here.|We met at the gate.|fill someone in = kể lại cho ai biết. Đáp: chẳng có gì nhiều.
Is the budget set in stone?|There's a little room to move.|It's the oldest stone bridge in town.|She sat next to me.|set in stone = không đổi được nữa. Đáp: còn xê dịch được chút.
Who dropped the ball on the Hendricks order?|I'm afraid that was me.|We play every Sunday.|Order whatever you like.|drop the ball = làm hỏng việc. Nhận lỗi: là tôi.
Let's play it by ear.|I'd rather have a plan.|I don't hear anything.|He plays the violin.|play it by ear = tới đâu hay tới đó. Đáp: tôi thích có kế hoạch hơn.
Can we wrap this up by five?|If nobody has any questions.|I'll need more paper.|It's a surprise gift for my brother-in-law.|wrap up = kết thúc. "paper" và "gift" bẫy theo nghĩa gói quà.
Do you think he'll go the extra mile?|He always has.|It's about six kilometers.|He took the highway.|go the extra mile = cố gắng hơn mức cần thiết. Đáp: trước giờ vẫn vậy.
Should we touch base before the call?|How about nine thirty?|Please don't touch it.|The baseball game is tonight.|touch base = trao đổi nhanh. Đáp: chín rưỡi nhé.

# 3|Hai cuộc thương lượng
## Nhà hàng tính bỏ thực đơn giấy
=script
Leandro: Henny, I've been looking at what we spend on printing menus. It comes to almost three thousand euros a year. If guests simply scanned a code with their phones, we'd save all of that.
Henny: And lose something as well. Last week at Corvino's, there were four of us at the table, and for ten minutes, nobody said a word. We were all staring at our screens.
Leandro: You have a point. But with a code, we could change a dish at a moment's notice.
Henny: We could do that with a blackboard, too. One big one on wheels. The waiter rolls it to the table and tells the guests about each dish.
Leandro: With eighteen tables? They'd be rolling all night.
Henny: Then let's get three, and keep a handful of printed menus for people who can't read my handwriting.
Leandro: That would be everyone, Henny.
=q
Why does the man want to change the menus?|To reduce expenses|To attract younger guests|To shorten the list of dishes|To make the tables larger|Tiền in thực đơn gần ba nghìn euro mỗi năm.|
What did the woman dislike at Corvino's?|Guests did not talk to one another|The dishes were changed too often|The waiters were too slow|She could not read the menu|Bốn người ngồi nhìn màn hình suốt mười phút, không ai nói gì.|
What does the man imply at the end of the conversation?|The woman's writing is hard to read|Everyone would prefer to use a phone|All the guests know the woman|There are not enough waiters|Ai cũng không đọc được chữ cô: anh trêu chữ cô xấu.|
## Mua nhầm một con tàu ở buổi đấu giá
=script
Rosamund: Clive, tell me that this invoice is a joke. "One fishing boat, twenty-two meters, eleven hundred pounds."
Clive: Ah. I was going to talk to you about that. I waved to a friend across the room at the auction, and the next thing I knew, everyone was applauding.
Rosamund: You bought a ship by waving?
Clive: I tried to explain, but the rules are clear. A raised hand is a bid. On the bright side, it's worth four times that much as scrap metal alone.
Rosamund: And what does it cost to keep it in the harbor?
Clive: Sixty pounds a day.
Rosamund: Then it had better be gone by the weekend.
Clive: I've already had a call from a woman who turns old boats into restaurants. She's coming on Thursday.
Rosamund: Good. And when you meet her, Clive, keep your hands in your pockets.
=q
How did the man come to own a boat?|By making a gesture|By signing the wrong form|By winning a prize|By lending money to a friend|Ông giơ tay chào bạn ở buổi đấu giá, thế là thành ra giá.|
Why does the woman want to get rid of the boat quickly?|It costs money every day|It is in danger of sinking|The harbor will be closed|The price of metal is falling|Tiền đậu bến sáu mươi bảng một ngày.|
Why does the woman tell the man to keep his hands in his pockets?|To avoid another accidental purchase|To protect them from the cold|To appear more relaxed|To keep his money safe|Đùa: kẻo ông lại vẫy tay rồi mua nhầm thứ khác.|

# 4|Podcast và lời mở đầu
## Người viết hướng dẫn cho lúc khẩn cấp
=script
Speaker: Imagine that you're standing in a dark corridor full of smoke. There's a sign on the wall. How many words will you read? Tobias Lindgren knows the answer. It's four. My guest today has spent twenty years writing the instructions that we all hope never to need: on airplanes, in tunnels, on the inside of elevator doors. Every sentence is tested on people who've just run up six flights of stairs, because, as he puts it, a calm reader is the wrong reader. His proudest achievement is a label on which he replaced nineteen words with a single arrow. And his greatest failure? A sign that said, "In case of fire, do not read this sign." He thought it was funny. The fire department didn't.
=q
What does Mr. Lindgren do?|He writes safety instructions|He designs airplanes|He works as a firefighter|He repairs elevators|Hướng dẫn dán trên máy bay, trong đường hầm, thang máy.|
Why are his texts tested on people who have climbed stairs?|They read under stress|They have a lot of time|They know the building well|They are good at sports|"a calm reader is the wrong reader": phải thử với người đang mệt và hoảng.|
What is suggested about the sign about reading?|It was not taken well|It saved several lives|It was too long to be tested|It is still being used|Ông thấy vui, sở cứu hỏa thì không.|
## Mở đầu buổi đấu giá tranh xấu
=script
Speaker: Good evening, and welcome to the ninth annual Auction of Regrettable Art. Every painting you see tonight has been donated by the person who made it, and every one of them has been described by at least one family member as "interesting." Lot number four, for example, was meant to be a horse. The artist's own children guessed "table." Please don't let the quality fool you. Last year, these paintings raised thirty-one thousand dollars for free art classes, and we hope that some of tonight's painters will take advantage of them. The rules are simple. Bidding starts at five dollars. If you laugh out loud at a painting, you're required to make an offer. And whatever you buy has to hang in your living room for a year. We do check.
=q
What is unusual about the auction?|The paintings are not good|The artists are famous|Nothing may be sold|The bids are secret|Buổi đấu giá những bức tranh vẽ dở.|
What is the money used for?|Teaching people art|Restoring old paintings|Buying a horse|Building a gallery|"raised thirty-one thousand dollars for free art classes."|
What must people do if they laugh?|Offer some money|Leave the room|Paint a picture|Apologize to the artist|"you're required to make an offer" = phải ra giá.|

# 5|Đảo ngữ và câu giả định
Seldom ------- such a detailed answer from a government office.|have we received|we have received|we received|did we received|Đảo ngữ|"Seldom" đứng đầu: đảo have lên trước chủ ngữ.
No sooner had the speaker begun ------- the fire alarm rang.|than|when|that|then|Đảo ngữ|No sooner ... than ... = vừa mới ... thì.
------- had the museum been so crowded as it was last Sunday.|Never before|Ever since|Not only|No one|Đảo ngữ|"Never before" đứng đầu kéo theo đảo ngữ "had the museum been".
So convincing ------- the copy that even the experts were fooled.|was|it was|did|has|Đảo ngữ|So + tính từ đứng đầu: đảo be lên trước chủ ngữ.
Should you ------- any further assistance, please contact the help desk.|require|requires|required|requiring|Đảo ngữ|Should you + động từ nguyên mẫu = If you should require.
The doctor suggested that Mr. Hale ------- a few days off.|take|takes|took|taking|Câu giả định|suggest that + chủ ngữ + động từ nguyên mẫu.
It is vital that the samples ------- at a constant temperature.|be kept|are kept|keep|kept|Câu giả định|It is vital that + be + V3, không chia "are".
I would rather you ------- anyone about the merger yet.|did not tell|do not tell|not tell|will not tell|Câu giả định|would rather + người khác + quá khứ đơn: mong người đó đừng làm.

# 5|Thể sai khiến và mệnh đề quan hệ khó
We are having the entire building ------- before the inspection.|cleaned|clean|to clean|cleaning|Thể sai khiến|have + vật + V3.
Ms. Ortega got her assistant ------- the slides at the last minute.|to change|change|changing|changed|Thể sai khiến|get + người + to V.
The storm caused several flights ------- at the last minute.|to be canceled|be canceled|canceling|canceled|Thể sai khiến|cause + tân ngữ + to V, chuyến bay bị hủy: to be + V3.
Don't let the size of the company ------- you.|intimidate|to intimidate|intimidating|intimidated|Thể sai khiến|let + tân ngữ + động từ nguyên mẫu không "to".
The candidate received six job offers, ------- of which she accepted.|none|no|nothing|neither|Mệnh đề quan hệ|none of which = không cái nào trong sáu. "neither" chỉ dùng cho hai.
The speed ------- which the fire spread surprised even the experts.|at|in|on|by|Mệnh đề quan hệ|at a speed: giới từ "at" chuyển lên trước "which".
The factory, ------- roof was damaged in the storm, will reopen on Monday.|whose|which|its|that|Mệnh đề quan hệ|Mái của nhà máy: whose + danh từ, dùng được cho vật.
There are several reasons ------- the plan was rejected.|why|which|whose|what|Mệnh đề quan hệ|reasons why + mệnh đề đầy đủ.

# 5|Từ vựng mức cao
The museum's collection is ------- to none in the region.|second|next|first|last|Từ vựng|second to none = không thua ai, hay nhất.
Because of its remote location, the island is ------- only by boat.|accessible|acceptable|accountable|advisable|Từ vựng|accessible = tới được. accountable = chịu trách nhiệm.
The two sides finally reached a -------, and the strike ended.|compromise|competence|compliance|composition|Từ vựng|reach a compromise = đạt thỏa hiệp. compliance = sự tuân thủ.
The instructions were so ------- that nobody knew what to do.|ambiguous|ambitious|abundant|authentic|Từ vựng|ambiguous = mơ hồ, hiểu nhiều cách. ambitious = tham vọng.
The new regulations will ------- effect on January 1.|take|make|do|get|Từ vựng|take effect = có hiệu lực.
Sales have remained ------- unchanged since last spring.|largely|hugely|widely|greatly|Từ vựng|largely unchanged = phần lớn không đổi. widely đi với known, used.
The company is ------- known for its generous return policy.|widely|heavily|deeply|closely|Từ vựng|widely known = được nhiều người biết.
Ms. Farrell declined to ------- on the rumors about her resignation.|comment|remark|mention|discuss|Từ vựng|comment on = bình luận về. mention và discuss không đi với "on".

# 6|Thư viện mùi hương
## Bài báo về nơi lưu giữ mùi hương
=text
A LIBRARY FOR THE NOSE

What did a railway station smell like in 1950? Hardly anyone remembers, and once the last people who do are gone, the smell [1] forever.

That is why chemist Delphine Roux founded the Archive of Lost Smells. In a cool basement in Verlaine, more than 4,000 small bottles are stored, each [2] with a date and a story.

Some of the samples were easy to obtain. [3] To recreate the smell of an old schoolroom, for example, Ms. Roux had to track down a certain kind of floor wax, wet wool, and chalk.

Visitors may open up to five bottles. [4] Ms. Roux asks is that they write down the first memory that comes to mind. "The smells are the books," she says. "The memories are the library."
=q
Chỗ trống [1]|will be lost|has lost|was losing|would lose|"once ... are gone" nói về tương lai, mùi hương bị mất: will be + V3.|Bị động
Chỗ trống [2]|labeled|labeling|labels|label|Mỗi chai được dán nhãn: each + V3 rút gọn.|Mệnh đề phân từ
Chỗ trống [3]|Others required years of detective work.|The basement was once a wine cellar.|Ms. Roux studied in three countries.|Most visitors come in the summer.|Some ... easy; others ... khó. Câu sau cho ví dụ về mùi phải mất công tìm.|Chèn câu
Chỗ trống [4]|All that|Everything what|That|Whichever|All that Ms. Roux asks is = điều duy nhất cô xin là.|Mệnh đề danh từ

# 7|Lá thư từ chối bán công ty
## Thư của bà chủ hãng bút sáp
=text
WINTERBOTTOM CRAYONS

May 19

Dear Mr. Delacroix,

Thank you for your letter, for the flowers, and for the third offer in as many months. I have read it carefully, and I must admit that the number of zeros made me sit down.

You write that Winterbottom Crayons is "a sleeping giant." I am afraid that you are mistaken. We are a perfectly awake dwarf. We make 48 colors, we employ 31 people, and we have never wanted to do either more or less.

You also promise that nothing would change for my employees "in the foreseeable future." I looked up your last three purchases. In each case, the foreseeable future turned out to be about fourteen months.

I do not blame you. You run a company that grows, and I run one that stays. But I once asked my grandfather why he had never sold, and he told me that a buyer had come in 1956 and had asked to see the accounts. A second man had come on the same day and had asked to see the red. My grandfather hired the second man.

So the answer is no, and it will be no in August as well. Please do come and visit us, however. You have written to me three times, and you have never once asked about the red.

Yours sincerely,
Adelaide Winterbottom

P.S. The flowers are lovely. Our design department is trying to match the yellow.
=q
What is the purpose of the letter?|To turn down an offer|To apply for a job|To ask for a higher price|To complain about some flowers|"So the answer is no": từ chối bán công ty.|Đọc: mục đích
What does Ms. Winterbottom imply about Mr. Delacroix's promise?|It would not be kept for long|It is written in a contract|It has impressed her employees|It was made by his grandfather|Ba lần mua trước, "tương lai gần" chỉ kéo dài chừng mười bốn tháng.|Đọc: suy luận
Why does Ms. Winterbottom mention her grandfather?|To show that she values interest in the product|To explain how the company was named|To prove that the company is old|To apologize for an earlier decision|Ông nội chọn người hỏi về màu đỏ chứ không phải người hỏi sổ sách.|Đọc: mục đích
What is suggested about Mr. Delacroix?|He has shown little interest in crayons|He has visited the factory before|He used to work for the company|He is planning to retire in August|Viết ba lá thư mà chưa lần nào hỏi về màu đỏ.|Đọc: suy luận

# 7|Ba văn bản: cuộc thi ý tưởng tiết kiệm
## Ba văn bản: cuộc thi ý tưởng, bảng chấm và email
=text
SMALL IDEAS, BIG SAVINGS
A contest for all employees of Marchbanks Hotels

Do you know how we could waste less? Tell us!

• Your idea must cost less than $2,000 to put into practice.
• It must not make a guest's stay any less comfortable.
• Ideas are judged by how much they would save in one year.

The winner receives 10 percent of the first year's savings. The runner-up receives a weekend for two at any of our hotels.

———

RESULTS OF THE JURY

Idea                                  Employee            Cost       Savings per year
Wash towels only on request           Imani Boateng       $300       $18,000
Turn off the ice machines at night    Colm Fogarty        $0         $4,500
Smaller soaps                         Petra Zeman         $1,200     $7,000
Sensors for the corridor lights       Duncan Whyte        $6,500     $21,000

———

To: Duncan Whyte
From: Lorraine Sable, Contest Jury
Date: June 11
Subject: Your idea

Dear Duncan,

You will have seen the results by now, and you may be wondering why the best number on the list did not win. I am afraid that the first rule left us no choice.

However, I showed your idea to the board, and they did not hesitate for a second. The sensors will be installed in all nine hotels this fall. Since you could not be given the prize, I asked for something else instead, and as of July 1, you will be our first energy manager. The pay is considerably better than ten percent of anything.

There is one thing I would like your opinion on. A guest in Leeds has complained that she stood in the dark for several seconds during our test. Could the lights be made to react faster? I would hate to break the second rule after being so strict about the first.

Congratulations,
Lorraine
=q
What will Ms. Boateng most likely receive?|$1,800|$18,000|A weekend at a hotel|$2,100|Cô thắng vì mức tiết kiệm hợp lệ cao nhất: 10% của 18.000. (Đối chiếu.)|Đọc: đối chiếu
Who will most likely spend a free weekend at a hotel?|Petra Zeman|Colm Fogarty|Imani Boateng|Duncan Whyte|Bỏ ý tưởng cảm biến vì vượt chi phí, hạng nhì là 7.000 đô: Petra Zeman. (Đối chiếu.)|Đọc: đối chiếu
Why could Mr. Whyte not win the contest?|His idea was too expensive to carry out|His idea had already been used|He handed in his idea too late|He is a member of the jury|Mức tối đa 2.000 đô, cảm biến tốn 6.500 đô. (Đối chiếu.)|Đọc: đối chiếu
What will change for Mr. Whyte in July?|He will have a new position|He will move to Leeds|He will receive ten percent of the savings|He will join the board|"you will be our first energy manager."|Đọc: diễn đạt lại
What is Ms. Sable worried about?|Guests may feel less comfortable|The sensors may use too much electricity|The board may change its mind|The test may have to be repeated|Điều hai: không làm khách kém thoải mái, mà có khách phải đứng trong bóng tối. (Đối chiếu.)|Đọc: đối chiếu
`);
}

/* ===================== NÓI VÀ VIẾT: mỗi chặng 5 bài Nói, 4 bài Viết ===================== */
{
const WHY=" Give reasons and examples to support your opinion.",N={};
const push=(ch,o)=>{N[o.type]=(N[o.type]||0)+1;TASKS.push({id:`${TYPES[o.type].sk.toLowerCase()}-${o.type}e${N[o.type]}`,kho:1,le:ch+1,...o});LE.push({id:`le${o.type}-${N[o.type]}`,ch,type:o.type,ti:o.scene?SCENES[o.scene].vi.replace(/^Tranh (\S)/,(_,c)=>c.toUpperCase()):o.title,u:[TASKS.at(-1).id]})};
const nv=(ch,x)=>{
  push(ch,{type:"read",title:x.read[0],text:x.read[1]});
  push(ch,{type:"pic",title:picT(x.pic[0]),scene:x.pic[0],model:[x.pic[1]]});
  push(ch,{type:"resp",title:x.resp[0],intro:x.resp[1],ask:x.resp[2],model:x.resp[3]});
  push(ch,{type:"info",title:x.info[0],info:x.info[1],intro:x.info[2],ask:x.info[3],model:x.info[4]});
  push(ch,{type:"op",title:x.op[0],ask:[x.op[1]+WHY],model:[x.op[2]]});
  x.sent.forEach(([s,w,m])=>push(ch,{type:"sent",title:picT(s),scene:s,words:w,ask:[`Viết MỘT câu tả tranh, dùng: ${w}`],model:[m]}));
  push(ch,{type:"mail",title:x.mail[0],info:x.mail[1],ask:[x.mail[2]],model:[x.mail[3]]});
  push(ch,{type:"essay",title:x.essay[0],ask:[x.essay[1]+WHY+" (at least 300 words)"],model:[x.essay[2]]});
};
nv(0,{
read:["Lời chào ở thư viện thị trấn","Welcome to the Cedar Lane Public Library. We are open every day except Monday. You can borrow books, movies, and music for three weeks. If you need help, please ask at the front desk. Children can listen to a story on Saturday mornings at ten. Please turn off your phone and enjoy your visit."],
pic:["checkout","This picture was taken in a supermarket. I can see two people. The cashier is wearing a green apron, and she is holding a carton of milk. The customer is wearing a blue sweater and has an open wallet. There are some apples, some bread, and a bottle on the counter. There is an empty basket on the floor. I think the customer is going to pay now."],
resp:["Nuôi thú cưng","Imagine that a pet store is doing a survey. You have agreed to take part in a telephone interview about pets.",
["Do you have a pet, and do your friends have pets?","Where do people in your area usually buy food for their pets?","Which pet is better for a busy person, a dog or a cat? Why?"],
["I don't have a pet, but my best friend has two cats.","They usually buy it at the supermarket. There's also a small pet store near the market.","I think a cat is better for a busy person. First, a cat can stay at home alone all day. A dog feels sad when it's alone. Second, you don't have to take a cat for a walk. My friend works until seven every day, and her cats are fine. They just sleep on the sofa."]],
info:["Ngày hội gia đình ở trường",`Willow Street School: Family Day
Saturday, May 16

10:00 A.M.   Welcome (school garden)
10:30 A.M.   Children's concert (music room)
11:30 A.M.   Football: parents and teachers
12:30 P.M.   Lunch ($4 for each person)
2:00 P.M.    Art show (Room 5)

Free parking behind the school`,"Hello, my daughter is a student at your school. I'd like to know more about Family Day. Can you help me?",
["What date is Family Day, and what time does it start?","I think that lunch is free. Is that right?","What can we do before lunch?"],
["It's on Saturday, May sixteenth, and it starts at ten o'clock in the morning.","No, I'm sorry. Lunch is four dollars for each person. But parking is free. You can park behind the school.","There are three things before lunch. At ten o'clock, there is a welcome in the school garden. At ten thirty, you can listen to the children's concert in the music room. Then, at eleven thirty, the parents play football with the teachers."]],
op:["Thích trời nóng hay trời lạnh","Do you prefer hot weather or cold weather?",
"I prefer cold weather, and I have two reasons. First, I can sleep better when it's cold. In summer, my room is very hot at night, and I often wake up. In winter, I use a big blanket, and I sleep very well. Second, I like winter clothes. For example, I have a nice red coat and a scarf from my grandmother. I also like to drink hot chocolate with my friends when it's cold outside. Of course, summer is good for swimming, but I can swim only one or two times a year. So I like cold weather more."],
sent:[["pool","woman / towel","The woman has a towel over her arm."],["roof","truck / house","There is a truck next to the house."]],
mail:["Rủ đi dã ngoại cuối tuần",`From: Jenny Moss
To: All new employees
Subject: Picnic on Sunday

Hi everybody,

On Sunday, we are having a picnic in Oak Park. All new employees are welcome, and you can bring your family, too. Please tell me if you can come and what food you would like to bring.

See you soon,
Jenny Moss`,"Respond to the e-mail as a new employee. In your e-mail, give TWO pieces of information and ask ONE question.",
`Dear Ms. Moss,

Thank you for your e-mail. I would love to come to the picnic on Sunday.

I will come with my husband and our son. He is five years old. I would like to bring a big fruit salad and some cookies for the children.

I have one question. What time does the picnic start?

See you on Sunday!

Best regards,
Mai Do`],
essay:["Trẻ em có nên nuôi thú cưng","Do you agree or disagree with the following statement? Every child should have a pet.",
`Many children ask their parents for a dog or a cat. Some parents say yes, and other parents say no. I agree that it is good for a child to have a pet. I have two main reasons.

First, a pet teaches a child to take care of someone. A pet needs food and water every day. It also needs a clean place to sleep. If a child forgets this, the animal is hungry. My cousin got a small dog when she was eight years old. Before that, she never helped at home. After she got the dog, she had to get up early every morning and take it for a walk. At first, she did not like it. After one month, she did it every day, and nobody had to tell her. Now she is a very careful person.

Second, a pet is a good friend. Some children do not have brothers or sisters, and they are often alone after school. When I was a child, my parents worked until six o'clock. I had a cat, and her name was Mimi. She always waited for me at the door. I told her about my day and did my homework next to her. Because of Mimi, I did not feel alone. A phone or a computer game cannot do the same thing.

Some people say that pets are expensive and make a lot of work. This is true. A family with a small apartment or very little time should not buy a big dog. However, there are also small pets, such as fish or birds. They do not need much space, and they do not cost much money.

In conclusion, I think that every child should have a pet, big or small. A pet helps a child to become a better person, and it is a good friend for many years. If I have children one day, I will let them have a cat.`]});
nv(1,{
read:["Quảng cáo tiệm giặt ủi","Do you spend your weekends washing, drying, and ironing? Let Bubble and Press do the work for you! We pick up your clothes in the morning, and we bring them back the same evening, clean and neatly folded. We take care of shirts, sheets, and even curtains. New customers get twenty percent off the first order. Call us today, and enjoy your Sunday again!"],
pic:["carwash","This picture was taken in front of a house. Two people are washing a green car. The man on the right is wearing a yellow shirt, and he's cleaning the front of the car with a sponge. The woman on the left is wearing boots and is spraying the back wheel with a hose. On the ground, there's a bucket full of foam, and a towel is hanging over the fence. The weather looks nice, so I think they're doing this together on the weekend."],
resp:["Thời tiết","Imagine that a television station is planning a new weather program. You have agreed to take part in a telephone interview about the weather.",
["How often do you check the weather, and where do you look?","What was the weather like last weekend, and what did you do?","Does the weather change the way you feel? Why or why not?"],
["I check it every morning on my phone before I get dressed.","It rained all day on Saturday, so I stayed at home and watched a movie with my sister. On Sunday, it was sunny, and we went to the market.","Yes, it does. When it's gray and rainy for many days, I feel tired, and I don't want to do anything. When the sun shines, I have more energy, and I usually walk to work. For example, last week was sunny, and I went running three times. In the rainy season, I almost never do that."]],
info:["Lịch tour đi thuyền",`Blue Heron Boat Tours: Summer Schedule

Tour              Days                 Time          Price
Harbor tour       Every day            11:00 A.M.    $15
Island lunch      Wed., Sat., Sun.     12:30 P.M.    $42 (meal included)
Bird watching     Tuesday, Friday      6:30 A.M.     $28
Sunset tour       Friday, Saturday     7:00 P.M.     $35

• Children under six: free on all tours
• Tours leave from Pier 4. Please arrive 15 minutes early.`,"Hi, I'm visiting your town next week with my husband and our four-year-old son. I'd like to ask about your boat tours.",
["Where do the boats leave from, and when should we get there?","I heard that the bird watching tour is on Saturday. Is that correct?","We're free only on Saturday. Which tours could we take on that day, and how much are they?"],
["All tours leave from Pier Four, and you should arrive fifteen minutes before your tour starts.","No, I'm afraid it isn't. The bird watching tour is on Tuesdays and Fridays at six thirty in the morning.","There are three tours on Saturday. The harbor tour is at eleven o'clock, and it costs fifteen dollars. The island lunch starts at twelve thirty. It's forty-two dollars, and the meal is included. Then there's the sunset tour at seven in the evening for thirty-five dollars. And there's good news: your son is only four, so he can come for free."]],
op:["Nghe nhạc hay cần yên lặng","Some people listen to music while they work or study. Others need silence. Which do you prefer?",
"I prefer to work in silence, and I'd like to give two reasons. First of all, I can't think about two things at the same time. When there is a song with words, I start to listen to the words, and then I forget what I'm doing. Last year, I listened to music while I was writing an important e-mail, and I wrote a line of the song in the e-mail! Luckily, my colleague saw it before I sent it. Second, I finish faster when it's quiet. If I study in the library for one hour, I learn more than I do in two hours at a café. However, when I clean the house, I love loud music. For work and study, though, silence is better for me."],
sent:[["greenhouse","carry / flowers","A man is carrying a wooden box full of flowers."],["checkout","hold / while","The cashier is holding some milk while the customer is waiting to pay."]],
mail:["Hàng xóm mới hỏi thăm khu phố",`From: Marco Bellini
To: Residents of Garden Court
Subject: Hello from apartment 12

Dear neighbors,

My name is Marco, and I moved into apartment 12 last weekend with my wife and our little dog. We don't know the area yet. Where do you like to eat or go shopping around here? And is there anything we should know about the building?

We look forward to meeting you!

Marco Bellini`,"Respond to the e-mail as a resident of Garden Court. In your e-mail, make TWO suggestions about the area and give ONE piece of information about the building.",
`Dear Marco,

Welcome to Garden Court! I live in apartment 9, just one floor below you.

There are many good places in this area. If you like fresh fruit and vegetables, you should go to the market on Bell Street. It is open every Tuesday and Saturday morning. For dinner, I recommend the small noodle restaurant next to the post office. It is cheap, and you can sit outside with your dog.

You should also know that the elevator is checked on the first Monday of every month. It does not work between nine and eleven, so please take the stairs at that time.

If you need anything, just knock on my door. My wife and I would be happy to have coffee with you.

Best regards,
Tuan Vo`],
essay:["Học sinh có nên đi làm thêm","Do you agree or disagree with the following statement? Students should have a part-time job while they are at university.",
`Many students have a part-time job. Some of them need the money, and others just want to try something new. In my opinion, it is a good idea for students to work a few hours a week while they are at university. There are two main reasons for this.

The first reason is that a part-time job teaches things that students cannot learn from books. At university, we learn about history or business, but we do not learn how to talk to an angry customer. When I was a student, I worked in a coffee shop on weekends. On my second day, I gave a woman the wrong drink three times. I was very embarrassed, but my manager showed me how to say sorry and solve the problem. After a few months, I was not afraid of talking to strangers anymore. This helped me a lot when I had my first job interview.

The second reason is that students learn the value of money. When parents pay for everything, it is easy to spend too much. One of my classmates bought new shoes every month until he started working in a supermarket. Then he understood that one pair of shoes was the same as fifteen hours of hard work. He stopped buying so many things, and he even saved enough money for a trip to the beach.

However, students should be careful. If they work too many hours, they will be tired in class, and their grades will go down. I think that ten or twelve hours a week is enough. During exams, they should ask their manager for some free days. After all, studying is still their most important job.

In conclusion, I agree that students should have a part-time job. It gives them useful experience, and it teaches them to be careful with money. If they find a good balance between work and study, they will be better prepared for their future.`]});
nv(2,{
read:["Lời chào trên du thuyền sông","Good afternoon, and welcome aboard the river ship Amelia. My name is Captain Hollis, and I'll be your host for the next five days. In a few minutes, we will leave the port of Regensburg and travel slowly toward Vienna. Before dinner, every passenger is required to attend a short safety demonstration on the upper deck. Life jackets are stored in your cabin, underneath the bed. Afterward, please join us for a welcome drink, live piano music, and, if the clouds disappear, a spectacular sunset."],
pic:["ferry","This picture was taken on the deck of a ferry. In the middle, a man wearing a hat is leaning on the railing and taking a photo of an island. Next to him, there's a woman with a red scarf who is pointing at a seagull. On the island, I can see a lighthouse. Somebody has left a backpack on the long bench, and a life ring is attached to the white wall. The two people seem to be on vacation, and I'd guess that they're about to arrive at the island."],
resp:["Sửa đồ hay mua đồ mới","Imagine that a magazine is writing an article about broken things. You have agreed to take part in a telephone interview about repairing things.",
["What was the last thing that you had repaired, and who repaired it?","If your phone stopped working today, would you repair it or buy a new one?","Some towns have a repair café, where volunteers help people to fix their things for free. Would you go to one? Why or why not?"],
["It was my bicycle. The chain broke in March, and my uncle repaired it for me in ten minutes.","I'd try to have it repaired first, because a new phone is expensive, and I'd lose a lot of photos.","Yes, I would definitely go. First of all, I hate throwing things away, but I don't know how to repair them myself. I have an old lamp that only needs a new cable, for example. If somebody showed me how to do it, I could do it alone the next time. Secondly, it sounds like a nice way to meet people from my neighborhood. I would bring a cake for the volunteers, of course."]],
info:["Lịch khai trương cửa hàng",`Tile & Timber, Eastgate store: Grand Opening
Friday, September 4

8:00 A.M.     Staff meeting (all employees)
8:45 A.M.     Ribbon cutting with the mayor
9:00 A.M.     Doors open: gift bags for the first 100 customers
11:00 A.M.    Workshop: How to Tile a Bathroom Wall (20 seats, registration required)
2:00 P.M.     Workshop: Build a Birdhouse (children aged 8 and over)
5:00 P.M.     Prize drawing: a $1,000 kitchen makeover
8:00 P.M.     Doors close

Workshops are led by Agnes Moreau.`,"Hi, this is Desmond Clay from the Eastgate Herald. I'm writing about the opening of your store, and I'd like to check a few facts.",
["What time do the doors open, and what do the first customers receive?","I was told that anybody can walk into the bathroom workshop. Is that right?","Could you tell me about everything that is planned for the afternoon and evening?"],
["The doors open at nine o'clock, and the first one hundred customers will each receive a gift bag.","Not exactly. There are only twenty seats in that workshop, so people have to register for it in advance. It starts at eleven o'clock.","Certainly. At two o'clock, there's a workshop in which children can build a birdhouse. It's for children aged eight and over, and Agnes Moreau will be leading it. After that, at five o'clock, we'll have a prize drawing, and the winner will get a kitchen makeover worth one thousand dollars. The store closes at eight in the evening."]],
op:["Góp ý riêng hay góp ý trước nhóm","Do you agree or disagree with the following statement? Managers should never criticize an employee in front of other people.",
"I agree with this statement for two reasons. The most important one is that people stop listening when they feel embarrassed. At my first job, my supervisor told me in the middle of a meeting that my report was full of mistakes. I remember that everybody was looking at me, but I honestly can't remember a single thing he said about the report. If he had told me in private, I could have asked questions and learned something. The second reason is that public criticism affects the whole team. After that meeting, my colleagues became afraid of showing their work, and small problems were hidden until they became big ones. Praise is different. It's great to thank somebody in front of the team. But when it comes to criticism, a quiet conversation behind a closed door works much better."],
sent:[["ferry","take / while","The man is taking a photo while the woman is pointing at a bird."],["roof","climb / because","A worker is climbing the ladder because he has to bring more tiles to the roof."]],
mail:["Không nhận được bếp đúng hẹn",`From: Kerstin Vogt, Vogt Kitchens
To: Huy Pham
Subject: Delivery on October 14

Dear Mr. Pham,

Your new kitchen is ready, and our team would like to install it on Wednesday, October 14, starting at 7 A.M. The work will take two full days. Before we arrive, the room should be completely empty. Please let me know if this date suits you and whether there is anything we should be aware of.

Kind regards,
Kerstin Vogt`,"Respond to the e-mail as Mr. Pham. In your e-mail, explain ONE problem with the date, suggest ONE other date, and ask ONE question.",
`Dear Ms. Vogt,

Thank you for your message. I am delighted to hear that the kitchen is ready earlier than expected.

Unfortunately, October 14 is not possible for us. The painter is coming on that day, and the walls will need at least two days to dry. If your team worked in the same room, the new cabinets might be damaged. Would it be possible to start on Monday, October 19, instead? I have the whole week off, so I could be at home from early in the morning.

I also have a question. Our old refrigerator is extremely heavy, and I am not sure that I can move it by myself. Could your team help me to carry it down to the first floor? I would be happy to pay a little extra for this.

I look forward to hearing from you.

Best regards,
Huy Pham`],
essay:["Đi làm thuê hay tự mở công ty","Some people prefer to be employed by a company. Others would rather own a small business. Which do you prefer?",
`When I ask my friends about their dreams, at least half of them want to open a café. Owning a business sounds wonderful, because you can make your own decisions and nobody tells you what to do. Nevertheless, I would prefer to be employed by a company, mainly because it gives me security and allows me to concentrate on what I do best.

To begin with, an employee has a much lower risk. If a company has a bad month, the employees still receive their salaries. The owner of a small business, on the other hand, may earn nothing at all. My aunt opened a flower shop three years ago. In the first winter, a water pipe broke, and the shop had to be closed for five weeks. She had to use all of her savings to pay the rent. She loves her shop, but she told me that she did not sleep well for an entire year. I admire her courage, but I know that I could not live like that.

Furthermore, people who own a business spend a surprising amount of time on things that have nothing to do with their real interests. My aunt became a florist because she loves flowers. In fact, she spends most of her evenings writing invoices, comparing insurance, and answering e-mails. In a company, there are different departments for these tasks. I work as a designer, and I can spend almost the whole day designing. If my computer breaks, I simply call somebody.

It is true that owners have more freedom, and a successful business can make them rich. However, only a small number of new businesses become really successful, and many of them close within a few years. Moreover, a good company also gives its employees some freedom, such as flexible hours or interesting projects.

In conclusion, I believe that being employed is the better choice for me. I value a regular income, and I would rather become very good at one thing than do ten things at the same time. I will leave the cafés to my friends, and I will be their best customer.`]});
nv(3,{
read:["Mở màn triển lãm người máy","Ladies and gentlemen, distinguished guests, welcome to the opening of Hands of Steel, an exhibition that traces four centuries of robotics. You will encounter a mechanical duck built in the eighteenth century, an enormous arm that once assembled automobiles, and a surprisingly affectionate household companion. Curator Genevieve Marchetti has deliberately arranged the machines not chronologically, but according to the emotions they arouse: curiosity, admiration, and unease. Photography is permitted throughout; however, we respectfully request that you refrain from shaking hands with the exhibits."],
pic:["greenhouse","This picture was taken inside a greenhouse, probably at a garden center. A woman wearing an apron is watering rows of young plants, which are lined up on a long table. On the other side of the table, a man with a beard is carrying a wooden box full of flowers, and he seems to be bringing them to be sold. Two flower baskets are hanging from the ceiling. On the far left, there's a wheelbarrow filled with soil, and some empty pots have been stacked underneath the table. Judging by all the young plants, I'd say it's early spring, which must be their busiest season."],
resp:["Làm việc với đồng nghiệp nước ngoài","Imagine that a business school is doing research on international teams. You have agreed to take part in a telephone interview about working with people from other countries.",
["Have you ever worked or studied with people from another country, and what was it like?","What is the most common cause of misunderstandings in an international team?","If your company offered to send you abroad for two years, would you accept? Why or why not?"],
["Yes, I have. I spent six months on a project with two engineers from Finland. They hardly spoke in meetings, but when they did, it was always worth hearing.","In my experience, it's not grammar but politeness. In some countries, \"That's an interesting idea\" means no, and people from other places take it as a yes.","I'd accept without thinking twice. Living abroad is quite different from visiting a place as a tourist, because you have to deal with everyday problems, such as renting an apartment or calling a plumber. I'm sure that it would make me more independent and improve my English enormously. Admittedly, I'd miss my family, and two years is a long time. But if I turned the offer down, I'd probably spend the rest of my career wondering what it would've been like."]],
info:["Lịch kiểm tra nhà máy có thay đổi",`Halvorsen Dairy: Safety Inspection
Tuesday, November 10
Inspector: Ms. Beatrix Lang

8:30 A.M.     Arrival, safety clothing (gate 2)
9:00 A.M.     Milk collection area, with Joel Hart
10:30 A.M.    Cheese production (canceled: machines being replaced)
              NEW: Document check, Room 14, with Sunita Rao
12:00 P.M.    Lunch, staff cafeteria
1:00 P.M.     Cold storage, with Joel Hart (maximum 30 minutes, -20°C)
2:30 P.M.     Interviews with three employees (names chosen by the inspector)
4:00 P.M.     Final meeting, Director's office

Cheese production will be inspected on November 24.`,"Hello, this is Beatrix Lang. I'll be inspecting your dairy on Tuesday, but I'm traveling and can't open the schedule. Could you answer a few questions?",
["Where should I go when I arrive, and what happens first?","I'm particularly interested in the cheese production. I'll be seeing that at ten thirty, won't I?","What exactly have you planned for me after lunch, and is there anything that I should prepare for?"],
["Please come to gate two at eight thirty. We'll give you your safety clothing there, and at nine o'clock, Joel Hart will show you the milk collection area.","I'm afraid that has changed. The machines are being replaced, so the cheese production will be inspected on November twenty-fourth instead. At ten thirty, you'll be checking documents with Sunita Rao in Room Fourteen.","At one o'clock, Joel Hart will take you to the cold storage area. Please bring something warm to wear, because it's minus twenty degrees in there, and nobody may stay longer than thirty minutes. At two thirty, you'll interview three employees. You choose the names yourself, so you might want to do that in advance. Finally, at four o'clock, there's a closing meeting in the director's office."]],
op:["Khách hay phàn nàn có ích cho công ty","Do you agree or disagree with the following statement? A customer who complains is more valuable to a company than a customer who is satisfied.",
"I largely agree with this statement, although it sounds strange at first. My main reason is that complaints contain information that a company can't get anywhere else. Satisfied customers rarely explain why they're satisfied, whereas an angry one will tell you exactly what went wrong and at what time. When I worked at a small hotel, a guest once wrote us three pages about the noise from our kitchen. We were annoyed, but we moved the dishwasher, and our ratings went up within a month. It's also worth remembering that most unhappy customers never say a word. They simply don't come back. Somebody who takes the time to complain is actually giving the company a second chance. Naturally, there are people who complain only to get something for free, and no business could survive without satisfied customers. But if I had to choose which of the two to listen to, I'd pick the one who's upset."],
sent:[["carwash","until / spray","The woman will keep spraying the wheel until all of the dirt has been washed off."],["pool","in case / lifeguard","The lifeguard is holding a whistle in case somebody breaks the rules."]],
mail:["Xin tài trợ cho giải chạy từ thiện",`From: Rafael Ortega, Run for the River
To: Local companies
Subject: Can we count on you?

Dear friends,

On May 9, more than 2,000 people will run along the river to raise money for clean water. For the first time, we are looking for local companies that would like to support us. A gift of $500 or more puts your logo on every runner's shirt.

Would your company consider taking part? We are open to other forms of support as well.

Gratefully,
Rafael Ortega`,"Respond to the e-mail as the manager of a local company. In your e-mail, explain why you cannot give money, offer ONE other form of support, and make ONE request.",
`Dear Mr. Ortega,

Thank you for thinking of us. Several of my employees took part in the run last year, and they still talk about the last kilometer with a mixture of pride and horror.

Much as I would like to support you with a donation, I am afraid that our budget for this year was already spent when our storage building was flooded in January. Promising you money now would not be honest.

However, we do have something that runners need. As you may know, we produce fruit juice, and we could supply 2,500 small bottles free of charge. We would deliver them on the evening before the run, and six of us would be glad to hand them out at the finish line.

In return, I have just one request. Since your aim is to protect the river, I would hate to see our bottles floating in it the next morning. Could you make sure that there are plenty of recycling bins along the final part of the route? If you cannot obtain enough of them, please let me know by the middle of April, and I will ask our waste company for help.

I look forward to working with you.

Yours sincerely,
Quang Dinh
Orchard Lane Juices`],
essay:["Có nên công khai lương trong công ty","Do you agree or disagree with the following statement? Companies should let all employees know how much everyone in the company earns.",
`In most companies, salaries are the one subject that nobody mentions. People will happily discuss their health, their marriages, and even their dreams, yet they fall silent as soon as money comes up. I believe that this silence does more harm than good, and that companies should be open about what everyone earns.

The strongest argument for openness is fairness. As long as salaries are secret, differences that cannot be justified may continue for years without being noticed. A former colleague of mine found out by accident that a man who had been hired after her, for the same position, was earning almost a fifth more. There was no bad intention behind it; he had simply asked for more in his interview. Had the figures been public, the company would have been forced to explain the difference or to correct it. Instead, she resigned, and it took them seven months to replace her.

Openness also puts an end to rumors. When people do not know the facts, they tend to imagine something worse. Studies of workplaces have repeatedly found that employees overestimate what their managers earn and underestimate what their colleagues bring home. A clear table, together with an explanation of how each salary is calculated, would replace gossip with information. It might even motivate people, since they could see exactly which skills lead to a higher income.

Those who oppose the idea usually point out that salaries are private and that publishing them could cause jealousy. I take this concern seriously. No one enjoys being compared with others, and a list without any explanation would certainly create tension. It would therefore be wise to begin with salary ranges for each position rather than with individual names. Still, jealousy is rarely caused by the numbers themselves. It is caused by the feeling that the numbers make no sense.

In conclusion, I am convinced that companies should be open about salaries, provided that they also explain them. A company that is afraid of showing its figures should perhaps ask itself why. If the system is fair, there is nothing to hide, and if it is not, everyone deserves to know.`]});
}
