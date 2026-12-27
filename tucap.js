// 300 từ và cụm từ theo bốn bậc, khó dần: mỗi bậc 5 chủ đề, mỗi chủ đề 15 từ. Nạp sau tuvung.js để mã của các từ cũ không đổi.
// Phiên âm, nghĩa và câu ví dụ tự soạn. Chỉ thêm vào CUỐI để không lệch tiến độ.
// [bậc, chủ đề, từ | phiên âm | loại | nghĩa | ví dụ | dịch]
const VBAC=[["Cơ bản","Đồ vật, đường phố, việc hằng ngày. Hợp với mức khoảng 400."],["Trung cấp","Thư từ, mua bán, lịch làm việc, từ nối. Hợp với mức 500 đến 600."],["Khá","Quản lý, tài chính, kỹ thuật, cụm động từ. Hợp với mức 600 đến 700."],["Nâng cao","Từ trang trọng trong hợp đồng, báo cáo, bài đọc dài. Hướng tới 750 trở lên."]];
[
[1,"Đồ vật quanh ta",`
folder|/ˈfəʊldə(r)/|n|bìa hồ sơ, thư mục|Put the letters in the blue folder.|Hãy để các lá thư vào bìa hồ sơ màu xanh.
notebook|/ˈnəʊtbʊk/|n|quyển sổ|She writes every idea in her notebook.|Cô ấy viết mọi ý tưởng vào quyển sổ.
scissors|/ˈsɪzəz/|n|cái kéo|I need scissors to open this bag.|Tôi cần cái kéo để mở túi này.
tape|/teɪp/|n|băng keo|Close the box with some tape.|Hãy dán thùng lại bằng ít băng keo.
shelf|/ʃelf/|n|kệ, giá|The cups are on the top shelf.|Mấy cái cốc ở trên kệ cao nhất.
cabinet|/ˈkæbɪnət/|n|tủ (đựng đồ, hồ sơ)|There is more paper in the cabinet.|Còn giấy ở trong tủ.
wallet|/ˈwɒlɪt/|n|ví tiền|He left his wallet in the taxi.|Anh ấy để quên ví tiền trên taxi.
battery|/ˈbætri/|n|pin|My phone needs a new battery.|Điện thoại của tôi cần pin mới.
trash can|/ˈtræʃ kæn/|n|thùng rác|The trash can is behind the door.|Thùng rác ở sau cánh cửa.
button|/ˈbʌtn/|n|nút bấm, khuy áo|Press the red button to stop.|Hãy bấm nút đỏ để dừng.
mirror|/ˈmɪrə(r)/|n|gương|A large mirror hangs on the wall.|Một chiếc gương lớn treo trên tường.
curtain|/ˈkɜːtn/|n|rèm cửa|Please close the curtain before the movie.|Hãy kéo rèm lại trước khi chiếu phim.
carpet|/ˈkɑːpɪt/|n|tấm thảm|Someone spilled coffee on the carpet.|Ai đó làm đổ cà phê lên tấm thảm.
lamp|/læmp/|n|cái đèn|The lamp on my desk is too bright.|Cái đèn trên bàn tôi sáng quá.
towel|/ˈtaʊəl/|n|khăn tắm, khăn lau|The hotel gives every guest a clean towel.|Khách sạn đưa mỗi khách một chiếc khăn sạch.`],
[1,"Trên đường phố",`
sidewalk|/ˈsaɪdwɔːk/|n|vỉa hè|Two men are sweeping the sidewalk.|Hai người đàn ông đang quét vỉa hè.
crosswalk|/ˈkrɒswɔːk/|n|vạch qua đường|Wait for the green light at the crosswalk.|Hãy chờ đèn xanh ở vạch qua đường.
intersection|/ˌɪntəˈsekʃn/|n|ngã tư, giao lộ|Turn left at the next intersection.|Hãy rẽ trái ở ngã tư kế tiếp.
traffic light|/ˈtræfɪk laɪt/|n|đèn giao thông|The traffic light on our street is broken.|Đèn giao thông trên phố chúng tôi bị hỏng.
corner|/ˈkɔːnə(r)/|n|góc (phố, phòng)|There is a pharmacy on the corner.|Có một hiệu thuốc ở góc phố.
bridge|/brɪdʒ/|n|cây cầu|The new bridge is only for bicycles.|Cây cầu mới chỉ dành cho xe đạp.
entrance|/ˈentrəns/|n|lối vào|Let's meet at the main entrance.|Mình gặp nhau ở lối vào chính nhé.
exit|/ˈeksɪt/|n|lối ra|The exit is next to the café.|Lối ra ở cạnh quán cà phê.
parking lot|/ˈpɑːkɪŋ lɒt/|n|bãi đỗ xe|The parking lot was full by nine.|Đến chín giờ bãi đỗ xe đã đầy.
pedestrian|/pəˈdestriən/|n|người đi bộ|The driver stopped for a pedestrian.|Tài xế dừng lại nhường một người đi bộ.
fountain|/ˈfaʊntən/|n|đài phun nước|Children are playing near the fountain.|Lũ trẻ đang chơi gần đài phun nước.
bench|/bentʃ/|n|ghế dài|An old man is resting on a bench.|Một ông cụ đang nghỉ trên ghế dài.
vehicle|/ˈviːəkl/|n|xe cộ, phương tiện|Do not leave your vehicle here.|Đừng để xe của bạn ở đây.
vendor|/ˈvendə(r)/|n|người bán hàng|The vendor is selling fresh juice.|Người bán hàng đang bán nước ép tươi.
passerby|/ˌpɑːsəˈbaɪ/|n|người qua đường|A passerby helped us find the station.|Một người qua đường giúp chúng tôi tìm ra nhà ga.`],
[1,"Thời gian",`
already|/ɔːlˈredi/|adv|đã (rồi)|The train has already left.|Tàu đã chạy rồi.
yet|/jet/|adv|chưa, vẫn chưa|The mail hasn't come yet.|Thư vẫn chưa đến.
soon|/suːn/|adv|sớm, chẳng bao lâu nữa|The doctor will see you soon.|Bác sĩ sẽ khám cho bạn ngay thôi.
later|/ˈleɪtə(r)/|adv|sau, lát nữa|I will call you back later.|Lát nữa tôi sẽ gọi lại cho bạn.
recently|/ˈriːsntli/|adv|gần đây|They recently opened a second store.|Gần đây họ mở cửa hàng thứ hai.
immediately|/ɪˈmiːdiətli/|adv|ngay lập tức|Please answer this letter immediately.|Hãy trả lời lá thư này ngay lập tức.
meanwhile|/ˈmiːnwaɪl/|adv|trong lúc đó|Dinner is cooking. Meanwhile, let's set the table.|Bữa tối đang nấu. Trong lúc đó, mình dọn bàn nhé.
weekday|/ˈwiːkdeɪ/|n|ngày trong tuần (thứ Hai đến thứ Sáu)|The office is open every weekday.|Văn phòng mở cửa mọi ngày trong tuần.
midnight|/ˈmɪdnaɪt/|n|nửa đêm|The last bus leaves at midnight.|Chuyến xe buýt cuối chạy lúc nửa đêm.
noon|/nuːn/|n|mười hai giờ trưa|The shop closes at noon on Sundays.|Chủ nhật tiệm đóng cửa lúc mười hai giờ trưa.
daily|/ˈdeɪli/|adj|hằng ngày|Walking is part of her daily life.|Đi bộ là một phần cuộc sống hằng ngày của cô ấy.
weekly|/ˈwiːkli/|adj|hằng tuần|Our weekly meeting is on Tuesday.|Cuộc họp hằng tuần của chúng tôi vào thứ Ba.
monthly|/ˈmʌnθli/|adj|hằng tháng|The monthly ticket costs thirty dollars.|Vé tháng giá ba mươi đô.
temporary|/ˈtemprəri/|adj|tạm thời|This is only a temporary office.|Đây chỉ là văn phòng tạm thời.
upcoming|/ˈʌpkʌmɪŋ/|adj|sắp tới|Everyone is excited about the upcoming trip.|Ai cũng háo hức về chuyến đi sắp tới.`],
[1,"Động từ thường dùng",`
repair|/rɪˈpeə(r)/|v|sửa chữa|He can repair almost any bicycle.|Anh ấy sửa được hầu hết mọi xe đạp.
fix|/fɪks/|v|sửa, chữa cho hết hỏng|Can you fix this chair today?|Hôm nay bạn sửa cái ghế này được không?
park|/pɑːk/|v|đỗ xe|You can park behind the building.|Bạn có thể đỗ xe phía sau tòa nhà.
press|/pres/|v|bấm, ấn|Press this key to begin.|Hãy bấm phím này để bắt đầu.
reach|/riːtʃ/|v|với tới, đến nơi|The child can't reach the door handle.|Đứa bé không với tới tay nắm cửa.
spill|/spɪl/|v|làm đổ, làm tràn|Be careful not to spill the soup.|Cẩn thận đừng làm đổ súp.
turn on|/ˌtɜːn ˈɒn/|phr v|bật (máy, đèn)|Could you turn on the heater?|Bạn bật máy sưởi giúp được không?
turn off|/ˌtɜːn ˈɒf/|phr v|tắt (máy, đèn)|Turn off the lights when you leave.|Hãy tắt đèn khi bạn ra về.
pack|/pæk/|v|đóng gói, xếp hành lý|I have to pack my bag tonight.|Tối nay tôi phải xếp đồ vào túi.
paint|/peɪnt/|v|sơn, vẽ|They will paint the kitchen yellow.|Họ sẽ sơn căn bếp màu vàng.
water|/ˈwɔːtə(r)/|v|tưới nước|Please water the plants on Friday.|Thứ Sáu hãy tưới cây giúp nhé.
carry|/ˈkæri/|v|mang, vác|She can carry both boxes by herself.|Cô ấy tự mang được cả hai thùng.
cross|/krɒs/|v|băng qua|Look both ways before you cross.|Hãy nhìn hai phía trước khi băng qua.
sign|/saɪn/|v|ký tên|Please sign your name at the bottom.|Hãy ký tên bạn ở cuối trang.
arrange|/əˈreɪndʒ/|v|sắp xếp|She will arrange the flowers in a vase.|Cô ấy sẽ cắm hoa vào bình.`],
[1,"Tính từ hay gặp",`
heavy|/ˈhevi/|adj|nặng|This suitcase is too heavy for me.|Chiếc vali này nặng quá sức tôi.
empty|/ˈempti/|adj|trống, rỗng|The last three seats are empty.|Ba ghế cuối đang trống.
full|/fʊl/|adj|đầy|The bus was full this morning.|Sáng nay xe buýt đầy người.
crowded|/ˈkraʊdɪd/|adj|đông đúc|The market is crowded on Saturdays.|Chợ đông đúc vào thứ Bảy.
comfortable|/ˈkʌmftəbl/|adj|thoải mái|Wear comfortable shoes for the tour.|Hãy mang giày thoải mái khi đi tham quan.
dirty|/ˈdɜːti/|adj|bẩn|Leave your dirty boots outside.|Hãy để đôi ủng bẩn ở ngoài.
wet|/wet/|adj|ướt|Be careful, the floor is wet.|Cẩn thận, sàn đang ướt.
dry|/draɪ/|adj|khô|My jacket is not dry yet.|Áo khoác của tôi chưa khô.
broken|/ˈbrəʊkən/|adj|bị hỏng, bị vỡ|The coffee machine is broken again.|Máy pha cà phê lại hỏng rồi.
helpful|/ˈhelpfl/|adj|hữu ích, hay giúp đỡ|The staff at the bank were very helpful.|Nhân viên ngân hàng rất nhiệt tình giúp đỡ.
polite|/pəˈlaɪt/|adj|lịch sự|He wrote a short but polite answer.|Anh ấy viết câu trả lời ngắn nhưng lịch sự.
friendly|/ˈfrendli/|adj|thân thiện|Our new neighbors are friendly.|Hàng xóm mới của chúng tôi thân thiện.
nearby|/ˌnɪəˈbaɪ/|adj|gần đó|We had lunch at a nearby café.|Chúng tôi ăn trưa ở một quán gần đó.
missing|/ˈmɪsɪŋ/|adj|bị thiếu, bị mất|One page of the report is missing.|Bản báo cáo bị thiếu một trang.
delicious|/dɪˈlɪʃəs/|adj|ngon|The soup smells delicious.|Món súp thơm ngon quá.`],

[2,"Thư & thông báo",`
attachment|/əˈtætʃmənt/|n|tệp đính kèm|I couldn't open the attachment in your e-mail.|Tôi không mở được tệp đính kèm trong email của bạn.
reminder|/rɪˈmaɪndə(r)/|n|lời nhắc|This is a reminder about tomorrow's visit.|Đây là lời nhắc về chuyến thăm ngày mai.
reply|/rɪˈplaɪ/|v|trả lời, hồi âm|Please reply by the end of the day.|Vui lòng trả lời trước cuối ngày.
inform|/ɪnˈfɔːm/|v|báo cho biết|We are happy to inform you of the result.|Chúng tôi vui mừng báo cho bạn kết quả.
announce|/əˈnaʊns/|v|thông báo, công bố|The mayor will announce the winner tonight.|Tối nay thị trưởng sẽ công bố người thắng.
inquiry|/ɪnˈkwaɪəri/|n|câu hỏi, thư hỏi thông tin|Thank you for your inquiry about our rooms.|Cảm ơn bạn đã hỏi thông tin về phòng của chúng tôi.
inquire|/ɪnˈkwaɪə(r)/|v|hỏi thông tin|I am calling to inquire about the job.|Tôi gọi để hỏi về công việc.
request|/rɪˈkwest/|n|yêu cầu, lời đề nghị|Your request has been approved.|Yêu cầu của bạn đã được duyệt.
feedback|/ˈfiːdbæk/|n|ý kiến phản hồi|Your feedback helps us do better.|Ý kiến phản hồi của bạn giúp chúng tôi làm tốt hơn.
complain|/kəmˈpleɪn/|v|phàn nàn|Some guests complain about the noise.|Vài vị khách phàn nàn về tiếng ồn.
complaint|/kəmˈpleɪnt/|n|lời phàn nàn|We received only one complaint this month.|Tháng này chúng tôi chỉ nhận một lời phàn nàn.
apologize|/əˈpɒlədʒaɪz/|v|xin lỗi|We apologize for the long wait.|Chúng tôi xin lỗi vì để quý khách chờ lâu.
apology|/əˈpɒlədʒi/|n|lời xin lỗi|Please accept my apology for the mix-up.|Xin nhận lời xin lỗi của tôi vì sự nhầm lẫn.
appreciate|/əˈpriːʃieɪt/|v|cảm kích, trân trọng|I appreciate your quick answer.|Tôi cảm kích câu trả lời nhanh chóng của bạn.
invitation|/ˌɪnvɪˈteɪʃn/|n|lời mời, thiệp mời|She accepted our invitation to speak.|Cô ấy đã nhận lời mời phát biểu của chúng tôi.`],
[2,"Mua sắm & dịch vụ",`
bill|/bɪl/|n|hóa đơn (cần trả)|The electricity bill came this morning.|Hóa đơn tiền điện đến sáng nay.
cost|/kɒst/|n|chi phí|The cost of the trip includes breakfast.|Chi phí chuyến đi đã gồm bữa sáng.
deal|/diːl/|n|thỏa thuận, món hời|Two shirts for ten dollars is a good deal.|Hai áo mười đô là món hời.
label|/ˈleɪbl/|n|nhãn, mác|Read the label before you wash this shirt.|Hãy đọc nhãn trước khi giặt chiếc áo này.
package|/ˈpækɪdʒ/|n|gói hàng, bưu kiện|A package for you is at the front desk.|Có một gói hàng cho bạn ở quầy lễ tân.
packaging|/ˈpækɪdʒɪŋ/|n|bao bì|The new packaging uses less plastic.|Bao bì mới dùng ít nhựa hơn.
payment|/ˈpeɪmənt/|n|khoản tiền trả, việc thanh toán|The first payment is due on May 1.|Khoản tiền đầu tiên đến hạn vào ngày 1 tháng Năm.
price tag|/ˈpraɪs tæɡ/|n|nhãn giá|There is no price tag on this lamp.|Chiếc đèn này không có nhãn giá.
customer service|/ˌkʌstəmə ˈsɜːvɪs/|n|dịch vụ khách hàng|The store is famous for its customer service.|Cửa hàng nổi tiếng về dịch vụ khách hàng.
fee|/fiː/|n|phí, lệ phí|There is a small fee for parking.|Có một khoản phí nhỏ để đỗ xe.
replacement|/rɪˈpleɪsmənt/|n|vật thay thế, người thay thế|They sent a replacement the next day.|Hôm sau họ gửi cái khác thay thế.
guarantee|/ˌɡærənˈtiː/|n|sự bảo đảm, bảo hành|The watch comes with a two-year guarantee.|Đồng hồ có bảo hành hai năm.
clearance sale|/ˈklɪərəns seɪl/|n|đợt bán xả hàng|Everything is half price in the clearance sale.|Mọi thứ giảm nửa giá trong đợt bán xả hàng.
in bulk|/ɪn ˈbʌlk/|phr|với số lượng lớn|It is cheaper to buy rice in bulk.|Mua gạo số lượng lớn thì rẻ hơn.
brand-new|/ˌbrænd ˈnjuː/|adj|mới tinh|He arrived in a brand-new car.|Anh ấy đến trên chiếc xe mới tinh.`],
[2,"Lịch & công việc",`
task|/tɑːsk/|n|nhiệm vụ, việc cần làm|Checking the tickets is an easy task.|Soát vé là một việc dễ.
duty|/ˈdjuːti/|n|bổn phận, nhiệm vụ|Locking the doors is the guard's duty.|Khóa cửa là nhiệm vụ của bảo vệ.
cancel|/ˈkænsl/|v|hủy|We had to cancel the picnic.|Chúng tôi phải hủy buổi dã ngoại.
reschedule|/ˌriːˈʃedjuːl/|v|đổi sang lịch khác|Can we reschedule our meeting for Friday?|Mình đổi lịch họp sang thứ Sáu được không?
prepare|/prɪˈpeə(r)/|v|chuẩn bị|It takes an hour to prepare the room.|Mất một tiếng để chuẩn bị căn phòng.
organize|/ˈɔːɡənaɪz/|v|tổ chức, sắp xếp|Who will organize the staff party?|Ai sẽ tổ chức tiệc nhân viên?
participate|/pɑːˈtɪsɪpeɪt/|v|tham gia|Everyone may participate in the contest.|Ai cũng có thể tham gia cuộc thi.
participant|/pɑːˈtɪsɪpənt/|n|người tham gia|Each participant will get a free T-shirt.|Mỗi người tham gia sẽ nhận một áo thun.
presentation|/ˌpreznˈteɪʃn/|n|bài thuyết trình|Her presentation lasted only ten minutes.|Bài thuyết trình của cô ấy chỉ dài mười phút.
handout|/ˈhændaʊt/|n|tài liệu phát tay|Please look at page two of the handout.|Hãy xem trang hai của tài liệu phát tay.
remain|/rɪˈmeɪn/|v|vẫn còn, ở lại|Please remain in your seats.|Xin hãy ngồi yên tại chỗ.
absent|/ˈæbsənt/|adj|vắng mặt|Two students were absent on Monday.|Hai học viên vắng mặt hôm thứ Hai.
workload|/ˈwɜːkləʊd/|n|khối lượng công việc|My workload is lighter in the summer.|Khối lượng công việc của tôi nhẹ hơn vào mùa hè.
coworker|/ˈkəʊwɜːkə(r)/|n|đồng nghiệp|A coworker drove me home last night.|Tối qua một đồng nghiệp chở tôi về nhà.
suggest|/səˈdʒest/|v|gợi ý, đề nghị|I suggest that we take a break.|Tôi đề nghị chúng ta nghỉ một lát.`],
[2,"Tăng, giảm & thay đổi",`
increase|/ɪnˈkriːs/|v|tăng|The hotel will increase its prices in June.|Khách sạn sẽ tăng giá vào tháng Sáu.
decrease|/dɪˈkriːs/|v|giảm|We expect sales to decrease in winter.|Chúng tôi dự đoán doanh số sẽ giảm vào mùa đông.
improve|/ɪmˈpruːv/|v|cải thiện|A short walk can improve your mood.|Đi bộ một lát có thể cải thiện tâm trạng.
improvement|/ɪmˈpruːvmənt/|n|sự cải thiện|I can see a big improvement in your writing.|Tôi thấy bài viết của bạn cải thiện rõ rệt.
reduce|/rɪˈdjuːs/|v|giảm bớt|These windows reduce the noise from the street.|Những cửa sổ này giảm bớt tiếng ồn từ đường phố.
grow|/ɡrəʊ/|v|tăng trưởng, lớn lên|The town continues to grow every year.|Thị trấn vẫn lớn lên mỗi năm.
growth|/ɡrəʊθ/|n|sự tăng trưởng|The company is proud of its steady growth.|Công ty tự hào về sự tăng trưởng đều đặn.
drop|/drɒp/|v|rơi, giảm xuống|Temperatures will drop after sunset.|Nhiệt độ sẽ giảm sau khi mặt trời lặn.
double|/ˈdʌbl/|v|tăng gấp đôi|They hope to double the number of members.|Họ hy vọng tăng gấp đôi số thành viên.
rapid|/ˈræpɪd/|adj|nhanh chóng|The city has seen rapid change.|Thành phố đã thay đổi nhanh chóng.
gradually|/ˈɡrædʒuəli/|adv|dần dần|Her English is gradually getting better.|Tiếng Anh của cô ấy dần dần tốt lên.
slightly|/ˈslaɪtli/|adv|hơi, một chút|This room is slightly larger than mine.|Phòng này hơi rộng hơn phòng tôi.
average|/ˈævərɪdʒ/|n|mức trung bình|We serve an average of ninety guests a day.|Trung bình mỗi ngày chúng tôi phục vụ chín mươi khách.
at least|/ət ˈliːst/|phr|ít nhất|Arrive at least ten minutes early.|Hãy đến sớm ít nhất mười phút.
rather than|/ˈrɑːðə ðən/|phr|thay vì, hơn là|I would walk rather than wait for the bus.|Tôi thà đi bộ còn hơn chờ xe buýt.`],
[2,"Từ nối & vị trí",`
next to|/ˈnekst tə/|prep|bên cạnh|The bank is next to a flower shop.|Ngân hàng ở bên cạnh một tiệm hoa.
across from|/əˈkrɒs frəm/|prep|đối diện|Our hotel is across from the museum.|Khách sạn của chúng tôi đối diện bảo tàng.
along|/əˈlɒŋ/|prep|dọc theo|They planted trees along the river.|Họ trồng cây dọc theo bờ sông.
throughout|/θruːˈaʊt/|prep|khắp, suốt|Music played throughout the evening.|Nhạc được chơi suốt buổi tối.
within|/wɪˈðɪn/|prep|trong vòng|You will hear from us within a week.|Bạn sẽ nhận tin từ chúng tôi trong vòng một tuần.
despite|/dɪˈspaɪt/|prep|mặc dù, bất chấp|The game continued despite the rain.|Trận đấu vẫn tiếp tục bất chấp trời mưa.
although|/ɔːlˈðəʊ/|conj|mặc dù|Although he was tired, he finished the report.|Mặc dù mệt, anh ấy vẫn làm xong báo cáo.
even though|/ˌiːvn ˈðəʊ/|conj|dù cho|She smiled even though she was nervous.|Cô ấy vẫn mỉm cười dù đang lo lắng.
unless|/ənˈles/|conj|trừ khi|We eat outside unless it rains.|Chúng tôi ăn ngoài trời trừ khi mưa.
however|/haʊˈevə(r)/|adv|tuy nhiên|The room is small. However, it is very bright.|Căn phòng nhỏ. Tuy nhiên, nó rất sáng.
therefore|/ˈðeəfɔː(r)/|adv|vì vậy|The road is closed. Therefore, we will take the train.|Đường bị chặn. Vì vậy, chúng tôi sẽ đi tàu.
otherwise|/ˈʌðəwaɪz/|adv|nếu không thì|Write it down. Otherwise, you will forget it.|Hãy ghi lại. Nếu không thì bạn sẽ quên.
because of|/bɪˈkɒz əv/|prep|bởi vì|The flight was late because of the snow.|Chuyến bay trễ vì tuyết.
as well as|/əz ˈwel əz/|phr|cũng như, và cả|He speaks Thai as well as English.|Anh ấy nói tiếng Thái và cả tiếng Anh.
except for|/ɪkˈsept fɔː(r)/|prep|ngoại trừ|Everyone came except for Daniel.|Mọi người đều đến, ngoại trừ Daniel.`],

[3,"Quản lý & lãnh đạo",`
delegate|/ˈdelɪɡeɪt/|v|giao việc, ủy quyền|Good managers know how to delegate.|Người quản lý giỏi biết cách giao việc.
implement|/ˈɪmplɪment/|v|thực hiện, đưa vào áp dụng|We will implement the new rules in March.|Chúng tôi sẽ áp dụng quy định mới vào tháng Ba.
oversee|/ˌəʊvəˈsiː/|v|giám sát, trông coi|Ms. Tran will oversee the whole project.|Cô Trân sẽ giám sát toàn bộ dự án.
supervise|/ˈsuːpəvaɪz/|v|giám sát (người làm)|He was hired to supervise the night shift.|Anh ấy được thuê để giám sát ca đêm.
restructure|/ˌriːˈstrʌktʃə(r)/|v|tái cơ cấu|The bank plans to restructure two departments.|Ngân hàng dự định tái cơ cấu hai phòng ban.
merge|/mɜːdʒ/|v|sáp nhập|The two schools will merge next year.|Hai trường sẽ sáp nhập vào năm tới.
acknowledge|/əkˈnɒlɪdʒ/|v|thừa nhận, ghi nhận|The firm refused to acknowledge the error.|Công ty không chịu thừa nhận sai sót.
streamline|/ˈstriːmlaɪn/|v|tinh gọn (quy trình)|This program will streamline the hiring process.|Chương trình này sẽ tinh gọn quy trình tuyển người.
collaborate|/kəˈlæbəreɪt/|v|cộng tác|Our two teams often collaborate on designs.|Hai nhóm chúng tôi thường cộng tác làm thiết kế.
consultant|/kənˈsʌltənt/|n|chuyên gia tư vấn|A consultant visited the factory last week.|Tuần trước một chuyên gia tư vấn đến thăm nhà máy.
motivate|/ˈməʊtɪveɪt/|v|tạo động lực|Praise can motivate people more than money.|Lời khen có thể tạo động lực hơn cả tiền.
morale|/məˈrɑːl/|n|tinh thần (của tập thể)|The free lunches raised staff morale.|Bữa trưa miễn phí nâng tinh thần nhân viên.
leadership|/ˈliːdəʃɪp/|n|khả năng lãnh đạo, sự lãnh đạo|The team did well under her leadership.|Nhóm làm tốt dưới sự lãnh đạo của cô ấy.
transition|/trænˈzɪʃn/|n|sự chuyển tiếp|The transition to the new system took a month.|Việc chuyển sang hệ thống mới mất một tháng.
successor|/səkˈsesə(r)/|n|người kế nhiệm|Mr. Hall will train his successor.|Ông Hall sẽ đào tạo người kế nhiệm mình.`],
[3,"Tài chính & số liệu",`
fiscal|/ˈfɪskl/|adj|thuộc về tài chính, tài khóa|Our fiscal year ends in September.|Năm tài chính của chúng tôi kết thúc vào tháng Chín.
net profit|/ˌnet ˈprɒfɪt/|n|lợi nhuận ròng|The café made a small net profit.|Quán cà phê có chút lợi nhuận ròng.
gross|/ɡrəʊs/|adj|tổng (chưa trừ)|Her gross income is higher than mine.|Tổng thu nhập của cô ấy cao hơn tôi.
deficit|/ˈdefɪsɪt/|n|khoản thâm hụt|The city closed its budget deficit in two years.|Thành phố bù xong khoản thâm hụt ngân sách sau hai năm.
exceed|/ɪkˈsiːd/|v|vượt quá|Your bag must not exceed ten kilograms.|Túi của bạn không được vượt quá mười ký.
projection|/prəˈdʒekʃn/|n|con số dự đoán|Actual sales were close to the projection.|Doanh số thực tế gần với con số dự đoán.
lucrative|/ˈluːkrətɪv/|adj|sinh lợi nhiều|Repairing old watches can be lucrative.|Sửa đồng hồ cũ có thể sinh lợi nhiều.
inflation|/ɪnˈfleɪʃn/|n|lạm phát|Wages have not kept up with inflation.|Tiền lương không theo kịp lạm phát.
auditor|/ˈɔːdɪtə(r)/|n|kiểm toán viên|The auditor asked for last year's receipts.|Kiểm toán viên yêu cầu xem biên lai năm ngoái.
installment|/ɪnˈstɔːlmənt/|n|khoản trả góp|The final installment is due in December.|Khoản trả góp cuối cùng đến hạn vào tháng Mười Hai.
compensation|/ˌkɒmpenˈseɪʃn/|n|tiền bồi thường, thù lao|Passengers received compensation for the delay.|Hành khách được bồi thường vì bị trễ.
incentive|/ɪnˈsentɪv/|n|sự khuyến khích, phần thưởng khích lệ|A day off is a good incentive.|Một ngày nghỉ là phần thưởng khích lệ tốt.
itemized|/ˈaɪtəmaɪzd/|adj|liệt kê từng khoản|Could you send me an itemized receipt?|Bạn gửi tôi biên lai liệt kê từng khoản được không?
margin|/ˈmɑːdʒɪn/|n|biên lợi nhuận, khoảng chênh|Supermarkets work with a very thin margin.|Siêu thị hoạt động với biên lợi nhuận rất mỏng.
fund-raising|/ˈfʌndreɪzɪŋ/|n|việc gây quỹ|The fund-raising dinner was a success.|Bữa tối gây quỹ đã thành công.`],
[3,"Vận hành & kỹ thuật",`
malfunction|/ˌmælˈfʌŋkʃn/|n|sự trục trặc|A malfunction stopped the elevator.|Một sự trục trặc làm thang máy dừng lại.
troubleshoot|/ˈtrʌblʃuːt/|v|dò tìm và khắc phục sự cố|A technician will help you troubleshoot the printer.|Kỹ thuật viên sẽ giúp bạn khắc phục sự cố máy in.
breakdown|/ˈbreɪkdaʊn/|n|sự hỏng máy, bảng phân tích chi tiết|The breakdown caused a two-hour delay.|Sự cố hỏng máy gây trễ hai tiếng.
power outage|/ˈpaʊər ˌaʊtɪdʒ/|n|sự cố mất điện|The storm caused a power outage.|Cơn bão gây ra sự cố mất điện.
backup|/ˈbækʌp/|n|bản sao lưu, phương án dự phòng|Always keep a backup of your files.|Hãy luôn giữ một bản sao lưu dữ liệu.
prototype|/ˈprəʊtətaɪp/|n|nguyên mẫu, mẫu thử|The engineers tested the first prototype.|Các kỹ sư đã thử mẫu đầu tiên.
specification|/ˌspesɪfɪˈkeɪʃn/|n|thông số kỹ thuật|Each part must match the specification.|Mỗi bộ phận phải khớp thông số kỹ thuật.
dispose of|/dɪˈspəʊz əv/|phr v|vứt bỏ, xử lý (đồ bỏ)|Please dispose of old batteries safely.|Hãy vứt bỏ pin cũ một cách an toàn.
ventilation|/ˌventɪˈleɪʃn/|n|sự thông gió|The kitchen needs better ventilation.|Căn bếp cần thông gió tốt hơn.
calibrate|/ˈkælɪbreɪt/|v|hiệu chỉnh (máy đo)|We calibrate the scales every month.|Chúng tôi hiệu chỉnh cân mỗi tháng.
sturdy|/ˈstɜːdi/|adj|chắc chắn, vững|You need a sturdy ladder for this job.|Bạn cần một cái thang chắc chắn cho việc này.
leak|/liːk/|n|chỗ rò rỉ|The plumber found a leak under the sink.|Thợ nước tìm ra chỗ rò rỉ dưới bồn rửa.
spare part|/ˌspeə ˈpɑːt/|n|phụ tùng thay thế|We are waiting for a spare part from Korea.|Chúng tôi đang chờ một phụ tùng từ Hàn Quốc.
fragile|/ˈfrædʒaɪl/|adj|dễ vỡ|The glasses are fragile, so wrap them well.|Mấy cái ly dễ vỡ nên hãy gói kỹ.
portable|/ˈpɔːtəbl/|adj|dễ mang theo|He bought a portable speaker for the beach.|Anh ấy mua một chiếc loa dễ mang theo để ra biển.`],
[3,"Sắc thái & mức độ",`
ambitious|/æmˈbɪʃəs/|adj|nhiều tham vọng|It is an ambitious plan for a small company.|Đó là kế hoạch nhiều tham vọng với một công ty nhỏ.
adequate|/ˈædɪkwət/|adj|đủ, thỏa đáng|Is there adequate space for forty people?|Có đủ chỗ cho bốn mươi người không?
apparently|/əˈpærəntli/|adv|nghe nói, có vẻ như|Apparently, the store is moving to Oak Street.|Nghe nói cửa hàng sẽ chuyển sang phố Oak.
considerable|/kənˈsɪdərəbl/|adj|đáng kể|The repairs took a considerable amount of time.|Việc sửa chữa mất một lượng thời gian đáng kể.
inevitable|/ɪnˈevɪtəbl/|adj|không thể tránh khỏi|Some mistakes are inevitable at first.|Lúc đầu vài sai sót là không thể tránh khỏi.
reluctant|/rɪˈlʌktənt/|adj|miễn cưỡng, ngần ngại|He was reluctant to leave his old job.|Anh ấy ngần ngại rời công việc cũ.
tentative|/ˈtentətɪv/|adj|tạm thời, chưa chắc chắn|We have a tentative date for the opening.|Chúng tôi có một ngày khai trương dự kiến.
vital|/ˈvaɪtl/|adj|thiết yếu, sống còn|Clean water is vital to the village.|Nước sạch là thiết yếu với ngôi làng.
prominent|/ˈprɒmɪnənt/|adj|nổi bật, có tiếng|A prominent scientist will give the speech.|Một nhà khoa học có tiếng sẽ phát biểu.
simultaneously|/ˌsɪmlˈteɪniəsli/|adv|cùng một lúc|Both alarms rang simultaneously.|Cả hai chuông báo reo cùng một lúc.
precisely|/prɪˈsaɪsli/|adv|chính xác|The show begins at precisely eight o'clock.|Buổi diễn bắt đầu chính xác lúc tám giờ.
exclusively|/ɪkˈskluːsɪvli/|adv|chỉ dành riêng|This lounge is exclusively for members.|Phòng chờ này chỉ dành riêng cho thành viên.
moderately|/ˈmɒdərətli/|adv|ở mức vừa phải|The hotel is clean and moderately priced.|Khách sạn sạch sẽ và giá vừa phải.
respectively|/rɪˈspektɪvli/|adv|lần lượt theo thứ tự|Ann and Lee are 30 and 35, respectively.|Ann và Lee lần lượt 30 và 35 tuổi.
accordingly|/əˈkɔːdɪŋli/|adv|theo đó, cho phù hợp|Check the weather and dress accordingly.|Hãy xem thời tiết và mặc đồ cho phù hợp.`],
[3,"Cụm động từ cần biết",`
account for|/əˈkaʊnt fɔː(r)/|phr v|chiếm (tỉ lệ), giải thích|Online orders account for half of our sales.|Đơn hàng trực tuyến chiếm một nửa doanh số.
come across|/ˌkʌm əˈkrɒs/|phr v|tình cờ thấy|You may come across old photos in that box.|Có thể bạn sẽ tình cờ thấy ảnh cũ trong hộp đó.
cut back on|/ˌkʌt ˈbæk ɒn/|phr v|cắt giảm|We need to cut back on paper.|Chúng ta cần cắt giảm việc dùng giấy.
drop off|/ˌdrɒp ˈɒf/|phr v|đưa đến và để lại|I can drop off the keys at noon.|Tôi có thể ghé đưa chìa khóa lúc mười hai giờ trưa.
phase out|/ˌfeɪz ˈaʊt/|phr v|loại bỏ dần|The city will phase out diesel buses.|Thành phố sẽ loại bỏ dần xe buýt chạy dầu.
point out|/ˌpɔɪnt ˈaʊt/|phr v|chỉ ra|Let me point out one small problem.|Để tôi chỉ ra một vấn đề nhỏ.
set aside|/ˌset əˈsaɪd/|phr v|để dành|Try to set aside an hour for reading.|Hãy cố để dành một tiếng đọc sách.
sort out|/ˌsɔːt ˈaʊt/|phr v|giải quyết, thu xếp|It took all day to sort out the mistake.|Mất cả ngày để giải quyết sai sót đó.
step down|/ˌstep ˈdaʊn/|phr v|từ chức|The director will step down in the spring.|Giám đốc sẽ từ chức vào mùa xuân.
take on|/ˌteɪk ˈɒn/|phr v|nhận thêm (việc), tuyển|She is too busy to take on more work.|Cô ấy quá bận để nhận thêm việc.
wrap up|/ˌræp ˈʌp/|phr v|kết thúc, hoàn tất|Let's wrap up the meeting before lunch.|Hãy kết thúc cuộc họp trước giờ ăn trưa.
refrain from|/rɪˈfreɪn frəm/|phr v|kiềm chế, không làm|Please refrain from eating in the library.|Vui lòng không ăn trong thư viện.
result in|/rɪˈzʌlt ɪn/|phr v|dẫn đến|A small error can result in a large loss.|Một lỗi nhỏ có thể dẫn đến thiệt hại lớn.
narrow down|/ˌnærəʊ ˈdaʊn/|phr v|thu hẹp (lựa chọn)|We must narrow down the list to three names.|Chúng ta phải thu hẹp danh sách còn ba tên.
live up to|/ˌlɪv ˈʌp tə/|phr v|đáp ứng được (kỳ vọng)|The movie did not live up to its reviews.|Bộ phim không hay như lời khen.`],

[4,"Kinh doanh nâng cao",`
acquisition|/ˌækwɪˈzɪʃn/|n|sự mua lại, thương vụ thâu tóm|The acquisition doubled the size of the firm.|Thương vụ thâu tóm làm công ty lớn gấp đôi.
stakeholder|/ˈsteɪkhəʊldə(r)/|n|bên liên quan|Every stakeholder was invited to comment.|Mọi bên liên quan được mời góp ý.
liquidate|/ˈlɪkwɪdeɪt/|v|thanh lý|They had to liquidate their entire stock.|Họ phải thanh lý toàn bộ hàng tồn.
procurement|/prəˈkjʊəmənt/|n|việc mua sắm, thu mua|She is in charge of procurement for the hospital.|Cô ấy phụ trách việc thu mua cho bệnh viện.
outsourcing|/ˈaʊtsɔːsɪŋ/|n|việc thuê ngoài|Outsourcing the laundry saved the hotel money.|Thuê ngoài việc giặt ủi giúp khách sạn tiết kiệm tiền.
solvent|/ˈsɒlvənt/|adj|có khả năng trả nợ|The loan kept the company solvent.|Khoản vay giúp công ty giữ được khả năng trả nợ.
leverage|/ˈliːvərɪdʒ/|n|lợi thế, đòn bẩy|A second offer gave us more leverage.|Lời đề nghị thứ hai cho chúng tôi thêm lợi thế.
feasibility|/ˌfiːzəˈbɪləti/|n|tính khả thi|Experts are studying the feasibility of a tunnel.|Các chuyên gia đang nghiên cứu tính khả thi của một đường hầm.
contingency|/kənˈtɪndʒənsi/|n|tình huống bất ngờ, dự phòng|Do we have a contingency plan for bad weather?|Chúng ta có kế hoạch dự phòng khi thời tiết xấu không?
benchmark|/ˈbentʃmɑːk/|n|chuẩn để so sánh|Her record became the benchmark for the industry.|Thành tích của cô ấy thành chuẩn để cả ngành so sánh.
monopoly|/məˈnɒpəli/|n|thế độc quyền|One company had a monopoly on ferry travel.|Một công ty từng giữ thế độc quyền về phà.
diversify|/daɪˈvɜːsɪfaɪ/|v|đa dạng hóa|Farmers were advised to diversify their crops.|Nông dân được khuyên đa dạng hóa cây trồng.
conglomerate|/kənˈɡlɒmərət/|n|tập đoàn đa ngành|The hotel belongs to a huge conglomerate.|Khách sạn thuộc về một tập đoàn khổng lồ.
downturn|/ˈdaʊntɜːn/|n|sự suy giảm, thoái trào|Few shops survived the downturn.|Ít cửa hàng sống sót qua thời kỳ suy giảm.
viable|/ˈvaɪəbl/|adj|khả thi, có thể tồn tại|Is solar power a viable option here?|Điện mặt trời có phải là lựa chọn khả thi ở đây không?`],
[4,"Hợp đồng & pháp lý",`
stipulate|/ˈstɪpjuleɪt/|v|quy định rõ|The terms stipulate a deposit of two hundred dollars.|Điều khoản quy định rõ khoản cọc hai trăm đô.
waive|/weɪv/|v|miễn, từ bỏ (quyền, phí)|The bank agreed to waive the fee.|Ngân hàng đồng ý miễn khoản phí.
enforce|/ɪnˈfɔːs/|v|thi hành, buộc tuân thủ|It is hard to enforce this rule.|Khó mà buộc mọi người theo quy định này.
revoke|/rɪˈvəʊk/|v|thu hồi (giấy phép)|The city may revoke the restaurant's license.|Thành phố có thể thu hồi giấy phép của nhà hàng.
disclose|/dɪsˈkləʊz/|v|tiết lộ, công khai|He refused to disclose the price.|Anh ấy từ chối tiết lộ giá.
litigation|/ˌlɪtɪˈɡeɪʃn/|n|việc kiện tụng|Both sides want to avoid litigation.|Cả hai bên đều muốn tránh kiện tụng.
infringement|/ɪnˈfrɪndʒmənt/|n|sự xâm phạm (quyền)|Copying the logo is an infringement of our rights.|Sao chép biểu trưng là xâm phạm quyền của chúng tôi.
jurisdiction|/ˌdʒʊərɪsˈdɪkʃn/|n|thẩm quyền, phạm vi pháp lý|The island is outside the court's jurisdiction.|Hòn đảo nằm ngoài thẩm quyền của tòa.
arbitration|/ˌɑːbɪˈtreɪʃn/|n|việc trọng tài phân xử|The dispute was settled by arbitration.|Tranh chấp được giải quyết bằng trọng tài.
indemnify|/ɪnˈdemnɪfaɪ/|v|bồi thường, bảo đảm bồi thường|The insurer will indemnify the owner against fire.|Bên bảo hiểm sẽ bồi thường cho chủ nhà khi có cháy.
adjourn|/əˈdʒɜːn/|v|tạm hoãn (phiên họp)|Shall we adjourn until two o'clock?|Chúng ta tạm hoãn đến hai giờ nhé?
proprietary|/prəˈpraɪətri/|adj|độc quyền, thuộc sở hữu riêng|The factory uses a proprietary mix of clay.|Nhà máy dùng một hỗn hợp đất sét độc quyền.
retroactive|/ˌretrəʊˈæktɪv/|adj|có hiệu lực tính ngược về trước|The pay raise is retroactive to January.|Việc tăng lương được tính ngược từ tháng Giêng.
null and void|/ˌnʌl ən ˈvɔɪd/|phr|vô hiệu, không còn giá trị|Without a signature, the paper is null and void.|Không có chữ ký, giấy tờ này vô hiệu.
in compliance with|/ɪn kəmˈplaɪəns wɪð/|phr|tuân theo, phù hợp với|All toys are made in compliance with safety laws.|Mọi đồ chơi được làm đúng theo luật an toàn.`],
[4,"Tính từ học thuật",`
meticulous|/məˈtɪkjələs/|adj|tỉ mỉ, kỹ lưỡng|She keeps meticulous records of every sale.|Cô ấy ghi chép tỉ mỉ từng lần bán hàng.
ambiguous|/æmˈbɪɡjuəs/|adj|mơ hồ, hiểu được nhiều cách|The last sentence of the letter is ambiguous.|Câu cuối của lá thư khá mơ hồ.
arbitrary|/ˈɑːbɪtrəri/|adj|tùy tiện, không có căn cứ|The choice of dates seems arbitrary.|Việc chọn ngày có vẻ tùy tiện.
obsolete|/ˈɒbsəliːt/|adj|lỗi thời|Smartphones made these cameras obsolete.|Điện thoại thông minh làm các máy ảnh này lỗi thời.
redundant|/rɪˈdʌndənt/|adj|thừa, bị cắt giảm việc|Remove any redundant words from the text.|Hãy bỏ những từ thừa khỏi văn bản.
stringent|/ˈstrɪndʒənt/|adj|nghiêm ngặt|Airports have stringent safety rules.|Sân bay có quy định an toàn nghiêm ngặt.
lenient|/ˈliːniənt/|adj|khoan dung, dễ dãi|The teacher was lenient about late homework.|Giáo viên khá dễ dãi với bài nộp trễ.
plausible|/ˈplɔːzəbl/|adj|hợp lý, đáng tin|Nobody could offer a plausible explanation.|Không ai đưa ra được lời giải thích hợp lý.
adverse|/ˈædvɜːs/|adj|bất lợi, có hại|The medicine has no adverse effects.|Thuốc không có tác dụng bất lợi nào.
concise|/kənˈsaɪs/|adj|ngắn gọn, súc tích|Keep your answers clear and concise.|Hãy trả lời rõ ràng và ngắn gọn.
volatile|/ˈvɒlətaɪl/|adj|hay biến động|Coffee prices have been volatile this year.|Năm nay giá cà phê hay biến động.
unprecedented|/ʌnˈpresɪdentɪd/|adj|chưa từng có|The exhibition drew an unprecedented crowd.|Triển lãm thu hút lượng người chưa từng có.
impeccable|/ɪmˈpekəbl/|adj|hoàn hảo, không chê được|The service at the inn was impeccable.|Dịch vụ ở nhà trọ không chê vào đâu được.
cumbersome|/ˈkʌmbəsəm/|adj|cồng kềnh, rườm rà|The old application form was cumbersome.|Mẫu đơn cũ rất rườm rà.
exhaustive|/ɪɡˈzɔːstɪv/|adj|đầy đủ, toàn diện|The police made an exhaustive search of the house.|Cảnh sát lục soát toàn diện ngôi nhà.`],
[4,"Động từ học thuật",`
alleviate|/əˈliːvieɪt/|v|làm dịu, giảm bớt|A second road would alleviate the traffic.|Một con đường thứ hai sẽ giảm bớt ùn tắc.
mitigate|/ˈmɪtɪɡeɪt/|v|giảm nhẹ (tác hại)|Trees can mitigate the effects of heat.|Cây xanh có thể giảm nhẹ tác động của cái nóng.
undermine|/ˌʌndəˈmaɪn/|v|làm suy yếu|Constant changes undermine our customers' trust.|Thay đổi liên tục làm suy yếu lòng tin của khách.
expedite|/ˈekspədaɪt/|v|đẩy nhanh|We can expedite your order for a small fee.|Chúng tôi có thể đẩy nhanh đơn hàng với khoản phí nhỏ.
envision|/ɪnˈvɪʒn/|v|hình dung (tương lai)|They envision a park where the factory stands.|Họ hình dung một công viên ở chỗ nhà máy đang đứng.
forgo|/fɔːˈɡəʊ/|v|bỏ qua, từ bỏ|The owners agreed to forgo their bonus.|Các chủ sở hữu đồng ý bỏ khoản thưởng của mình.
curtail|/kɜːˈteɪl/|v|cắt bớt, hạn chế|The library had to curtail its opening hours.|Thư viện phải cắt bớt giờ mở cửa.
deteriorate|/dɪˈtɪəriəreɪt/|v|xấu đi, xuống cấp|Paintings deteriorate quickly in direct sunlight.|Tranh xuống cấp nhanh dưới ánh nắng trực tiếp.
exemplify|/ɪɡˈzemplɪfaɪ/|v|là ví dụ điển hình cho|These two houses exemplify the local style.|Hai ngôi nhà này là ví dụ điển hình cho phong cách địa phương.
foster|/ˈfɒstə(r)/|v|nuôi dưỡng, thúc đẩy|Shared lunches foster friendship among the staff.|Bữa trưa chung nuôi dưỡng tình bạn giữa nhân viên.
garner|/ˈɡɑːnə(r)/|v|giành được, thu được|The campaign failed to garner public support.|Chiến dịch không giành được sự ủng hộ của công chúng.
jeopardize|/ˈdʒepədaɪz/|v|gây nguy hại cho|One bad review will not jeopardize your career.|Một lời chê sẽ không gây hại cho sự nghiệp của bạn.
reiterate|/riˈɪtəreɪt/|v|nhắc lại, nói lại|Let me reiterate how grateful we are.|Cho tôi nhắc lại rằng chúng tôi biết ơn đến thế nào.
substantiate|/səbˈstænʃieɪt/|v|chứng minh, đưa ra bằng chứng|You need figures to substantiate that claim.|Bạn cần số liệu để chứng minh điều đó.
culminate|/ˈkʌlmɪneɪt/|v|kết thúc bằng, lên đến đỉnh điểm|The festival will culminate in a boat race.|Lễ hội sẽ kết thúc bằng một cuộc đua thuyền.`],
[4,"Cụm từ trang trọng",`
in light of|/ɪn ˈlaɪt əv/|phr|xét đến, vì|In light of the weather, the flight was canceled.|Vì thời tiết, chuyến bay đã bị hủy.
in lieu of|/ɪn ˈluː əv/|phr|thay cho|Guests gave to charity in lieu of flowers.|Khách góp tiền từ thiện thay cho hoa.
on the verge of|/ɒn ðə ˈvɜːdʒ əv/|phr|trên bờ, sắp sửa|The company was on the verge of closing.|Công ty đã đứng trên bờ đóng cửa.
by virtue of|/baɪ ˈvɜːtʃuː əv/|phr|nhờ vào, bởi vì|She won by virtue of her long experience.|Cô ấy thắng nhờ vào kinh nghiệm lâu năm.
at the discretion of|/ət ðə dɪˈskreʃn əv/|phr|tùy quyết định của|Refunds are given at the discretion of the manager.|Việc hoàn tiền tùy quyết định của quản lý.
in the wake of|/ɪn ðə ˈweɪk əv/|phr|ngay sau (một sự việc)|New rules came in the wake of the fire.|Quy định mới ra đời ngay sau vụ cháy.
in the event of|/ɪn ði ɪˈvent əv/|phr|trong trường hợp|Use the stairs in the event of a fire.|Hãy đi cầu thang bộ trong trường hợp có cháy.
take for granted|/ˌteɪk fə ˈɡrɑːntɪd/|phr v|xem là điều đương nhiên|We often take clean air for granted.|Ta thường xem không khí sạch là điều đương nhiên.
err on the side of caution|/ˌɜː(r) ɒn ðə ˌsaɪd əv ˈkɔːʃn/|phr v|thà cẩn thận quá còn hơn|Let's err on the side of caution and wait.|Thà cẩn thận quá còn hơn, mình cứ chờ đi.
to no avail|/tə ˌnəʊ əˈveɪl/|phr|không có kết quả|I called three times, but to no avail.|Tôi gọi ba lần nhưng không có kết quả.
be poised to|/bi ˈpɔɪzd tə/|phr v|sẵn sàng, sắp|The small team may be poised to win.|Đội nhỏ bé này có lẽ sắp thắng.
pending|/ˈpendɪŋ/|prep|trong khi chờ|The work has stopped pending approval.|Công việc đã dừng trong khi chờ phê duyệt.
notwithstanding|/ˌnɒtwɪθˈstændɪŋ/|prep|bất kể, mặc dù|Notwithstanding the cost, they bought the painting.|Bất kể giá, họ vẫn mua bức tranh.
hence|/hens/|adv|do đó, vì thế|The well was dry, hence the high price of water.|Giếng cạn, do đó giá nước cao.
albeit|/ˌɔːlˈbiːɪt/|conj|dù là, tuy là|The hotel was comfortable, albeit expensive.|Khách sạn thoải mái, mặc dù đắt.`]
].forEach(([lv,topic,t])=>{const i=VOCAB.length;VOCAB.push({topic,lv,words:t.trim().split("\n").map((l,j)=>{const[w,ipa,pos,vi,ex,exVi]=l.split("|");return{id:`v${i}-${j}`,topic:i,w,ipa,pos,vi,ex,exVi}})})});
