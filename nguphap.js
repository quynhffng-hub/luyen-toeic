/* ---------- Ngữ pháp mức 700+: bài giảng, câu trắc nghiệm Part 5 và câu sửa lỗi. Đều tự soạn, trong mỗi bài xếp từ dễ đến khó.
   Chỉ thêm vào cuối mỗi danh sách để giữ mã câu ---------- */
const LESSONS_UP={
"Mệnh đề phân từ":["Rút gọn câu bằng V-ing hoặc V3. Hỏi: danh từ đứng cạnh tự làm việc đó hay bị tác động?",["Tự làm → V-ing: the man <b>sitting</b> by the door (người đang ngồi cạnh cửa)","Bị tác động → V3: the books <b>displayed</b> here (sách được bày ở đây)","Đầu câu: <b>Located</b> near the airport, the hotel is ... Chủ ngữ sau dấu phẩy chính là thứ được nói tới","Việc xong trước: <b>Having finished</b> the report, he went home","Hay gặp: when <b>operating</b>, as <b>stated</b>, unless otherwise <b>noted</b>","Bẫy: câu đã có động từ chính thì chỗ trống không thể là is, was hay động từ chia thì"]],
"Câu giả định":["Sau các từ yêu cầu, đề nghị, động từ trong mệnh đề that để nguyên mẫu, dù chủ ngữ là he hay she.",["suggest, recommend, insist, demand, ask, require, propose + that + S + <b>V nguyên mẫu</b>","It is important / essential / necessary that he <b>be</b> on time","Bị động: that the boxes <b>be labeled</b>. Phủ định: that it <b>not be held</b>","I wish I <b>had</b> more time (trái với hiện tại nên lùi về quá khứ)","as if he <b>were</b> the owner; It is time we <b>left</b>","Bẫy: thấy he, she, it rồi vội chọn động từ thêm -s"]],
"Đảo ngữ":["Từ phủ định hoặc Only đứng đầu câu thì trợ động từ nhảy lên trước chủ ngữ, giống câu hỏi.",["Never, Rarely, Seldom, Little, Hardly, Under no circumstances + <b>trợ động từ + S</b> + V","Only when / Only after + mệnh đề, rồi mới đảo ở vế sau: Only when it rained <b>did we leave</b>","No sooner <b>had she</b> sat down <b>than</b> ...; Hardly <b>had he</b> begun <b>when</b> ...","Bỏ if: <b>Should you</b> need help; <b>Were the rent</b> lower; <b>Had I</b> known","So + tính từ: <b>So popular was</b> the show that ...; đồng ý: <b>so is</b> the tablet","Thư từ: <b>Enclosed are</b> two tickets (kèm theo thư là hai vé)"]],
"Mệnh đề danh từ":["Cả một mệnh đề đóng vai chủ ngữ hoặc tân ngữ. Xem mệnh đề phía sau đã đủ ý chưa.",["Đủ ý → <b>that</b>: The report shows <b>that</b> sales have doubled","Thiếu chủ ngữ hoặc tân ngữ → <b>what</b>: <b>What</b> she wants is a refund","Có hay không → <b>whether</b>. Đầu câu và sau giới từ dùng whether, không dùng if","Câu hỏi nằm trong câu khác thì không đảo: Tell me where the station <b>is</b>","whoever + động từ = bất cứ ai làm việc đó: <b>whoever</b> comes first","Bẫy: the fact <b>that</b>, không phải the fact what"]],
"Thể sai khiến":["Nhờ, bắt hoặc để ai làm gì. Nhìn động từ đứng trước, rồi hỏi đó là người làm hay vật được làm.",["make / have / let + người + <b>V nguyên mẫu</b>: made me <b>write</b>","get / allow / enable / want + người + <b>to V</b>: got him <b>to help</b>","have / get + vật + <b>V3</b>: have my car <b>repaired</b> (thuê sửa xe)","help + người + V hoặc to V đều được","keep / prevent / stop + người + <b>from V-ing</b>","Bẫy: let me <b>know</b>, không có to"]],
"Cấu trúc song song":["Các phần nối bằng and, or, but phải cùng dạng với nhau.",["Cùng loại từ: friendly, patient, and <b>reliable</b>","Cùng dạng động từ: hiking, swimming, and <b>taking</b> photographs","both ... <b>and</b>; either ... <b>or</b>; neither ... <b>nor</b>; not only ... <b>but also</b>","So sánh cũng vậy: cheaper <b>to repair</b> than <b>to replace</b>","Mẹo: nhìn từ đứng ngay trước dấu phẩy hoặc and để biết dạng cần chọn"]]
};
`
Mệnh đề phân từ|The woman ------- next to the window is our new designer.|sitting|sits|is sitting|sit|Câu đã có động từ chính "is". Người tự ngồi nên dùng V-ing.
Mệnh đề phân từ|All the books ------- on this table are half price.|displayed|displaying|display|are displayed|Sách được bày nên dùng V3. Câu đã có động từ chính "are".
Mệnh đề phân từ|Passengers ------- to Osaka should go to gate 14.|traveling|traveled|travel|are traveling|Rút gọn từ "who are traveling": hành khách tự đi nên dùng V-ing.
Mệnh đề phân từ|When ------- the machine, always wear safety gloves.|operating|operated|operate|operation|when + V-ing = khi đang làm gì, chủ ngữ là "bạn" được hiểu ngầm.
Mệnh đề phân từ|------- near the airport, the hotel is popular with business travelers.|Located|Locating|Locate|Location|Khách sạn nằm ở đâu: be located, rút gọn còn Located.
Mệnh đề phân từ|------- the report, Mr. Alden went home for the day.|Having finished|Finished|Finish|To be finished|Làm xong báo cáo trước rồi mới về: Having + V3.
Mệnh đề phân từ|The company sent a letter ------- customers about the new fees.|informing|informed|informs|has informed|Lá thư báo cho khách: chủ động nên dùng V-ing, có tân ngữ "customers" theo sau.
Mệnh đề phân từ|As ------- in the contract, payment is due within thirty days.|stated|stating|state|states|as stated in = như đã nêu trong.
Mệnh đề phân từ|------- from the top of the tower, the harbor looks like a painting.|Seen|Seeing|Having seen|To see|Chủ ngữ sau dấu phẩy là "the harbor". Bến cảng được nhìn nên dùng V3.
Mệnh đề phân từ|The bridge was closed, ------- hundreds of commuters without a way home.|leaving|left|leaves|to be left|Kết quả của cả câu trước, chủ động: dấu phẩy + V-ing.
Mệnh đề phân từ|Not ------- how to reach the client, the intern asked a colleague for help.|knowing|known|knew|knows|Phủ định của mệnh đề phân từ: Not + V-ing.
Mệnh đề phân từ|Unless otherwise -------, all prices include tax.|noted|noting|notes|note|unless otherwise noted = trừ khi có ghi chú khác.
Câu giả định|The doctor recommended that Mr. Ito ------- more water.|drink|drinks|drinking|to drink|recommend that + S + động từ nguyên mẫu, không thêm -s.
Câu giả định|I wish I ------- more time to learn the piano.|had|have|will have|having|Ước điều trái với hiện tại: wish + quá khứ đơn.
Câu giả định|We suggested that she ------- the apartment before signing anything.|see|sees|seeing|to see|suggest that + S + động từ nguyên mẫu.
Câu giả định|It is important that every visitor ------- a badge at all times.|wear|wearing|to wear|wore|It is important that + S + động từ nguyên mẫu.
Câu giả định|The board demanded that the director ------- immediately.|resign|resigns|resigning|resignation|demand that + S + động từ nguyên mẫu.
Câu giả định|The safety rules require that all boxes ------- before they are stacked.|be labeled|are labeling|label|to be labeled|Thùng được dán nhãn: require that + S + be + V3.
Câu giả định|It is essential that the medicine ------- in a cool place.|be kept|keep|keeping|to keep|Thuốc được cất giữ: essential that + S + be + V3.
Câu giả định|He talks as if he ------- the owner of the building, but he only rents a room.|were|be|will be|being|as if + were: điều không có thật ở hiện tại.
Câu giả định|The client asked that the logo ------- a little larger.|be made|makes|making|to be made|ask that + S + be + V3, vì logo được làm to ra.
Câu giả định|It is time the city ------- this old bus station.|replaced|replacing|will replace|has replaced|It is time + S + quá khứ đơn: đã đến lúc phải làm.
Câu giả định|Ms. Quade insisted that her name ------- from the list.|be removed|removes|removing|to remove|Tên được xóa: insist that + S + be + V3.
Câu giả định|The committee proposed that the vote ------- until all members were present.|not be held|is not holding|not holding|does not hold|Phủ định của giả định: not đứng trước động từ nguyên mẫu, không dùng does.
Đảo ngữ|Never ------- such a beautiful sunset.|have I seen|I have seen|I saw|seen I have|"Never" đứng đầu câu: trợ động từ "have" lên trước chủ ngữ.
Đảo ngữ|The new phone is light, and ------- the tablet.|so is|so does|so has|so it is|Cũng vậy: so + is + S, vì vế trước dùng "is".
Đảo ngữ|------- your flight be delayed, the hotel will keep your room.|Should|Would|Does|Will|Bỏ if: Should + S + động từ nguyên mẫu = nếu lỡ.
Đảo ngữ|------- I known about the party, I would have baked a cake.|Had|Have|If|Should|Điều kiện loại 3 bỏ if: Had + S + V3.
Đảo ngữ|Only when the lights went out ------- how quiet the street was.|did we notice|we noticed|we did notice|noticed we|Only when + mệnh đề, rồi đảo ở vế chính: did + S + V.
Đảo ngữ|------- the rent a little lower, we would take the apartment today.|Were|Was|If|Had|Điều kiện loại 2 bỏ if: Were + S.
Đảo ngữ|Under no circumstances ------- this door unlocked.|should you leave|you should leave|you leave|leaving you|"Under no circumstances" (dù thế nào cũng không) đứng đầu: đảo should.
Đảo ngữ|No sooner ------- the door than the phone rang.|had she closed|she had closed|she closed|has she closed|No sooner + had + S + V3 + than = vừa mới ... thì.
Đảo ngữ|------- with this letter are two tickets for the opening night.|Enclosed|Enclosing|Enclose|Enclosure|Đảo ngữ hay gặp trong thư: Enclosed are ... = kèm theo đây là.
Đảo ngữ|Hardly ------- his speech when the microphone stopped working.|had he begun|he had begun|he began|has he begun|Hardly + had + S + V3 + when = vừa mới ... thì.
Đảo ngữ|Little ------- that the old lamp was worth a fortune.|did they know|they knew|they did know|known they|"Little" mang nghĩa phủ định: họ đâu có biết.
Đảo ngữ|So popular ------- that the tickets sold out in an hour.|was the show|the show was|did the show|the show did|So + tính từ đứng đầu câu: be lên trước chủ ngữ.
Mệnh đề danh từ|I don't know ------- the store closes on Sundays.|when|what|who|which|Hỏi giờ đóng cửa: when. Mệnh đề sau đã đủ ý nên không dùng what.
Mệnh đề danh từ|Please tell me ------- you prefer tea or coffee.|whether|that|what|although|Có "or" nên dùng whether = là cái này hay cái kia.
Mệnh đề danh từ|The report shows ------- sales have doubled since June.|that|what|which|whose|Mệnh đề sau đã đủ chủ ngữ và động từ: that.
Mệnh đề danh từ|------- the customer wants is a full refund.|What|That|Whether|Which|"wants" thiếu tân ngữ nên dùng What = điều mà.
Mệnh đề danh từ|Could you tell me -------?|where the elevator is|where is the elevator|where does the elevator|the elevator is where|Câu hỏi nằm trong câu khác thì không đảo.
Mệnh đề danh từ|We have not decided ------- will lead the new team.|who|whom|whose|when|Thiếu chủ ngữ chỉ người cho "will lead": who.
Mệnh đề danh từ|Nobody could explain ------- the alarm went off at midnight.|why|what|which|who|Mệnh đề sau đã đủ ý, hỏi lý do: why.
Mệnh đề danh từ|The fact ------- the museum is free surprised many tourists.|that|what|whether|who|the fact that + mệnh đề đủ ý = việc mà.
Mệnh đề danh từ|------- the train will arrive on time depends on the weather.|Whether|If|What|Which|Làm chủ ngữ ở đầu câu: Whether, không dùng If.
Mệnh đề danh từ|The guide explained ------- the old mill used to work.|how|what|which|whom|Giải thích cách hoạt động: how.
Mệnh đề danh từ|The prize will go to ------- answers the most questions.|whoever|whomever|whatever|however|Cần chủ ngữ cho "answers": whoever = bất cứ ai. Có "to" đứng trước cũng không đổi thành whomever.
Mệnh đề danh từ|There is some doubt as to ------- the painting is genuine.|whether|that|if|what|Sau giới từ "to" dùng whether, không dùng if hay that.
Thể sai khiến|Please let me ------- if you need any help.|know|to know|knowing|known|let + người + động từ nguyên mẫu.
Thể sai khiến|My boss made me ------- the letter again.|write|to write|writing|written|make + người + động từ nguyên mẫu, không có to.
Thể sai khiến|I need to have my car ------- before the trip.|repaired|repair|repairing|to repair|have + vật + V3: xe được người khác sửa.
Thể sai khiến|The hotel allows guests ------- their bags in the lobby.|to leave|leave|leaving|left|allow + người + to V.
Thể sai khiến|Would you help me ------- these chairs to the garden?|carry|carrying|carried|carries|help + người + V nguyên mẫu (hoặc to V).
Thể sai khiến|We got the neighbors ------- us with the heavy sofa.|to help|help|helped|helps|get + người + to V = nhờ được ai làm gì.
Thể sai khiến|Mr. Doyle is getting his kitchen ------- next month.|painted|paint|to paint|paints|get + vật + V3: bếp được thợ sơn.
Thể sai khiến|The new software enables the team ------- files more quickly.|to share|share|sharing|shared|enable + người + to V = giúp ai làm được gì.
Thể sai khiến|Ms. Rahim had her assistant ------- the flight.|book|to book|books|to be booked|have + người + động từ nguyên mẫu = nhờ ai làm gì.
Thể sai khiến|The loud music kept the baby from ------- asleep.|falling|fall|to fall|fallen|keep + người + from + V-ing = khiến ai không làm được gì.
Thể sai khiến|The report was so unclear that the editor had it ------- twice.|rewritten|rewrite|rewriting|to rewrite|"it" là bản báo cáo, được viết lại: have + vật + V3.
Thể sai khiến|The new rule makes it easier for tenants ------- a broken heater.|to report|report|reporting|reported|make it + tính từ + for + người + to V.
Cấu trúc song song|The new clerk is friendly, patient, and -------.|reliable|reliably|rely|reliability|Cùng dạng với friendly, patient: tính từ.
Cấu trúc song song|Both the chef ------- the waiter have worked here for years.|and|or|but|nor|both ... and.
Cấu trúc song song|You can either call us ------- send an e-mail.|or|nor|and|but|either ... or.
Cấu trúc song song|She enjoys hiking, swimming, and ------- photographs of birds.|taking|takes|to take|took|Cùng dạng với hiking, swimming: V-ing.
Cấu trúc song song|The speaker talked quickly but -------.|clearly|clear|clearer|clarity|Cùng dạng với quickly: trạng từ.
Cấu trúc song song|Neither the stairs ------- the elevator leads to the roof.|nor|or|and|but|neither ... nor.
Cấu trúc song song|The job involves answering phones, greeting guests, and ------- appointments.|scheduling|schedule|schedules|scheduled|Cùng dạng với answering, greeting: V-ing sau "involves".
Cấu trúc song song|The tour was not only informative ------- also great fun.|but|and|or|so|not only ... but also.
Cấu trúc song song|The coach told us to arrive early, to dress warmly, and ------- our own lunch.|to bring|bringing|brought|brings|Cùng dạng với to arrive, to dress: to V.
Cấu trúc song song|The camera is praised for its speed, its low price, and its ------- of use.|ease|easy|easily|easier|Cùng dạng với speed, price: danh từ. ease of use = sự dễ dùng.
Cấu trúc song song|It is cheaper to repair the roof now than ------- it next year.|to replace|replaced|replacement|replaces|Hai vế so sánh cùng dạng: to repair ... than to replace.
Cấu trúc song song|The award recognizes not the size of a company but the ------- of its ideas.|quality|qualify|qualified|qualitative|not A but B: cùng dạng với "the size of", cần danh từ.
`.trim().split("\n").forEach((l,i)=>{const a=l.split("|"),u={id:`g5-${i+1}`,part:5,kho:1,qs:[{q:a[1],o:a.slice(2,6),e:a[6],tag:a[0]}]};UNITS.push(u);prep(u)});

// Sửa câu sai, nối tiếp sau FIXES: câu sai|câu đúng (nhiều cách viết cách nhau bằng " / ")|giải thích
const FIXES_UP=`
@Mệnh đề phân từ
The man stand near the door is my uncle.|The man standing near the door is my uncle. / The man who is standing near the door is my uncle. / The man who stands near the door is my uncle.|Câu đã có "is" nên "stand" phải rút gọn thành standing.
The cake making by my sister was delicious.|The cake made by my sister was delicious. / The cake that was made by my sister was delicious. / The cake which was made by my sister was delicious.|Bánh được làm nên dùng V3: made.
When cross the street, look both ways.|When crossing the street, look both ways. / When you cross the street, look both ways.|when + V-ing, hoặc when + chủ ngữ + động từ.
Opened the window, she saw the snow.|Opening the window, she saw the snow. / Having opened the window, she saw the snow. / When she opened the window, she saw the snow.|Cô ấy tự mở cửa sổ: chủ động nên dùng V-ing.
Having ate lunch, we went for a walk.|Having eaten lunch, we went for a walk.|Having + V3: eat, ate, eaten.
Writing in simple English, the book is easy to read.|Written in simple English, the book is easy to read.|Quyển sách được viết nên dùng Written.
@Câu giả định
I wish I can speak Japanese.|I wish I could speak Japanese.|wish + quá khứ: can đổi thành could.
I wish I know the answer.|I wish I knew the answer.|Ước điều trái với hiện tại: wish + quá khứ đơn.
I suggest that he goes home early.|I suggest that he go home early. / I suggest that he should go home early. / I suggest he go home early.|suggest that + S + động từ nguyên mẫu.
It is necessary that he comes on time.|It is necessary that he come on time. / It is necessary that he should come on time. / It is necessary for him to come on time.|It is necessary that + S + động từ nguyên mẫu.
They asked that we are quiet.|They asked that we be quiet. / They asked that we should be quiet. / They asked us to be quiet.|ask that + S + be.
It is time we go home.|It is time we went home. / It is time to go home. / It is time for us to go home.|It is time + S + quá khứ đơn.
@Đảo ngữ
Never I have eaten such good soup.|Never have I eaten such good soup. / I have never eaten such good soup.|Never đứng đầu câu: have lên trước chủ ngữ.
I like tea, and so my brother does.|I like tea, and so does my brother. / I like tea, and my brother does too. / I like tea, and my brother does, too.|so + trợ động từ + chủ ngữ.
Only then I understood the joke.|Only then did I understand the joke.|Only then đứng đầu: did + S + động từ nguyên mẫu.
Rarely he goes to bed before midnight.|Rarely does he go to bed before midnight. / He rarely goes to bed before midnight.|Rarely đứng đầu: does + S + động từ nguyên mẫu.
Not only she sings, but she also dances.|Not only does she sing, but she also dances. / She not only sings but also dances.|Not only đứng đầu: does + S + động từ nguyên mẫu, vế sau giữ nguyên.
If had I known, I would have called you.|Had I known, I would have called you. / If I had known, I would have called you.|Đã đảo ngữ thì bỏ if, còn giữ if thì không đảo.
@Mệnh đề danh từ
I don't know where is the station.|I don't know where the station is.|Câu hỏi nằm trong câu khác thì không đảo.
Tell me why are you sad.|Tell me why you are sad.|Câu hỏi nằm trong câu khác thì không đảo.
Do you know who is that man?|Do you know who that man is?|Phần sau "who" trở về thứ tự câu kể.
Can you tell me what time does the shop open?|Can you tell me what time the shop opens?|Bỏ does, động từ chia lại theo "the shop": opens.
That she said was true.|What she said was true.|"said" thiếu tân ngữ nên dùng What = điều mà.
I wonder that he will come.|I wonder if he will come. / I wonder whether he will come.|wonder = tự hỏi có hay không: if hoặc whether.
@Thể sai khiến
Let me to help you.|Let me help you.|let + người + động từ nguyên mẫu, không có to.
The rain made us to cancel the picnic.|The rain made us cancel the picnic.|make + người + động từ nguyên mẫu, không có to.
I want that you call me.|I want you to call me.|want + người + to V, không dùng that.
I had my hair cutted yesterday.|I had my hair cut yesterday.|cut có V3 vẫn là cut.
She got her husband cook dinner.|She got her husband to cook dinner. / She had her husband cook dinner.|get + người + to V.
He will have his phone repair tomorrow.|He will have his phone repaired tomorrow. / He will get his phone repaired tomorrow.|have + vật + V3: điện thoại được sửa.
@Cấu trúc song song
Neither my father or my mother drives.|Neither my father nor my mother drives.|neither ... nor.
You can either stay and leave.|You can either stay or leave.|either ... or.
She is both smart and kindness.|She is both smart and kind.|Cùng dạng với smart: tính từ kind.
He speaks slowly and clear.|He speaks slowly and clearly.|Cùng dạng với slowly: trạng từ clearly.
He likes swimming, cooking, and to read.|He likes swimming, cooking, and reading. / He likes to swim, to cook, and to read. / He likes to swim, cook, and read.|Ba việc phải cùng dạng.
I want to eat, to drink, and sleeping.|I want to eat, to drink, and to sleep. / I want to eat, drink, and sleep.|Ba việc phải cùng dạng to V.`;
