// Ngân hàng nội dung. Đáp án đúng LUÔN đứng đầu mảng; app tự xáo thứ tự khi hiển thị.
// Chỉ thêm vào CUỐI mỗi danh sách: id lấy theo vị trí nên chèn giữa sẽ làm lệch tiến độ đã lưu.

// từ | phiên âm | loại | nghĩa | ví dụ | dịch
const VOCAB = [
{topic:"Tuyển dụng", words:`
applicant|/ˈæplɪkənt/|n|ứng viên|Each applicant must submit two references.|Mỗi ứng viên phải nộp hai thư giới thiệu.
qualified|/ˈkwɒlɪfaɪd/|adj|đủ trình độ, đủ điều kiện|She is highly qualified for the position.|Cô ấy rất đủ năng lực cho vị trí này.
candidate|/ˈkændɪdət/|n|ứng cử viên|We interviewed five candidates yesterday.|Hôm qua chúng tôi đã phỏng vấn năm ứng viên.
résumé|/ˈrezəmeɪ/|n|sơ yếu lý lịch|Please attach your résumé to the e-mail.|Vui lòng đính kèm sơ yếu lý lịch vào email.
recruit|/rɪˈkruːt/|v|tuyển dụng|The firm plans to recruit ten engineers.|Công ty dự định tuyển mười kỹ sư.
vacancy|/ˈveɪkənsi/|n|vị trí còn trống|There is a vacancy in the sales department.|Phòng kinh doanh đang có một vị trí trống.
probation|/prəˈbeɪʃn/|n|thời gian thử việc|New employees are on probation for three months.|Nhân viên mới thử việc trong ba tháng.
promotion|/prəˈməʊʃn/|n|sự thăng chức; khuyến mãi|He received a promotion after two years.|Anh ấy được thăng chức sau hai năm.
benefits|/ˈbenɪfɪts/|n|phúc lợi|The benefits include health insurance.|Phúc lợi gồm cả bảo hiểm y tế.
supervisor|/ˈsuːpəvaɪzə(r)/|n|người giám sát, cấp trên|Report any problems to your supervisor.|Hãy báo mọi vấn đề cho cấp trên của bạn.
resign|/rɪˈzaɪn/|v|từ chức|The director resigned last month.|Giám đốc đã từ chức tháng trước.
workshop|/ˈwɜːkʃɒp/|n|buổi tập huấn|The workshop covers basic leadership skills.|Buổi tập huấn dạy các kỹ năng lãnh đạo cơ bản.`},
{topic:"Văn phòng", words:`
agenda|/əˈdʒendə/|n|chương trình họp|The first item on the agenda is the budget.|Mục đầu tiên trong chương trình họp là ngân sách.
deadline|/ˈdedlaɪn/|n|hạn chót|The deadline has been extended to Friday.|Hạn chót đã được dời đến thứ Sáu.
colleague|/ˈkɒliːɡ/|n|đồng nghiệp|I will ask a colleague to help you.|Tôi sẽ nhờ một đồng nghiệp giúp bạn.
postpone|/pəˈspəʊn/|v|hoãn lại|The meeting was postponed until next week.|Cuộc họp bị hoãn đến tuần sau.
attend|/əˈtend/|v|tham dự|All managers must attend the seminar.|Mọi quản lý phải tham dự hội thảo.
conference|/ˈkɒnfərəns/|n|hội nghị|The annual conference is held in Singapore.|Hội nghị thường niên được tổ chức tại Singapore.
stationery|/ˈsteɪʃənri/|n|văn phòng phẩm|Stationery is stored in the second cabinet.|Văn phòng phẩm được cất trong tủ thứ hai.
submit|/səbˈmɪt/|v|nộp, đệ trình|Submit your report by noon.|Hãy nộp báo cáo trước buổi trưa.
approve|/əˈpruːv/|v|phê duyệt|The manager approved the request.|Quản lý đã phê duyệt yêu cầu.
department|/dɪˈpɑːtmənt/|n|phòng ban|He transferred to the legal department.|Anh ấy chuyển sang phòng pháp chế.
assign|/əˈsaɪn/|v|phân công, giao|Tasks were assigned to each team member.|Công việc đã được giao cho từng thành viên.
photocopier|/ˈfəʊtəʊkɒpiə(r)/|n|máy photocopy|The photocopier is out of order again.|Máy photocopy lại hỏng rồi.`},
{topic:"Tài chính", words:`
budget|/ˈbʌdʒɪt/|n|ngân sách|The project went over budget.|Dự án đã vượt ngân sách.
invoice|/ˈɪnvɔɪs/|n|hóa đơn (đòi tiền)|Please pay the invoice within thirty days.|Vui lòng thanh toán hóa đơn trong ba mươi ngày.
revenue|/ˈrevənjuː/|n|doanh thu|Revenue rose by eight percent this quarter.|Doanh thu quý này tăng tám phần trăm.
expense|/ɪkˈspens/|n|chi phí|Travel expenses will be reimbursed.|Chi phí đi lại sẽ được hoàn trả.
reimburse|/ˌriːɪmˈbɜːs/|v|hoàn tiền|The company reimbursed me for the taxi.|Công ty đã hoàn lại tiền taxi cho tôi.
profit|/ˈprɒfɪt/|n|lợi nhuận|Profits fell slightly last year.|Lợi nhuận giảm nhẹ vào năm ngoái.
deposit|/dɪˈpɒzɪt/|n|tiền đặt cọc; tiền gửi|A deposit is required to reserve the room.|Cần đặt cọc để giữ phòng.
transaction|/trænˈzækʃn/|n|giao dịch|Every transaction is recorded automatically.|Mọi giao dịch đều được ghi lại tự động.
accountant|/əˈkaʊntənt/|n|kế toán viên|Our accountant prepares the tax forms.|Kế toán của chúng tôi chuẩn bị giấy tờ thuế.
estimate|/ˈestɪmət/|n|bản ước tính, báo giá|The contractor sent us a written estimate.|Nhà thầu đã gửi cho chúng tôi bản báo giá.
afford|/əˈfɔːd/|v|có đủ tiền để|We cannot afford a larger office.|Chúng tôi không đủ tiền thuê văn phòng lớn hơn.
quarterly|/ˈkwɔːtəli/|adj|hằng quý|The quarterly report is due on Monday.|Báo cáo quý phải nộp vào thứ Hai.`},
{topic:"Mua bán", words:`
purchase|/ˈpɜːtʃəs/|v|mua|You can purchase tickets online.|Bạn có thể mua vé trực tuyến.
refund|/ˈriːfʌnd/|n|khoản hoàn tiền|Customers may request a full refund.|Khách hàng có thể yêu cầu hoàn tiền toàn bộ.
warranty|/ˈwɒrənti/|n|bảo hành|The printer comes with a two-year warranty.|Máy in được bảo hành hai năm.
discount|/ˈdɪskaʊnt/|n|giảm giá|Members receive a ten percent discount.|Thành viên được giảm giá mười phần trăm.
receipt|/rɪˈsiːt/|n|biên lai|Keep your receipt as proof of purchase.|Hãy giữ biên lai làm bằng chứng mua hàng.
exchange|/ɪksˈtʃeɪndʒ/|v|đổi|I would like to exchange this shirt.|Tôi muốn đổi chiếc áo này.
defective|/dɪˈfektɪv/|adj|bị lỗi|Defective items will be replaced free of charge.|Hàng lỗi sẽ được thay miễn phí.
merchandise|/ˈmɜːtʃəndaɪs/|n|hàng hóa|All merchandise is inspected before sale.|Mọi hàng hóa đều được kiểm tra trước khi bán.
customer|/ˈkʌstəmə(r)/|n|khách hàng|The customer complained about the delay.|Khách hàng phàn nàn về sự chậm trễ.
brochure|/ˈbrəʊʃə(r)/|n|tờ giới thiệu, tập quảng cáo|The brochure lists all our services.|Tập giới thiệu liệt kê mọi dịch vụ của chúng tôi.
available|/əˈveɪləbl/|adj|có sẵn; rảnh|This model is available in three colors.|Mẫu này có ba màu.
advertise|/ˈædvətaɪz/|v|quảng cáo|They advertise mainly on social media.|Họ chủ yếu quảng cáo trên mạng xã hội.`},
{topic:"Du lịch", words:`
itinerary|/aɪˈtɪnərəri/|n|lịch trình chuyến đi|Your itinerary includes a stop in Tokyo.|Lịch trình của bạn có một điểm dừng ở Tokyo.
departure|/dɪˈpɑːtʃə(r)/|n|sự khởi hành|Check in two hours before departure.|Hãy làm thủ tục hai giờ trước khi khởi hành.
reservation|/ˌrezəˈveɪʃn/|n|sự đặt chỗ|I have a reservation under the name Lee.|Tôi có đặt chỗ dưới tên Lee.
accommodation|/əˌkɒməˈdeɪʃn/|n|chỗ ở|The price includes accommodation and meals.|Giá đã bao gồm chỗ ở và các bữa ăn.
luggage|/ˈlʌɡɪdʒ/|n|hành lý|Please do not leave your luggage unattended.|Vui lòng không để hành lý không người trông.
boarding pass|/ˈbɔːdɪŋ pɑːs/|n|thẻ lên máy bay|Have your boarding pass ready at the gate.|Hãy chuẩn bị sẵn thẻ lên máy bay tại cổng.
delay|/dɪˈleɪ/|n|sự chậm trễ|We apologize for the delay.|Chúng tôi xin lỗi vì sự chậm trễ.
destination|/ˌdestɪˈneɪʃn/|n|điểm đến|The train reached its destination on time.|Tàu đến nơi đúng giờ.
passenger|/ˈpæsɪndʒə(r)/|n|hành khách|Passengers should remain seated.|Hành khách nên ngồi yên tại chỗ.
aisle|/aɪl/|n|lối đi giữa hai hàng ghế|I would prefer an aisle seat.|Tôi muốn ghế cạnh lối đi hơn.
fare|/feə(r)/|n|giá vé (tàu, xe)|Bus fares will increase in May.|Giá vé xe buýt sẽ tăng vào tháng Năm.
transfer|/trænsˈfɜː(r)/|v|chuyển (tàu, chỗ làm, tiền)|Transfer to the Red Line at Central Station.|Hãy chuyển sang tuyến Đỏ tại ga Trung tâm.`},
{topic:"Sản xuất & kho vận", words:`
manufacture|/ˌmænjuˈfæktʃə(r)/|v|sản xuất|The plant manufactures car parts.|Nhà máy sản xuất phụ tùng ô tô.
shipment|/ˈʃɪpmənt/|n|lô hàng|The shipment arrived a day early.|Lô hàng đến sớm một ngày.
warehouse|/ˈweəhaʊs/|n|nhà kho|Extra stock is kept in the warehouse.|Hàng dự trữ được để trong nhà kho.
inventory|/ˈɪnvəntri/|n|hàng tồn kho|We check our inventory every month.|Chúng tôi kiểm hàng tồn kho mỗi tháng.
supplier|/səˈplaɪə(r)/|n|nhà cung cấp|We changed suppliers to reduce costs.|Chúng tôi đổi nhà cung cấp để giảm chi phí.
assembly|/əˈsembli/|n|sự lắp ráp|No tools are needed for assembly.|Không cần dụng cụ để lắp ráp.
equipment|/ɪˈkwɪpmənt/|n|thiết bị (không đếm được)|The equipment must be cleaned daily.|Thiết bị phải được làm sạch hằng ngày.
inspect|/ɪnˈspekt/|v|kiểm tra, thanh tra|Engineers inspect the machines weekly.|Kỹ sư kiểm tra máy móc hằng tuần.
durable|/ˈdjʊərəbl/|adj|bền|The bags are made of durable material.|Những chiếc túi được làm từ chất liệu bền.
efficient|/ɪˈfɪʃnt/|adj|hiệu quả, năng suất|The new system is far more efficient.|Hệ thống mới hiệu quả hơn nhiều.
component|/kəmˈpəʊnənt/|n|linh kiện, bộ phận|One component was missing from the box.|Trong hộp thiếu một linh kiện.
capacity|/kəˈpæsəti/|n|công suất, sức chứa|The factory is operating at full capacity.|Nhà máy đang chạy hết công suất.`},
{topic:"Hợp đồng", words:`
contract|/ˈkɒntrækt/|n|hợp đồng|Both parties signed the contract.|Cả hai bên đã ký hợp đồng.
negotiate|/nɪˈɡəʊʃieɪt/|v|đàm phán|We negotiated a better price.|Chúng tôi đã đàm phán được giá tốt hơn.
comply|/kəmˈplaɪ/|v|tuân thủ (+ with)|All staff must comply with safety rules.|Mọi nhân viên phải tuân thủ quy định an toàn.
expire|/ɪkˈspaɪə(r)/|v|hết hạn|The lease expires at the end of June.|Hợp đồng thuê hết hạn vào cuối tháng Sáu.
renew|/rɪˈnjuː/|v|gia hạn|Would you like to renew your subscription?|Bạn có muốn gia hạn gói đăng ký không?
agreement|/əˈɡriːmənt/|n|thỏa thuận|The two companies reached an agreement.|Hai công ty đã đạt được thỏa thuận.
obligation|/ˌɒblɪˈɡeɪʃn/|n|nghĩa vụ|You are under no obligation to buy.|Bạn không có nghĩa vụ phải mua.
terminate|/ˈtɜːmɪneɪt/|v|chấm dứt|Either side may terminate the contract.|Mỗi bên đều có thể chấm dứt hợp đồng.
confidential|/ˌkɒnfɪˈdenʃl/|adj|bảo mật|This information is strictly confidential.|Thông tin này tuyệt đối bảo mật.
clause|/klɔːz/|n|điều khoản|Read the cancellation clause carefully.|Hãy đọc kỹ điều khoản hủy.
regulation|/ˌreɡjuˈleɪʃn/|n|quy định|New regulations take effect in January.|Các quy định mới có hiệu lực vào tháng Một.
merger|/ˈmɜːdʒə(r)/|n|sự sáp nhập|The merger created the region's largest bank.|Vụ sáp nhập tạo ra ngân hàng lớn nhất khu vực.`},
{topic:"Nhà cửa & sức khỏe", words:`
tenant|/ˈtenənt/|n|người thuê nhà|Tenants pay rent on the first of the month.|Người thuê trả tiền nhà vào ngày đầu tháng.
landlord|/ˈlændlɔːd/|n|chủ nhà|The landlord agreed to fix the heater.|Chủ nhà đồng ý sửa máy sưởi.
renovate|/ˈrenəveɪt/|v|cải tạo, sửa sang|The hotel lobby is being renovated.|Sảnh khách sạn đang được cải tạo.
maintenance|/ˈmeɪntənəns/|n|bảo trì|The elevator is closed for maintenance.|Thang máy ngừng chạy để bảo trì.
utilities|/juːˈtɪlətiz/|n|điện, nước, ga|Utilities are included in the rent.|Tiền điện nước đã gồm trong tiền thuê.
spacious|/ˈspeɪʃəs/|adj|rộng rãi|The apartment has a spacious kitchen.|Căn hộ có gian bếp rộng rãi.
appointment|/əˈpɔɪntmənt/|n|cuộc hẹn|I need to reschedule my appointment.|Tôi cần dời lịch hẹn.
prescription|/prɪˈskrɪpʃn/|n|đơn thuốc|The pharmacy filled my prescription.|Hiệu thuốc đã bán thuốc theo đơn cho tôi.
insurance|/ɪnˈʃʊərəns/|n|bảo hiểm|Does your insurance cover dental care?|Bảo hiểm của bạn có chi trả nha khoa không?
symptom|/ˈsɪmptəm/|n|triệu chứng|Describe your symptoms to the nurse.|Hãy mô tả triệu chứng cho y tá.
physician|/fɪˈzɪʃn/|n|bác sĩ|Consult a physician before you exercise.|Hãy hỏi ý kiến bác sĩ trước khi tập luyện.
relocate|/ˌriːləʊˈkeɪt/|v|chuyển địa điểm|The clinic will relocate to Main Street.|Phòng khám sẽ chuyển đến phố Main.`},
{topic:"Mẫu câu khi nói", words:`
in the foreground|/ɪn ðə ˈfɔːɡraʊnd/|phr|ở phía trước (bức tranh)|In the foreground, a man is reading.|Ở phía trước, một người đàn ông đang đọc.
in the background|/ɪn ðə ˈbækɡraʊnd/|phr|ở phía sau (bức tranh)|In the background, I can see some trees.|Ở phía sau, tôi thấy vài cái cây.
It looks like|/ɪt lʊks laɪk/|phr|trông có vẻ như|It looks like they are having a meeting.|Có vẻ như họ đang họp.
for two reasons|/fə tuː ˈriːznz/|phr|vì hai lý do|I prefer trains for two reasons.|Tôi thích tàu hỏa hơn vì hai lý do.
for example|/fər ɪɡˈzɑːmpl/|phr|ví dụ|For example, I save an hour every day.|Ví dụ, tôi tiết kiệm được một giờ mỗi ngày.
in my experience|/ɪn maɪ ɪkˈspɪəriəns/|phr|theo kinh nghiệm của tôi|In my experience, small teams work faster.|Theo kinh nghiệm của tôi, nhóm nhỏ làm việc nhanh hơn.
that's why|/ðæts waɪ/|phr|đó là lý do|That's why I prefer teamwork.|Đó là lý do tôi thích làm việc nhóm.
it depends on|/ɪt dɪˈpendz ɒn/|phr|còn tùy vào|It depends on the weather.|Còn tùy vào thời tiết.
I'd rather|/aɪd ˈrɑːðə(r)/|phr|tôi thà, tôi thích ... hơn (+ V)|I'd rather stay home on weekends.|Cuối tuần tôi thích ở nhà hơn.
as far as I know|/əz fɑːr əz aɪ nəʊ/|phr|theo tôi được biết|As far as I know, the store is closed today.|Theo tôi được biết, hôm nay cửa hàng đóng cửa.
at the same time|/ət ðə seɪm taɪm/|phr|cùng lúc|He is talking and typing at the same time.|Anh ấy vừa nói vừa gõ cùng lúc.
to be honest|/tə bi ˈɒnɪst/|phr|thật lòng mà nói|To be honest, I don't watch much television.|Thật lòng mà nói, tôi không xem tivi nhiều.`},
{topic:"Mẫu câu khi viết", words:`
I am writing to|/aɪ əm ˈraɪtɪŋ tuː/|phr|tôi viết thư này để|I am writing to ask about your classes.|Tôi viết thư này để hỏi về các lớp học.
unfortunately|/ʌnˈfɔːtʃənətli/|adv|đáng tiếc là|Unfortunately, the lamp arrived broken.|Đáng tiếc là chiếc đèn đến nơi đã bị vỡ.
would it be possible to|/wʊd ɪt bi ˈpɒsəbl tuː/|phr|liệu có thể ... được không|Would it be possible to meet on Friday?|Liệu chúng ta có thể gặp vào thứ Sáu không?
as soon as possible|/əz suːn əz ˈpɒsəbl/|phr|càng sớm càng tốt|Please reply as soon as possible.|Vui lòng trả lời càng sớm càng tốt.
look forward to|/lʊk ˈfɔːwəd tuː/|phr|mong chờ (+ V-ing)|I look forward to hearing from you.|Tôi mong nhận được hồi âm của bạn.
regarding|/rɪˈɡɑːdɪŋ/|prep|liên quan đến|I have a question regarding my order.|Tôi có một câu hỏi liên quan đến đơn hàng.
in addition|/ɪn əˈdɪʃn/|phr|thêm vào đó|In addition, the staff were helpful.|Thêm vào đó, nhân viên rất nhiệt tình.
as a result|/əz ə rɪˈzʌlt/|phr|kết quả là|As a result, we finished early.|Kết quả là chúng tôi xong sớm.
on the other hand|/ɒn ði ˈʌðə hænd/|phr|mặt khác|On the other hand, it is more expensive.|Mặt khác, nó đắt hơn.
in conclusion|/ɪn kənˈkluːʒn/|phr|tóm lại|In conclusion, both sides benefit.|Tóm lại, cả hai bên đều có lợi.
be likely to|/bi ˈlaɪkli tuː/|phr|có khả năng sẽ|Happy workers are likely to stay longer.|Nhân viên hài lòng có khả năng gắn bó lâu hơn.
instead of|/ɪnˈsted əv/|prep|thay vì (+ V-ing / danh từ)|I take the bus instead of driving.|Tôi đi xe buýt thay vì lái xe.`}
].map((t,i)=>({topic:t.topic, words:t.words.trim().split("\n").map((l,j)=>{
  const [w,ipa,pos,vi,ex,exVi]=l.split("|"); return {id:`v${i}-${j}`,topic:i,w,ipa,pos,vi,ex,exVi}; })}));

// Part 2: câu hỏi | đúng | sai | sai | giải thích
const P2 = `
Where is the quarterly report kept?|In the cabinet by the window.|It comes out every three months.|Yes, I reported it to the police last night.|Hỏi "Where" nên cần nơi chốn. "Every three months" bẫy nghĩa của quarterly, "reported" bẫy âm.
When does the training session begin?|Right after lunch.|In the main hall.|The train was late.|Hỏi "When" nên cần thời gian. "train" là bẫy âm giống "training".
Who is in charge of the new project?|Ms. Alvarez is.|It's free of charge.|By next Friday.|Hỏi "Who" nên cần người. "free of charge" lặp từ "charge" với nghĩa khác.
Why was the flight delayed?|Because of the heavy fog.|At gate twelve.|Yes, it's a direct flight to Rome.|Hỏi "Why" nên cần lý do. Câu hỏi Wh- không trả lời bằng Yes/No.
How often do you visit the Osaka office?|About twice a year.|By train, usually.|It's on the fifth floor.|"How often" hỏi tần suất. "By train" chỉ hợp với "How".
Would you like coffee or tea?|Tea, please.|Yes, I made a copy.|He likes it very much.|Câu hỏi lựa chọn: chọn một trong hai. "copy" bẫy âm "coffee".
Haven't you finished the presentation yet?|I just need one more hour.|It was a nice present.|To all of the board members.|Trả lời gián tiếp: cần thêm một giờ, nghĩa là chưa xong.
You've met our new accountant, haven't you?|Yes, at the staff lunch.|The account is closed.|A discount of ten percent.|Câu hỏi đuôi xác nhận: "Yes" kèm thông tin phù hợp. "account" và "discount" là bẫy âm.
Could you help me move these boxes?|Sure, where do they go?|We moved last year.|The box office is closed.|Câu nhờ vả: đồng ý rồi hỏi lại là cách đáp tự nhiên.
How much did the repairs cost?|I haven't seen the bill yet.|A pair of gloves.|It took three days.|Trả lời gián tiếp "chưa thấy hóa đơn". "It took three days" đáp cho "How long".
Which printer should I use?|The one next to the elevator.|I printed ten copies of the report yesterday.|Yes, you should.|"Which" cần chỉ ra một cái cụ thể: "The one...".
Why don't we take a short break?|That sounds like a good idea.|Because it's broken.|No, I didn't take it.|"Why don't we" là lời đề nghị, không phải hỏi lý do.
The air conditioner isn't working.|I'll call the maintenance team.|He works on weekends.|The weather forecast says it will rain.|Câu trần thuật nêu vấn đề: đáp hợp lý là đưa ra cách giải quyết.
Do you know where Mr. Tanaka is?|He's in a meeting until three.|Yes, I know the way to the station.|It's a new wear collection for summer.|Câu hỏi gián tiếp: trọng tâm là "where". Đang họp cho biết ông ấy ở đâu.
What's the fastest way to the airport?|Take the express train.|A two-hour flight.|No, it's not very fast.|Hỏi cách đi: "Take the express train". "flight" chỉ là từ liên quan.
Should I send the contract by e-mail or by post?|Either is fine with me.|I posted it on the wall.|The contact list.|"Either is fine": cách nào cũng được, đáp án hay gặp cho câu hỏi lựa chọn.
Has the shipment from Berlin arrived?|Let me check with the warehouse.|She arrived at the hotel.|A shipping company.|Trả lời gián tiếp: để tôi hỏi kho.
Whose jacket is this?|I think it's Daniel's.|It's made of wool and cotton.|In the closet.|"Whose" hỏi chủ sở hữu nên cần sở hữu cách.
How long have you worked here?|Since the store opened.|It's about two meters long.|About ten kilometers from here.|"How long" hỏi khoảng thời gian: "Since..." phù hợp.
Isn't the library open on Sundays?|Only during the exam period.|A book about history.|Next to the library.|Trả lời gián tiếp: chỉ mở Chủ nhật vào mùa thi.`;

// Part 3 & 4: script = [người nói, lời]; câu hỏi không phụ thuộc giọng nam/nữ
const TALKS = [
{part:3,title:"Đặt phòng khách sạn",script:[
["Receptionist","Good morning, Harbor View Hotel. How can I help you?"],
["Guest","Hi, I have a reservation for two nights starting on Thursday, but my conference has been extended. Could I stay until Sunday instead?"],
["Receptionist","Let me check. We do have rooms on Saturday night, but your current room is already booked. You would have to move to a room on a higher floor."],
["Guest","That's no problem. Will the rate be the same?"],
["Receptionist","It's usually twenty dollars more, but I'll waive the difference for the inconvenience. I'll e-mail you a new confirmation now."]],
qs:[["Why is the guest calling?",["To extend a stay","To cancel a conference","To complain about a room","To ask for directions"],"Khách nói hội nghị kéo dài và muốn ở đến Chủ nhật: gia hạn thời gian lưu trú."],
["What will the guest have to do?",["Change rooms","Pay a deposit","Arrive earlier","Call another hotel"],"\"You would have to move to a room on a higher floor\": phải đổi phòng."],
["What does the receptionist offer to do?",["Keep the original price","Provide free breakfast","Arrange a taxi","Upgrade the conference room"],"\"I'll waive the difference\": bỏ phần chênh lệch, tức là giữ giá cũ."]]},
{part:3,title:"Máy in hỏng",script:[
["Priya","Tom, do you know what's wrong with the printer on this floor? I need fifty copies of the sales handout before two o'clock."],
["Tom","It ran out of toner this morning. I ordered some, but it won't be delivered until tomorrow."],
["Priya","Oh no. The clients from Seoul are coming this afternoon."],
["Tom","Why don't you use the print shop across the street? They're quick, and we have a company account there."],
["Priya","Great idea. I'll send them the file right now and pick up the copies after lunch."]],
qs:[["What is the problem?",["A printer is out of toner","A client is late","A file was deleted","A delivery was damaged"],"\"It ran out of toner this morning\"."],
["What does Tom suggest?",["Using a nearby business","Postponing the meeting","Ordering a new printer","Sharing the file on a screen"],"\"Use the print shop across the street\": dùng tiệm in gần đó."],
["What will Priya most likely do next?",["Send a document","Have lunch with clients","Travel to Seoul","Open an account"],"\"I'll send them the file right now\": từ \"right now\" báo hành động kế tiếp."]]},
{part:3,title:"Kế hoạch ra mắt sản phẩm",script:[
["Marcus","Elena, have you looked at the feedback from the test customers?"],
["Elena","Yes. They loved the design of the new backpack, but several people said the straps were uncomfortable."],
["Marcus","That worries me. The launch is only six weeks away."],
["Elena","I spoke with the factory. They can produce a softer strap, but it would add a week to the schedule."],
["Marcus","A one-week delay is better than bad reviews. Let's tell the marketing team today so they can change the dates in the advertisements."]],
qs:[["What product are the speakers discussing?",["A bag","A chair","A pair of shoes","A jacket"],"\"The new backpack\": ba lô, được diễn đạt lại là \"a bag\"."],
["What did customers dislike?",["The comfort","The color","The price","The size"],"\"The straps were uncomfortable\": quai đeo không thoải mái."],
["What does Marcus want to tell the marketing team?",["That a launch will be delayed","That a factory has closed","That reviews were excellent","That a budget was cut"],"Marcus chấp nhận lùi một tuần và muốn đội marketing đổi ngày trong quảng cáo."]]},
{part:4,title:"Thông báo ở sân bay",script:[
["Announcer","Attention, passengers on Flight 482 to Vancouver. Because of a late-arriving aircraft, your departure time has changed from 3:15 to 4:40. The flight will also leave from a different gate. Please go to Gate 27, not Gate 12. To apologize for the delay, we are offering each passenger a meal voucher. You can collect your voucher at the service desk beside Gate 27. Simply show your boarding pass. Thank you for your patience."]],
qs:[["Why is the flight delayed?",["An aircraft arrived late","The weather is bad","A crew member is ill","A gate is being repaired"],"\"Because of a late-arriving aircraft\"."],
["When will the flight now depart?",["At 4:40","At 3:15","At 4:27","At 4:12"],"Giờ đổi từ 3:15 sang 4:40. 27 và 12 là số cổng, dễ nhầm."],
["What must passengers show to get a voucher?",["A boarding pass","A passport","A receipt","A luggage tag"],"\"Simply show your boarding pass\"."]]},
{part:4,title:"Tin nhắn thoại từ phòng khám",script:[
["Caller","Hello, this is a message for Mr. Park. I'm calling from Greenfield Dental Clinic about your appointment on Wednesday at ten. Unfortunately, Dr. Lewis will be out of town that day. We can offer you the same time on Thursday, or you can see Dr. Shah on Wednesday as planned. Please call us back by five o'clock today to tell us which you prefer. Also, since this is your first visit, please remember to bring your insurance card. Thank you."]],
qs:[["What is the purpose of the message?",["To reschedule an appointment","To announce test results","To request a payment","To advertise a new clinic"],"Bác sĩ Lewis vắng nên phòng khám đề nghị đổi ngày hoặc đổi bác sĩ."],
["What is Mr. Park asked to do by five o'clock?",["Return a phone call","Visit the clinic","Send an e-mail","Pay a bill"],"\"Please call us back by five o'clock today\"."],
["What is suggested about Mr. Park?",["He has not visited the clinic before","He is a dentist","He lives out of town","He has lost his insurance card"],"\"Since this is your first visit\": đây là lần khám đầu."]]},
{part:4,title:"Bài giới thiệu tour nhà máy",script:[
["Guide","Welcome to the Bellmont Chocolate Factory. My name is Chris, and I'll be your guide today. Our tour lasts about forty-five minutes. First, we'll watch a short film about the history of the company. Then we'll walk through the production area, where you must wear the hair nets I'm handing out now. Photography is not allowed in that area, but you can take pictures in the garden afterward. The tour ends at our gift shop, where today only, all visitors will receive a free box of our new orange chocolates."]],
qs:[["What will the visitors do first?",["Watch a film","Visit the garden","Buy gifts","Taste chocolate"],"\"First, we'll watch a short film\"."],
["What is prohibited in the production area?",["Taking photographs","Talking loudly","Wearing hats","Eating food"],"\"Photography is not allowed in that area\"."],
["What will visitors receive at the end?",["A free product","A discount coupon","A photo of the group","A recipe book"],"\"A free box of our new orange chocolates\": một sản phẩm miễn phí."]]},
{part:3,title:"Thuê mặt bằng văn phòng",script:[
["Agent","So, this is the second office I wanted to show you. It's smaller than the first one, but it's much closer to the subway."],
["Client","That's important, because most of our employees don't drive. What about the rent?"],
["Agent","It's eighteen hundred a month, and that includes utilities."],
["Client","Hmm, that's slightly above our budget. Is the owner willing to negotiate?"],
["Agent","Possibly, if you sign a two-year lease instead of a one-year lease. I can give her a call this afternoon."],
["Client","Please do. In the meantime, I'll send some photos to my business partner."]],
qs:[["What advantage of the office does the agent mention?",["Its location","Its size","Its furniture","Its view"],"\"Much closer to the subway\": ưu điểm về vị trí. Văn phòng này nhỏ hơn nên \"size\" sai."],
["What might lower the rent?",["Signing a longer lease","Paying in cash","Sharing the space","Moving in immediately"],"\"If you sign a two-year lease\": ký hợp đồng dài hơn."],
["What does the client plan to do?",["Contact a partner","Call the owner","Visit another building","Take the subway"],"\"I'll send some photos to my business partner\". Người gọi chủ nhà là nhân viên môi giới."]]},
{part:4,title:"Bài phát biểu trong cuộc họp",script:[
["Director","Before we finish, I have some news about our customer service center. As you know, callers have been waiting an average of nine minutes to speak to someone. That's simply too long. So, starting in March, we'll be introducing an online chat service. Now, some of you may be worried about learning another system. Don't be. We tested it with the Denver team, and they needed only one afternoon of training. I'm passing around a sign-up sheet. Please choose a training session that fits your schedule."]],
qs:[["What problem does the speaker mention?",["Long waiting times","High costs","A lack of staff","Broken equipment"],"\"Callers have been waiting an average of nine minutes\"."],
["Why does the speaker mention the Denver team?",["To show that a system is easy to learn","To announce a transfer","To compare sales results","To introduce new managers"],"Câu hỏi hàm ý: nhóm Denver chỉ cần một buổi chiều, tức là hệ thống dễ học."],
["What are the listeners asked to do?",["Sign up for a session","Call customers","Test a product","Write a report"],"\"Please choose a training session\" trên tờ đăng ký."]]}
];

// Part 5: câu | đúng | sai | sai | sai | dạng | giải thích
const P5 = `
The marketing team worked ------- to finish the campaign before the holiday.|diligently|diligent|diligence|more diligent|Từ loại|Sau động từ thường "worked" cần trạng từ để bổ nghĩa: diligently.
Ms. Ortega's ------- of the new software impressed the entire board.|demonstration|demonstrate|demonstrated|demonstratively|Từ loại|Sau sở hữu cách "Ms. Ortega's" và trước "of" cần danh từ.
The new assembly line is considerably more ------- than the old one.|efficient|efficiently|efficiency|efficiencies|Từ loại|Sau "is" và "more" cần tính từ mô tả chủ ngữ: efficient.
All visitors must sign in at the front desk ------- entering the building.|before|during|until|while they|Liên từ & giới từ|"before + V-ing": trước khi vào. "during" đi với danh từ, "until" sai nghĩa.
The shipment will be delivered ------- Friday at the latest.|by|until|since|within|Liên từ & giới từ|"by" + mốc thời gian là hạn chót, khớp với "at the latest". "within" đi với khoảng thời gian.
------- the heavy rain, the outdoor concert took place as scheduled.|Despite|Although|Because|However|Liên từ & giới từ|Sau chỗ trống là cụm danh từ và ý đối lập nên dùng "Despite". "Although" cần mệnh đề.
------- the invoice was sent last week, we have not received payment.|Although|Despite|Because of|Therefore|Liên từ & giới từ|Theo sau là mệnh đề, quan hệ nhượng bộ: Although.
Mr. Chen ------- for this company since 2015.|has worked|works|is working|will work|Thì|"since 2015" là dấu hiệu hiện tại hoàn thành.
By the time the manager arrived, the technicians ------- the problem.|had solved|have solved|solve|will solve|Thì|Việc xảy ra trước một mốc quá khứ dùng quá khứ hoàn thành.
The annual report ------- by the finance department next Monday.|will be released|will release|released|has released|Bị động|Báo cáo "được công bố" nên dùng bị động, "next Monday" cần thì tương lai.
Employees are encouraged to submit ------- suggestions by e-mail.|their|them|they|themselves|Đại từ|Trước danh từ "suggestions" cần tính từ sở hữu.
Ms. Kim prepared the entire presentation by -------.|herself|her|hers|she|Đại từ|"by + đại từ phản thân" nghĩa là tự mình làm.
The architect ------- designed the city library will speak tonight.|who|which|whose|whom|Mệnh đề quan hệ|Thay cho người và làm chủ ngữ của "designed": who.
The company ------- headquarters are in Oslo is opening a branch here.|whose|who|which|that|Mệnh đề quan hệ|Quan hệ sở hữu, trụ sở của công ty: whose + danh từ.
If the order ------- before noon, it will ship the same day.|is placed|will be placed|placed|had placed|Câu điều kiện|Điều kiện loại 1: mệnh đề "if" dùng hiện tại đơn; đơn hàng "được đặt" nên là bị động.
If we had known about the traffic, we ------- earlier.|would have left|will leave|had left|leave|Câu điều kiện|Điều kiện loại 3: if + had V3, would have + V3.
Neither the director nor the assistants ------- available this afternoon.|are|is|was|has been|Hòa hợp chủ vị|"Neither A nor B": động từ chia theo B, "assistants" số nhiều nên dùng "are".
Each of the applicants ------- required to complete a form.|is|are|were|have been|Hòa hợp chủ vị|"Each of + danh từ số nhiều" vẫn chia động từ số ít.
The hotel is ------- located near the convention center.|conveniently|convenient|convenience|conveniences|Từ loại|Trước phân từ "located" cần trạng từ. "conveniently located" là cụm hay gặp.
Customers may return any item within thirty days for a full -------.|refund|salary|departure|agenda|Từ vựng|"full refund": hoàn tiền toàn bộ.
Please ------- your receipt in case you need to exchange the product.|keep|make|do|spend|Từ vựng|"keep your receipt": giữ biên lai.
All staff must ------- with the updated safety regulations.|comply|follow|obey|observe|Từ vựng|Chỉ "comply" đi với "with". Ba từ còn lại là ngoại động từ, không cần giới từ.
The board has decided to ------- the meeting until next Tuesday.|postpone|prevent|cancel|remind|Từ vựng|"postpone ... until": hoãn đến. "cancel" là hủy hẳn, không đi với "until next Tuesday".
Our technicians are responsible ------- maintaining the network.|for|of|to|with|Liên từ & giới từ|Cụm cố định "responsible for + V-ing".
The manager is looking forward to ------- the new team members.|meeting|meet|met|be met|Động từ nguyên mẫu & V-ing|"look forward to" có "to" là giới từ nên theo sau là V-ing.
We would appreciate ------- a reply by the end of the week.|receiving|to receive|receive|received|Động từ nguyên mẫu & V-ing|"appreciate + V-ing".
The company plans ------- two new stores in the spring.|to open|opening|open|opened|Động từ nguyên mẫu & V-ing|"plan to + V nguyên mẫu".
Sales figures were much ------- than analysts had predicted.|higher|high|highest|highly|So sánh|Có "than" nên dùng so sánh hơn; "much" nhấn mạnh so sánh hơn.
This is the ------- laptop our company has ever produced.|lightest|lighter|light|lightly|So sánh|"the ... has ever produced" là cấu trúc so sánh nhất.
The seminar was so ------- that many participants signed up for the next one.|informative|informed|information|inform|Từ loại|"so + tính từ + that". Hội thảo "bổ ích, nhiều thông tin": informative.
The ------- instructions made the furniture difficult to assemble.|confusing|confused|confuse|confusion|Từ loại|Hướng dẫn "gây" khó hiểu nên dùng tính từ -ing. "confused" tả cảm giác của người.
Mr. Dubois will be away on business ------- the first week of March.|during|while|when|between|Liên từ & giới từ|"during + cụm danh từ". "while" và "when" cần mệnh đề.
Passengers should not open the doors ------- the train has come to a complete stop.|until|by|during|despite|Liên từ & giới từ|"not ... until": không ... cho đến khi. Theo sau là mệnh đề.
The store offers a wide ------- of kitchen appliances.|selection|select|selective|selectively|Từ loại|"a wide ... of" cần danh từ: a wide selection of.
------- employees who work overtime will receive additional pay.|All|Every|Each|Much|Từ hạn định|"employees" số nhiều nên dùng "All". "Every" và "Each" đi với số ít, "Much" với không đếm được.
We received very ------- complaints about the new packaging.|few|little|a little|much|Từ hạn định|"complaints" đếm được số nhiều: very few. "little" và "much" đi với danh từ không đếm được.
The office will be closed tomorrow ------- a public holiday.|because of|because|although|so that|Liên từ & giới từ|Sau chỗ trống là cụm danh từ nên dùng "because of". "because" cần mệnh đề.
The proposal must be approved ------- construction can begin.|before|despite|due to|during|Liên từ & giới từ|Nối hai mệnh đề, chỉ thứ tự: before. Ba từ còn lại không đi với mệnh đề.
The contract, ------- was signed on Monday, takes effect immediately.|which|that|who|what|Mệnh đề quan hệ|Mệnh đề không xác định nằm giữa hai dấu phẩy: dùng "which", không dùng "that".
Ms. Haddad suggested ------- the budget before the next meeting.|reviewing|to review|reviews|reviewed|Động từ nguyên mẫu & V-ing|"suggest + V-ing".
The factory's production ------- has doubled since the renovation.|capacity|obligation|itinerary|warranty|Từ vựng|"production capacity": công suất sản xuất.
Next month's workshop is open to ------- interested in digital marketing.|anyone|someone's|other|whoever|Đại từ|"anyone (who is) interested in": bất kỳ ai quan tâm. "whoever" cần động từ chia thì.
The list of approved vendors ------- on the company's internal Web site.|is posted|are posted|posting|have posted|Hòa hợp chủ vị|Chủ ngữ thật là "The list" số ít, và danh sách "được đăng": is posted.
One of the elevators ------- out of service since yesterday.|has been|have been|are|were|Hòa hợp chủ vị|"One of + số nhiều" chia số ít; "since yesterday" cần hiện tại hoàn thành.
Ms. Nakamura ------- the Paris office twice last year.|visited|visits|has visited|will visit|Thì|"last year" là thời điểm quá khứ đã kết thúc: quá khứ đơn.
The technicians ------- the server when the power went out.|were updating|are updating|have updated|will update|Thì|Hành động đang diễn ra thì việc khác xen vào: quá khứ tiếp diễn.
All expense reports must ------- by the department head.|be approved|approve|approving|have approved|Bị động|Sau "must" là nguyên mẫu, báo cáo "được duyệt": be approved.
The new branch ------- in 2019 by the company's founder.|was opened|opened|has opened|opens|Bị động|Có "by + người" và "in 2019": bị động quá khứ.
If I ------- the manager, I would hire more staff.|were|am|will be|have been|Câu điều kiện|Điều kiện loại 2 giả định trái hiện tại: If I were, would + V.
------- you need any assistance, please contact the help desk.|Should|Would|Had|Unless|Câu điều kiện|Đảo ngữ loại 1: "Should you need" = "If you need".
The new tablet is as ------- as the previous model.|reliable|more reliable|reliably|most reliable|So sánh|"as + tính từ nguyên cấp + as".
Of the three proposals, Mr. Silva's was the ------- expensive.|least|less|lesser|little|So sánh|So sánh trong ba đối tượng và có "the": least.
The hotel ------- we stayed last month has been sold.|where|which|who|whose|Mệnh đề quan hệ|Thay cho nơi chốn, sau đó là mệnh đề đủ chủ vị: where.
The candidate avoided ------- the question about her last job.|answering|to answer|answer|answered|Động từ nguyên mẫu & V-ing|"avoid + V-ing".
Several ------- have expressed interest in buying the property.|investors|investor|investing|investment|Từ loại|"Several" + danh từ số nhiều, và chỉ người mới "bày tỏ quan tâm": investors.
There is very ------- information available about the product.|little|few|many|several|Từ hạn định|"information" không đếm được nên dùng "little".
------- of the two printers is working properly.|Neither|None|All|Every|Từ hạn định|Nói về hai vật và động từ số ít "is": Neither. "None" và "All" dùng cho ba trở lên.
The company will ------- a survey to learn what customers want.|conduct|contain|consist|convince|Từ vựng|Cụm cố định "conduct a survey": tiến hành khảo sát.
Please read the instructions ------- before using the machine.|thoroughly|hardly|nearly|formerly|Từ vựng|"đọc kỹ": thoroughly. "hardly" là hầu như không, "nearly" là gần như, "formerly" là trước đây.
Sales have increased ------- since the new website was launched.|significantly|significant|significance|signify|Từ loại|Bổ nghĩa cho động từ "have increased" cần trạng từ: significantly.
All visitors must ------- their identification at the front gate.|present|presenting|presented|to present|Trợ động từ|Sau "must" là động từ nguyên mẫu không "to": present.
Employees ------- wear formal clothes on Fridays, although many still choose to do so.|do not have to|must not|cannot|had better not|Trợ động từ|Nhiều người vẫn chọn mặc nên đây là việc không bắt buộc: do not have to.
Once the repairs are complete, the plant will ------- operate at full capacity.|be able to|can|able to|could|Trợ động từ|Sau "will" không dùng can; dùng be able to.
You had better ------- the contract carefully before you sign it.|read|to read|reading|have read|Trợ động từ|had better + động từ nguyên mẫu.
The technician suggested that the noise ------- be coming from the fan.|might|ought|has|able|Trợ động từ|Suy đoán không chắc chắn: might be. "ought" phải có "to".
The hotel can store your ------- until your flight this evening.|luggage|luggages|a luggage|luggage's|Danh từ đếm được|"luggage" không đếm được: không thêm s, không dùng a.
The company received a large ------- of applications for the position.|number|amount|much|deal|Danh từ đếm được|"applications" đếm được số nhiều nên dùng a large number of.
Very ------- information was given about the reason for the delay.|little|few|many|a few|Danh từ đếm được|"information" không đếm được nên dùng little.
Our consultant offered two useful ------- of advice on reducing waste.|pieces|piece|advices|numbers|Danh từ đếm được|"advice" không đếm được, muốn đếm dùng pieces of advice.
All of the new laboratory ------- has been tested and approved.|equipment|equipments|machines|devices|Danh từ đếm được|Động từ "has" số ít nên cần danh từ không đếm được: equipment.
Passengers are reminded ------- to leave their bags unattended.|not|no|never to|don't|Phủ định|Phủ định của to V: not to leave.
There were hardly ------- seats left when we arrived at the seminar.|any|no|none|some|Phủ định|"hardly" đã mang nghĩa phủ định nên đi với any.
------- of the two proposals was approved by the board.|Neither|None|Nobody|No|Phủ định|Có hai đề xuất và cả hai đều không: neither.
Because of the storm, the ferry did not ------- the harbor until noon.|leave|left|leaves|leaving|Phủ định|Sau "did not" là động từ nguyên mẫu.
The new model ------- needs repairs, which is why customers recommend it.|seldom|does not|always|no|Phủ định|Khách khen nên máy ít khi phải sửa: seldom. Đứng trước "needs" không dùng "does not".`;

const P6 = [
{title:"Thư báo gia hạn thẻ thư viện",text:`To: Members of Riverside Library
Subject: Your membership

Dear Member,

Your library card will [1] on 30 September. To continue borrowing books, please renew your membership [2] that date. Renewal takes only a few minutes and can be completed online or at the front desk.

This year, we have also added more than two thousand e-books to our collection. [3] They can be read on any phone or tablet.

If you have any questions, our staff will be happy to [4] you.

Riverside Library`,
qs:[["Chỗ trống [1]",["expire","hire","explore","require"],"Thẻ thư viện \"hết hạn\": expire.","Từ vựng"],
["Chỗ trống [2]",["before","since","among","while"],"Gia hạn trước ngày đó: before + mốc thời gian.","Liên từ & giới từ"],
["Chỗ trống [3]",["These are available to all members at no extra cost.","The library was built in 1964.","Please return your card to the front desk.","The café is closed on weekends."],"\"These\" thay cho e-books, và câu sau \"They can be read...\" tiếp tục nói về e-books.","Chèn câu"],
["Chỗ trống [4]",["assist","assistance","assisting","assistant"],"\"be happy to + V nguyên mẫu\": assist.","Từ loại"]]},
{title:"Thông báo sửa bãi đỗ xe",text:`MEMO
To: All employees
From: Facilities Department

The north parking area [1] from Monday, 6 May, to Friday, 10 May. During this time, workers will repair the surface and install new lights.

[2] Employees who normally park in the north area should use the south parking area. Because space there is limited, we [3] recommend sharing a car or taking public transportation if possible.

We apologize for any [4] and thank you for your cooperation.`,
qs:[["Chỗ trống [1]",["will be closed","was closed","closing","has closed"],"Kế hoạch sắp tới và bãi xe \"bị đóng\": tương lai bị động.","Bị động"],
["Chỗ trống [2]",["Other parking arrangements have been made.","The lights were purchased last year.","Employees are paid on Friday.","The cafeteria menu has changed."],"Câu sau hướng dẫn đỗ ở bãi phía nam, nên câu dẫn hợp lý là đã có sắp xếp chỗ đỗ khác.","Chèn câu"],
["Chỗ trống [3]",["strongly","strong","strength","stronger"],"Trước động từ \"recommend\" cần trạng từ: strongly recommend.","Từ loại"],
["Chỗ trống [4]",["inconvenience","ingredient","investment","invitation"],"\"We apologize for any inconvenience\": xin lỗi vì sự bất tiện.","Từ vựng"]]}
];

const P7 = [
{title:"Quảng cáo việc làm",text:`FRONT DESK ASSISTANT
Lakeside Fitness Center

We are looking for a friendly and organized person to join our team. Duties include greeting members, answering the phone, and scheduling classes.

Requirements:
• At least one year of customer service experience
• Ability to work on weekends
• Basic computer skills

Experience in a gym is helpful but not necessary. All staff members receive free use of the center and discounts at our café.

To apply, e-mail your résumé to Dana Wells at jobs@lakesidefitness.example by 15 August. Interviews will be held the following week.`,
qs:[["What is NOT a requirement for the job?",["Experience working in a gym","Availability on weekends","Customer service experience","Basic computer skills"],"\"Experience in a gym is helpful but not necessary\": có thì tốt, không bắt buộc.","Chi tiết NOT"],
["What benefit do employees receive?",["Free use of the center","Free meals","Paid vacations","Transportation"],"\"Free use of the center\". Ở quán café chỉ được giảm giá, không phải miễn phí.","Chi tiết"],
["What will happen after 15 August?",["Applicants will be interviewed","The center will reopen","Classes will be canceled","Membership prices will rise"],"\"Interviews will be held the following week\".","Chi tiết"]]},
{title:"Email về đơn hàng",text:`From: Grace Lin
To: Customer Service, Oakwood Furniture
Date: 3 June
Subject: Order 55810

Hello,

I ordered a dining table and four chairs from your Web site on 20 May. The delivery arrived yesterday, and the driver was very careful and polite. However, when I opened the boxes, I found only three chairs. One of them also has a deep scratch on the back.

I am hosting a family dinner on 14 June, so I would like to receive the missing chair and a replacement for the damaged one before then. I have attached photographs and a copy of my receipt.

Please let me know when I can expect the delivery.

Grace Lin`,
qs:[["Why did Ms. Lin write the e-mail?",["To report a problem with an order","To praise a new product","To cancel an order","To ask about a job"],"Thiếu một ghế và một ghế bị xước: báo sự cố đơn hàng.","Mục đích"],
["How many chairs does Ms. Lin want the company to send?",["Two","One","Three","Four"],"Một ghế còn thiếu cộng một ghế thay cho ghế xước: hai ghế.","Suy luận"],
["What is suggested about the delivery driver?",["The driver provided good service","The driver arrived late","The driver damaged the table","The driver assembled the chairs"],"\"The driver was very careful and polite\".","Suy luận"]]},
{title:"Bài báo địa phương",text:`Market Street to Welcome Cyclists

MILLTON (12 March) — The city council voted on Tuesday to build a bicycle lane along Market Street. Work will begin in April and should be finished by the end of July.

Some shop owners had opposed the plan because it removes forty parking spaces. In response, the city will allow free evening parking at the nearby Grant Street garage. "That solved the issue for me," said Rosa Bianchi, who owns a bakery on Market Street. "And I expect cyclists to stop in for breakfast."

A similar lane on Hill Avenue, completed two years ago, led to a rise in the number of visitors to local businesses.`,
qs:[["What is the article mainly about?",["A plan for a new bicycle lane","The opening of a bakery","A new parking garage","A cycling competition"],"Tiêu đề và câu đầu: hội đồng thành phố bỏ phiếu xây làn xe đạp.","Ý chính"],
["The word \"opposed\" in paragraph 2 is closest in meaning to",["objected to","supported","designed","forgotten"],"oppose = phản đối = object to.","Từ đồng nghĩa"],
["What is indicated about the Hill Avenue lane?",["It was good for local businesses","It is still being built","It was unpopular","It removed forty parking spaces"],"\"Led to a rise in the number of visitors to local businesses\". 40 chỗ đỗ là của Market Street.","Chi tiết"]]},
{title:"Chuỗi tin nhắn",text:`Hana Mori (9:12 A.M.)  Hi, Luis. I'm at the convention center, but our banner isn't here.
Luis Romero (9:14 A.M.)  It should be with the other materials. Did you check the long blue box?
Hana Mori (9:17 A.M.)  Yes. It only has the table covers and brochures.
Luis Romero (9:18 A.M.)  Oh, I see it. It's behind my desk.
Hana Mori (9:19 A.M.)  The doors open at 10:30. Can someone bring it over?
Luis Romero (9:20 A.M.)  I'm on it. I'll leave now and be there in forty minutes.
Hana Mori (9:21 A.M.)  Perfect. I'll set up the table while I wait.`,
qs:[["What problem does Ms. Mori mention?",["An item is missing","A door is locked","A brochure has an error","A table is broken"],"\"Our banner isn't here\": thiếu băng rôn.","Chi tiết"],
["At 9:20 A.M., what does Mr. Romero most likely mean when he writes, \"I'm on it\"?",["He will take care of the matter","He is standing on a table","He is already at the center","He is on the telephone"],"Hana nhờ mang băng rôn đến; \"I'm on it\" nghĩa là để tôi lo.","Hàm ý"],
["When will Mr. Romero probably arrive?",["Around 10:00","Around 9:20","Around 10:30","Around 11:00"],"9:20 cộng 40 phút là 10:00, trước giờ mở cửa 10:30.","Suy luận"]]},
{title:"Hai văn bản: lịch lớp và email",text:`EASTSIDE COOKING SCHOOL: June classes

Italian Basics       Mondays, 6:00 P.M.      $45
Baking Bread         Tuesdays, 10:00 A.M.    $40
Thai Favorites       Thursdays, 6:30 P.M.    $50
Weekend Brunch       Saturdays, 9:00 A.M.    $35

Classes with fewer than five students will be canceled, and fees will be refunded.

———

From: Eastside Cooking School
To: Martin Cole
Date: June 2

Dear Mr. Cole,

Thank you for registering for our Thursday class. Unfortunately, only three people have signed up, so we are unable to offer it this month. Your payment will be returned within five business days.

If you would still like to join us in June, there are places left in another evening class. As an apology, we would be happy to offer you ten dollars off the regular price.

Eastside Cooking School`,
qs:[["Which class did Mr. Cole register for?",["Thai Favorites","Italian Basics","Baking Bread","Weekend Brunch"],"Email nói lớp thứ Năm; đối chiếu lịch thì thứ Năm là Thai Favorites.","Đối chiếu"],
["Why was the class canceled?",["Too few people registered","The teacher is ill","The kitchen is being repaired","The fee was not paid"],"Chỉ ba người đăng ký, ít hơn mức tối thiểu năm người.","Chi tiết"],
["How much would Mr. Cole pay for the class suggested in the e-mail?",["$35","$45","$40","$50"],"Lớp buổi tối còn lại là Italian Basics giá $45, giảm $10 còn $35. Cần ghép cả hai văn bản.","Đối chiếu"]]},
{title:"Thông báo thay đổi chính sách",text:`NOTICE TO ALL TENANTS
Westbrook Apartments

Beginning 1 October, packages will no longer be accepted at the front office. The number of deliveries has more than doubled in the past year, and our staff can no longer store them safely.

Instead, electronic lockers have been installed beside the mail room. When a package arrives, you will receive a text message with a six-digit code. Packages must be collected within three days. After that, they will be returned to the sender.

To use the lockers, tenants must register a mobile phone number with the office before 25 September. Items that are too large for the lockers will be delivered directly to your door, so please arrange to be at home.`,
qs:[["Why is the policy changing?",["The office receives too many packages","Some packages were stolen","The office is moving","Tenants asked for longer hours"],"\"The number of deliveries has more than doubled\": quá nhiều bưu kiện.","Chi tiết"],
["What must tenants do before 25 September?",["Provide a phone number","Collect their packages","Pay a storage fee","Choose a locker"],"\"Register a mobile phone number with the office\".","Chi tiết"],
["What will happen to a package that is not collected in three days?",["It will be sent back","It will be moved to the office","It will be delivered to the door","It will be thrown away"],"\"Returned to the sender\" được diễn đạt lại thành \"sent back\".","Chi tiết"]]}
];

const PARTS = {
2:{name:"Hỏi đáp",real:25,sec:"L",tip:"Nghe kỹ từ đầu tiên (Where, When, Who...). Đáp án lặp lại âm của câu hỏi thường là bẫy, và câu hỏi Wh- không trả lời Yes/No."},
3:{name:"Hội thoại",real:39,sec:"L",tip:"Đọc ba câu hỏi trước khi bấm nghe. Đáp án thường diễn đạt lại lời thoại bằng từ khác và theo đúng thứ tự câu hỏi."},
4:{name:"Bài nói",real:30,sec:"L",tip:"Câu đầu cho biết ai nói và nói về việc gì. Để ý \"first\", \"please\", \"however\" vì thông tin được hỏi hay nằm ngay sau đó."},
5:{name:"Điền câu",real:30,sec:"R",tip:"Nhìn bốn đáp án trước: cùng gốc từ là câu từ loại, chỉ cần xem từ đứng cạnh chỗ trống. Đặt mục tiêu khoảng 20 giây mỗi câu."},
6:{name:"Điền đoạn",real:16,sec:"R",tip:"Đọc cả câu trước và sau chỗ trống. Với câu chèn, tìm đại từ như \"these\", \"they\" để nối ý."},
7:{name:"Đọc hiểu",real:54,sec:"R",tip:"Đọc câu hỏi trước, tìm từ khóa trong bài rồi mới đọc kỹ. Câu có NOT cần loại trừ từng đáp án."}
};

const rowsOf=s=>s.trim().split("\n").map(l=>l.split("|"));
const UNITS=[
 ...rowsOf(P2).map((a,i)=>({id:`p2-${i+1}`,part:2,ask:a[0],qs:[{q:"Chọn câu đáp phù hợp nhất",o:a.slice(1,4),e:a[4],tag:"Hỏi đáp"}]})),
 ...TALKS.map((t,i)=>({...t,id:`p${t.part}-t${i+1}`,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:t.part==3?"Hội thoại":"Bài nói"}))})),
 ...rowsOf(P5).map((a,i)=>({id:`p5-${i+1}`,part:5,qs:[{q:a[0],o:a.slice(1,5),e:a[6],tag:a[5]}]})),
 ...P6.map((t,i)=>({id:`p6-${i+1}`,part:6,title:t.title,text:t.text,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:q[3]}))})),
 ...P7.map((t,i)=>({id:`p7-${i+1}`,part:7,title:t.title,text:t.text,qs:t.qs.map(q=>({q:q[0],o:q[1],e:q[2],tag:"Đọc: "+q[3].toLowerCase().replace("not","NOT")}))}))
];
// Xáo đáp án cố định theo id, để mỗi lần mở lại vẫn cùng thứ tự
const prep=u=>u.qs.forEach((q,k)=>{
  q.id=u.id+"."+k; q.u=u.id; q.part=u.part;
  let h=2166136261; for(const c of q.id+"toeic") h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;
  const rnd=()=>{h=(h+0x6D2B79F5)>>>0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const ix=q.o.map((_,i)=>i); for(let i=ix.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[ix[i],ix[j]]=[ix[j],ix[i]]}
  q.o=ix.map(i=>q.o[i]); q.a=ix.indexOf(0);
});
UNITS.forEach(prep);
