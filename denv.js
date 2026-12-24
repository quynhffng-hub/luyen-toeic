/* ---------- Đề thi thử Nói và Viết: đủ số câu như đề thật, đều tự viết. Bài có ex chỉ xuất hiện khi thi ----------
   Nói: 2 đọc to, 2 tả tranh, 3 câu hỏi, 3 câu theo thông tin, 1 ý kiến. Viết: 5 câu theo tranh, 2 email, 1 bài luận. */
const SWEX={};
{
const RD=t=>({type:"read",title:"Đọc to",text:t}),PC=(s,m)=>({type:"pic",title:"Tả tranh",scene:s,model:[m]}),
 ST=(s,w,m)=>({type:"sent",title:"Viết câu theo tranh",scene:s,words:w,ask:[`Viết MỘT câu tả tranh, dùng: ${w}`],model:[m]}),
 RS=(intro,ask,model)=>({type:"resp",title:"Trả lời câu hỏi",intro,ask,model}),IN=(info,intro,ask,model)=>({type:"info",title:"Trả lời theo thông tin",info,intro,ask,model}),
 OP=(q,m)=>({type:"op",title:"Nêu ý kiến",ask:[q+" Give reasons and examples to support your opinion."],model:[m]}),
 ML=(info,ask,m)=>({type:"mail",title:"Trả lời email",info,ask:[ask],model:[m]}),ES=(q,m)=>({type:"essay",title:"Viết bài luận",ask:[q+" Give reasons and examples to support your opinion. (at least 300 words)"],model:[m]});
const add=(k,n,min,ts)=>{const sk=k[0];SWEX[k]={name:`Đề ${sk=="S"?"Nói":"Viết"} số ${n}`,sk,min,ids:ts.map((t,i)=>{const id=`x${sk.toLowerCase()}${n}-${i+1}`;TASKS.push({...t,id,ex:k});return id})}};

add("S1",1,20,[
RD("Attention, passengers. The nine fifteen ferry to Gull Island will leave from Dock Two in ten minutes. Please have your ticket, your identification, and any medicine you may need ready in your hand. Hot drinks, sandwiches, and maps are sold on the upper deck. We hope you enjoy the trip."),
RD("Are you looking for a gift that nobody else will have? Visit Clay Corner, where you can paint your own cups, bowls, and plates. Our friendly staff will show you how to begin. Children are welcome, and no experience is necessary. Book a table today, and your second cup is free!"),
PC("sweep","This picture was taken in front of a shop. In the center, a woman with long dark hair is sweeping the ground with a broom. She is wearing a purple top and dark pants. There are some leaves near the broom. Behind her, I can see a large window, a brown door, and two pots of flowers. The shop has a pink and white roof over the window. I think she is getting ready to open the shop."),
PC("library","This picture was taken in a library. In the center, two people are sitting across from each other at a long table. The person on the left has dark hair and is wearing a green top. The person on the right has long brown hair and is wearing a pink top. They are both reading books. There is a green lamp between them. In the background, the shelves are full of colorful books. It looks like a quiet place to study."),
RS("Imagine that a health magazine is writing an article about breakfast. You have agreed to take part in a telephone interview.",
["What time do you usually eat breakfast, and who do you eat with?","What did you have for breakfast today?","Do you think it is important to eat breakfast every day? Why or why not?"],
["I usually eat breakfast at about seven o'clock, and I eat with my parents.","Today, I had some bread with eggs and a glass of milk.","Yes, I think it is very important. First, breakfast gives me energy. When I skip it, I feel tired, and I can't concentrate in the morning. Also, it saves money. If I don't eat at home, I get hungry at ten o'clock and buy expensive snacks near my office."]),
IN(`Harlan Garden Center: Weekend Workshops
Saturday, May 18

9:30–10:30    Growing Herbs in Small Spaces (Nora Quist)
11:00–12:00   Caring for Roses (Sam Obi)
1:00–2:30     Building a Garden Table (Nora Quist)
3:00–4:00     Natural Ways to Fight Insects (Lee Tran)

Price: $15 per workshop, $50 for all four
Tools and plants are provided.`,"Hello, I'm interested in the workshops at your garden center, and I'd like some information.",
["What day are the workshops, and what time does the first one begin?","I don't have any garden tools. Do I need to buy some before I come?","I took a class with Nora Quist last year, and I loved it. Which workshops is she teaching?"],
["The workshops are on Saturday, May eighteenth, and the first one begins at nine thirty.","No, you don't need to buy any. All the tools and plants are provided.","She is teaching two workshops. The first is Growing Herbs in Small Spaces, from nine thirty to ten thirty. The second is Building a Garden Table, from one o'clock to two thirty. Each workshop costs fifteen dollars."]),
OP("Do you agree or disagree with the following statement? It is better to learn a new skill from a person than from videos on the Internet.",
"I agree that it is better to learn from a person, for two reasons. First, a teacher can see my mistakes. For example, I tried to learn the guitar from videos, but I held it the wrong way for months, and my hand hurt. A teacher noticed the problem in five minutes. Second, a person can encourage me. When I learned to swim, I was afraid of deep water, but my instructor stayed next to me until I felt safe. A video cannot do that. For these reasons, I prefer to learn from a person.")]);

add("S2",2,20,[
RD("Good evening, and welcome to the Westfield Community Theater. Tonight's performance will begin in five minutes. Please switch off your phones, unwrap your candy, and take your seats. There will be one break of fifteen minutes, when coffee, juice, and ice cream will be on sale in the lobby. Enjoy the show!"),
RD("In local business news, furniture maker Alden and Sons will open a new factory near the airport this autumn. The company expects to hire two hundred workers, including drivers, designers, and engineers. Although construction was delayed by heavy rain, the director says that the building will be ready in September."),
PC("shake","This picture was taken in an office. In the center, two men in suits are shaking hands. The man on the left has a dark blue suit, and the man on the right has a gray one. Behind them, a woman is holding a yellow folder. On the left, there is a tall plant next to a window, and on the right, I can see a red sofa. They look happy to meet each other. I think they have just signed a contract."),
PC("artist","This picture was taken in an art studio. On the left, a woman in a green top is standing in front of a canvas. She is holding a brush and painting purple mountains with a yellow sun. In her other hand, she has some paint. On the right, an orange cat is sleeping on a small table. In the background, there are two pictures on the wall and a window. It looks like a peaceful place to work."),
RS("Imagine that a phone company wants to improve its services. You have agreed to take part in a telephone interview about how you use your mobile phone.",
["How long have you had your mobile phone, and where did you get it?","What do you use your phone for most often?","If you bought a new phone, what would be the most important thing for you: the price, the camera, or the size? Why?"],
["I have had my phone for about two years, and I got it from a shop near my school.","I use it most often to send messages and to listen to music.","The price would be the most important thing for me. I often drop my phone, so I don't want to carry something very expensive. Also, cheaper phones can do everything I need. For example, my phone cost less than two hundred dollars, but I can still take good pictures and study English on the bus."]),
IN(`Interview Schedule: Assistant Manager
Tuesday, June 4 · Room 12

9:00    Clara Jensen     5 years' experience    Star Hotel
9:45    Omar Haddad      2 years' experience    Lakeside Inn
10:30   Break
11:00   Yuki Mori        4 years' experience    Star Hotel
11:45   Peter Novak      canceled
2:00    Team discussion (Room 8)`,"Hi, this is Martin. I'm helping with the interviews on Tuesday, but I left my schedule at home. Can you help me?",
["Who is the first person we're interviewing, and what time is the interview?","I think we have an interview with Peter Novak before lunch. Is that right?","I'd like to know about the people who have worked at the Star Hotel. Can you give me the details?"],
["The first person is Clara Jensen, and her interview is at nine o'clock in Room 12.","Actually, Peter Novak's interview was canceled, so your last interview is with Yuki Mori at eleven.","Sure. Two people have worked at the Star Hotel. The first is Clara Jensen, who has five years' experience. Her interview is at nine. The other is Yuki Mori, who has four years' experience. That interview is at eleven o'clock."]),
OP("Some companies let employees bring their pets to work. Do you think this is a good idea?",
"I don't think it is a good idea to bring pets to work, for two reasons. First, some people are afraid of animals or become ill when they are near them. For example, my coworker cannot stay in a room with a cat because her eyes turn red. She would not be able to work. Second, pets need attention. A dog may bark during a phone call, or it may need to go outside in the middle of a meeting. I love animals, and I have a dog myself, but I think he is happier at home. That's why I believe pets should not come to the office.")]);

add("S3",3,20,[
RD("Thank you for calling the Brookside Museum of Science. Because of a private event, the museum will close at three o'clock this Thursday. Our regular hours will continue on Friday, Saturday, and Sunday. For ticket prices, group visits, or directions, please press the star key. To speak with a member of our staff, please hold."),
RD("Before we leave for the canyon, let me give you some advice. The path is narrow, steep, and often slippery, so please wear proper boots. Drink water regularly, even if you are not thirsty. If you become separated from the group, stay where you are, blow your whistle, and wait. Our guides will find you quickly."),
PC("ladder","This picture was taken inside a room that is being painted. In the center, a man in a yellow cap is standing on a ladder. He is painting the wall pink with a roller. Next to him, a woman with long dark hair is reaching toward the ladder. Maybe she wants to keep it safe. On the floor, there is a bucket of pink paint. Part of the wall is still white, so I think they have just started. They seem to be working well together."),
PC("street","This picture was taken on a city street during the day. In the foreground, there are four cars in a row. They are red, white, yellow, and blue. On the right, I can see a traffic light, and it is red, so the cars are probably waiting. Behind the cars, there are three green trees. In the background, there are several tall buildings in different colors, such as pink, purple, and orange. There are no people on the sidewalk. It looks like a clean and quiet city."),
RS("Imagine that your town is planning a new park. You have agreed to take part in a telephone interview about parks.",
["How far is the nearest park from your home, and how do you get there?","What did you do the last time you visited a park?","What should the town include in the new park to make it popular with people of all ages?"],
["The nearest park is about one kilometer from my home, and I usually walk there.","The last time I visited a park, I had a picnic with two friends, and we played badminton.","I think the town should include two things. First, there should be a safe playground, because parents with small children need a place to go on weekends. Second, there should be plenty of benches in the shade. For example, my grandmother loves parks, but she can't walk for long, so she needs places to rest."]),
IN(`Ridgeway Company Retreat: Friday, September 13
Lakeview Lodge

8:30     Bus leaves from the main office
10:00    Welcome talk (Director Ines Prado)
10:30    Group activity A: Boat race, or Cooking contest
12:30    Lunch on the terrace
2:00     Group activity B: Forest walk, or Photography class
4:00     Awards and coffee
5:00     Bus returns

Vegetarian meals: tell Joe Lim by September 6`,"Hello, this is Beth from the sales department. I have a few questions about the company retreat.",
["What time does the bus leave, and where does it leave from?","I'm a vegetarian. I can tell someone about my meal when I arrive at the lodge, right?","Could you tell me about all the activities that we can choose from during the day?"],
["The bus leaves at eight thirty in the morning from the main office.","I'm afraid not. You need to tell Joe Lim by September sixth if you would like a vegetarian meal.","Of course. There are two activity times. At ten thirty, you can choose between a boat race and a cooking contest. Then, at two o'clock in the afternoon, you can go on a forest walk or take a photography class."]),
OP("Which has a greater influence on success at work: talent or hard work?",
"In my opinion, hard work has a greater influence on success than talent. First, hard work helps people improve every day. For example, when I started my job, my English was poor. A colleague of mine was naturally good at languages, but she never practiced. I studied for thirty minutes every evening, and after a year, my manager asked me to speak with foreign clients. Second, people trust those who work hard. A talented person who misses deadlines causes problems for the whole team. Talent can help at the beginning, but I believe effort matters more in the long term.")]);

add("S4",4,20,[
RD("Welcome to the Maple Hill Farmers' Market, open every Sunday from seven until noon. This morning, you will find fresh strawberries, warm bread, and honey from local bees. At ten o'clock, Chef Dana Ruiz will show you how to make a simple summer soup. Bring your own bag, and receive a free apple!"),
RD("Thank you for joining today's training session. Over the next two hours, we will discuss how to greet callers, answer difficult questions, and record important details. Although you will receive a printed guide, I encourage you to take notes. After a short break, you will practice with a partner, a telephone, and a timer."),
PC("diner","This picture was taken in a restaurant. There are no people in it. In the foreground, there are two tables with white tablecloths, and there are two wooden chairs at each one. On the tables, I can see plates, glasses, and small vases with flowers. In the background, there are two pictures on a pink wall. One shows some mountains, and the other shows the sun. A red lamp is hanging from the ceiling. I think the restaurant will open soon because everything is ready."),
PC("harbor","This picture was taken at a harbor on a sunny day. In the foreground, there is a long wooden dock. Three small boats are tied to it. The first one is red, the second one is white, and the last one is yellow. Behind the boats, the water is blue and calm. In the background, I can see some green hills and a red and white lighthouse on the right. There are no people in the picture. It looks like a peaceful place for a vacation."),
RS("Imagine that a language school is doing a survey about learning English. You have agreed to take part in a telephone interview.",
["How long have you been learning English, and where do you study?","When was the last time you spoke English with someone?","What is the best way to remember new words? Why?"],
["I have been learning English for about six years, and I mostly study at home.","The last time was on Monday, when a tourist asked me how to get to the bus station.","I think the best way is to use new words in short sentences. If I only read a list, I forget the words the next day. For example, last week I learned the word \"receipt,\" so I said \"May I have a receipt?\" every time I bought something. Now I can remember it easily."]),
IN(`Fairview Film Festival: Program
June 21 to June 23 · Fairview Cinema

Fri., June 21    7:00 P.M.    "Paper Boats" (family film)
Sat., June 22    3:00 P.M.    Talk: How Sound Is Made for Film (Greta Holm)
Sat., June 22    8:00 P.M.    "The Last Orchard" (drama)
Sun., June 23    2:00 P.M.    "Tiny Giants" (family film)
Sun., June 23    6:00 P.M.    Prize ceremony

Tickets: $9 per film, talks are free`,"Hi, I heard about the film festival, and I'd like to ask you a few questions.",
["Where is the festival being held, and how many days does it last?","I'd like to attend the talk by Greta Holm. I need to buy a nine-dollar ticket for that, don't I?","I want to bring my children. Could you tell me about the family films?"],
["The festival is being held at the Fairview Cinema, and it lasts three days, from June twenty-first to June twenty-third.","No, you don't need a ticket. The films are nine dollars each, but the talks are free.","Certainly. There are two family films. The first is \"Paper Boats,\" on Friday, June twenty-first, at seven P.M. The second is \"Tiny Giants,\" on Sunday, June twenty-third, at two in the afternoon. Tickets are nine dollars for each film."]),
OP("Do you agree or disagree with the following statement? It is better to travel with a detailed plan than without one.",
"I agree that it is better to travel with a detailed plan, for two reasons. First, a plan saves time. For example, when I went to Da Nang last year, I wrote down the opening hours of every museum. My friends and I never had to wait or turn back. Second, a plan helps me control my spending. If I book my hotel and train early, I usually get a better price, and I know how much money I have left for food. Some people say that plans are boring, but I always leave one afternoon free for surprises. That way, I have the best of both.")]);

add("W1",1,60,[
ST("truck","load / truck","Two workers are loading some boxes into a truck."),
ST("diner","flowers / table","There are some flowers on each table in the restaurant."),
ST("library","read / quietly","Two people are reading quietly at a table in the library."),
ST("airport","wait / with","Some travelers are waiting in line with their suitcases."),
ST("music","play / while","A man is playing the guitar while three people are listening to him."),
ML(`From: Helen Marsh, Marsh Language School
To: New students
Subject: Your first class

Welcome to Marsh Language School! Your English class begins next Monday at 6 P.M. Before then, we would like to know more about you so that we can help you learn. If there is anything you would like to ask about the class, please write to me.`,"Respond to the e-mail as a new student. In your e-mail, give TWO pieces of information about yourself and ask ONE question.",
"Dear Ms. Marsh,\n\nThank you for your e-mail. I am looking forward to my first class on Monday.\n\nI would like to tell you a little about myself. I work as a receptionist at a small hotel, so I often need to speak English with guests. I have studied English for about five years, but I am still not confident when I talk on the phone.\n\nI also have a question. Do I need to buy a textbook before the first class, or can I get one at the school?\n\nThank you for your help. I look forward to meeting you.\n\nBest regards,\nLan Pham"),
ML(`From: Oakdale Apartments, Management Office
To: All residents
Subject: Shared garden

We have some money left in this year's budget, and we would like to use it to improve the shared garden behind the building. Please tell us what you think of the garden now and how we could make it better.`,"Respond to the e-mail as a resident. In your e-mail, describe ONE problem with the garden and make TWO suggestions.",
"Dear Management Office,\n\nThank you for asking the residents for ideas. I often walk through the garden in the evening, and there is one problem that worries me. It is very dark after seven o'clock. Last week, my neighbor fell over a stone because she could not see the path.\n\nI have two suggestions. First, could you put some small lights along the path? They would make the garden safer for everybody. Second, I suggest adding a few benches under the trees. Many older residents would enjoy sitting there and talking with their neighbors.\n\nThank you for your hard work. I hope these ideas are useful.\n\nSincerely,\nTuan Vo, Apartment 304"),
ES("Some people prefer to spend their free time alone. Others prefer to spend it with friends or family. Which do you prefer?",
`Everyone needs time to relax after work or school. Some people like to be alone, while others want to be with their friends or family. Personally, I prefer to spend my free time with the people I love, and I have two main reasons.

First of all, spending time with others helps me forget my problems. When I am alone, I often think about my work, and I start to worry about small mistakes. In contrast, when I am with my friends, I laugh and talk about other things. For example, last month I had a difficult week because a customer was angry with me. On Saturday, I wanted to stay in bed all day, but my best friend took me to a small café by the river. We talked for three hours. When I went home, the problem did not seem so big, and I slept well that night. If I had stayed alone, I would have felt worse.

Secondly, free time is the best chance to build strong relationships. During the week, my family members are all busy. My father works late, and my sister studies in the evening. We hardly see each other. That is why we cook dinner together every Sunday. My mother teaches us her recipes, and my father tells stories about his childhood. I have learned many things about my family in this way. I believe that these memories will be more valuable to me in the future than any film or game that I enjoyed by myself.

It is true that being alone can also be good. Quiet time helps people read, think, and rest. I sometimes need an hour by myself after a noisy day. However, one hour is usually enough for me, and then I want to share my day with someone.

In conclusion, I prefer to spend my free time with friends and family. It helps me feel better when life is difficult, and it makes my relationships stronger. Work and hobbies are important, but people are what make my life happy.`)]);

add("W2",2,60,[
ST("harbor","boat / dock","Three small boats are tied to the dock."),
ST("street","car / in front of","Some cars are waiting in front of a row of colorful buildings."),
ST("desk","talk / and","A man is talking on the phone and using a computer at the same time."),
ST("meeting","listen / explain","Two people are listening to a woman who is explaining a chart."),
ST("ladder","ladder / in order to","The man is standing on a ladder in order to paint the top of the wall."),
ML(`From: Daniel Cho, Events Department
To: All staff
Subject: Visitors from Canada

Four clients from Canada will visit our office next month. They will have one free day in our city, and it is their first time here. I would like to plan something enjoyable for them. Do you have any ideas?`,"Respond to the e-mail as an employee. In your e-mail, make TWO suggestions and offer ONE kind of help.",
"Dear Mr. Cho,\n\nI was happy to read that our Canadian clients will have a free day in the city. I have two suggestions for you.\n\nFirst, you could take them to the old market in the morning. They can try local fruit and buy small gifts for their families. Second, I suggest a boat trip on the river in the late afternoon, when the weather is cooler. The view of the city is beautiful at sunset, and the trip takes only an hour and a half.\n\nI would also be glad to help on that day. I grew up near the market, so I could be their guide and translate for them.\n\nPlease let me know if you would like more information.\n\nBest regards,\nThao Dinh, Sales Department"),
ML(`From: Bluebird Airlines, Customer Care
To: Passengers on Flight 618
Subject: Your recent flight

We are sorry that your flight on 3 March was delayed. We would like to understand how the delay affected you, and we will do our best to help. Please write to us with the details.`,"Respond to the e-mail as a passenger. In your e-mail, describe TWO problems that the delay caused and make ONE request.",
"Dear Customer Care,\n\nThank you for your message about Flight 618. Unfortunately, the five-hour delay caused two serious problems for me.\n\nFirst, I missed my connecting train, and there were no more trains that evening. I had to stay at a hotel near the airport, which cost ninety dollars. Second, I arrived late for an important meeting the next morning. My client had already left, so we had to arrange another meeting.\n\nI understand that delays sometimes happen. However, I would like to ask you to pay the cost of my hotel room. I have attached a copy of the bill and my boarding pass.\n\nI look forward to your reply.\n\nSincerely,\nQuang Bui"),
ES("Do you agree or disagree with the following statement? A good manager should be a friend to his or her employees.",
`Managers have a strong influence on how people feel at work. Some people believe that a good manager should also be a friend. I disagree with this statement. In my opinion, a manager should be kind and respectful, but he or she should keep some distance. I have two reasons for my opinion.

The first reason is that friendship makes it difficult to be fair. A manager has to decide who receives a higher salary, who works on holidays, and who leads an important project. If the manager is a close friend of one employee, other people may think that the decisions are not honest. For example, at my previous company, our manager played tennis every weekend with a member of our team. When that person was given a better position, everybody believed it was because of their friendship. He was actually a good worker, but nobody trusted the decision. As a result, two experienced employees left the company.

The second reason is that managers sometimes have to say unpleasant things. They need to correct mistakes and speak to people who are always late. It is very hard to do this to a friend. My aunt manages a small restaurant, and she once hired a close friend as a cook. The friend often forgot to clean the kitchen, but my aunt did not want to hurt her feelings, so she said nothing for months. In the end, there was a big argument. She lost a cook and a friend at the same time.

Of course, I do not mean that managers should be cold. Employees work better when their manager listens to them, remembers their names, and helps them in difficult times. A manager can have lunch with the team and ask about their families. This is good leadership, but it is different from a close friendship.

In conclusion, I believe that a good manager should be friendly without being a friend. This makes it easier to be fair to everyone and to speak honestly about problems. Employees need a leader they can respect, and they can find their friends in other places.`)]);

add("W3",3,60,[
ST("cafe","counter / behind","A man is standing behind the counter and serving a customer."),
ST("warehouse","check / clipboard","A woman with a clipboard is checking the boxes in the warehouse."),
ST("park","dog / beside","A man is sitting on a bench with his dog beside him."),
ST("busstop","read / until","The man is reading a newspaper until his bus arrives."),
ST("market","fruit / before","The man is looking carefully at the fruit before he buys any."),
ML(`From: Rosa Klein, Klein Office Furniture
To: Business customers
Subject: Visit our new showroom

Our new showroom on Mill Street is now open! You can try more than fifty desks and chairs. Business customers can also book a private visit with one of our experts. Please tell us what you are looking for, and we will prepare everything for you.`,"Respond to the e-mail as a customer. In your e-mail, explain what you need, suggest ONE time for a visit, and ask TWO questions.",
"Dear Ms. Klein,\n\nThank you for telling me about your new showroom. Our company is moving to a larger office in August, and we need twelve desks and twelve comfortable chairs. Most of our employees sit for the whole day, so good chairs are especially important to us.\n\nI would like to book a private visit. Would next Wednesday at three o'clock be possible? My manager would come with me.\n\nI also have two questions. First, do you offer a discount for large orders? Second, how long does delivery usually take? We need to have everything in place by the first of August.\n\nThank you for your help, and I look forward to seeing the showroom.\n\nBest regards,\nHanh Do\nOffice Manager"),
ML(`From: Philip Grant, Human Resources
To: All employees
Subject: Lunch break

Several employees have asked us to change the lunch break from one hour to thirty minutes so that everyone can go home earlier. Before we make a decision, we would like to hear from you.`,"Respond to the e-mail as an employee. In your e-mail, give your opinion with TWO reasons and make ONE suggestion.",
"Dear Mr. Grant,\n\nThank you for asking for our opinions. I understand why some of my colleagues want to go home earlier, but I would prefer to keep the one-hour lunch break. I have two reasons.\n\nFirst, there is no cafeteria in our building, and the nearest restaurants are ten minutes away. With only thirty minutes, we would not have enough time to walk there and eat. Second, many of us look at a screen all day. A longer break helps us rest our eyes and work better in the afternoon.\n\nMay I make a suggestion? Perhaps each employee could choose between a short break and a long one. People who take thirty minutes could leave half an hour earlier.\n\nThank you for considering my idea.\n\nSincerely,\nKhanh Ngo"),
ES("Many companies now use technology instead of people to serve their customers. Do you think this is a positive or a negative change?",
`When we call a bank or visit a supermarket today, we often deal with a machine instead of a person. Companies say that this is faster and cheaper. Although technology has some advantages, I think that replacing people completely is a negative change, for two important reasons.

To begin with, machines are not good at solving unusual problems. They work well when a customer has a simple question, such as the opening hours of a store. However, real life is often more complicated. Last year, my mother's bank card stopped working while she was traveling. She called the bank, but a recorded voice asked her to choose from a list of numbers, and none of the choices matched her problem. She spent forty minutes on the phone before she reached a real person. That employee solved the problem in three minutes. If there had been no employee at all, my mother would have had no money for the rest of her trip.

In addition, this change makes life harder for some groups of people. Young customers can usually learn to use a new machine quickly. For older people, or for people who cannot see well, it may be stressful. My grandfather used to enjoy going to the post office because he knew the woman behind the counter. Now there are only machines, and he waits for me to go with him. He has lost a small part of his independence, and also a friendly conversation that made his day better.

On the other hand, I admit that technology is useful in some situations. I like buying train tickets on my phone, and I do not want to wait in line for simple things. In my view, the best solution is to use both. Machines can do the easy tasks, and employees can have more time for customers who really need them.

In conclusion, I believe that it is a mistake to replace people with technology completely. Customers with difficult problems need a person who can think, and many people need patience and kindness. Companies should remember that good service is not only about speed.`)]);

add("W4",4,60,[
ST("kitchen","chef / hat","A chef in a white hat is cooking something in a large pot."),
ST("sweep","broom / in front of","A woman is using a broom in front of a shop."),
ST("garden","tree / carefully","A woman is carefully planting a small tree in the garden."),
ST("shake","folder / behind","A woman with a yellow folder is standing behind one of the men."),
ST("artist","sleep / while","A cat is sleeping on a stool while a woman is painting a picture."),
ML(`From: Lydia Stone, Stone Photography
To: Applicants
Subject: Part-time assistant

Thank you for your interest in the position of part-time assistant. Before I arrange interviews, I would like to know a little more about you. Please tell me about your experience and when you are able to work. You may also ask me about the job.`,"Respond to the e-mail as an applicant. In your e-mail, describe ONE experience, explain WHEN you can work, and ask ONE question.",
"Dear Ms. Stone,\n\nThank you for your reply. I am very interested in working at your studio.\n\nLast year, I helped a photographer at two weddings. I carried the lights, organized the guests for group pictures, and made sure that nothing was left behind. I learned a lot about staying calm when everyone is in a hurry.\n\nI study in the mornings, so I am able to work from Monday to Friday after two o'clock. I am also free all day on weekends.\n\nI have one question. Will I need to bring my own camera?\n\nI look forward to hearing from you.\n\nSincerely,\nMai Dang"),
ML(`From: Hillside Hotel
To: Recent guests
Subject: Your stay with us

Thank you for staying at the Hillside Hotel. We are always trying to improve, and we would be grateful to hear about your visit. What did you enjoy, and what could we do better?`,"Respond to the e-mail as a guest. In your e-mail, mention ONE thing that you enjoyed, describe ONE problem, and make ONE suggestion.",
"Dear Hillside Hotel,\n\nMy husband and I stayed at your hotel from 3 to 6 August. We especially enjoyed the breakfast on the terrace. The fruit was fresh, and the view of the valley was wonderful.\n\nHowever, there was one problem. Our room was next to the elevator, and we could hear it all night. We asked for a different room, but the hotel was full, so we did not sleep well on the first two nights.\n\nMay I make a suggestion? You could leave a pair of earplugs in the rooms near the elevator. It would cost very little, and guests would appreciate it.\n\nThank you for asking for our opinion. We hope to visit you again.\n\nBest regards,\nThu Ha Nguyen"),
ES("Do you agree or disagree with the following statement? People learn more from their mistakes than from their successes.",
`Nobody likes to make mistakes. We feel embarrassed, and we often try to forget what happened. Nevertheless, I agree that people learn more from their mistakes than from their successes. There are two main reasons why I hold this opinion.

First, mistakes make us stop and think. When something goes well, we are happy, and we rarely ask why it worked. When something goes wrong, we look for the reason. For example, I once gave a presentation to a group of customers without checking the computer first. The slides did not open, and I had to speak for twenty minutes without any pictures. I was so nervous that I forgot half of my ideas. After that day, I made a list of things to check before every presentation, and I have used it ever since. I had given five successful presentations before, but none of them had taught me to prepare so carefully.

Second, mistakes make us stronger and more patient with other people. A person who has always succeeded may be afraid to try something new. In contrast, a person who has failed and recovered knows that it is not the end of the world. My uncle is a good example. His first restaurant closed after only one year because he had chosen a street with very few visitors. It was a painful experience. However, when he opened his second restaurant, he spent three months studying the area. It has been full almost every evening for ten years. He also helps young cooks who want to start a business, because he understands their fears.

Of course, success is important, too. It gives us confidence and shows us that our hard work has value. If people only failed, they would probably give up. I also believe that a mistake is useful only if we are honest about it. A person who blames others will repeat the same mistake.

In conclusion, I agree that mistakes teach us more than successes do. They force us to find reasons, and they make us braver and kinder. Instead of hiding our mistakes, we should talk about them, so that other people can learn from them as well.`)]);
}
