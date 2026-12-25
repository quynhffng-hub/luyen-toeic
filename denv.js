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
/* ----- Đề số 5-8. Tranh tả trong bài Nói chỉ xuất hiện ở đề ----- */
add("S5",5,20,[
RD("Good evening, shoppers. Barton's Department Store will be closing in fifteen minutes. Please take your purchases to the checkout counters on the first, second, or fourth floor. The parking garage will stay open until ten thirty. We will open again tomorrow at nine A.M. Thank you for shopping with us, and have a pleasant evening."),
RD("Do you want to help your city and meet new people at the same time? Join the Riverbank Volunteers this Saturday! We will plant trees, paint benches, and pick up litter along the river. Gloves, tools, and lunch will be provided. If you would like to take part, please sign up on our website by Thursday."),
PC("postoff","This picture was taken in a post office. In the center, a woman with long brown hair is handing an envelope to a clerk. The clerk is wearing a blue cap, and he is standing behind the counter. Next to him, there is a package on a scale. On the left, a man with a beard is waiting in line and holding a large box. In the background, I can see shelves full of packages and a clock on the wall. I think the man wants to send a gift to someone."),
PC("snow","This picture was taken outside a house on a snowy day. In the center, a man in a red hat is clearing snow with a shovel. He is wearing a blue jacket. On the right, a child in a yellow coat is putting a green scarf on a snowman. The snowman is wearing a black hat. In the background, there are two trees, and there is a lot of snow on the roof of the house. It must be very cold, but the child looks happy."),
RS("Imagine that a radio station is doing a survey about music. You have agreed to take part in a telephone interview.",
["How often do you listen to music, and what do you use to listen to it?","What was the last concert or live performance you saw?","Do you like to listen to music while you work or study? Why or why not?"],
["I listen to music every day, and I usually use my phone and a pair of small headphones.","The last one I saw was a free concert in the park in September. A local band played there.","It depends on what I am doing. When I do easy tasks, such as cleaning my desk, I like to listen to happy songs because the time passes quickly. However, when I read or write, I turn the music off. If I hear words in a song, I can't think clearly. Last month, I even typed part of a song into a report by mistake!"]),
IN(`Riverbank Volunteers: Community Day
Saturday, April 25 · Meet at the Boat House

8:30     Check in, coffee
9:00     Safety talk (Naomi Ellis)
9:15     Plant trees along the river
11:30    Paint the benches (Team A)
11:30    Pick up litter (Team B)
1:00     Lunch, Boat House garden
2:00     Group photo

Bring: water bottle, hat    Provided: gloves, tools, lunch`,"Hello, I signed up for the Community Day, but I've lost the schedule. Could you help me?",
["What time should I check in, and where should I go?","I'm planning to bring my own gloves and my own lunch. Do I need to do that?","I'm on Team B. What will I be doing during the day?"],
["You should check in at eight thirty at the Boat House.","No, you don't need to. Gloves and lunch will be provided. Please just bring a water bottle and a hat.","After the safety talk at nine, you will plant trees along the river with everyone else. Then, at eleven thirty, your team will pick up litter while Team A paints the benches. Lunch is at one o'clock in the Boat House garden, and there will be a group photo at two."]),
OP("Some people always buy products from famous brands. Others are happy to buy products from brands that they do not know. Which do you prefer?",
"I am happy to buy products from brands that I don't know, for two reasons. First, they are often much cheaper. For example, I needed a rice cooker last year. One from a famous company cost eighty dollars, but I found a similar one for thirty-five. It still works perfectly. Second, it is easy to check the quality these days. Before I buy anything, I read what other customers have written on the Internet. If many people are satisfied, I feel safe. A famous name is nice, but I don't want to pay extra only for a name.")]);

add("S6",6,20,[
RD("Hello, you have reached Doctor Patel's dental office. We are out of the office until Monday, the fourth of May. If you have a dental emergency, please call the Westside Clinic. To make, change, or cancel an appointment, leave your full name and telephone number. We will call you back as soon as we return."),
RD("Ladies and gentlemen, welcome to the opening of the new Brookfield Bridge. This project took three years, two hundred workers, and a great deal of patience. Now the trip across the river will take only four minutes instead of twenty-five. Before we cut the ribbon, let's hear a few words from our mayor, Susan Whitlock."),
PC("bakery","This picture was taken in a bakery. On the left, a man in a tall white hat is taking a tray of bread out of a large oven. On the right, a woman is standing behind a table and rolling out some dough. She is wearing a blue shirt and a pink apron. On the table, there are some eggs in a bowl and a bag of flour. Above her, many loaves of bread are lined up on two shelves. They are both working hard. I think it is early in the morning."),
PC("museum","This picture was taken in a museum. In the center, a woman with gray hair and glasses is pointing at a large painting. The painting shows a sailboat on the sea. I think she is a guide. On the left, two visitors are listening to her. The man is carrying a yellow backpack, and the woman is wearing a pink top. On the right, there is a blue and white vase behind a red rope. The visitors look interested in the painting."),
RS("Imagine that a coffee company is planning to open a new shop in your area. You have agreed to take part in a telephone interview about coffee shops.",
["How many times a week do you go to a coffee shop, and when do you usually go?","What do you usually order there?","Which is more important to you in a coffee shop: a quiet place to sit or fast service? Why?"],
["I go to a coffee shop about twice a week, usually on Saturday and Sunday afternoons.","I usually order an iced coffee with milk, and sometimes I have a piece of cheesecake, too.","A quiet place to sit is more important to me. I don't go to a coffee shop only for the coffee because I can make that at home. I go there to read or to meet my friends. For example, my favorite shop has a small garden in the back, and we can talk there for hours. The service is a little slow, but I don't mind waiting."]),
IN(`Dr. Lena Fischer: Appointments
Tuesday, February 3

9:00     Oscar Grant        check-up
9:30     Mina Sato          eye test
10:15    Staff meeting
11:00    Paulo Reyes        blood test results
12:00    Lunch
1:30     Helen Novak        check-up
2:15     Visit to Lakeview School (until 4:30)`,"Hi, this is Dr. Fischer. I'm on my way to the clinic, and I don't have my schedule with me. Can you tell me about my day?",
["Who is my first patient, and what is the appointment for?","I think Mr. Reyes is coming for an eye test. Is that right?","What do I have to do after lunch?"],
["Your first patient is Oscar Grant. He is coming at nine o'clock for a check-up.","No, that's not right. Mr. Reyes is coming at eleven to get his blood test results. The person who needs an eye test is Mina Sato.","You have two things to do after lunch. At one thirty, you will see Helen Novak for a check-up. After that, at two fifteen, you will visit Lakeview School. You will be there until four thirty, so you won't have any other patients at the clinic that day."]),
OP("Do you agree or disagree with the following statement? Employees should be allowed to take a short nap at work.",
"I agree that employees should be allowed to take a short nap at work. The first reason is that people work better after they rest. For example, I often feel sleepy at about two in the afternoon, and I read the same sentence three times. After I close my eyes for fifteen minutes, I can finish my work quickly. The second reason is that tired people make mistakes. My cousin drives a delivery truck, and his company asks drivers to rest after lunch. They have had fewer accidents since then. Of course, the nap should be short, but I think it helps everyone.")]);

add("S7",7,20,[
RD("Welcome aboard the Highland Express. Our train will be stopping at Northgate, Pine Valley, and Lake Station. The dining car, which is located between cars three and four, is now open for drinks, snacks, and hot meals. Please keep your bags off the seats, and speak quietly on the phone. We hope you have a comfortable journey."),
RD("Is your computer slow, noisy, or simply too old? Bring it to Fix-It Friends on Baker Street. Our experts will check it for free, and most repairs are finished within two days. We also sell used laptops, keyboards, and screens at low prices. Visit us this week, and get twenty percent off your first repair!"),
PC("camp","This picture was taken at a campsite in the mountains. In the center, a woman in a red shirt is sitting on a log. She is stirring something in a pot over a campfire. On the right, a man with a beard is carrying some firewood. He is wearing a green cap. On the left, there is an orange tent, and there is a blue backpack next to it. In the background, I can see a lake and some mountains with snow on them. I think they are going to have dinner soon."),
PC("shoes","This picture was taken in a shoe store. In the center, a woman with long hair is sitting on a purple bench. She is trying on some red shoes. In front of her, a salesman is kneeling and holding another red shoe. He is wearing a white shirt and a dark vest. Behind them, many shoes are displayed on the shelves. On the right, I can see some colorful shoe boxes and a pink sign. The sign says that there is a sale, so maybe she will buy the shoes."),
RS("Imagine that a gift company is doing research. You have agreed to take part in a telephone interview about birthdays.",
["When was the last time you went to a birthday party, and whose party was it?","How do you usually celebrate your own birthday?","Would you rather have a big party or a small dinner for your birthday? Why?"],
["The last time was two weeks ago. It was my little nephew's party, and he turned six.","I usually have dinner with my family, and my mother always makes a chocolate cake for me.","I would rather have a small dinner. At a big party, I have to talk to everyone for only a minute or two. At a small dinner, I can have a real conversation with the people I love. For example, last year I invited just four friends. We cooked together and talked until midnight. It was also cheaper, so I didn't have to worry about money."]),
IN(`Nimbus Computers: Order No. 4471
Customer: Alicia Romero

Item                      Qty    Price
Laptop, 14-inch           2      $640 each
Wireless mouse            2      $15 each
Laptop bag, black         1      $30
Delivery                         free

Total: $1,340 (paid)
Arrives: Friday, August 14, between 1:00 and 5:00 P.M.
Return: within 30 days, with receipt`,"Hello, this is Alicia Romero. I ordered some things from your store, and I'd like to check a few details.",
["What day will my order arrive, and what time?","I believe I ordered two laptop bags. Is that correct?","What should I do if I don't like one of the laptops, and how much did each one cost?"],
["Your order will arrive on Friday, August fourteenth, between one and five in the afternoon.","Actually, you ordered only one laptop bag, a black one. You did order two laptops and two wireless mice, though.","If you don't like one of the laptops, you can return it within thirty days. Please remember to bring your receipt. Each laptop cost six hundred and forty dollars, and you have already paid for everything. Delivery was free, so the total was one thousand three hundred and forty dollars."]),
OP("When you travel a long distance, do you prefer to go by train or by plane?",
"I prefer to go by train when I travel a long distance. First, a train trip is more relaxing. At an airport, I have to arrive two hours early, take off my shoes, and wait in long lines. When I take the train, I just find my seat and open a book. Second, I can enjoy the view. Last spring, I took a train along the coast, and I saw beaches, fishing villages, and green mountains. From a plane, I would have seen only clouds. A plane is faster, of course, but for me, the trip itself is part of the vacation.")]);

add("S8",8,20,[
RD("Good morning, and thank you for coming to today's press conference. Orion Motors is proud to introduce its first electric truck. It is quiet, powerful, and surprisingly easy to drive. The truck will be sold in Canada, Mexico, and Brazil from the first of October. In a moment, our chief engineer, Leo Hartley, will answer your questions."),
RD("Attention, all employees. The elevators in the east building will be repaired on Wednesday, Thursday, and Friday of this week. During this time, please use the stairs or the elevators in the west building. If you need help with heavy boxes, call the front desk at extension two one five. We are sorry for the inconvenience."),
PC("studio","This picture was taken in a television studio. In the center, a man and a woman are sitting behind a long desk. The man is wearing a dark suit, and the woman is wearing a red top. I think they are reading the news. There are some papers and yellow cups on the desk. On the left, a woman with headphones is operating a large camera. In the background, there is a big screen with a weather map on it. Some bright lights are hanging from the ceiling. Everyone looks professional."),
PC("gas","This picture was taken at a gas station. In the center, a man in a dark cap is putting gas into a red car. He is wearing a yellow shirt. On the right, a woman with long hair is cleaning the front window of the car. Next to the man, there are two gas pumps, a green one and a yellow one. On the left, I can see a small shop with a blue door. The sky is clear. Maybe they are going on a long trip together."),
RS("Imagine that a clothing company is doing research. You have agreed to take part in a telephone interview about clothes for work and school.",
["What do you usually wear to work or school?","How much time do you need to choose your clothes in the morning?","What is more important to you when you buy clothes: comfort or style? Why?"],
["I usually wear dark pants, a light shirt, and comfortable shoes.","I need only about two minutes because I choose my clothes the night before.","Comfort is more important to me. I ride a motorbike to work, and I sit at a desk for eight hours, so I need clothes that are easy to move in. Once, I bought a beautiful jacket, but it was too tight, and I have worn it only twice. If I feel comfortable, I can concentrate on my work. Simple clothes can look good, too."]),
IN(`Coastline Radio 101.3: Saturday Programs

6:00     Early News (Hugh Barlow)
7:00     Garden Talk: Growing Tomatoes (Petra Lind)
8:30     Traffic and Weather
9:00     Kids' Hour: Stories from the Sea
10:00    Money Matters: Buying Your First Home (Raj Mehta)
11:30    Live music: The Paper Kites Club
1:00     Sports Report

Call us during any show: 555-0142`,"Hello, I love your station, and I'd like to ask about the programs on Saturday.",
["Who is in charge of the gardening show, and what is this week's topic?","The children's program is at ten o'clock, isn't it?","I'm free only after ten. What can I listen to?"],
["Petra Lind is in charge of the gardening show, and this week's topic is growing tomatoes.","No, it isn't. The children's program is at nine o'clock. It's called \"Kids' Hour,\" and it has stories from the sea.","There are three programs that you can listen to. At ten, Raj Mehta will talk about buying your first home on \"Money Matters.\" At eleven thirty, there will be live music. Finally, the sports report begins at one o'clock. You can also call us during any of these shows."]),
OP("Do you agree or disagree with the following statement? To be successful, people need to take risks.",
"I agree that people need to take risks to be successful. First, you can't discover new chances if you always stay in the same place. My aunt had a safe job in an office for ten years. Then she left and opened a small flower shop. She was worried at first, but now she has three shops. Second, even when a risk doesn't work, we learn from it. I once applied for a job that seemed too difficult for me. I didn't get it, but the interview taught me what I needed to study. Of course, people should think carefully first, but without any risk, nothing changes.")]);

add("W5",5,60,[
ST("postoff","scale / next to","There is a package on the scale next to the clerk."),
ST("snow","child / snowman","A child is putting a scarf on a snowman."),
ST("laundry","put / into","A woman is putting some clothes into a washing machine."),
ST("classroom","raise / because","Two students are raising their hands because they know the answer."),
ST("garage","open / so that","The hood of the car is open so that the mechanic can check the engine."),
ML(`From: Lotus Garden Restaurant
To: Vinh Tran
Subject: Your dinner on May 16

Dear Vinh Tran,

Thank you for choosing our restaurant for your company dinner on Saturday, May 16. To prepare everything well, we need some more information about your group and your plans for the evening. If you have any questions, please feel free to ask.`,"Respond to the e-mail as Vinh Tran. In your e-mail, give THREE pieces of information about the dinner and ask ONE question.",
"Dear Lotus Garden Restaurant,\n\nThank you for your message about our company dinner. I am glad to give you more information.\n\nThere will be twenty-four people in our group, and we will arrive at about six thirty. Three of my coworkers do not eat meat, so could you please prepare some vegetable dishes for them? We are also going to give a present to our manager, who is leaving the company, so we would like a quiet room if possible.\n\nI have one question. May we bring our own cake, or should we order one from you?\n\nThank you for your help. We are looking forward to a wonderful evening.\n\nBest regards,\nVinh Tran"),
ML(`From: Carl Jensen, IT Department
To: All staff
Subject: New computer program

Two weeks ago, we started to use a new program for sharing files. We hope that it makes your work easier. Please let us know how things are going, so that we can improve the program and plan some training.`,"Respond to the e-mail as an employee. In your e-mail, mention ONE thing that you like about the program, describe ONE problem, and make ONE request.",
"Dear Carl,\n\nThank you for asking about the new program. In general, I think it is a good change. I especially like the search tool. In the past, I spent a long time looking for old reports, but now I can find them in a few seconds.\n\nHowever, there is one problem. When two people open the same file, the program sometimes saves only one person's changes. This happened to my team on Tuesday, and we had to write two pages again.\n\nWould it be possible to organize a short training session for the sales team? About thirty minutes would be enough. We would like to learn how to share files safely.\n\nThank you for your support.\n\nBest regards,\nYen Hoang"),
ES("Some people work for the same company for most of their lives. Others change jobs often. Which do you think is better?",
`In the past, many people stayed at one company until they were old. Today, it is common to meet people who have had four or five different jobs before the age of thirty-five. Both choices have advantages, but in my opinion, it is better to change jobs a few times, especially at the beginning of a career.

The first reason is that people learn more when they work in different places. Every company has its own customers, tools, and ways of solving problems. My older brother is a good example. He started his career at a large hotel, where he learned to follow clear rules. Three years later, he moved to a small travel agency with only six employees. There, he had to do everything, from answering the phone to designing advertisements. Because of these two very different experiences, he was later chosen to manage a new hotel. If he had stayed in his first job, he would have known only one way of working.

The second reason is that a change helps people discover what they really enjoy. When we finish school, we usually do not know ourselves very well. I studied accounting because my parents thought that it was a safe choice. After two years in an accounting office, I realized that I was happiest when I explained things to new employees. I moved to a training company, and now I look forward to going to work every morning. It was a little frightening to leave my first job, but it was one of the best decisions of my life.

On the other hand, changing jobs too often can be a problem. A manager may not trust a person who leaves every six months, and it takes time to understand a job properly. For this reason, I think that people should stay for at least two years before they move.

In conclusion, I believe that changing jobs several times is better than staying in one place forever. It gives people wider skills, and it helps them find work that they love. A career is long, and there is no reason to spend all of it behind the same desk.`)]);

add("W6",6,60,[
ST("bakery","tray / oven","A man is taking a tray of bread out of the oven."),
ST("museum","point / painting","A guide is pointing at a painting on the wall."),
ST("clinic","doctor / listen","A doctor is listening to a patient's heart."),
ST("crosswalk","wait / while","A blue car is waiting while three people are crossing the street."),
ST("picnic","blanket / and","Three people are sitting on a blanket and having a picnic."),
ML(`From: Greta Lund, Lund Apartments
To: Hieu Nguyen
Subject: Your apartment

Dear Hieu Nguyen,

Your contract for apartment 5C will end on June 30. Would you like to stay for another year? Before you decide, please tell me if there is anything in the apartment that should be repaired or changed.`,"Respond to the e-mail as Hieu Nguyen. In your e-mail, say that you would like to stay, describe TWO problems, and ask ONE question.",
"Dear Ms. Lund,\n\nThank you for your e-mail. I would be happy to stay in apartment 5C for another year. The building is quiet, and it is close to my office.\n\nHowever, there are two problems that I would like to tell you about. First, the kitchen window does not close properly, so rain comes in when the weather is bad. Second, the light in the hallway has not worked since last week, and it is difficult to find my keys in the dark. Could you please send someone to repair them? I am at home every evening after six.\n\nI also have a question about the new contract. Will the rent stay the same next year?\n\nI look forward to your reply.\n\nSincerely,\nHieu Nguyen"),
ML(`From: Jonas Weber
To: Trang Ly
Subject: Your advice, please

Hi Trang,

I have to give my first presentation to our Japanese clients next Thursday, and I'm quite nervous about it. Everyone says that you are the best speaker on our team. Do you have any advice for me?`,"Respond to the e-mail as Trang Ly. In your e-mail, give TWO pieces of advice and make ONE offer.",
"Hi Jonas,\n\nThank you for your kind words! I was very nervous before my first presentation, too, so I know how you feel.\n\nI have two pieces of advice for you. First, do not put too many words on your slides. If the clients are reading, they cannot listen to you. One picture and one short sentence on each slide are enough. Second, prepare a small example or story for every main point. Our clients like to hear how other customers have used our products, and stories are easier for you to remember, too.\n\nIf you want, you can practice in front of me on Tuesday afternoon. I am free after three o'clock, and I can ask you some questions that the clients may ask.\n\nI am sure you will do a great job!\n\nBest wishes,\nTrang"),
ES("Do you agree or disagree with the following statement? Advertising makes people buy things that they do not need.",
`We see advertisements everywhere: on our phones, on buses, and even in elevators. Some people say that advertising gives us useful information about products. Although this is sometimes true, I agree that advertising often makes people buy things that they do not need. I have two reasons for my opinion.

First of all, many advertisements sell a feeling, not a product. They show beautiful people who are laughing with their friends, and they make us believe that we will be happy if we buy the same drink or the same shoes. Two years ago, I saw an advertisement for a very expensive coffee machine. In the video, a family was having a perfect breakfast in a sunny kitchen. I bought the machine the next day. In real life, I leave home at seven and drink my coffee on the bus. I have used the machine perhaps ten times. I did not need it at all, but I wanted the life that I saw in the advertisement.

Secondly, modern advertising is very difficult to escape. When we search for something on the Internet, we see advertisements about it for weeks. My sister once looked at a red handbag on a shopping website. After that, pictures of the bag followed her everywhere, with messages such as "Only two left!" She already had four handbags, but in the end she gave up and bought it. Companies know that if they repeat a message many times and make us hurry, we stop thinking carefully.

I admit that some advertisements are helpful. For instance, I found my English course because of a poster at the bus station. A small company also needs a way to tell people that it exists. However, I believe that these helpful advertisements are less common than the ones that push us to spend more.

In conclusion, I agree that advertising makes people buy things that they do not need. It sells dreams, and it repeats them until we give in. We cannot stop companies from advertising, but we can wait for a few days before we buy something. If we still want it after a week, then perhaps we really need it.`)]);

add("W7",7,60,[
ST("camp","tent / backpack","There is a blue backpack next to the orange tent."),
ST("shoes","try on / store","A woman is trying on a pair of shoes in a store."),
ST("salon","cut / mirror","A stylist is cutting a customer's hair near a large mirror."),
ST("platform","look at / because","A man is looking at his watch because he does not want to be late."),
ST("orchard","pick / while","A woman is picking apples while a man is holding a basket."),
ML(`From: Bright Start Children's Library
To: Friends of the library
Subject: We need your help

Our small library for children will celebrate its tenth birthday this autumn. We are planning a party, and we also hope to collect more books for our young readers. Would you like to help us? Please tell us what you can do.`,"Respond to the e-mail as a friend of the library. In your e-mail, offer TWO kinds of help and ask ONE question.",
"Dear Bright Start Children's Library,\n\nCongratulations on your tenth birthday! My daughter learned to love reading at your library, so I would be very happy to help you.\n\nThere are two things that I can do. First, I have about thirty picture books that my daughter no longer reads. They are in good condition, and I can bring them to the library next weekend. Second, I can help at the party. I work as a baker, so I would like to make a large birthday cake for the children.\n\nI have one question. How many children do you expect at the party? I want to be sure that the cake is big enough for everyone.\n\nI look forward to celebrating with you.\n\nKind regards,\nDiep Phan"),
ML(`From: Comfort Home Furniture
To: Son Dang
Subject: Your delivery

Dear Son Dang,

Your new sofa is ready. Our driver will bring it to your home on Tuesday, September 8, at 10:00 A.M. If this time is not convenient, or if there is anything that our driver should know, please reply to this message.`,"Respond to the e-mail as Son Dang. In your e-mail, explain ONE problem with the delivery time, suggest ONE other time, and give ONE piece of information for the driver.",
"Dear Comfort Home Furniture,\n\nThank you for telling me that my sofa is ready. I am excited to see it in my living room.\n\nUnfortunately, I will not be at home on Tuesday morning. I have an important meeting at work from nine until noon, and I cannot change it. Would it be possible to deliver the sofa on Wednesday, September 9, after two o'clock? I will be working from home that afternoon.\n\nThere is also something that your driver should know. The street in front of my building is closed because of repairs. Please use the back entrance on Willow Lane, where there is plenty of space for a truck. My apartment is on the ground floor.\n\nPlease let me know if the new time is possible.\n\nSincerely,\nSon Dang"),
ES("Some people think that public transportation should be free for everyone. Do you agree or disagree with this idea?",
`Traffic is a serious problem in many large cities. People spend hours in their cars, and the air is getting worse every year. Some people think that buses and trains should be free for everyone. I agree with this idea because it would reduce traffic and help people who do not have much money.

To begin with, free public transportation would encourage people to leave their cars and motorbikes at home. At the moment, many people think that driving is just as cheap as taking the bus. In my office, for example, only two of the fifteen employees take the bus, although there is a bus stop right in front of our building. Last year, the city made all buses free for one week as a test. During that week, seven of my coworkers tried the bus, and the parking area was half empty. The streets were quieter, and I arrived at work ten minutes earlier than usual. If the buses were always free, I believe that many people would change their habits.

In addition, this idea would make life easier for people with low incomes. For a family that earns very little, the cost of transportation is a real problem. My neighbor cleans offices in three different parts of the city, and she used to spend almost one-fifth of her salary on bus tickets. She once told me that she had refused a better job because it was too far away. If she could travel for free, she could choose the best job for her, not just the closest one. Students and older people would also be able to go out more often.

Of course, buses and trains are not really free. Somebody has to pay for the drivers and the repairs. However, cities already spend a great deal of money on wider roads and larger parking lots. If there were fewer cars, some of this money could be used for public transportation instead. Shops and companies could also pay a small part because they would get more visitors.

In conclusion, I agree that public transportation should be free for everyone. It would make our streets less crowded, and it would give more people a chance to work, study, and enjoy their city. It may be expensive at first, but I am sure that it is worth the cost.`)]);

add("W8",8,60,[
ST("studio","camera / headphones","A woman with headphones is standing behind a large camera."),
ST("gas","clean / window","A woman is cleaning the front window of a car."),
ST("construct","carry / together","Two workers are carrying a long wooden board together."),
ST("copier","press / in order to","A man is pressing a button in order to make some copies."),
ST("living","clean / while","A woman is cleaning the carpet while a man is reading a newspaper."),
ML(`From: Monica Reed, Editor
To: All employees
Subject: Stories for our newsletter

Our company newsletter will have a new page called "Meet Your Coworkers." For the first issue, we are looking for employees who have an interesting hobby or skill. Would you like to take part? Please write and tell me about yourself.`,"Respond to the e-mail as an employee. In your e-mail, describe ONE hobby or skill, explain WHY you enjoy it, and ask ONE question.",
"Dear Monica,\n\nI was excited to read about the new page in our newsletter, and I would love to take part.\n\nIn my free time, I repair old clocks. My grandfather had a small clock shop, and he taught me when I was twelve years old. I now have more than twenty clocks at home, and the oldest one was made in 1908. I enjoy this hobby because it helps me relax. When I am working on a tiny piece of metal, I forget about everything else. It is also wonderful to hear a clock start again after many years of silence.\n\nI have one question. Would you like me to write the story myself, or would you prefer to interview me?\n\nI look forward to hearing from you.\n\nBest regards,\nPhuc Le, Accounting"),
ML(`From: Alan Brook, Brook Language Center
To: Kim Chi Do
Subject: Your online English course

Dear Kim Chi Do,

We noticed that you have not joined your online English class for the last two weeks. We hope that everything is all right. Is there a problem that we can help you with? Please let us know if you would like to continue the course.`,"Respond to the e-mail as Kim Chi Do. In your e-mail, explain ONE reason why you missed the classes, say that you would like to continue, and make TWO requests.",
"Dear Mr. Brook,\n\nThank you for your kind message. I am sorry that I have missed my classes for the last two weeks. I started a new job at a hospital at the beginning of the month, and I have had to work in the evenings, so I could not join the seven o'clock class.\n\nI enjoy the course very much, and I would certainly like to continue. May I make two requests? First, could I move to a morning class? I am free every day before eleven. Second, would it be possible for you to send me the recordings of the lessons that I missed? I do not want to fall behind the other students.\n\nThank you for your understanding. I hope to be back in class next week.\n\nSincerely,\nKim Chi Do"),
ES("When companies hire new people, some choose only applicants with a lot of experience. Others hire people with little experience and train them. Which do you think is better?",
`Every company wants to find good employees, but companies do not agree on how to do it. Some of them read only the résumés of people with many years of experience. Others are willing to give a chance to people who have just finished school. In my opinion, it is better for a company to hire people with little experience and train them, for two main reasons.

First, new employees without much experience are open to learning. They do not have old habits, so they can quickly get used to the way a company works. My mother owns a small restaurant, and she has hired both kinds of cooks. One of them had worked in kitchens for fifteen years. He was skillful, but he refused to follow my mother's recipes because he believed that his own were better. After three months of arguments, he left. The next cook was only twenty years old, and he had never worked in a restaurant. My mother taught him everything step by step. Today, he can make every dish exactly as she does, and he has even helped her create new ones.

Second, people often stay longer at a company that gave them their first chance. Training takes time and money, but it also builds trust. When I left university, I applied to eleven companies, and ten of them told me that I did not have enough experience. The eleventh company offered me a three-month training program. I was very grateful, and I have now worked there for six years. During that time, other companies have offered me a slightly higher salary, but I have always said no. I am not the only one, because most of the people who trained with me are still there as well.

Naturally, there are some jobs that need experience from the first day. Nobody wants to fly with a pilot who is still learning, and a hospital needs experienced doctors. A company also needs a few experienced people who can teach the others. However, for most ordinary jobs, a good attitude is more valuable than a long résumé.

In conclusion, I think that companies should hire people with little experience and train them well. These employees learn the company's way of working, and they are more likely to stay. Everyone was a beginner once, and a company that remembers this will find people whom others have missed.`)]);
}
