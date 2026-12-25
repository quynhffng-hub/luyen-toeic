/* ---------- Kho bài tập: Part 3, 4, 7 mức khó, dài hơn, sát độ dài đề thật. Đều tự viết.
   text ở Part 3, 4 là bảng đi kèm ("Look at the graphic"). Đáp án đúng luôn viết đầu tiên. Chỉ thêm vào cuối để giữ id ---------- */
{
const N={3:0,4:0,7:0},push=(part,tag)=>t=>{const u={part,title:t.title,kho:1,hard:1,id:`h${part}-${++N[part]}`,...(t.script?{script:t.script}:{}),...(t.text?{text:t.text}:{}),qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:tag||"Đọc: "+q[3]}))};UNITS.push(u);prep(u)};
[
{title:"Dời lịch bảo trì hệ thống",script:[
["Colin","Nadia, do you have a minute? I've just seen your notice about the server maintenance. You've scheduled it for Thursday night."],
["Nadia","That's right. We'll start at eight in the evening, and everything should be running again by midnight. Hardly anyone works that late."],
["Colin","Normally, I'd agree. But the design team is sending the final drawings to our client in Singapore on Friday morning, and they'll probably be working late the night before."],
["Nadia","Oh, nobody mentioned that to me. If they lose access to the shared files, they'll miss the deadline."],
["Colin","Exactly. Would it be possible to do it on Saturday instead?"],
["Nadia","I'd have to check whether the outside technician is free on weekends. He charges more, but it's better than upsetting a client. Let me call him now, and then I'll send everyone a corrected notice."]],
qs:[["What is the conversation mainly about?",["The timing of some technical work","The design of a client's office","A complaint about a technician","A business trip to Singapore"],"Hai người bàn chuyện dời lịch bảo trì máy chủ."],
["What does Colin say about the design team?",["They will be busy on Thursday evening","They have asked for faster new computers","They sent the wrong drawings","They will travel on Friday"],"\"They'll probably be working late the night before\", tức là tối thứ Năm."],
["What will Nadia most likely do next?",["Contact a technician","Apologize to a client","Open some shared files","Cancel her weekend plans"],"\"Let me call him now\": gọi thợ kỹ thuật trước, rồi mới gửi thông báo."]]},
{title:"Giá dầu ô liu tăng",script:[
["Supplier","Hello, Ms. Ferrara. It's Dominic from Valley Foods. I'm calling because the price of olive oil is going up by fifteen percent next month."],
["Owner","Fifteen percent? That's a lot. My restaurant goes through forty bottles a week."],
["Supplier","I know, and I'm sorry. The harvest was poor this year, so every supplier is in the same position. But since you've been with us for nine years, I wanted to tell you before the change takes effect."],
["Owner","I appreciate that. So if I ordered a larger amount today, would I still pay the old price?"],
["Supplier","You would, for any order placed by the thirtieth. The only question is whether you have room for it."],
["Owner","We've just cleared out a storage room in the basement. It's cool and dark, so that should work. Let me measure the shelves, and I'll call you back within the hour."]],
qs:[["Why is the supplier calling?",["To give notice of a price increase","To apologize for a late delivery","To introduce a new product","To ask about an unpaid bill"],"Anh ấy báo giá dầu ô liu sẽ tăng mười lăm phần trăm."],
["According to the supplier, what caused the problem?",["A poor harvest","A lack of drivers","A change in the law","A damaged warehouse"],"\"The harvest was poor this year\"."],
["Why does the owner mention the basement?",["She can store extra goods there","She is going to open a new dining room","It was damaged by water","It is too dark to work in"],"Phòng kho dưới hầm mát và tối, đủ chỗ để mua nhiều với giá cũ."]]},
{title:"Thuê xe chở thiết bị (có bảng)",text:`Harlow Van Rental

Model        Seats   Load space   Price per day
City         2       4 m³         $55
Porter       3       7 m³         $70
Transit Plus    3    11 m³        $95
Hauler       2       18 m³        $140`,script:[
["Clerk","Harlow Van Rental. How may I help you?"],
["Musician","Hi. My band is playing at a festival next weekend, and we need a van for our equipment. Drums, speakers, and a small stage light."],
["Clerk","Let's see. Most bands your size take the one with seven cubic meters. How many people will ride in the front?"],
["Musician","Three of us. But I've measured everything, and seven won't be enough. We'd need at least nine."],
["Clerk","Then you'll want the next size up. It still has three seats, so that works out well. When would you like to pick it up?"],
["Musician","Friday afternoon, and we'd bring it back on Sunday night. Are you open then?"],
["Clerk","We close at noon on Sundays, but there's a box by the gate. Just lock the van and drop the keys in there."]],
qs:[["What will the caller use a van for?",["Carrying musical equipment","Moving to a new apartment","Taking passengers to an airport","Delivering festival food"],"Ban nhạc cần chở trống, loa và đèn."],
["Look at the graphic. Which model will the caller most likely rent?",["Transit Plus","City","Porter","Hauler"],"Cần ít nhất 9 m³ và ba ghế: Transit Plus có 11 m³, ba ghế. Hauler rộng hơn nhưng chỉ có hai ghế."],
["What does the clerk say about returning the van?",["The keys can be left in a box","It must be done before noon","An extra fee will be charged","A worker will wait at the gate"],"Chủ nhật đóng cửa từ trưa, nên bỏ chìa khóa vào hộp cạnh cổng."]]},
{title:"Ba người bàn về video quảng cáo",script:[
["Imogen","Thanks for joining me, Raj, and you too, Stella. We need to decide how to spend what's left of the advertising budget. I'd like to make a short video about how our furniture is built."],
["Raj","I like the idea. Customers always ask me whether things are really made by hand. But professional film crews are expensive."],
["Stella","They don't have to be. The film school on Garner Street has a program where final-year students make videos for local companies. We'd only pay for their travel and lunch."],
["Raj","Would the quality be good enough, though?"],
["Stella","See for yourself. They made the one on the city museum's home page."],
["Imogen","Really? I've watched that one twice. Stella, could you find out how we apply? Raj, please choose two workshop employees who'd be comfortable on camera."]],
qs:[["What do the speakers want to make?",["A promotional film","A museum display","A set of chairs","A company calendar"],"Họ muốn làm video ngắn về cách đóng đồ gỗ để quảng cáo."],
["Why does Stella say, \"They made the one on the city museum's home page\"?",["To show that the students do good work","To suggest visiting a museum","To explain why a program is popular","To correct a mistake about a school"],"Raj lo về chất lượng, Stella đưa ra video có thật để chứng minh."],
["What is Raj asked to do?",["Select some staff members","Contact a film school","Buy lunch for students","Repair a camera"],"\"Please choose two workshop employees\". Liên hệ trường là việc của Stella."]]},
{title:"Chọn gian hàng ở hội chợ (có sơ đồ)",text:`Spring Craft Fair: Available booths

Booth 4     next to the main entrance       $210
Booth 11    across from the food court      $180
Booth 17    beside the children's area      $150
Booth 23    near the back door              $90`,script:[
["Organizer","Spring Craft Fair office, this is Leonard."],
["Seller","Hello. I sell handmade candles, and I'd like to rent a booth. I looked at your list online, and I see that four are still open."],
["Organizer","Yes, but they're going quickly. The one by the main entrance gets the most visitors, of course."],
["Seller","It's also over my budget. I can't go above two hundred. To be honest, my first choice was the one across from the food court, but the smell of cooking would hide the smell of my candles."],
["Organizer","I see your point. Then what about the one beside the children's area? Parents often look around while their kids are painting."],
["Seller","That's a good thought. All right, I'll take it. Do I need to bring my own table?"],
["Organizer","We provide one table and two chairs. If you want electricity, though, you have to request it by Wednesday."]],
qs:[["What problem does the caller mention about the food court?",["A smell would affect her products","The noise would bother customers","The rent is higher than she expected","There is not enough space for a table"],"Mùi thức ăn sẽ át mùi nến thơm."],
["Look at the graphic. How much will the caller pay?",["$150","$90","$180","$210"],"Cô ấy chọn gian cạnh khu trẻ em: Booth 17, 150 đô la."],
["What should be requested by Wednesday?",["A power supply","Additional chairs","A parking permit","A larger table"],"\"If you want electricity... by Wednesday\". Power supply = nguồn điện."]]},
{title:"Chuyển hồ sơ giấy sang máy tính",script:[
["Manager","Good morning, Dr. Osman. I wanted to update you on moving our patient files onto the computer. We've finished about two-thirds of them."],
["Doctor","Only two-thirds? I thought we'd be done by the end of this month."],
["Manager","That was the plan. But many of the older files are handwritten, and the scanner can't read them. Someone has to type each one by hand."],
["Doctor","I see. Could we hire a temporary worker for that?"],
["Manager","We could, but whoever does it would need to understand medical terms. Otherwise, there'll be mistakes."],
["Doctor","What about nursing students? The college down the road has plenty of them, and some would be glad of the experience."],
["Manager","I hadn't thought of that. I know the head of the nursing department, actually. We sang in the same choir. I'll send her a message right after this."]],
qs:[["What are the speakers discussing?",["Progress on a records project","The purchase of a new scanner","A shortage of nurses","An error in a patient's bill"],"Họ nói về tiến độ đưa hồ sơ bệnh nhân lên máy tính."],
["What has caused a delay?",["Some documents were written by hand","A computer program was not installed","Several workers have left","Some files have been lost"],"Hồ sơ cũ viết tay, máy quét không đọc được."],
["What does the manager say about the head of the nursing department?",["They already know each other","She used to work at the clinic","She is looking for a job","She teaches singing classes"],"\"I know the head... We sang in the same choir\": quen nhau từ dàn hợp xướng."]]},
{title:"Cho thuê lại căn hộ",script:[
["Tenant","Hi, Mr. Lindqvist. I rent apartment 6A. My company is sending me to Montreal from March through August, and I wondered if I could rent my apartment to a friend while I'm gone."],
["Landlord","It's possible, but it isn't automatic. Your contract says that I have to approve anyone who stays for longer than a month."],
["Tenant","I understand. She's a librarian, she doesn't smoke, and she has no pets. I've known her since high school."],
["Landlord","She sounds ideal. Even so, I'd like to meet her and see a letter from her employer. And you'd still be responsible if anything were damaged."],
["Tenant","That's fair. She works until five on weekdays, so would early evening suit you?"],
["Landlord","Thursday at six would be fine. In the meantime, I'll look for the form you both have to sign."]],
qs:[["Why does the tenant want to leave her apartment?",["She has a temporary assignment abroad","She has bought a house","She is looking for a place that allows pets","She is going back to school"],"Công ty cử cô ấy sang Montreal từ tháng Ba đến hết tháng Tám."],
["What does the landlord ask to see?",["A letter from an employer","A copy of a passport","A list of damaged items","A photograph of a pet"],"\"See a letter from her employer\"."],
["What will most likely happen on Thursday?",["The landlord will meet the tenant's friend","The tenant will leave the city for Montreal","Some furniture will be repaired","The rent will be collected"],"Hẹn thứ Năm sáu giờ để chủ nhà gặp người bạn."]]},
{title:"Chuyển công tác sang Lisbon",script:[
["Helena","Congratulations on the transfer, Oscar! The Lisbon office has been asking for someone with your background for months."],
["Oscar","Thanks, Helena. I'm excited, but there's a lot to arrange. My biggest worry is finding a place to live. I've never even been to Portugal."],
["Helena","You won't have to do that alone. The company pays for a furnished apartment for the first six weeks, and there's a local agent who'll show you around."],
["Oscar","That's a relief. And what about shipping my things? I have about two hundred books that I can't leave behind."],
["Helena","We cover up to five hundred kilograms. Anything over that, you pay for yourself. Just be careful to use one of the three moving companies on our list, or you won't get your money back."],
["Oscar","Good to know. Could you e-mail me that list today? I want to compare prices before the weekend."]],
qs:[["What is Oscar most concerned about?",["Finding housing","Learning a language","Meeting his new coworkers","Selling his books"],"\"My biggest worry is finding a place to live\"."],
["What does the company offer?",["Temporary accommodation","Free language classes","A company car","A higher salary for six weeks"],"Căn hộ có sẵn đồ đạc trong sáu tuần đầu = chỗ ở tạm thời."],
["What does Helena warn Oscar about?",["Choosing an unapproved moving company","Arriving in Lisbon too early","Signing a contract with a local housing agent","Packing fragile items"],"Dùng công ty ngoài danh sách thì không được hoàn tiền."]]},
{title:"Hóa đơn bị tính sai (có bảng)",text:`Bright Leaf Office Supplies
Invoice No. 8812

Item              Quantity   Total
Copy paper        20 boxes   $480
Printer ink       6 packs    $210
Desk lamps        12         $360
Notebooks         50         $125`,script:[
["Agent","Bright Leaf Office Supplies, customer accounts. This is Wendy."],
["Customer","Hi, Wendy. I'm calling from Tanner and Low, the law firm. I've got invoice number 8812 in front of me, and I think there's a mistake."],
["Agent","I'm sorry to hear that. Let me open it. All right, what seems to be wrong?"],
["Customer","We ordered twelve lamps, but only ten came. Your driver wrote a note on the delivery form and said the other two were out of stock."],
["Agent","I see his note now. In that case, you shouldn't have been charged for all twelve. I'll take sixty dollars off and send you a new invoice this afternoon."],
["Customer","Thank you. And please don't send the missing two later. We've already bought a couple from a shop nearby."],
["Agent","Understood. I'll cancel them. And because of the trouble, I'd like to offer you free delivery on your next order."]],
qs:[["Where does the caller most likely work?",["At a law office","At a lamp factory","At a delivery company","At a print shop"],"\"I'm calling from Tanner and Low, the law firm\"."],
["Look at the graphic. Which amount will be changed?",["$360","$480","$210","$125"],"Dòng đèn bàn ghi 12 chiếc, 360 đô la, nhưng chỉ giao 10 chiếc."],
["What does the caller ask the agent NOT to do?",["Send two more items","Call him at work","Change a delivery driver","Charge a delivery fee"],"\"Please don't send the missing two later\"."]]},
{title:"Ba người bàn về tình nguyện viên bảo tàng",script:[
["Beatrice","So, twenty-six people have applied to be museum volunteers this summer. That's twice as many as last year."],
["Kwame","Wonderful, but where will we train them all? The meeting room holds fifteen at most."],
["Lucia","We could split them into two groups and train one in the morning and the other in the afternoon."],
["Beatrice","The trouble is that I'm giving the training, and I have a school tour that afternoon."],
["Kwame","I could lead the second group. I did it three years ago, and I still have my notes. They might need updating, though, because we've added the new dinosaur hall since then."],
["Lucia","I wrote the signs for that hall, so I can give you all the facts. Why don't we sit down together tomorrow after lunch?"],
["Kwame","Perfect. Beatrice, please let the volunteers know which group they're in."]],
qs:[["What problem are the speakers discussing?",["A room is not large enough","There are too few applicants","A tour has been canceled","Some signs contain errors"],"Có hai mươi sáu người mà phòng chỉ chứa được mười lăm."],
["What does Kwame offer to do?",["Teach a training session","Guide a school group around the hall","Design a new hall","Write some signs"],"\"I could lead the second group\"."],
["Why will Kwame and Lucia meet tomorrow?",["To update some information","To choose the volunteers","To have lunch with Beatrice","To move a display"],"Ghi chú của Kwame cần bổ sung thông tin về phòng khủng long mới."]]},
{title:"Sự cố trước giờ diễn",script:[
["Director","Tomas, please tell me you've found out what's wrong with the stage lights. The audience will be here in two hours."],
["Technician","I have. The control board isn't getting enough power. It's an old cable, and it's completely worn out."],
["Director","Can you replace it in time?"],
["Technician","I don't have one that long. The nearest shop that sells them is across town, and it's rush hour."],
["Director","Hold on. The dance company upstairs has the same kind of equipment, and they don't have a show tonight."],
["Technician","If they let us borrow one, I could have the lights working in twenty minutes."],
["Director","I'll run up and ask them. While I'm gone, could you tell the actors to start their warm-up in the lobby? They can't use the stage in the dark."]],
qs:[["Where do the speakers most likely work?",["At a theater","At an electronics shop","At a sports hall","At a train station"],"Có sân khấu, khán giả, diễn viên."],
["What does the technician imply when he says, \"and it's rush hour\"?",["A trip would take too long","The audience may arrive late","The shop will be crowded","He wants to go home"],"Cửa hàng ở đầu kia thành phố, giờ cao điểm nên đi không kịp."],
["What will the director do next?",["Speak with a dance company","Buy a cable","Talk to the actors","Open the lobby doors early"],"\"I'll run up and ask them\". Nói với diễn viên là việc nhờ kỹ thuật viên."]]},
{title:"Nắp hộp sữa chua bị hở",script:[
["Greta","Hassan, I've been looking at the complaints from last month. Eleven customers wrote that our yogurt cups were already open when they bought them."],
["Hassan","I know. We tested the cups again this morning. The plastic is fine. The problem is the machine that puts the lids on. It isn't getting hot enough."],
["Greta","Is that something our own team can fix?"],
["Hassan","We've turned the temperature up, but it drops again after an hour or so. I think we need the manufacturer to look at it."],
["Greta","How soon could they come?"],
["Hassan","Monday at the earliest. Until then, I'd suggest running only the second line and adding a night shift, so we don't fall behind on orders."],
["Greta","Do that. And have someone check every hundredth cup by hand until the repair is finished."]],
qs:[["What have some customers complained about?",["Packages that were not closed properly","Food that was too sweet","Deliveries that arrived several days late","Cups that were too small"],"Hộp sữa chua đã bị hở khi mua."],
["What does Hassan say about the machine?",["It does not stay at the right temperature","It was designed for another kind of plastic","It was installed on Monday","It is louder than before"],"Tăng nhiệt lên nhưng sau khoảng một tiếng lại tụt."],
["What does Greta tell Hassan to do?",["Have some products inspected","Stop taking orders","Hire a new manufacturer","Reply to eleven customers"],"\"Have someone check every hundredth cup by hand\"."]]},
{title:"Đổi buổi học vì lịch họp (có bảng)",text:`Lakeview Business Institute
March workshops

March 5     Writing Better E-mails        Tom Healy
March 12    Speaking with Confidence      Amara Obi
March 19    Reading Financial Reports     Tom Healy
March 26    Managing Difficult Meetings   Yuna Seo`,script:[
["Coordinator","Lakeview Business Institute, good afternoon."],
["Student","Hello, my name is Felix Brandt. I signed up for the workshop with Amara Obi, but my boss has just called a meeting for the same day."],
["Coordinator","I'm sorry to hear that. It's too late for a refund, I'm afraid, but you can move to another workshop this month at no cost."],
["Student","I thought that might be the case. Which ones still have places?"],
["Coordinator","The first one is full. There are a few seats left in the other two."],
["Student","Hmm. I don't work with numbers at all, so the one on the nineteenth isn't for me. I'll go to the last one."],
["Coordinator","Good choice. People always give it high marks. The materials are different, so I'll send you a new booklet. Is your address still 40 Elm Road?"],
["Student","Actually, we moved offices in January. Let me give you the new one."]],
qs:[["Why does the caller want to make a change?",["He has a meeting at work","He is not satisfied with a teacher","He wants to get a refund","He has already read the materials"],"Sếp gọi họp đúng ngày có buổi học."],
["Look at the graphic. Who will teach the workshop that the caller will attend?",["Yuna Seo","Tom Healy","Amara Obi","Felix Brandt"],"Anh ấy chọn buổi cuối cùng, ngày 26 tháng 3, do Yuna Seo dạy."],
["What will the caller probably do next?",["Provide an address","Return a booklet","Pay an extra fee","Visit an institute"],"\"Let me give you the new one\": cho địa chỉ mới."]]},
{title:"Thiết kế bìa sách",script:[
["Editor","Hi, Marguerite. Have you had a chance to look at the three cover designs for your cookbook?"],
["Author","I have. They're all lovely, but I keep coming back to the second one, with the wooden table and the lemons."],
["Editor","That was my favorite as well. The sales department prefers the first, though. They feel that readers want to see a face on the cover."],
["Author","I'd rather not have my picture on the front. The book is about my grandmother's recipes, not about me."],
["Editor","What if we put her picture there? You mentioned that you had some old family photographs."],
["Author","Oh, that's a beautiful idea. There's one of her in her kitchen in 1962. It's a little damaged in one corner."],
["Editor","Our artist can repair that. Could you scan it and send it to me by Tuesday? I'd like to show the sales team before they print the spring catalog."]],
qs:[["What are the speakers mainly discussing?",["The appearance of a book","The price of a catalog","A recipe for a lemon cake","A photography class"],"Họ bàn về bìa của cuốn sách nấu ăn."],
["What does the author dislike about the first design?",["It shows her own picture","It contains too many colors","It looks like an old catalog","It has a wooden table"],"Bản đầu có khuôn mặt, cô ấy không muốn ảnh mình ở bìa."],
["What does the editor suggest?",["Using a family photograph","Printing fewer copies","Delaying the spring catalog","Interviewing a grandmother"],"Dùng ảnh người bà chụp trong bếp năm 1962."]]},
{title:"Hành lý đến trễ",script:[
["Agent","Good evening. May I help you?"],
["Traveler","I hope so. I came in on the flight from Denver, and my suitcase never appeared. Here's my baggage ticket."],
["Agent","Thank you. One moment. Your bag missed the connection in Chicago. The good news is that it'll be on the first flight tomorrow, which lands at ten."],
["Traveler","Ten? I'm giving a presentation at nine, and my suit is in that bag. I can't stand in front of the board in jeans."],
["Agent","I understand. In a situation like this, we pay for necessary clothing, up to one hundred and fifty dollars. Please keep your receipts and send them with this form."],
["Traveler","Is anything still open at this hour?"],
["Agent","The shopping center next to the airport is open until ten, so you have about ninety minutes. We'll deliver the bag to your hotel by noon. Which hotel are you staying at?"]],
qs:[["What happened to the traveler's suitcase?",["It was not put on a connecting flight","It was taken by another passenger by mistake","It was damaged in Denver","It was sent to his hotel"],"\"Your bag missed the connection in Chicago\"."],
["Why is the traveler worried?",["He needs formal clothes for the morning","He has lost the notes for his presentation","He cannot find his hotel","He may miss a flight to Chicago"],"Bộ vest nằm trong vali, mà chín giờ sáng phải thuyết trình."],
["What does the agent say the airline will do?",["Cover the cost of some clothing","Give the traveler a free flight","Drive the traveler to a shop","Change the time of a presentation"],"Hãng trả tiền quần áo cần thiết, tối đa 150 đô la."]]},
{title:"Ba người bàn về cửa sổ tiết kiệm điện",script:[
["Yolanda","Our electricity bill went up again last quarter. Most of it goes to cooling the building in the afternoon."],
["Peter","The west side is the worst. The sun comes straight in, and the old windows do nothing to stop it."],
["Mei","I asked for a quote for new windows. It's ninety thousand dollars, but the city pays back a third if the work is finished this year."],
["Yolanda","That's still sixty thousand. How long before we'd see any savings?"],
["Mei","About seven years, according to the company."],
["Peter","There's a cheaper way to begin. You can put a special film on the glass. My brother's office did that, and they cut their bill by a fifth."],
["Yolanda","Let's try it on one floor and compare the numbers after three months. Peter, could you ask your brother which product they used?"]],
qs:[["What are the speakers trying to do?",["Reduce energy costs","Move to a sunnier office","Sell some old windows","Hire a cleaning company"],"Họ tìm cách giảm hóa đơn tiền điện."],
["What does Mei say about the city?",["It offers partial repayment for the work","It has raised the price of electricity","It must approve the color of the glass","It will replace the windows itself"],"\"The city pays back a third\": hoàn lại một phần ba."],
["What does Yolanda decide to do?",["Test an idea on a small scale","Order new windows immediately","Wait for seven years","Visit another building"],"Dán phim thử ở một tầng rồi so số liệu sau ba tháng."]]},
{title:"Tìm phòng trong tòa nhà (có bảng)",text:`Meridian Tower: Directory

Floor 2    Norwood Dental
Floor 3    Castellan Accounting
Floor 5    Blue Heron Travel
Floor 8    Pryce Architects`,script:[
["Guard","Good morning, and welcome to Meridian Tower. Are you here for an appointment?"],
["Visitor","Yes, with Pryce Architects, at nine thirty. I'm delivering the model of the new concert hall. It's in this box."],
["Guard","That's a large box. I should tell you that they moved last week. The sign hasn't been changed yet, but they've switched floors with the travel agency."],
["Visitor","I'm glad I asked. Where are the elevators?"],
["Guard","Just behind you, but I don't think that'll fit. Please use the service elevator at the end of this hall. I'll walk down with you, because you need a key card to operate it."],
["Visitor","That's very kind. Could I also leave my car in front for a few minutes? I couldn't find a space."],
["Guard","For fifteen minutes, yes. Just put this visitor's pass in the window."]],
qs:[["What is the visitor doing?",["Delivering a model","Applying for a job","Planning a vacation","Repairing an elevator"],"Anh ấy mang mô hình nhà hát đến."],
["Look at the graphic. Which floor will the visitor go to?",["Floor 5","Floor 2","Floor 3","Floor 8"],"Pryce Architects đã đổi tầng với công ty du lịch (tầng 5), bảng chưa kịp sửa."],
["Why will the guard go with the visitor?",["A key card is required","The box is too heavy","The hallway is dark","A car must be moved"],"Thang chở hàng cần thẻ mới chạy được."]]},
{title:"Gọi hỏi về một ứng viên",script:[
["Caller","Hello, is this Mr. Achterberg? My name is Joan Pell, from Summit Hotels. Rosalind Fry has applied for a position with us, and she gave me your name."],
["Manager","Rosalind! Yes, she worked at my front desk for four years. I was sorry to lose her."],
["Caller","May I ask why she left?"],
["Manager","Her husband found a job in another city, so they had to move. It had nothing to do with her work."],
["Caller","I see. The position would involve leading a team of ten. Did she have any experience of that kind?"],
["Manager","Not officially. But whenever I was away, she was the one I left in charge, and I never once came back to a problem."],
["Caller","That tells me a great deal. One last question. Is there anything she could improve?"],
["Manager","She sometimes does too much herself instead of asking for help. But I'd hire her again tomorrow."]],
qs:[["What is the purpose of the call?",["To learn about a job applicant","To reserve a hotel room","To offer Mr. Achterberg a position","To report a problem at a front desk"],"Bà Pell gọi hỏi về Rosalind, người đang ứng tuyển."],
["Why did Ms. Fry leave her job?",["She moved to a different city","She wanted a higher salary","She had a problem with her manager","She went back to university"],"Chồng cô ấy tìm được việc ở thành phố khác."],
["What does the manager mean when he says, \"I never once came back to a problem\"?",["Ms. Fry managed the team well","He rarely took a vacation","He solved problems quickly","The hotel had very few guests"],"Mỗi khi ông vắng, Rosalind trông coi và mọi việc đều ổn."]]}
].forEach(push(3,"Hội thoại"));
const S=t=>[["Speaker",t]];
[
{title:"Tin kinh doanh: hiệu sách và quán cà phê",script:S("In business news, Paper Lantern Books announced this morning that it will join with Corner Roast, the popular coffee chain. Starting in September, small cafés will open inside twenty of the company's bookstores. If the plan succeeds, all sixty-five stores will have one by the end of next year. Paper Lantern has been losing customers to online sellers for some time. Its president, Annika Rowe, said that people can buy a book anywhere, but they can't buy an afternoon in a comfortable chair. Not everyone is pleased, however. Some long-time customers worry that the shops will become noisy. To answer that concern, the company says that every store will keep one quiet room without tables. We'll speak with Ms. Rowe after the traffic report."),
qs:[["What is the news report mainly about?",["A partnership between two companies","The closing of twenty neighborhood stores","A new online bookseller","The opening of a library"],"Hiệu sách Paper Lantern hợp tác với chuỗi cà phê Corner Roast."],
["What does the speaker say about some customers?",["They are concerned about noise","They dislike the taste of the coffee","They want lower prices","They prefer larger tables"],"\"Worry that the shops will become noisy\"."],
["What will listeners most likely hear next?",["Information about the roads","An interview with a president","A story from a book","An advertisement for coffee"],"Phỏng vấn diễn ra sau bản tin giao thông, nên tin giao thông đến trước."]]},
{title:"Tin nhắn thoại về lều cho tiệc cưới",script:S("Hi, Ms. Hargrove. This is Vincent from Garden Party Rentals. I visited the farm yesterday to measure the field for your daughter's wedding, and there's something we should talk about. You asked for our largest tent, the one for two hundred guests. The field is certainly wide enough, but the ground near the lake is very soft, and with all the rain we've had, I don't think it's safe to put anything that heavy there. I can see two solutions. We could move the tent up to the flat area behind the barn, or we could use two smaller tents by the water. The second option costs a little more, but you'd keep the view. I've e-mailed you a drawing of both. Please have a look and let me know by Friday, because it's our busiest month, and other customers are waiting."),
qs:[["What did the speaker do yesterday?",["He visited an outdoor location","He attended a wedding by a lake","He repaired a tent","He bought a farm"],"Anh ấy đến nông trại để đo bãi cỏ."],
["What problem does the speaker describe?",["The ground is too soft","The field is too narrow","A tent has been damaged","A lake is closed to visitors"],"Đất gần hồ mềm, đặt lều nặng không an toàn."],
["Why does the speaker say, \"other customers are waiting\"?",["To encourage a quick decision","To apologize for a late reply","To explain a higher price","To cancel a reservation"],"Anh muốn cô trả lời trước thứ Sáu vì tháng này rất đông khách."]]},
{title:"Đổi lịch tham quan (có bảng)",text:`Fort Albany: Today's program

10:00   Walk along the walls
11:00   Soldiers' kitchen: cooking demonstration
1:00    Film: The Winter of 1812
2:00    Boat trip around the island`,script:S("Good morning, everyone, and welcome to Fort Albany. My name is Celeste, and I'll be with you until three o'clock. You should all have a copy of today's program. Before we start, I have one change to tell you about. The wind is very strong this morning, but it should be calmer by one o'clock and pick up again later. So we're going to take the boat trip at one and watch the film afterward. Everything else stays the same. Now, a few practical points. The stone steps on the walls are more than two hundred years old, and they're wet today, so please hold on to the rail. And if you'd like to taste the soup at the cooking demonstration, tell the cook about any allergies first. All right, let's begin with the walk."),
qs:[["Who most likely is the speaker?",["A tour guide","A film director","A ship's captain","A cook"],"Celeste dẫn đoàn tham quan pháo đài đến ba giờ."],
["Look at the graphic. What will the listeners do at 2:00?",["Watch a film","Take a boat trip","Taste some soup","Walk along the walls"],"Hai mục cuối đổi chỗ: đi thuyền lúc một giờ, xem phim lúc hai giờ."],
["What are the listeners advised to do on the steps?",["Hold a rail","Remove wet shoes","Take photographs","Walk in pairs"],"Bậc đá cũ và ướt nên cần vịn lan can."]]},
{title:"Podcast: người phụ nữ và dòng sông",script:S("Welcome back to Second Chances, the podcast about people who changed direction in the middle of their lives. My guest today spent twenty-two years as an accountant for a shipping company. Then, at the age of forty-eight, Odile Marchetti bought a used canoe, and everything changed. While she was paddling down the Orrin River, she noticed how much plastic was caught in the reeds. She went back the next weekend with a bag, and then with a friend. Today, her organization, Clear Current, has nine hundred members and has removed eighty tons of waste from four rivers. What I find most interesting is that she says her old job was the perfect preparation. After all, somebody has to keep track of the money. Odile, welcome. Let's start with that first weekend."),
qs:[["What is the podcast about?",["People who begin a new career","Ways to save money","Famous rivers of the world","The history of shipping"],"\"People who changed direction in the middle of their lives\"."],
["What does Ms. Marchetti's organization do?",["It cleans rivers","It rents canoes","It trains accountants","It recycles old ships"],"Clear Current đã dọn tám mươi tấn rác khỏi bốn con sông."],
["What does the speaker suggest about Ms. Marchetti's previous job?",["It gave her useful skills","It was poorly paid","It required a lot of travel","It was close to a river"],"\"Her old job was the perfect preparation\"."]]},
{title:"Phát biểu trong buổi gây quỹ",script:S("Good evening, and thank you all for being here. When we opened the Millbrook Children's Clinic eleven years ago, we had one doctor, two rooms, and a waiting area with six chairs. Last year, we saw more than nine thousand children, and we never sent a family away because they couldn't pay. That's possible only because of people like you. Tonight, we have a new goal. Many of our patients live an hour or more from the clinic, and their parents often can't take time off work. So we want to buy a bus and turn it into a clinic on wheels. We already have half of the money. On your table, you'll find an envelope with a picture of the bus, drawn by one of our young patients. I hope you'll take a moment to open it before the music begins."),
qs:[["What does the speaker say about the clinic?",["It treats people who cannot pay","It opened last year","It has only six doctors","It is moving to a larger building in town"],"\"We never sent a family away because they couldn't pay\"."],
["What does the clinic want to buy?",["A vehicle","A larger building","New chairs","Musical instruments"],"Mua xe buýt để làm phòng khám lưu động."],
["Why does the speaker mention an envelope?",["To ask for donations","To announce a prize winner","To hand out music tickets","To collect the guests' names"],"Phong bì có hình chiếc xe, nhắc khách đóng góp phần tiền còn thiếu."]]},
{title:"Đào tạo xử lý lời phàn nàn",script:S("Good afternoon. In this session, we're going to look at what to do when a customer is angry. Most new employees make the same mistake. They explain. They say that the system was down or that another department was late. All of that may be true, but the customer doesn't care whose fault it is. So here's what I'd like you to remember. First, listen until the customer has finished. Second, repeat the problem in your own words, so the customer knows you've understood. Only then should you offer a solution, and if you can, offer two. People calm down when they have a choice. In a minute, I'll play a recording of a real call. As you listen, write down the exact moment when the customer's voice changes. Then we'll practice in pairs."),
qs:[["Who most likely are the listeners?",["New customer service workers","Experienced computer technicians","Radio announcers","Department managers"],"Nhân viên mới học cách xử lý khách giận."],
["What does the speaker say is a common mistake?",["Giving reasons for a problem","Speaking too loudly","Offering too many choices","Ending a call too early"],"\"They explain\": giải thích lý do, trong khi khách không quan tâm lỗi của ai."],
["What will the listeners do next?",["Listen to a phone call","Work with a partner","Write to a customer","Repair a system"],"\"In a minute, I'll play a recording of a real call\". Luyện theo cặp là việc sau đó."]]},
{title:"Dự báo thời tiết và lễ hội (có bảng)",text:`Port Ellis Summer Festival

Thursday    Opening parade
Friday      Outdoor cinema
Saturday    Sandcastle contest
Sunday      Fireworks`,script:S("This is Garrett Nolan with your Port Ellis weather. If you're planning to enjoy our Summer Festival, you'll want to pay attention, because we have a bit of everything this week. Thursday will be warm and dry, with temperatures reaching twenty-seven degrees. Clouds will move in on Friday afternoon, and by evening we expect heavy rain that'll last through the night. The organizers have told us that Friday's event will be moved into the town hall, so nobody will get wet. By Saturday morning, the sky will be clear again, but the sea will still be rough, so swimming isn't recommended. Sunday should be the best day of all. Coming up, Tessa Lin has some advice on where to park during the festival."),
qs:[["Look at the graphic. Which event will be held indoors?",["The outdoor cinema","The opening parade","The sandcastle contest","The fireworks"],"Sự kiện thứ Sáu chuyển vào tòa thị chính vì mưa: buổi chiếu phim ngoài trời."],
["What does the speaker warn listeners about?",["Swimming on Saturday","Driving on Thursday","Walking without an umbrella","Sitting in the sun"],"Sáng thứ Bảy biển còn động nên không nên bơi."],
["What will Tessa Lin talk about?",["Parking","Fireworks","Ticket prices","Travel by sea"],"\"Some advice on where to park\"."]]},
{title:"Kết quả khảo sát ứng dụng",script:S("Let's turn to the survey about our grocery app. Four thousand customers answered, and the results surprised me. We've spent the past year adding features. You can now save recipes, compare vitamins, and even play a game to win coupons. But when we asked people what they actually use, almost everyone gave the same two answers: they search for products, and they check the delivery time. Fewer than three percent have ever opened the game. What's more, a third of our older customers said that the home page is so crowded that they've gone back to calling us on the phone. So I don't want to add anything else this year. I want to take things away. By next Wednesday, I'd like each of you to send me a list of three features that we could remove without anyone noticing."),
qs:[["What surprised the speaker?",["Customers use only a few features","Few people answered the survey","Older customers like the game","The app has become cheaper"],"Hầu hết chỉ dùng tìm sản phẩm và xem giờ giao."],
["What did some older customers say?",["The home page is confusing","The deliveries are often late","The phone line is always busy","The coupons are hard to use"],"Trang chủ quá rối (so crowded) nên họ quay lại gọi điện."],
["What are the listeners asked to do by Wednesday?",["Suggest things to remove","Design a new game","Call some customers","Test a delivery service"],"Gửi danh sách ba tính năng có thể bỏ."]]},
{title:"Thông báo đổi phòng ở hội nghị",script:S("May I have your attention, please? I have two announcements before the afternoon sessions. First, the talk by Dr. Ingrid Solheim on low-cost housing has attracted far more people than we expected. To make sure that everyone can get a seat, we've moved it from the Birch Room to the main hall. It'll still begin at two. The panel that was planned for the main hall will take place in the Birch Room instead, at the same time. Second, several of you have asked for copies of this morning's slides. They'll be on the conference website by tomorrow evening, and you'll need the password printed on the back of your name badge. Finally, a pair of reading glasses in a green case was found in the cafeteria. If they're yours, please come to the registration desk."),
qs:[["Why has a talk been moved?",["A larger space is needed","A speaker has not arrived","A room has a broken projector","A session started late"],"Đông người hơn dự kiến nên chuyển vào hội trường chính."],
["What is needed to see the slides?",["A password","A printed ticket","An e-mail from Dr. Solheim","A payment"],"Mật khẩu in ở mặt sau thẻ tên."],
["Where can listeners collect a lost item?",["At the registration desk","At the cafeteria counter","In the Birch Room","At the main entrance"],"Kính tìm thấy ở nhà ăn, nhưng đến bàn đăng ký để nhận."]]},
{title:"Quảng cáo phần mềm kế toán",script:S("You started your business because you love baking, or gardening, or fixing cars. You didn't start it because you love paperwork. That's why we created TallyBird, the accounting program for people who aren't accountants. Take a picture of a receipt with your phone, and TallyBird puts the amount in the right place. Send a bill to a customer, and TallyBird reminds them politely if they forget to pay. At the end of the year, your tax report is ready with one click. Other programs charge you for every person who uses them. With TallyBird, your whole team can join for one monthly price. Still not sure? Try it free for sixty days. You don't even have to give us a credit card number. And if you sign up before the first of June, one of our experts will move your old records for you."),
qs:[["Who is the advertisement intended for?",["Owners of small businesses","Professional accountants","People looking for work","Phone manufacturers"],"Người mở tiệm bánh, làm vườn, sửa xe, không phải kế toán."],
["According to the speaker, how is TallyBird different from other programs?",["The price does not depend on the number of users","It works without a phone","It was designed by bakers","It has to be paid for only once, at the end of a year"],"Chương trình khác tính tiền theo từng người dùng, TallyBird có một giá cho cả nhóm."],
["What is offered to people who sign up before June 1?",["Help with transferring data","A free phone","A trial period of ninety days","A gift for customers"],"Chuyên gia chuyển sổ sách cũ sang giúp."]]},
{title:"Báo cáo doanh số theo quý (có biểu đồ)",text:`Umbrella sales by quarter (units)

January–March       41,000
April–June          28,000
July–September      19,000
October–December    52,000`,script:S("Thanks for coming, everybody. Let me put this year's numbers on the screen. As you'd expect, we did very well in the last three months, when the weather was at its worst. What I'd like to discuss is the quarter with the weakest sales. We see the same thing every year, and every year we say that nobody buys umbrellas in dry weather. But look at what our competitors are doing. They're selling the same product as protection from the sun. I spent a week in Seoul in August, and half of the people on the street were carrying one. So I've asked the lab to develop a light umbrella with a special coating that blocks heat. The first samples arrived this morning. They're on the table by the window. Please pick one up, take it outside during the break, and tell me what you think."),
qs:[["Look at the graphic. Which quarter does the speaker want to discuss?",["July–September","January–March","April–June","October–December"],"Quý bán kém nhất: tháng Bảy đến tháng Chín, 19.000 chiếc."],
["What did the speaker notice in Seoul?",["People used umbrellas on sunny days","It rained almost every day in August","A competitor opened a store","Umbrellas were very expensive"],"Tháng Tám, một nửa người đi đường che ô chống nắng."],
["What does the speaker ask the listeners to do?",["Try a new product","Move a table","Visit a laboratory","Look at the weather report"],"Cầm mẫu ô mới ra ngoài dùng thử rồi góp ý."]]},
{title:"Tin nhắn thoại về bản dịch",script:S("Hello, Mr. Whitcombe. This is Sunniva from Clearwater Translations. I'm calling about the user guide for your washing machine. The French and Spanish versions are finished, and I've just sent them to you. The Japanese one, however, will need a few more days. Our translator found that three of the pictures don't match the instructions. In picture seven, for example, the door opens to the left, but the text says it opens to the right. Before she continues, she needs to know which is correct. She's marked all three places and written her questions in English. You'll find them in a separate file. If your engineers can answer by tomorrow, we can still finish by the fifteenth, as we promised. By the way, you may want to check the English version, too, since it has the same pictures."),
qs:[["What is the speaker calling about?",["Instructions for a home appliance","The repair of a customer's washing machine","A French language course","The price of a photograph"],"Bản dịch sách hướng dẫn máy giặt."],
["What did the translator find?",["Some pictures and text do not agree","Some pages are missing from the guide","A door was not installed","A word has two meanings"],"Ba hình không khớp với phần hướng dẫn."],
["What does the speaker imply about the English version?",["It probably contains errors","It is already finished","It is longer than the others","It was written by a translator"],"Bản tiếng Anh dùng cùng hình nên có thể cũng sai."]]},
{title:"Tham quan khách sạn lịch sử",script:S("We're now standing in the ballroom of the Grand Ashworth Hotel. When it opened in 1911, this was the first building in the city with electric elevators, and people used to come in just to ride them. The hotel closed in 1974, and for almost thirty years, the windows were broken and birds lived up there, where the lights are now. The city had planned to tear it down and build a parking garage. Then a group of former employees, most of them over seventy, began standing outside every Saturday with photographs of the hotel in its best days. Within two years, they had collected enough money to save it. Their names are on the wall behind you. Next, we'll go down to the old kitchen, which is now a restaurant. Please watch your heads, because the doorway is quite low."),
qs:[["Why did people first visit the building in 1911?",["To ride the elevators","To buy photographs","To park their cars","To watch birds"],"Tòa nhà đầu tiên có thang máy điện, người ta vào chỉ để đi thử."],
["Who helped to save the hotel?",["People who used to work there","A group of young architects","A restaurant owner","The city government"],"Nhóm nhân viên cũ, phần lớn trên bảy mươi tuổi."],
["What are the listeners told to be careful about?",["A low doorway","A broken window","A crowded elevator","A wet floor"],"\"Watch your heads, because the doorway is quite low\"."]]},
{title:"Hướng dẫn đi xe buýt nội khu (có bảng)",text:`Northfield Campus Shuttle

Red Line      Main Gate – Library – Hospital
Blue Line     Main Gate – Stadium – Parking Lot C
Green Line    Main Gate – Science Park – Train Station
Gold Line     Main Gate – Art Museum – Hotel`,script:S("Welcome to Northfield University, and thank you for attending our Open Day. I'd like to give you some information about getting around. Our campus is large, so we have four free shuttle lines, and all of them stop here at the Main Gate. If you left your car with us this morning, you'll need the line that goes to Parking Lot C. Unfortunately, because of this afternoon's football game, that line won't run after two o'clock. If you plan to stay later than that, please ask a student helper for a walking map. The students are wearing orange shirts. At noon, a free lunch will be served in the Science Park, and I strongly recommend it, because the cooks are students in our food science program. And please don't forget to fill out the feedback card in your bag. Each card gives you a chance to win a Northfield sweater."),
qs:[["Look at the graphic. Which line will stop running at 2:00?",["Blue Line","Red Line","Green Line","Gold Line"],"Tuyến đến Parking Lot C là Blue Line, ngừng chạy sau hai giờ."],
["What are the student helpers wearing?",["Orange shirts","Name badges","Sweaters","Football uniforms"],"\"The students are wearing orange shirts\"."],
["Why should listeners complete a card?",["To have a chance to win a prize","To receive a free lunch","To reserve a space in a parking lot","To join a study program"],"Điền phiếu góp ý để có cơ hội trúng áo len."]]}
].forEach(push(4,"Bài nói"));
[
{title:"Bài báo: xưởng đàn piano đổi hướng",text:`An Old Workshop Finds a New Tune

HOLLIN BRIDGE — For ninety-one years, the Varga family built pianos in a brick workshop beside the canal. At its peak in the 1960s, the company employed 140 people and shipped instruments to thirty countries. By 2015, only eleven workers were left, and orders had fallen to fewer than two pianos a month. [1]

"Everyone told us to close," says Judit Varga, who took over from her father that year. "But our people can bend wood into shapes that no machine can manage. I kept asking myself who else might need that." [2]

The answer came from an unlikely place. An architect who was having his piano tuned noticed a curved panel leaning against the wall and asked whether the workshop could make forty of them for a concert hall ceiling. The job took five months and brought in more money than the previous three years of piano sales. [3]

Today, Varga makes curved walls, staircases, and furniture for hotels and theaters, and its staff has grown to fifty-eight. Pianos now account for only a tenth of its income. [4] "I could stop making them, and our accountant would be delighted," Ms. Varga says with a laugh. "But the piano is where our workers learn everything. Take it away, and in ten years we would be just another furniture company."`,qs:[
["What is the article mainly about?",["How a company adapted in order to survive","How pianos are built and tuned","Why an architect changed careers","How a famous concert hall was designed"],"Xưởng đàn sắp phải đóng cửa đã chuyển sang làm đồ gỗ uốn cong.","ý chính"],
["What is indicated about the concert hall project?",["It earned more than several years of piano sales","It was completed in three weeks","It was the idea of Ms. Varga's father","It required the company to buy an expensive machine"],"\"Brought in more money than the previous three years of piano sales\".","chi tiết"],
["Why does the company continue to make pianos?",["They help its employees develop their skills","They are the company's most profitable product","Hotels often order them","A contract requires it to do so"],"\"The piano is where our workers learn everything\". Đàn chỉ đem về một phần mười thu nhập.","suy luận"],
["In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Word spread quickly among his colleagues.\"",["[3]","[1]","[2]","[4]"],"\"His colleagues\" là đồng nghiệp của kiến trúc sư vừa nói đến, và câu này dẫn sang đoạn nói về nhiều đơn hàng mới.","chèn câu"]]},
{title:"Thư của quỹ học bổng",text:`The Hartwell Foundation
18 Regent Square, Aldermoor

April 9

Dear Mr. Okonjo,

Thank you for applying for a Hartwell Travel Grant. We received 412 applications this year, and the quality was higher than ever. I am delighted to tell you that the committee has chosen your project on traditional boat building as one of our twelve winners.

The grant of $6,000 will be paid in two parts. You will receive two-thirds of the money once we have your signed acceptance form, and the rest after you have sent us a report of your journey. Please note that the grant covers transportation, accommodation, and research materials. It may not be spent on cameras, computers, or other equipment that you will keep.

The committee did have one question about your plan. You intend to visit five islands in nineteen days. Several of us know the region, and ferries there are often canceled in autumn. You may wish to visit fewer places and spend longer in each. This is only a suggestion, and your award does not depend on it.

If you accept, please return the enclosed form by April 30. We also hope that you can join us for the winners' lunch on May 16, where last year's grant holders will talk about their experiences.

Warm congratulations,

Philippa Dane
Grants Director`,qs:[
["What is the main purpose of the letter?",["To announce the result of an application","To request a report on a journey","To invite someone to join a committee","To explain why a project was refused"],"Thư báo ông Okonjo là một trong mười hai người được nhận tài trợ.","mục đích"],
["How much money will Mr. Okonjo receive before his trip?",["$4,000","$2,000","$6,000","$12,000"],"Hai phần ba của 6.000 đô la là 4.000 đô la, trả sau khi nhận phiếu đồng ý.","suy luận"],
["What does Ms. Dane suggest that Mr. Okonjo do?",["Reduce the number of destinations","Travel by airplane instead of ferry","Buy a better camera","Postpone his trip until spring"],"\"Visit fewer places and spend longer in each\".","diễn đạt lại"],
["What is NOT mentioned as something the grant can pay for?",["A laptop computer","A hotel room","A ferry ticket","Research materials"],"Máy tính và máy ảnh là đồ người nhận sẽ giữ lại nên không được mua bằng tiền tài trợ.","chi tiết NOT"]]},
{title:"Trao đổi nhóm về buổi chụp ảnh sản phẩm",text:`Delphine Roux [1:04 P.M.]
Hi, all. The photographer has just confirmed for tomorrow at 8:30. Is everything ready for the catalog photos?

Marcus Adeyemi [1:06 P.M.]
The backpacks and the tents are here. The sleeping bags are still at the warehouse in Colby.

Delphine Roux [1:07 P.M.]
Colby is three hours away! Those are on the front cover.

Marcus Adeyemi [1:09 P.M.]
I know. I've been trying to reach the warehouse since eleven. No one picks up.

Sofia Brandt [1:11 P.M.]
They close for stock-taking on the last Tuesday of the month. But I'm driving back from Fenton right now, and the road goes straight through Colby. I have the manager's cell phone number, too.

Marcus Adeyemi [1:12 P.M.]
You're a lifesaver, Sofia. We need one in each color, so four in total.

Sofia Brandt [1:14 P.M.]
No problem. I should be there by three and back at the office around six. Will somebody be there to let me in?

Delphine Roux [1:16 P.M.]
I'll be here until at least seven, preparing the lights. Marcus, could you ask the photographer to begin with the tents, just in case?

Marcus Adeyemi [1:17 P.M.]
Will do. I'll also print a list of all the shots so that we can check them off one by one.`,qs:[
["What kind of business do the writers most likely work for?",["A camping equipment company","A studio that photographs food","A moving company","A furniture warehouse"],"Sản phẩm là ba lô, lều và túi ngủ, chụp cho danh mục hàng.","suy luận"],
["Why has Mr. Adeyemi been unable to contact the warehouse?",["It is closed for an inventory count","Its telephone number has changed","Its manager is driving to Fenton","It has moved to another city"],"\"They close for stock-taking\": đóng cửa để kiểm kho.","diễn đạt lại"],
["At 1:11 P.M., what does Ms. Brandt imply when she writes, \"the road goes straight through Colby\"?",["She can collect some items on her way","She expects to arrive late","She wants someone to give her directions","She lives near the warehouse"],"Đường về đi ngang Colby nên cô ghé lấy túi ngủ được.","hàm ý"],
["What will Mr. Adeyemi probably do next?",["Contact the photographer","Set up some lights","Drive to the office","Count the sleeping bags"],"Delphine nhờ anh nói với nhiếp ảnh gia chụp lều trước, anh đáp \"Will do\".","suy luận"]]},
{title:"Bài báo: thử nghiệm tuần làm bốn ngày",text:`Printing Firm Tests a Shorter Week

When Bellamy Print announced last March that its ninety employees would work four days a week for the same pay, competitors predicted disaster. One year later, the company has published its results, and they are not what anyone expected, including the company itself.

Output did not fall. In fact, it rose by four percent. Managers had assumed that staff would simply work faster, but a study by Aldermoor University found a different explanation. Because every machine now had one quiet day a week, repairs could be carried out before anything broke. Emergency stoppages dropped from thirty-one to nine.

Not everything went smoothly. In the first two months, customers complained that they could not reach the person handling their order. The company solved this by putting employees in pairs, so that one of the two is always at work. Some staff also found the longer working day tiring, and six people have chosen to return to the old schedule.

Even so, the plan will become permanent in April. "People ask me whether we did it to be kind," says managing director Ruth Bellamy. "I hope we are kind. But the truth is that two of our best machine operators were about to leave for a rival firm, and we could not match the salaries. We could offer them Fridays." Both are still with the company.`,qs:[
["According to the article, why did production increase?",["Equipment broke down less often","Employees worked at a faster pace","The company bought new machines","More workers were hired"],"Máy có một ngày nghỉ để sửa trước khi hỏng, nên số lần dừng máy đột ngột giảm.","chi tiết"],
["How did the company respond to complaints from customers?",["By having employees share responsibility for orders","By opening on Saturdays","By lowering its prices","By asking all of the staff to return to the old schedule"],"Xếp nhân viên theo cặp để luôn có một người đi làm.","diễn đạt lại"],
["The word \"handling\" in paragraph 3 is closest in meaning to",["managing","touching","delivering","canceling"],"\"The person handling their order\" = người phụ trách đơn hàng.","từ đồng nghĩa"],
["What does Ms. Bellamy suggest about the shorter week?",["It was introduced to keep skilled workers","It was required by a new law","It was proposed by university researchers","It will end in April"],"Hai thợ máy giỏi định sang hãng khác, công ty không trả lương ngang được nên cho nghỉ thứ Sáu.","suy luận"]]},
{title:"Trang web cho thuê bếp nấu",text:`COPPER KETTLE SHARED KITCHENS
Rent a professional kitchen by the hour

Starting a food business is expensive, and the kitchen is usually the largest cost. At Copper Kettle, you can cook in a fully equipped kitchen that already meets city health rules, and pay only for the time you use.

How it works
Step 1. Book a visit. Tours take place every Monday at 4 P.M.
Step 2. Send us your food safety certificate and proof of insurance. We cannot accept a booking without both of these.
Step 3. Choose your hours. The kitchens are open around the clock.

Prices
Daytime (6 A.M. to 6 P.M.): $32 per hour
Evening and night: $21 per hour
Refrigerated storage: $45 per month for each shelf
Members who book at least 40 hours a month receive 15 percent off the hourly rate.

Good to know
Ovens, mixers, pots, and pans are provided. Please bring your own knives and containers. You are expected to leave the kitchen as clean as you found it. If our staff have to clean up after you, a fee of $60 will be added to your bill. Bookings can be changed at no cost up to 48 hours in advance.

Many of our members sell at markets or supply local cafés, and several have gone on to open restaurants of their own. Once a month, we hold a tasting evening at which members present their products to shop owners and buyers.`,qs:[
["Who is the Web page most likely intended for?",["People who want to start selling food","Customers looking for a restaurant","Students at a cooking school","Companies that sell kitchen equipment"],"Trang cho người mới mở kinh doanh đồ ăn thuê bếp theo giờ.","suy luận"],
["What must customers do before they make a booking?",["Provide certain documents","Pay for a shelf","Attend a tasting evening","Buy a set of pans"],"Phải gửi chứng nhận an toàn thực phẩm và giấy bảo hiểm.","diễn đạt lại"],
["When would a customer be charged an extra $60?",["When a kitchen is left dirty","When a booking is changed","When knives are borrowed","When a kitchen is used at night"],"Nhân viên phải dọn thay thì tính thêm 60 đô la.","chi tiết"],
["What is indicated about the tasting evenings?",["They help members find new customers","They take place every Monday","They are open only to restaurant owners","They cost $45 to attend"],"Thành viên giới thiệu sản phẩm với chủ cửa hàng và người mua hàng.","suy luận"]]},
{title:"Báo cáo kiểm tra tòa nhà",text:`INSPECTION REPORT
Property: 27 Canning Street (three-floor office building, built in 1958)
Prepared for: Ms. Leona Whitlock
Inspected by: Dev Malhotra, Northgate Surveyors
Date of visit: September 3

Summary
The building is in fair condition for its age. The walls and floors are solid, and I found nothing that should prevent you from buying the property. However, some work will be needed within the next two years, and you may want to take its cost into account when you make an offer.

Roof. The covering is about twenty-five years old and close to the end of its life. I saw signs that water has already entered above the northeast office on the top floor. This should be dealt with before winter. Estimated cost: $38,000.

Electrical system. It was replaced in 2016 and is in excellent order.

Heating. The boiler works, but it is an old type for which parts are no longer made. If it fails, it cannot be repaired. Estimated cost of a new one: $14,500.

Elevator. The seller told me that it is serviced twice a year, but could not show me any records. I recommend that you ask for them before signing anything.

Basement. I was unable to enter this area because the door was locked and no key was available. I would be glad to return at no extra charge once access has been arranged.`,qs:[
["Why was the inspection most likely carried out?",["Ms. Whitlock is thinking of buying the building","Ms. Whitlock is planning to sell the building","An elevator recently stopped working","A new heating system was installed"],"Báo cáo nhắc đến việc ra giá mua (make an offer) và người bán.","suy luận"],
["What does Mr. Malhotra say should be done first?",["Repairs to the roof","Replacement of the boiler","Painting of the walls","Work on the electrical system"],"Mái đã thấm nước và cần xử lý trước mùa đông.","chi tiết"],
["What problem does Mr. Malhotra mention about the elevator?",["Its maintenance history has not been proven","It does not reach the basement","It is too small for a three-floor office building","Its parts are no longer made"],"Người bán nói có bảo dưỡng nhưng không đưa được giấy tờ. Hết phụ tùng là chuyện của nồi hơi.","diễn đạt lại"],
["What does Mr. Malhotra offer to do?",["Visit the building again for free","Lower the cost of his report","Speak with the seller about a price","Find a company to replace a lock"],"Ông sẽ quay lại xem tầng hầm mà không tính thêm tiền.","diễn đạt lại"]]},
{title:"Hai văn bản: thông cáo nhà máy mới và email",text:`FOR IMMEDIATE RELEASE

Kestrel Foods to Build Plant in Dunmore

June 2 — Kestrel Foods, the maker of Morning Field cereals, announced today that it will build its fourth production plant in Dunmore. Work on the 20,000-square-meter site will begin in August, and the first boxes of cereal are expected to leave the plant fourteen months later.

The plant will create about 260 permanent jobs. Hiring will start next spring with engineers and supervisors, who will spend three months training at the company's plant in Wexley. Machine operators will be hired over the summer.

"Dunmore has good rail connections, and it is surrounded by farms that grow the best oats in the country," said company president Alistair Quinn. "We intend to buy as much as possible from growers within eighty kilometers."

Farmers who wish to become suppliers may write to Bettina Cole at suppliers@kestrelfoods.example.

———

To: suppliers@kestrelfoods.example
From: Joaquin Reyes
Date: June 6
Subject: Oats from Reyes Family Farm

Dear Ms. Cole,

I read about your new plant with great interest. My sister and I run a 310-hectare farm in Tarlow, which is a forty-minute drive from Dunmore, or about fifty kilometers. We have been growing oats for sixteen years, and for the last six of those we have used no chemicals. At present, almost our entire crop goes to a single buyer abroad, and we would much rather sell closer to home.

I have two questions. First, do you pay more for organic oats? Second, our contract with our present buyer runs until the end of next year, so we could not deliver anything before then. Would that be a problem? If I have understood your announcement correctly, it should fit your plans rather well.

You would be welcome to visit us at any time, although the fields are at their best just before the harvest in late July.

Sincerely,
Joaquin Reyes`,qs:[
["What does the press release suggest about Kestrel Foods?",["It already operates three plants","It is moving its head office to Dunmore","It has recently changed its president","It sells its products only in Dunmore"],"Nhà máy ở Dunmore là nhà máy thứ tư.","suy luận"],
["According to the press release, who will be trained in Wexley?",["Engineers","Machine operators","Farmers","Train drivers"],"Kỹ sư và giám sát học ba tháng ở Wexley.","chi tiết"],
["Why would Kestrel Foods most likely be interested in Mr. Reyes's farm?",["It is within the preferred distance of the plant","It sells oats at the lowest prices in the region","It is next to a railway station","It is managed by a former employee"],"Hãng muốn mua trong vòng 80 km, trang trại cách khoảng 50 km.","đối chiếu"],
["What does Mr. Reyes want to change about his business?",["Where his crop is sold","How his oats are grown","The size of his farm","The time of his harvest"],"Đang bán gần hết cho một khách nước ngoài, muốn bán gần nhà hơn.","diễn đạt lại"],
["Why does Mr. Reyes believe that the timing will not be a problem?",["The plant will not begin production until the following autumn","The harvest in Tarlow always takes place at the end of July","His contract ends this summer","Hiring will be completed next spring"],"Khởi công tháng Tám, mười bốn tháng sau mới ra sản phẩm, tức là khoảng tháng Mười năm sau, gần lúc hợp đồng cũ của ông hết hạn.","đối chiếu"]]},
{title:"Hai văn bản: lời mời gửi bài hội nghị và email",text:`CALL FOR SPEAKERS
The 9th Packaging Futures Conference
Harbor Hall, Ostergaard · October 14–16

We are looking for speakers who can share practical experience of making packaging lighter, safer, or easier to recycle.

Types of session
Short talk: 20 minutes, one speaker
Workshop: 90 minutes, up to two speakers, limited to 30 participants
Panel: 60 minutes, three to four speakers

What to send
• a title and a description of no more than 200 words
• a short biography of each speaker
• for workshops only, a list of the materials that participants will need

Send your proposal to program@packagingfutures.example by May 31. We will reply to everyone by June 20. Speakers attend the whole conference free of charge. The organizers will also pay for two hotel nights for each workshop leader. Unfortunately, we are not able to cover travel.

Please do not send proposals that advertise a product. They will not be read.

———

To: Ingrid Aalto
From: program@packagingfutures.example
Date: June 17
Subject: Your proposal

Dear Ms. Aalto,

Thank you for your proposal, "From Seaweed to Sandwich Wrap." The committee enjoyed it very much, and we would like to include it in the program.

We do have one request. You proposed a short talk, but several members felt that people will want to touch the material and try making it themselves. Would you consider giving a workshop instead? We could offer you the morning of October 15. If you would like to bring a colleague to help, that would be fine.

If you agree, please send the one additional item that we would need, by July 5 if possible. We would also be grateful for a clearer photograph of you, since the one you sent is too small to print.

If you prefer to keep the original format, we will of course respect that. Just let me know.

Best regards,
Tobias Lindgren
Program Committee`,qs:[
["What is indicated about the conference?",["It has been held before","It lasts for two days","It is organized by a packaging company","It takes place in a hotel"],"Đây là hội nghị lần thứ 9.","suy luận"],
["What type of proposal will be rejected?",["One that promotes a product","One that has two speakers","One that contains fewer than 200 words","One that is about recycling"],"\"Please do not send proposals that advertise a product\".","diễn đạt lại"],
["Why does Mr. Lindgren suggest a different format?",["People would enjoy a hands-on activity","A room is not available for short talks","The topic is too difficult","Another speaker has canceled"],"Người dự muốn chạm vào và tự làm thử vật liệu.","diễn đạt lại"],
["What will Ms. Aalto have to send if she accepts the suggestion?",["A list of materials","A new title","A hotel receipt","A biography"],"Đổi sang workshop thì cần thêm danh sách vật liệu, thứ duy nhất chỉ workshop mới phải gửi.","đối chiếu"],
["What additional benefit would Ms. Aalto receive as a workshop leader?",["Free accommodation","Free entry to the conference","Payment of her travel costs","A printed photograph"],"Người dẫn workshop được trả hai đêm khách sạn. Vào cửa miễn phí thì diễn giả nào cũng có.","đối chiếu"]]},
{title:"Hai văn bản: hợp đồng vệ sinh và email phàn nàn",text:`SERVICE AGREEMENT

Between: Brightway Cleaning ("the Company") and Lomond Dental Center ("the Client")
Start date: January 6

1. Regular service. The Company will clean the Client's offices every weekday between 7 P.M. and 10 P.M. The monthly fee is $1,350.

2. Windows. The outside of all windows will be cleaned once every three months. This is included in the monthly fee.

3. Supplies. The Company provides all cleaning products. The Client provides paper towels and soap.

4. Missed visits. If the Company misses a visit, the Client will receive a credit of $65 on the next bill. If more than three visits are missed in one month, the Client may end this agreement immediately.

5. Ending the agreement. In all other cases, either side may end this agreement by giving sixty days' notice in writing.

———

To: accounts@brightwaycleaning.example
From: Gillian Mbeki, Lomond Dental Center
Date: May 4
Subject: April bill

Hello,

I have just received your bill for April, and I am afraid that it is not correct.

First, nobody came on April 9 or April 22. I reported both dates to your office at the time, yet no credit appears on the bill. Second, you have charged us $120 for "exterior window cleaning." According to our agreement, we should not be paying for this separately.

I would like to add that we are very pleased with Rosa, who has been coming to us since January. She is careful and always checks that the alarm is on before she leaves. As I understand it, both missed visits happened while she was on vacation, so perhaps you simply need a better plan for replacing her.

Please send me a corrected bill. I will pay it as soon as it arrives.

Kind regards,
Gillian Mbeki
Office Manager`,qs:[
["According to the agreement, what must the client supply?",["Soap","Cleaning products","Window cloths","An alarm system"],"Khách cung cấp khăn giấy và xà phòng.","chi tiết"],
["What is the purpose of the e-mail?",["To ask for changes to a bill","To end a service agreement","To request an additional cleaner","To report a broken window"],"Bà Mbeki yêu cầu gửi lại hóa đơn đúng.","mục đích"],
["How much credit should the client receive for the missed visits?",["$130","$65","$120","$195"],"Hai lần bỏ, mỗi lần 65 đô la, tổng 130 đô la.","đối chiếu"],
["Which part of the agreement does Ms. Mbeki refer to when she mentions the $120 charge?",["Section 2","Section 1","Section 3","Section 5"],"Mục 2 ghi lau cửa sổ đã tính trong phí hằng tháng.","đối chiếu"],
["What does Ms. Mbeki suggest about Rosa?",["She is a reliable worker","She made a mistake with an alarm","She has recently been hired","She was absent without permission"],"\"She is careful and always checks...\". Cô nghỉ vì đi nghỉ phép.","suy luận"]]},
{title:"Hai văn bản: quy trình đặt xe công ty và email",text:`TO: All staff
FROM: Fleet Office
SUBJECT: Booking company cars

From October 1, company cars must be booked through the staff website. Requests by telephone will no longer be accepted.

• Bookings can be made up to thirty days in advance.
• Small cars are for trips of one or two people. The two seven-seat vehicles are reserved for groups of four or more.
• For journeys of more than 300 kilometers, you must also have your manager's approval in writing.
• Please return the car with at least half a tank of fuel. Keep your receipts, and hand them in with the key.
• If you need to cancel, do so at least four hours before your booking begins. Staff who fail to cancel three times in one year will not be able to book for sixty days.

Questions? Contact Ned Farrow, extension 118.

———

To: Ned Farrow
From: Claudia Benning
Date: October 12
Subject: Trip to Arlen Falls

Hi, Ned,

I'm trying to book a car for a visit to a customer in Arlen Falls on October 20, but the website keeps refusing. I chose one of the seven-seat vehicles, and I get a message saying "Request not allowed." There will be three of us, but we have to take a lot of samples with us. Six large boxes, in fact, and they won't fit in a small car. I tried it last month, and we had to leave two of them behind.

Could you make an exception? It's 180 kilometers each way, so I've already asked Ms. Osei to sign the form, and I've attached it.

If it isn't possible, I suppose we could take two small cars, but that seems like a waste of fuel. I'm in meetings until three, so an e-mail would be better than a call.

Thanks,
Claudia`,qs:[
["What is the purpose of the memo?",["To explain a new procedure","To advertise some used cars","To announce the closing of an office","To thank employees for saving fuel"],"Thông báo cách đặt xe mới từ ngày 1 tháng Mười.","mục đích"],
["What might happen to employees who repeatedly fail to cancel bookings?",["They will lose access to cars temporarily","They will have to pay for fuel","They will need to speak with Mr. Farrow","They will be charged a fee"],"Ba lần không hủy thì sáu mươi ngày không được đặt xe.","diễn đạt lại"],
["Why was Ms. Benning's request most likely refused?",["Her group is too small","She booked too far in advance","Her destination is too close","She telephoned the Fleet Office"],"Xe bảy chỗ chỉ dành cho nhóm từ bốn người, nhóm của cô có ba.","đối chiếu"],
["Who most likely is Ms. Osei?",["Ms. Benning's manager","A customer in Arlen Falls","An assistant in the Fleet Office","A driver"],"Cả đi và về là 360 km, hơn 300 km nên phải có quản lý duyệt.","đối chiếu"],
["What does Ms. Benning ask Mr. Farrow to do?",["Reply in writing","Call her before three o'clock","Carry some boxes","Repair a small car"],"\"An e-mail would be better than a call\".","diễn đạt lại"]]},
{title:"Ba văn bản: quà tặng doanh nghiệp, đơn hàng và email",text:`THE GOOD PARCEL
Gift boxes that your clients will remember

Orchard Box · $35 — dried fruit, apple juice, and honey
Writer's Box · $48 — a notebook, a wooden pen, and a candle
Tea House Box · $42 — four teas and a hand-painted cup
Night In Box · $55 — a blanket, hot chocolate, and a card game

Order 50 or more boxes, and we will print your company's logo on the lid free of charge. For smaller orders, printing costs $90. Every box can include a card with your own message.

Orders placed by November 20 are guaranteed to arrive before the December holidays.

———

ORDER FORM

Customer: Penrose Insurance
Contact: Dominic Sato
Order date: November 12

Item: Tea House Box     Quantity: 60     Total: $2,520
Logo on lid: Yes
Card message: "Thank you for another year of trust."
Delivery: One address (Penrose Insurance, 5 Quay Street)
Requested delivery date: December 1

———

To: Dominic Sato
From: Harriet Bloom, The Good Parcel
Date: November 15
Subject: Your order

Dear Mr. Sato,

Thank you for choosing us again this year. I am writing because of a problem with one part of your order. The artist who paints our cups has injured her hand, and she will not be able to finish all of them in time. We have 38 ready now.

I can suggest two solutions. We could send you 38 boxes as planned and fill the remaining 22 with a glass cup of the same size. Or you could change those 22 to the box with the notebook and pen. It normally costs six dollars more, but we would not charge you the difference.

Whichever you choose, everything will still reach you on the date you requested. Could you let me know by the end of Monday? I also noticed that your logo file is quite small. If you have a larger one, please send it along with your answer.

With apologies,
Harriet Bloom`,qs:[
["How much will Penrose Insurance pay to have its logo printed?",["Nothing","$42","$48","$90"],"Đặt từ 50 hộp thì in logo miễn phí, đơn này có 60 hộp.","đối chiếu"],
["What is suggested about Mr. Sato?",["He has ordered from The Good Parcel before","He missed an order deadline","He wants boxes sent to several addresses","He works as an artist"],"\"Thank you for choosing us again this year\".","suy luận"],
["Why is there a problem with the order?",["Some items cannot be produced in time","A price was printed incorrectly on a form","A delivery address is missing","A type of tea is sold out"],"Người vẽ cốc bị thương tay nên không kịp vẽ hết.","diễn đạt lại"],
["Which box does Ms. Bloom offer as a replacement?",["The Writer's Box","The Orchard Box","The Night In Box","The Tea House Box"],"Hộp có sổ và bút là Writer's Box, 48 đô la, hơn 6 đô la so với 42.","đối chiếu"],
["When will the order most likely arrive?",["On December 1","On November 15","On November 20","On December 20"],"\"On the date you requested\", mà đơn hàng yêu cầu ngày 1 tháng Mười hai.","đối chiếu"]]},
{title:"Ba văn bản: chuyển văn phòng, sơ đồ tầng và email",text:`MEMO

To: All employees, Calder Publishing
From: Winifred Okafor, Operations
Date: February 3
Subject: Our move to Foundry Lane

We will move to our new building at 60 Foundry Lane over the weekend of March 7 and 8. Please pack your desk by 5 P.M. on Friday, March 6. Each person will receive two boxes. Label them with your name and the number of your new floor. Computers will be moved by the technical team, so please leave them where they are.

You may work from home on Monday, March 9, while the network is being tested. Everyone is expected in the new building on Tuesday.

———

60 FOUNDRY LANE: WHO GOES WHERE

Ground floor — Reception, café, mail room
1st floor — Children's Books, Design
2nd floor — Sales, Marketing
3rd floor — Cookbooks, Travel Guides
4th floor — Accounting, Human Resources, meeting rooms

Quiet rooms are located on the 1st and 3rd floors. Bicycles may be left in the yard behind the building.

———

To: Winifred Okafor
From: Emil Sandoval
Date: February 5
Subject: Two questions about the move

Hi, Winifred,

Thank you for the clear information. I have two quick questions.

First, my team keeps about four hundred recipe books that we use every day to check facts. They would fill at least thirty boxes. Should we pack them ourselves, or will the moving company do it? If it's up to us, we'd need to start a week early.

Second, I see that we'll be on the same floor as one of the quiet rooms. That's lovely, but our test kitchen makes a lot of noise, and it doesn't appear on the plan at all. Is it staying at the old building? We have photographs planned for March 11, so I need to know soon.

By the way, on March 10 I'll be at a book fair in Leipzig, so I'll see the new place a day later than everyone else.

Emil`,qs:[
["What are employees told NOT to pack?",["Their computers","Their books","Their boxes","Their desk items"],"Máy tính do đội kỹ thuật chuyển, để nguyên tại chỗ.","chi tiết NOT"],
["What will happen on March 9?",["A network will be tested","Boxes will be handed out","A café will open","Employees will unpack their desks"],"Nhân viên được làm ở nhà trong lúc thử mạng.","chi tiết"],
["What number should Mr. Sandoval's team write on its boxes?",["3","1","2","4"],"Nhóm dùng sách công thức nấu ăn là Cookbooks, ở tầng 3.","đối chiếu"],
["What is Mr. Sandoval concerned about?",["A facility is missing from a plan","A quiet room is too small","A moving company is too expensive","A book fair has been canceled"],"Bếp thử món không có trên sơ đồ.","diễn đạt lại"],
["When will Mr. Sandoval most likely first work in the new building?",["On March 11","On March 7","On March 9","On March 10"],"Mọi người đến thứ Ba, ngày 10. Anh ở Leipzig hôm đó nên đến trễ một ngày.","đối chiếu"]]},
{title:"Ba văn bản: khóa tiếng Anh, email và hóa đơn",text:`FAIRWEATHER LANGUAGE TRAINING
English courses for companies

Starter Pack — 10 hours, groups of up to 12, at our school only ........ $900
Office Pack — 20 hours, groups of up to 10, at our school or your office ........ $1,700
Focus Pack — 20 hours, groups of up to 5, at your office or online ........ $2,100
Executive Pack — 15 hours, one student, any time and any place ........ $1,950

Every pack includes a level test and all course materials. Lessons at your office that are more than 25 kilometers from our school carry a travel charge of $15 per visit. Companies that buy two or more packs at the same time receive 10 percent off the total price of the packs.

———

To: info@fairweather.example
From: Noriko Hale, Sundial Shipping
Date: August 21
Subject: English lessons for our staff

Hello,

We would like to arrange lessons for two groups. The first is our customer service team. There are eight of them, and they need to feel more confident on the telephone. The second is a group of four ship engineers, who write reports in English. They work at sea for weeks at a time, so their lessons would have to be online.

The customer service team would prefer to have lessons here at our office in Port Merrin, twice a week, for two hours each time. Could both courses begin in the second week of September?

Regards,
Noriko Hale

———

INVOICE No. 3307
Fairweather Language Training
Billed to: Sundial Shipping, Port Merrin
Date: September 2

Office Pack ........ $1,700
Focus Pack ........ $2,100
Discount ........ –$380
Travel charge (10 visits) ........ $150
Total ........ $3,570

Payment is due within 30 days. Lessons may be rescheduled at no charge if we are told by noon on the day before.`,qs:[
["What is included in the price of every pack?",["A test","A dictionary","A certificate","A travel charge"],"\"Every pack includes a level test and all course materials\".","chi tiết"],
["Why is the Starter Pack unsuitable for the customer service team?",["The lessons are not given at the customer's office","The group would be too large for this type of course","It is meant for only one student","It includes too many hours"],"Nhóm muốn học ở văn phòng mình, mà Starter Pack chỉ dạy tại trường.","đối chiếu"],
["What is indicated about the engineers?",["They will take the Focus Pack","They work in customer service","They will visit the school twice a week","They need practice on the telephone"],"Bốn người, học trực tuyến: chỉ Focus Pack hợp cho nhóm nhỏ và học trực tuyến.","đối chiếu"],
["Why did Sundial Shipping receive a discount?",["It ordered more than one pack","It paid within thirty days","It has used the school before","It canceled some lessons"],"Mua từ hai gói cùng lúc được giảm 10 phần trăm.","đối chiếu"],
["What can be concluded about Sundial Shipping's office?",["It is more than 25 kilometers from the school","It has no room for ten people","It is open for only thirty days","It is located in the same building as the school"],"Có phí đi lại nên văn phòng phải cách trường hơn 25 km.","đối chiếu"]]},
{title:"Ba văn bản: bài báo nhà hàng, thực đơn và nhận xét",text:`Dinner on the Old Railway

By Conrad Vale

Few people noticed when the last train left Pinewood Station in 1988. A good many more noticed last month, when the lights came on again. Chef Ottilie Marsh has turned the building into a forty-seat restaurant called Platform Two.

Ms. Marsh grew up a few streets away, and her grandfather sold tickets at the station. She spent twelve years cooking in Copenhagen before she came home. Her menu is short, and it changes on the first day of every month. Only the smoked trout, her grandfather's favorite dish, will always be on it.

Platform Two is open from Wednesday to Sunday. Tables in the old waiting room can be booked online, while the eight seats at the kitchen counter are kept for guests who arrive without a reservation.

———

PLATFORM TWO
Menu for October

To begin
Pumpkin soup with roasted seeds ... $9
Smoked trout on rye bread ... $13

Main dishes
Slow-cooked lamb with plums ... $27
Mushroom pie (vegetarian) ... $21
Grilled sea bass with fennel ... $29

To finish
Pear cake with warm cream ... $10
Cheese from Gallow Farm ... $12

Three courses for $42, Wednesday and Thursday only

———

Review by Annette Voss
Visited on Thursday, October 17

My husband and I hadn't planned to eat out, but we were walking past at seven and decided to try our luck. We were given two seats right away and had a wonderful view of the cooks at work.

We both chose the three-course menu. The soup was good, though it could have used more salt. The mushroom pie, on the other hand, was the best thing I've eaten all year. My husband doesn't usually care for fish, but he finished every bit of his trout and then asked for the recipe. The pear cake was a little dry.

Service was friendly, but slow. We waited forty minutes between our first and second courses. For food this good, I would happily do it again. I only hope that the pie is still there when we come back in November.`,qs:[
["What is suggested about Ms. Marsh?",["She has a family connection to the building","She used to work as a train driver in Denmark","She has never lived abroad","She owns several restaurants"],"Ông của bà từng bán vé ở nhà ga này.","suy luận"],
["Where did Ms. Voss most likely sit?",["At the kitchen counter","In the old waiting room","On the train platform","In a private dining room"],"Cô đến mà không đặt trước, và nhìn thấy đầu bếp làm việc: đó là tám ghế ở quầy bếp.","đối chiếu"],
["How much did Ms. Voss and her husband most likely pay for their food in total?",["$84","$42","$58","$97"],"Thứ Năm có suất ba món 42 đô la, hai người là 84 đô la.","đối chiếu"],
["What did Ms. Voss dislike about her visit?",["The long wait between dishes","The behavior of the staff","The view from her seat","The size of the portions"],"Hai món cách nhau bốn mươi phút.","diễn đạt lại"],
["What might disappoint Ms. Voss when she returns?",["A dish may no longer be offered","The restaurant may be closed on Thursdays","The trout may not be on the menu","The prices may be lower on weekends"],"Thực đơn đổi vào ngày đầu mỗi tháng, chỉ cá hồi hun khói là luôn có, nên bánh nấm có thể không còn.","đối chiếu"]]}
].forEach(push(7));
}
