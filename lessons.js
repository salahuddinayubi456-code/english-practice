// ===== Lessons =====
// track: "english" (group B1/B2/C1) or "ged" (group RLA/Math/Science/Social)
// Each lesson: vocab, reading, questions (answer = index of correct option), writing (optional).
window.LESSONS = [

// ---------------- ENGLISH B1 ----------------
{
  id: "b1-01", track: "english", group: "B1",
  title: "A Morning at the Bazaar", titleFa: "یک صبح در بازار",
  vocab: [
    { w: "crowded", fa: "پُرازدحام، شلوغ", ex: "The bazaar is always crowded on Fridays." },
    { w: "bargain", fa: "چانه زدن؛ جنس ارزان", ex: "My aunt likes to bargain with the sellers." },
    { w: "fresh", fa: "تازه", ex: "We bought fresh bread in the morning." },
    { w: "stall", fa: "دکان کوچک، غرفه", ex: "He has a small fruit stall near the bridge." },
    { w: "customer", fa: "مشتری", ex: "The shopkeeper smiled at every customer." },
    { w: "afford", fa: "توان خریدن داشتن", ex: "We could not afford the expensive carpet." }
  ],
  reading: `
Every Thursday morning, Maryam goes to the bazaar with her mother. They leave home early, before the streets become crowded. Maryam likes the bazaar because it is full of colors, sounds and smells.

First, they visit the fruit stalls. In autumn there are grapes, pomegranates and apples. Maryam's mother always checks the fruit carefully. She only buys fruit that is fresh and not too soft. Then they buy bread from a small bakery. The bread is still warm, and it smells wonderful.

The most interesting part for Maryam is watching people bargain. A customer asks for a price, the seller gives a high number, and then they both talk until they agree on a fair price. Maryam's mother is very good at this. Once she bought a scarf for half the price the seller first asked.

Sometimes Maryam sees things she cannot afford, like beautiful handmade jewelry. She does not feel sad, because she is saving a little money every week. She hopes to buy a silver bracelet before her birthday.

When they return home, their bags are heavy, but Maryam is happy. For her, the bazaar is not only a place to shop. It is a place to learn how people talk, work and live together.`,
  questions: [
    { q: "When does Maryam go to the bazaar?", options: ["Every Friday evening", "Every Thursday morning", "Only on her birthday", "Every day after school"], answer: 1 },
    { q: "Why do they leave home early?", options: ["Because the bread is cheaper", "Because Maryam has school", "Before the streets become crowded", "Because the bazaar closes at noon"], answer: 2 },
    { q: "What does Maryam's mother check when she buys fruit?", options: ["That it is fresh and not too soft", "That it is the cheapest", "That it comes from another country", "That it is very big"], answer: 0 },
    { q: "What does \"bargain\" mean in this text?", options: ["To steal something", "To talk until buyer and seller agree on a price", "To pay the first price", "To sell old things"], answer: 1 },
    { q: "Why doesn't Maryam feel sad about the jewelry?", options: ["She doesn't like jewelry", "Her mother bought it", "She is saving money to buy a bracelet", "The jewelry was ugly"], answer: 2 }
  ],
  writing: {
    prompt: "Describe a market or shop you like to visit. What do you see, hear and buy there?",
    promptFa: "بازار یا دکانی را که دوست دارید توضیح بدهید. آنجا چه می‌بینید، چه می‌شنوید و چه می‌خرید؟",
    minWords: 60
  }
},
{
  id: "b1-02", track: "english", group: "B1",
  title: "Small Habits for a Healthy Life", titleFa: "عادت‌های کوچک برای زندگی صحتمند",
  vocab: [
    { w: "habit", fa: "عادت", ex: "Drinking water in the morning is a good habit." },
    { w: "energy", fa: "انرژی، توان", ex: "After a good breakfast I have more energy." },
    { w: "avoid", fa: "دوری کردن، پرهیز کردن", ex: "Try to avoid too much sugar." },
    { w: "stretch", fa: "کش دادن بدن (ورزش سبک)", ex: "I stretch for five minutes after I wake up." },
    { w: "screen", fa: "صفحه‌ی موبایل یا کمپیوتر", ex: "Too much screen time can hurt your eyes." },
    { w: "improve", fa: "بهتر کردن، بهبود دادن", ex: "Reading every day will improve your English." }
  ],
  reading: `
Many people think that being healthy needs big changes, like going to a gym every day or following a strict diet. In fact, small habits are often more powerful, because they are easy to keep for a long time.

One simple habit is drinking enough water. When the body does not get enough water, people can feel tired and get headaches. A glass of water after waking up is an easy way to start the day.

Another habit is moving your body. You do not need special equipment. Walking for twenty minutes, climbing stairs, or stretching at home can improve your energy and mood. If you study for a long time, stand up every hour and move a little.

Sleep is also very important. Students who sleep seven to nine hours usually remember lessons better. To sleep well, it helps to avoid screens for thirty minutes before bed, because the light from phones can keep the brain awake.

Finally, food matters. Eating fruit and vegetables every day gives the body vitamins. It is better to avoid too much sugar and very oily food.

The secret is to start small. Choose one habit, practice it every day for two weeks, and then add another one.`,
  questions: [
    { q: "According to the text, why are small habits powerful?", options: ["They are expensive", "They are easy to keep for a long time", "They need a gym", "They change everything in one day"], answer: 1 },
    { q: "What can happen if the body doesn't get enough water?", options: ["You may feel tired and get headaches", "You will sleep more", "Your eyes will improve", "You will become stronger"], answer: 0 },
    { q: "What does the writer suggest for students who study for a long time?", options: ["Drink coffee", "Stand up every hour and move a little", "Study at night only", "Use the phone as a break"], answer: 1 },
    { q: "Why should you avoid screens before bed?", options: ["Phones are expensive", "The light keeps the brain awake", "Screens make you hungry", "It is bad for the phone"], answer: 1 },
    { q: "What is \"the secret\" according to the last paragraph?", options: ["Change all habits at once", "Go to the gym", "Start small and add habits slowly", "Stop eating sugar forever"], answer: 2 }
  ],
  writing: {
    prompt: "Which healthy habit do you want to start? Explain why and how you will do it.",
    promptFa: "کدام عادت صحتمند را می‌خواهید شروع کنید؟ بنویسید چرا و چطور آن را انجام می‌دهید.",
    minWords: 70
  }
},
{
  id: "b1-03", track: "english", group: "B1",
  title: "Learning Online", titleFa: "آموزش آنلاین",
  vocab: [
    { w: "course", fa: "کورس، دوره‌ی درسی", ex: "She finished an online English course." },
    { w: "connection", fa: "اتصال (انترنت)", ex: "The internet connection was slow today." },
    { w: "download", fa: "دانلود کردن", ex: "You can download the lessons and watch them later." },
    { w: "motivation", fa: "انگیزه", ex: "Setting goals gives me motivation." },
    { w: "schedule", fa: "تقسیم اوقات، برنامه‌ی زمانی", ex: "I made a study schedule for the week." },
    { w: "progress", fa: "پیشرفت", ex: "I check my progress every Friday." }
  ],
  reading: `
Today, millions of people around the world learn new skills online. With a computer or a phone, a student can take a course in English, mathematics, programming or design, often for free.

Online learning has many advantages. Students can study at home and choose the time that is best for them. They can watch a video lesson again and again until they understand it. Some websites also let students download lessons, which is useful when the internet connection is weak.

However, online learning also has challenges. There is no teacher in the room to remind you to study, so motivation can become a problem. Many students start a course with excitement but stop after two or three weeks.

To succeed, experts give some simple advice. First, make a schedule and study at the same time every day, even if it is only thirty minutes. Second, take notes by hand, because writing helps you remember. Third, check your progress every week and celebrate small successes. Finally, find a study partner. When two people learn together, they can help and encourage each other.

Online learning is not easier than learning in a classroom, but it can open many doors for people who are ready to work hard.`,
  questions: [
    { q: "What is one advantage of online learning?", options: ["A teacher is always in the room", "Students can choose the best time to study", "It is always difficult", "You need a car"], answer: 1 },
    { q: "Why is downloading lessons useful?", options: ["It makes lessons shorter", "It helps when the internet connection is weak", "It is required by law", "It gives you a certificate"], answer: 1 },
    { q: "What is a common problem for online learners?", options: ["Too many teachers", "Lessons are too short", "Losing motivation", "The books are heavy"], answer: 2 },
    { q: "Why does the writer suggest taking notes by hand?", options: ["Writing helps you remember", "Computers are slow", "It is faster than typing", "Teachers check notebooks"], answer: 0 },
    { q: "What is the main idea of the text?", options: ["Online learning is always easy", "Online learning is useless", "Online learning offers opportunities, but needs discipline", "Only programmers should learn online"], answer: 2 }
  ],
  writing: {
    prompt: "Write your own weekly study schedule for English. Explain what you will do each day and why.",
    promptFa: "تقسیم اوقات هفته‌وار خود را برای انگلیسی بنویسید. هر روز چه می‌کنید و چرا؟",
    minWords: 70
  }
},
{
  id: "b1-04", track: "english", group: "B1",
  title: "Writing a Polite Email", titleFa: "نوشتن ایمیل مؤدبانه",
  vocab: [
    { w: "polite", fa: "مؤدب، مؤدبانه", ex: "Please write a polite reply to the teacher." },
    { w: "request", fa: "درخواست", ex: "I have a small request." },
    { w: "subject line", fa: "عنوان ایمیل", ex: "Write a clear subject line." },
    { w: "attach", fa: "ضمیمه کردن (فایل)", ex: "I attached my certificate to the email." },
    { w: "appreciate", fa: "قدردانی کردن", ex: "I really appreciate your help." },
    { w: "regards", fa: "با احترام (پایان نامه)", ex: "Best regards, Zahra" }
  ],
  reading: `
Emails are an important part of school and work. A good email is clear, short and polite. Here are the main parts of a formal email.

The subject line tells the reader what the email is about. For example, "Question about the English exam" is much better than "Hello" or no subject at all.

The greeting comes first in the message. If you know the person's name, write "Dear Mr. Ahmadi" or "Dear Ms. Karimi". If you don't know the name, you can write "Dear Sir or Madam".

In the first sentence, explain who you are and why you are writing. For example: "My name is Sara Hosseini, and I am a student in your online English course. I am writing to ask about next week's test."

Then give the details. Keep your sentences short. If you have a request, use polite phrases such as "Could you please...?" or "I would be grateful if...". If you attach a file, mention it: "I have attached my homework to this email."

Finally, thank the reader and close the email: "I appreciate your time. Best regards, Sara Hosseini."

Before you press "Send", read your email again and check spelling, names and attachments.`,
  questions: [
    { q: "Which is the best subject line?", options: ["Hello", "(no subject)", "Question about the English exam", "Hi teacher!!!"], answer: 2 },
    { q: "What should you write if you don't know the person's name?", options: ["Hey you", "Dear Sir or Madam", "Dear Friend", "To whoever"], answer: 1 },
    { q: "What should the first sentence explain?", options: ["Your favorite food", "Who you are and why you are writing", "The weather", "Your phone number only"], answer: 1 },
    { q: "Which phrase is polite for a request?", options: ["Give me the answer.", "Send it now.", "Could you please send me the answer?", "I want it."], answer: 2 },
    { q: "What should you do before pressing \"Send\"?", options: ["Delete the subject", "Check spelling, names and attachments", "Add more emojis", "Write in capital letters"], answer: 1 }
  ],
  writing: {
    prompt: "Write a polite email to a teacher asking for extra practice materials for the GED or an English exam.",
    promptFa: "یک ایمیل مؤدبانه به یک معلم بنویسید و از او مواد تمرینی اضافه برای امتحان GED یا انگلیسی بخواهید.",
    minWords: 80
  }
},

// ---------------- ENGLISH B2 ----------------
{
  id: "b2-01", track: "english", group: "B2",
  title: "How Smartphones Changed Communication", titleFa: "موبایل‌های هوشمند چطور ارتباط را تغییر دادند",
  vocab: [
    { w: "instant", fa: "فوری، آنی", ex: "Instant messages arrive in seconds." },
    { w: "distract", fa: "حواس کسی را پرت کردن", ex: "Notifications distract me while I study." },
    { w: "face-to-face", fa: "رو در رو", ex: "Some problems are better solved face-to-face." },
    { w: "misunderstanding", fa: "سوءتفاهم", ex: "A short message can cause a misunderstanding." },
    { w: "addictive", fa: "اعتیادآور", ex: "Some apps are designed to be addictive." },
    { w: "maintain", fa: "حفظ کردن، نگه داشتن", ex: "It is hard to maintain friendships over long distances." }
  ],
  reading: `
Twenty years ago, sending a message to a relative in another country could take days or cost a lot of money. Today, a family in Kabul can make a free video call to relatives in Germany, Iran or the United States within seconds. Smartphones have transformed the way people communicate.

The benefits are obvious. Families separated by migration can maintain close relationships, share photos and celebrate events together online. Students can join study groups, and small businesses can reach customers through social media without paying for expensive advertising.

However, this constant connection has a cost. Many people check their phones more than a hundred times a day, and notifications can easily distract them from work or study. Researchers have found that even having a phone on the desk, face down, can reduce concentration. Some apps are deliberately designed to be addictive, encouraging users to scroll endlessly.

Communication itself has also changed. Text messages are fast, but they lack tone of voice and facial expressions, so a short reply can lead to a misunderstanding. Some experts worry that young people are becoming less comfortable with face-to-face conversations.

The solution is not to abandon smartphones, but to use them consciously: turning off unnecessary notifications, setting phone-free times, and remembering that a real conversation is still the strongest form of communication.`,
  questions: [
    { q: "How has communication with relatives abroad changed?", options: ["It is slower than before", "It is now instant and often free", "It is only possible by letter", "It became more expensive"], answer: 1 },
    { q: "What did researchers find about phones on the desk?", options: ["They improve focus", "They have no effect", "Even a face-down phone can reduce concentration", "They help with memory"], answer: 2 },
    { q: "Why can text messages cause misunderstandings?", options: ["They are too long", "They lack tone of voice and facial expressions", "They are always rude", "They arrive late"], answer: 1 },
    { q: "The word \"deliberately\" in paragraph 3 is closest in meaning to:", options: ["accidentally", "intentionally", "rarely", "slowly"], answer: 1 },
    { q: "What is the writer's conclusion?", options: ["Stop using smartphones completely", "Smartphones only have benefits", "Use smartphones consciously and value real conversation", "Only adults should use phones"], answer: 2 }
  ],
  writing: {
    prompt: "Do smartphones bring people closer or push them apart? Give your opinion with two reasons and an example.",
    promptFa: "آیا موبایل‌ها مردم را به هم نزدیک‌تر می‌کنند یا دورتر؟ نظر خود را با دو دلیل و یک مثال بنویسید.",
    minWords: 120
  }
},
{
  id: "b2-02", track: "english", group: "B2",
  title: "The Silk Road", titleFa: "جاده‌ی ابریشم",
  vocab: [
    { w: "trade route", fa: "راه تجارتی", ex: "The Silk Road was a famous trade route." },
    { w: "merchant", fa: "تاجر، سوداگر", ex: "Merchants carried silk and spices." },
    { w: "exchange", fa: "تبادله، رد و بدل کردن", ex: "Cities became centers of cultural exchange." },
    { w: "flourish", fa: "رونق گرفتن، شکوفا شدن", ex: "Trade allowed the city to flourish." },
    { w: "decline", fa: "رو به زوال رفتن، کم شدن", ex: "The route declined when sea travel became common." },
    { w: "legacy", fa: "میراث", ex: "The legacy of the Silk Road can still be seen today." }
  ],
  reading: `
For more than 1,500 years, the Silk Road connected China with Central Asia, the Middle East and Europe. It was not a single road but a network of trade routes crossing deserts, mountains and valleys. Afghanistan, located at the crossroads of these routes, played a central role.

Merchants traveled in caravans of camels and horses, carrying silk, paper and porcelain from China, and returning with glass, gold, horses and wool. Cities such as Balkh, Herat and Bamiyan flourished as resting places and markets. Balkh was once so important that it was called "the mother of cities".

But the Silk Road was about much more than goods. Along with products, people exchanged ideas, religions, languages and technologies. Buddhism spread from India through Afghanistan to China; the giant Buddha statues of Bamiyan were a reminder of that period. Later, Islamic scholars, poets and scientists traveled the same roads, sharing knowledge in mathematics, medicine and astronomy. Paper-making techniques moved west, changing the way knowledge was recorded.

The Silk Road began to decline after the fifteenth century, when European sailors found sea routes to Asia, which were faster and cheaper for carrying large amounts of goods.

Nevertheless, its legacy remains. The Silk Road showed that trade and cultural exchange can enrich all sides, a lesson that is still relevant in our connected world.`,
  questions: [
    { q: "What was the Silk Road?", options: ["One long paved road", "A network of trade routes", "A river in China", "A type of fabric factory"], answer: 1 },
    { q: "Why was Balkh called \"the mother of cities\"?", options: ["Because it was very old and important", "Because only women lived there", "Because it was the capital of China", "Because it produced silk"], answer: 0 },
    { q: "Besides goods, what else traveled along the Silk Road?", options: ["Only soldiers", "Nothing else", "Ideas, religions, languages and technologies", "Cars and trains"], answer: 2 },
    { q: "Why did the Silk Road decline?", options: ["Silk became illegal", "Sea routes became faster and cheaper", "The mountains closed", "Merchants stopped trading"], answer: 1 },
    { q: "Which word in paragraph 2 means \"became successful and grew\"?", options: ["traveled", "carried", "flourished", "returning"], answer: 2 }
  ],
  writing: {
    prompt: "Choose one historic city in Afghanistan. Write about its history and why it is important today.",
    promptFa: "یکی از شهرهای تاریخی افغانستان را انتخاب کنید. درباره‌ی تاریخ آن و اهمیتش در امروز بنویسید.",
    minWords: 130
  }
},
{
  id: "b2-03", track: "english", group: "B2",
  title: "Why Sleep Matters for Learning", titleFa: "چرا خواب برای یادگیری مهم است",
  vocab: [
    { w: "consolidate", fa: "تحکیم کردن، محکم کردن (حافظه)", ex: "Sleep helps consolidate new memories." },
    { w: "deprived", fa: "محروم", ex: "Sleep-deprived students make more mistakes." },
    { w: "cram", fa: "شب‌بیداری و درس فشرده پیش از امتحان", ex: "Cramming all night before an exam is not effective." },
    { w: "alert", fa: "هوشیار", ex: "After a good night's sleep I feel alert." },
    { w: "routine", fa: "روال، برنامه‌ی ثابت", ex: "A bedtime routine helps you fall asleep." },
    { w: "consequence", fa: "پیامد، نتیجه", ex: "Lack of sleep has serious consequences." }
  ],
  reading: `
Many students believe that the best way to prepare for an exam is to stay awake all night and cram. Scientific research, however, suggests the opposite: sleep is one of the most powerful tools for learning.

During the day, the brain collects new information. At night, especially during deep sleep, the brain replays and organizes this information, moving it from short-term to long-term memory. This process, called memory consolidation, explains why a lesson studied in the evening is often easier to remember the next morning.

Sleep also affects attention. Students who are sleep-deprived find it harder to stay alert in class, solve problems and control their emotions. One study found that people who had been awake for around twenty hours performed on tests as badly as people who were slightly drunk.

The consequences go beyond school. Long-term lack of sleep is linked to weaker immunity, weight gain and higher stress.

So how much sleep is enough? Teenagers generally need eight to ten hours, and adults seven to nine. Experts recommend a regular routine: going to bed and waking up at the same time every day, keeping the bedroom dark and quiet, and avoiding caffeine in the evening.

In short, if you want to remember what you learn, don't sacrifice your sleep. Instead, study a little every day and let your brain do the rest at night.`,
  questions: [
    { q: "What do many students wrongly believe?", options: ["Sleep is important", "Staying awake all night is the best preparation", "Studying daily is useful", "Exams are easy"], answer: 1 },
    { q: "What happens to information during deep sleep?", options: ["It is deleted", "It moves to long-term memory", "It becomes confused", "Nothing happens"], answer: 1 },
    { q: "What did one study compare sleep-deprived people to?", options: ["Athletes", "Children", "People who were slightly drunk", "Teachers"], answer: 2 },
    { q: "How much sleep do teenagers generally need?", options: ["4–5 hours", "6 hours", "8–10 hours", "12 hours"], answer: 2 },
    { q: "Which is NOT recommended by experts?", options: ["A regular sleep time", "A dark, quiet bedroom", "Drinking caffeine in the evening", "Waking up at the same time"], answer: 2 }
  ],
  writing: {
    prompt: "Write advice for a friend who studies all night before exams. Use information from the text and your own experience.",
    promptFa: "برای دوستی که پیش از امتحان تمام شب درس می‌خواند نصیحت بنویسید. از معلومات متن و تجربه‌ی خود استفاده کنید.",
    minWords: 130
  }
},

// ---------------- ENGLISH C1 ----------------
{
  id: "c1-01", track: "english", group: "C1",
  title: "The Science of Habit Formation", titleFa: "علم شکل‌گیری عادت",
  vocab: [
    { w: "cue", fa: "نشانه، محرک", ex: "The alarm is a cue to start studying." },
    { w: "reinforce", fa: "تقویت کردن", ex: "Rewards reinforce good behavior." },
    { w: "automatic", fa: "خودکار، بی‌اختیار", ex: "After months, the habit became automatic." },
    { w: "willpower", fa: "اراده", ex: "Relying only on willpower rarely works." },
    { w: "friction", fa: "مانع، سختی (در انجام کار)", ex: "Reduce friction by preparing your books the night before." },
    { w: "identity", fa: "هویت", ex: "Think of yourself as a reader, and reading becomes part of your identity." }
  ],
  reading: `
Why is it so difficult to start a good habit and so easy to fall into a bad one? Psychologists and neuroscientists have spent decades trying to answer this question, and their findings suggest that habits are less about willpower than about design.

According to a widely cited model, every habit follows a loop of three elements: a cue, a routine and a reward. The cue triggers the behavior, the routine is the behavior itself, and the reward reinforces it, making the brain more likely to repeat the loop. Over time, the behavior becomes automatic, and control shifts from the brain's decision-making areas to regions associated with routine actions. This is efficient, but it also explains why bad habits are so persistent.

One practical implication is that changing a habit is easier when we change the environment rather than relying solely on willpower. Researchers call this reducing or increasing "friction". Placing a book on your pillow makes reading more likely; keeping your phone in another room makes mindless scrolling less likely.

Another insight concerns time. A frequently quoted study found that forming a new habit took participants, on average, about two months, although the range was enormous—from under three weeks to almost a year. Missing a single day did not significantly damage the process; what mattered was consistency over time.

Finally, some writers argue that lasting change comes from identity. Instead of saying "I want to pass the exam", a learner might say "I am someone who studies every day". When behavior aligns with identity, each small action becomes evidence of who we are, and the habit becomes self-sustaining.`,
  questions: [
    { q: "According to the text, habits depend mainly on:", options: ["willpower alone", "design and environment", "luck", "intelligence"], answer: 1 },
    { q: "What are the three elements of the habit loop?", options: ["Goal, plan, result", "Cue, routine, reward", "Start, middle, end", "Motivation, effort, success"], answer: 1 },
    { q: "What does \"reducing friction\" mean in this context?", options: ["Making a desired behavior easier to do", "Exercising more", "Arguing less with people", "Using less electricity"], answer: 0 },
    { q: "What did the study conclude about missing one day?", options: ["You must start again from zero", "It did not significantly damage habit formation", "It doubled the time needed", "It made the habit stronger"], answer: 1 },
    { q: "The phrase \"self-sustaining\" in the last paragraph most nearly means:", options: ["needing constant help", "able to continue on its own", "harmful to oneself", "temporary"], answer: 1 }
  ],
  writing: {
    prompt: "Analyze one of your own habits (good or bad) using the cue–routine–reward model, and propose a strategy to strengthen or change it.",
    promptFa: "یکی از عادت‌های خود (خوب یا بد) را با مدل «نشانه، عمل، پاداش» تحلیل کنید و راهی برای تقویت یا تغییر آن پیشنهاد کنید.",
    minWords: 180
  }
},
{
  id: "c1-02", track: "english", group: "C1",
  title: "Water Scarcity and Innovation", titleFa: "کم‌آبی و نوآوری",
  vocab: [
    { w: "scarcity", fa: "کمبود، کمیابی", ex: "Water scarcity affects millions of farmers." },
    { w: "drought", fa: "خشکسالی", ex: "The drought destroyed much of the harvest." },
    { w: "irrigation", fa: "آبیاری", ex: "Drip irrigation saves a lot of water." },
    { w: "aquifer", fa: "سفره‌ی آب زیرزمینی", ex: "Wells are draining the aquifer faster than it refills." },
    { w: "sustainable", fa: "پایدار", ex: "We need sustainable ways to use water." },
    { w: "trade-off", fa: "بده‌بستان، انتخاب میان دو هزینه", ex: "Every solution involves a trade-off." }
  ],
  reading: `
Water covers most of our planet, yet less than one percent of it is fresh water that humans can easily use. As populations grow and climates change, water scarcity has become one of the defining challenges of the twenty-first century, particularly in arid regions such as Afghanistan, where agriculture depends heavily on snowmelt and seasonal rivers.

Recurring droughts have exposed the fragility of traditional systems. In many areas, farmers have responded by drilling deeper wells, often powered by cheap solar pumps. While this has temporarily rescued harvests, hydrologists warn that groundwater is being extracted faster than aquifers can recharge, potentially leading to a crisis that will be far harder to reverse.

Innovation offers partial answers. Drip irrigation delivers water directly to plant roots, reducing waste by up to half compared with flooding fields. Ancient techniques are also being revived: the karez, an underground channel system used in Afghanistan and Iran for centuries, moves water by gravity with minimal evaporation. In some countries, desalination plants turn seawater into drinking water, though at a high energy cost.

Technology alone, however, cannot solve the problem. Effective water management requires cooperation between communities, fair rules for sharing resources, and accurate data about how much water is available. It also involves difficult trade-offs: water used for thirsty cash crops is water unavailable for drinking or for future generations.

Ultimately, a sustainable future depends on treating water not as an unlimited gift but as a shared and finite resource whose value must be reflected in how we use, price and protect it.`,
  questions: [
    { q: "Why is Afghanistan especially vulnerable to water scarcity?", options: ["It has too much rain", "Its agriculture depends on snowmelt and seasonal rivers", "It has many desalination plants", "It is surrounded by sea"], answer: 1 },
    { q: "What concern do hydrologists raise about solar-powered wells?", options: ["They are too expensive", "Groundwater is extracted faster than it recharges", "They do not work in winter", "They pollute rivers"], answer: 1 },
    { q: "What is an advantage of the karez system?", options: ["It needs a lot of electricity", "It moves water by gravity with little evaporation", "It turns seawater into fresh water", "It floods fields quickly"], answer: 1 },
    { q: "According to the writer, technology alone:", options: ["will solve the problem completely", "is useless", "cannot solve the problem without cooperation and good management", "should be banned"], answer: 2 },
    { q: "The tone of the final paragraph is best described as:", options: ["humorous", "indifferent", "persuasive and reflective", "angry"], answer: 2 }
  ],
  writing: {
    prompt: "Write an essay proposing two realistic solutions to water scarcity in your region. Discuss the advantages and the trade-offs of each.",
    promptFa: "مقاله‌ای بنویسید و دو راه‌حل عملی برای کم‌آبی در منطقه‌ی خود پیشنهاد کنید. فایده‌ها و هزینه‌های هر کدام را بحث کنید.",
    minWords: 200
  }
},

// ---------------- GED: RLA ----------------
{
  id: "ged-rla-01", track: "ged", group: "RLA",
  title: "RLA 1: Main Idea and Supporting Details", titleFa: "زبان ۱: مفکوره‌ی اصلی و جزئیات",
  intro: "In the GED RLA test you read passages and find the main idea, supporting details and the author's purpose.",
  vocab: [
    { w: "main idea", fa: "مفکوره‌ی اصلی، موضوع اصلی متن", ex: "The main idea is usually in the first or last paragraph." },
    { w: "supporting detail", fa: "جزئیات پشتیبان، دلیل یا مثال", ex: "Each paragraph has supporting details." },
    { w: "infer", fa: "استنباط کردن، نتیجه گرفتن", ex: "We can infer that the writer likes science." },
    { w: "purpose", fa: "هدف", ex: "The author's purpose is to inform." },
    { w: "summary", fa: "خلاصه", ex: "Write a one-sentence summary." }
  ],
  reading: `
HOW TO FIND THE MAIN IDEA (GED tip)
The main idea is the most important point the author wants you to understand. Ask: "What is this passage mostly about?" Supporting details are facts, examples or reasons that explain the main idea. A good answer choice is not too narrow (only one detail) and not too broad (more than the passage discusses).

PRACTICE PASSAGE
Public libraries are changing. In the past, libraries were mostly quiet places where people borrowed books. Today, many libraries offer free internet access, computer classes, and job-search help. In some towns, libraries lend tools, seeds for gardens, or even musical instruments. Librarians now help people fill out online forms and learn digital skills. For many families who cannot afford a computer at home, the library is the only place to apply for jobs or attend online classes. Although some people think libraries are no longer needed in the age of the internet, these new services show that libraries are adapting to meet the needs of their communities.`,
  questions: [
    { q: "What is the main idea of the passage?", options: ["Libraries lend musical instruments.", "Libraries are adapting to meet community needs.", "The internet has replaced libraries.", "Librarians fill out forms."], answer: 1, explain: "Answer B covers the whole passage. A and D are single details (too narrow); C is the opposite of the author's view." },
    { q: "Which detail BEST supports the main idea?", options: ["Libraries were quiet in the past.", "Libraries offer computer classes and job-search help.", "Some people think libraries are not needed.", "Books are borrowed."], answer: 1, explain: "Computer classes and job help are examples of how libraries are changing." },
    { q: "What can you infer about families without a home computer?", options: ["They do not need jobs.", "They depend on libraries for online tasks.", "They dislike libraries.", "They buy many books."], answer: 1, explain: "The text says the library is 'the only place' for them to apply for jobs or attend online classes." },
    { q: "What is the author's main purpose?", options: ["To entertain with a story", "To inform readers about how libraries are changing", "To sell computers", "To complain about librarians"], answer: 1, explain: "The passage gives information and examples — its purpose is to inform." },
    { q: "Which phrase signals the author's response to a counterargument?", options: ["In the past", "For many families", "Although some people think...", "In some towns"], answer: 2, explain: "'Although' introduces an opposing view, which the author then answers." }
  ],
  writing: {
    prompt: "Write a 3–4 sentence summary of the passage. Include the main idea and two supporting details.",
    promptFa: "خلاصه‌ی ۳ تا ۴ جمله‌ای از متن بنویسید. مفکوره‌ی اصلی و دو جزئیات را بیاورید.",
    minWords: 45
  }
},
{
  id: "ged-rla-02", track: "ged", group: "RLA",
  title: "RLA 2: Evaluating Arguments (Extended Response)", titleFa: "زبان ۲: ارزیابی استدلال‌ها (مقاله‌ی امتحان)",
  intro: "The RLA test includes an Extended Response essay: you read two opposing texts and explain which argument is better supported, using evidence from the texts.",
  vocab: [
    { w: "claim", fa: "ادعا", ex: "The writer's claim is that school should start later." },
    { w: "evidence", fa: "شاهد، مدرک", ex: "Strong arguments use statistics as evidence." },
    { w: "credible", fa: "معتبر، قابل اعتماد", ex: "A doctor is a credible source on health." },
    { w: "counterargument", fa: "استدلال مخالف", ex: "Good writers answer the counterargument." },
    { w: "opinion", fa: "نظر شخصی", ex: "That sentence is an opinion, not a fact." }
  ],
  reading: `
PASSAGE A — "Schools Should Start Later"
Medical research shows that teenagers' sleep cycles naturally shift later during adolescence. The American Academy of Pediatrics recommends that middle and high schools start no earlier than 8:30 a.m. A study of schools in Minnesota found that after start times moved later, attendance rose and car accidents among teen drivers fell by 13 percent. Later start times are a simple, evidence-based way to improve student health and performance.

PASSAGE B — "Keep Early School Hours"
Changing school start times would be a disaster. Parents who work early would struggle to arrange transportation, and after-school sports would end too late. Teenagers just need to go to bed earlier. When I was young, we woke up at six and we were fine. Besides, moving the schedule would cost money that schools don't have.

HOW TO EVALUATE: Look at the type of evidence. Statistics, research and expert sources are strong. Personal stories, exaggeration ("a disaster") and unsupported statements are weaker.`,
  questions: [
    { q: "What is the claim of Passage A?", options: ["Sports are important.", "Schools should start later.", "Parents work early.", "Teens should sleep less."], answer: 1, explain: "The title and last sentence state the claim directly." },
    { q: "Which evidence in Passage A is strongest?", options: ["Teens like sleeping.", "A study showing attendance rose and accidents fell 13%.", "Schools are boring.", "Parents agree."], answer: 1, explain: "Specific research data is strong, measurable evidence." },
    { q: "Which statement from Passage B is an unsupported personal anecdote?", options: ["\"When I was young, we woke up at six and we were fine.\"", "\"Parents who work early would struggle\"", "\"after-school sports would end too late\"", "All are statistics"], answer: 0, explain: "It is one person's experience, not evidence that applies to everyone." },
    { q: "The word \"disaster\" in Passage B is an example of:", options: ["a statistic", "exaggeration", "expert opinion", "a definition"], answer: 1, explain: "Calling the change a 'disaster' is emotional exaggeration without proof." },
    { q: "Which passage is better supported?", options: ["Passage A, because it uses research and expert recommendations", "Passage B, because it is shorter", "Passage B, because it uses personal experience", "Both are equal"], answer: 0, explain: "On the GED you judge the argument by its evidence, not by your personal opinion." }
  ],
  writing: {
    prompt: "GED Extended Response practice: Analyze both passages and explain which position is better supported. Use at least two specific pieces of evidence from the passages. (Aim for 4–5 paragraphs.)",
    promptFa: "تمرین مقاله‌ی GED: هر دو متن را تحلیل کنید و بنویسید کدام موقف دلیل بهتر دارد. حداقل دو شاهد مشخص از متن‌ها بیاورید (۴ تا ۵ پاراگراف).",
    minWords: 250
  }
},

// ---------------- GED: MATH ----------------
{
  id: "ged-math-01", track: "ged", group: "Math",
  title: "Math 1: Fractions, Decimals and Percents", titleFa: "ریاضی ۱: کسرها، اعشاری و فیصدی",
  intro: "A calculator (TI-30XS) is allowed on the GED Math test, but you must understand fractions and percents well.",
  vocab: [
    { w: "fraction", fa: "کسر", ex: "1/2 is a fraction." },
    { w: "decimal", fa: "عدد اعشاری", ex: "0.75 is a decimal." },
    { w: "percent", fa: "فیصد، درصد", ex: "50 percent means half." },
    { w: "discount", fa: "تخفیف", ex: "The shirt has a 20% discount." },
    { w: "increase / decrease", fa: "افزایش / کاهش", ex: "Prices increased by 10%." }
  ],
  reading: `
KEY RULES
• Fraction → decimal: divide the top by the bottom. 3/4 = 3 ÷ 4 = 0.75
• Decimal → percent: multiply by 100. 0.75 = 75%
• Percent → decimal: divide by 100. 8% = 0.08
• Percent of a number: change the percent to a decimal and multiply. 20% of 150 = 0.20 × 150 = 30

PRICE AFTER A DISCOUNT
A jacket costs $80 and is 25% off.
Discount = 0.25 × 80 = $20. New price = 80 − 20 = $60.
(Shortcut: pay 75% → 0.75 × 80 = $60)

PERCENT CHANGE
Percent change = (new − old) ÷ old × 100
A price goes from $50 to $60: (60 − 50) ÷ 50 = 0.2 = 20% increase.

WORKED EXAMPLE
A class has 40 students. 15 are boys. What percent are girls?
Girls = 40 − 15 = 25. 25 ÷ 40 = 0.625 = 62.5%`,
  questions: [
    { q: "Write 3/5 as a decimal.", options: ["0.35", "0.6", "0.53", "1.67"], answer: 1, explain: "3 ÷ 5 = 0.6" },
    { q: "What is 15% of 200?", options: ["15", "20", "30", "35"], answer: 2, explain: "0.15 × 200 = 30" },
    { q: "A phone costs $240 and is on sale for 30% off. What is the sale price?", options: ["$72", "$168", "$210", "$180"], answer: 1, explain: "Pay 70%: 0.70 × 240 = $168" },
    { q: "A salary increases from $1,200 to $1,500. What is the percent increase?", options: ["20%", "25%", "30%", "300%"], answer: 1, explain: "(1500 − 1200) ÷ 1200 = 300 ÷ 1200 = 0.25 = 25%" },
    { q: "Which number is the largest?", options: ["0.45", "4/10", "47%", "0.405"], answer: 2, explain: "Convert all to decimals: 0.45, 0.40, 0.47, 0.405 → 47% is largest." },
    { q: "In a test, Zahra answered 34 out of 40 questions correctly. What was her score as a percent?", options: ["34%", "80%", "85%", "88%"], answer: 2, explain: "34 ÷ 40 = 0.85 = 85%" }
  ],
  writing: {
    prompt: "Write one real-life word problem about a discount or percent, and then solve it step by step.",
    promptFa: "یک مسئله‌ی واقعی درباره‌ی تخفیف یا فیصدی بنویسید و قدم به قدم حل کنید.",
    minWords: 30
  }
},
{
  id: "ged-math-02", track: "ged", group: "Math",
  title: "Math 2: Solving Linear Equations", titleFa: "ریاضی ۲: حل معادله‌های خطی",
  intro: "Algebra is a big part of the GED Math test. Goal: find the value of x.",
  vocab: [
    { w: "equation", fa: "معادله", ex: "2x + 3 = 11 is an equation." },
    { w: "variable", fa: "متغیر (مثل x)", ex: "x is the variable." },
    { w: "solve", fa: "حل کردن", ex: "Solve for x." },
    { w: "expression", fa: "عبارت (الجبری)", ex: "3x + 5 is an expression." },
    { w: "inverse operation", fa: "عمل معکوس", ex: "Subtraction is the inverse of addition." }
  ],
  reading: `
GOLDEN RULE: Whatever you do to one side of the equation, do the same to the other side.

STEPS
1. Simplify each side (combine like terms, remove parentheses).
2. Move the x-terms to one side and numbers to the other side, using inverse operations.
3. Divide (or multiply) to get x alone.
4. Check your answer by putting it back into the equation.

EXAMPLE 1:  3x + 7 = 22
3x = 22 − 7 → 3x = 15 → x = 15 ÷ 3 → x = 5
Check: 3(5) + 7 = 22 ✓

EXAMPLE 2:  2(x − 4) = 10
2x − 8 = 10 → 2x = 18 → x = 9

EXAMPLE 3:  5x − 3 = 2x + 12
5x − 2x = 12 + 3 → 3x = 15 → x = 5

WORD PROBLEM
A taxi charges $3 plus $2 for every kilometer. A ride cost $19. How many kilometers?
3 + 2k = 19 → 2k = 16 → k = 8 kilometers.`,
  questions: [
    { q: "Solve: x + 9 = 15", options: ["x = 24", "x = 6", "x = 9", "x = −6"], answer: 1, explain: "x = 15 − 9 = 6" },
    { q: "Solve: 4x = 28", options: ["x = 7", "x = 24", "x = 32", "x = 112"], answer: 0, explain: "x = 28 ÷ 4 = 7" },
    { q: "Solve: 2x − 5 = 13", options: ["x = 4", "x = 9", "x = 8", "x = 18"], answer: 1, explain: "2x = 18 → x = 9" },
    { q: "Solve: 3(x + 2) = 21", options: ["x = 5", "x = 7", "x = 19/3", "x = 9"], answer: 0, explain: "3x + 6 = 21 → 3x = 15 → x = 5" },
    { q: "Solve: 6x + 4 = 2x + 24", options: ["x = 4", "x = 5", "x = 7", "x = 3.5"], answer: 1, explain: "6x − 2x = 24 − 4 → 4x = 20 → x = 5" },
    { q: "A phone plan costs $10 per month plus $0.50 per GB. Last month the bill was $16. How many GB were used?", options: ["6", "8", "12", "32"], answer: 2, explain: "10 + 0.5g = 16 → 0.5g = 6 → g = 12" }
  ],
  writing: {
    prompt: "Solve 7x − 4 = 3x + 20 and explain each step in English sentences (First, ... Then, ... Finally, ...).",
    promptFa: "معادله‌ی 7x − 4 = 3x + 20 را حل کنید و هر قدم را با جمله‌های انگلیسی توضیح دهید.",
    minWords: 30
  }
},

// ---------------- GED: SCIENCE ----------------
{
  id: "ged-sci-01", track: "ged", group: "Science",
  title: "Science 1: Reading Data and the Scientific Method", titleFa: "ساینس ۱: خواندن معلومات و روش علمی",
  intro: "Most GED Science questions test reading tables, graphs and experiments, not memorizing facts.",
  vocab: [
    { w: "hypothesis", fa: "فرضیه", ex: "Her hypothesis was that plants grow faster with more light." },
    { w: "variable", fa: "متغیر", ex: "Light is the independent variable." },
    { w: "control group", fa: "گروه کنترول (مقایسه)", ex: "The control group received no fertilizer." },
    { w: "data", fa: "معلومات، داده‌ها", ex: "The data is shown in the table." },
    { w: "conclusion", fa: "نتیجه‌گیری", ex: "Her conclusion was supported by the data." }
  ],
  reading: `
THE SCIENTIFIC METHOD
1. Ask a question. 2. Form a hypothesis (a testable prediction). 3. Do an experiment. 4. Collect data. 5. Draw a conclusion.

• Independent variable = what the scientist changes.
• Dependent variable = what is measured (the result).
• Control group = the group that does not get the change, used for comparison.
• Keep all other conditions the same (constants) so the test is fair.

EXPERIMENT
A student wants to know if fertilizer helps bean plants grow. She plants 20 beans in identical pots with the same soil, water and sunlight. Ten plants get fertilizer; ten get none. After 4 weeks she measures their height.

Average height after 4 weeks:
Week 1 — No fertilizer: 2 cm | Fertilizer: 2 cm
Week 2 — No fertilizer: 5 cm | Fertilizer: 7 cm
Week 3 — No fertilizer: 8 cm | Fertilizer: 12 cm
Week 4 — No fertilizer: 10 cm | Fertilizer: 16 cm`,
  questions: [
    { q: "What is the independent variable in this experiment?", options: ["Plant height", "Fertilizer", "Amount of water", "Type of pot"], answer: 1, explain: "The student changes whether plants get fertilizer." },
    { q: "What is the dependent variable?", options: ["Plant height", "Sunlight", "Soil", "Number of pots"], answer: 0, explain: "Height is measured as the result." },
    { q: "Which group is the control group?", options: ["Plants with fertilizer", "Plants without fertilizer", "All 20 plants", "There is none"], answer: 1, explain: "The plants without fertilizer are used for comparison." },
    { q: "By how many cm were fertilized plants taller than unfertilized plants in week 4?", options: ["4 cm", "6 cm", "10 cm", "16 cm"], answer: 1, explain: "16 − 10 = 6 cm" },
    { q: "Why did the student use the same soil, water and sunlight for all pots?", options: ["To save money", "To make the test fair, so only fertilizer is different", "Because she had only one type of soil", "It does not matter"], answer: 1, explain: "Keeping other conditions constant makes the results reliable." }
  ],
  writing: {
    prompt: "Write a conclusion for the bean experiment. Was the hypothesis supported? Use numbers from the data.",
    promptFa: "برای تجربه‌ی لوبیا نتیجه‌گیری بنویسید. آیا فرضیه درست بود؟ از عددهای جدول استفاده کنید.",
    minWords: 50
  }
},
{
  id: "ged-sci-02", track: "ged", group: "Science",
  title: "Science 2: Cells and Human Body Systems", titleFa: "ساینس ۲: حجره و سیستم‌های بدن انسان",
  vocab: [
    { w: "cell", fa: "حجره", ex: "The cell is the basic unit of life." },
    { w: "organ", fa: "عضو بدن", ex: "The heart is an organ." },
    { w: "oxygen", fa: "آکسیجن", ex: "Blood carries oxygen to the cells." },
    { w: "nutrient", fa: "ماده‌ی غذایی", ex: "The small intestine absorbs nutrients." },
    { w: "immune", fa: "معافیتی (دفاعی بدن)", ex: "The immune system fights germs." }
  ],
  reading: `
ORGANIZATION OF LIFE
cells → tissues → organs → organ systems → organism
• Cell: the smallest unit of life. Important parts: the nucleus (contains DNA and controls the cell), the cell membrane (controls what enters and leaves), mitochondria (produce energy).
• Plant cells also have a cell wall and chloroplasts (for photosynthesis).

MAJOR BODY SYSTEMS
• Circulatory system: the heart pumps blood through blood vessels, carrying oxygen and nutrients to cells and removing waste.
• Respiratory system: the lungs take in oxygen and remove carbon dioxide.
• Digestive system: breaks food into nutrients; most nutrients are absorbed in the small intestine.
• Nervous system: the brain, spinal cord and nerves send signals and control the body.
• Immune system: white blood cells defend the body against bacteria and viruses.

Systems work together. For example, when you run, your muscles need more oxygen, so you breathe faster (respiratory) and your heart beats faster (circulatory).`,
  questions: [
    { q: "Which part of the cell controls the cell and contains DNA?", options: ["Cell membrane", "Nucleus", "Mitochondria", "Cell wall"], answer: 1 },
    { q: "Which structure is found in plant cells but NOT in animal cells?", options: ["Nucleus", "Cell membrane", "Chloroplast", "Mitochondria"], answer: 2 },
    { q: "Where are most nutrients absorbed?", options: ["Stomach", "Small intestine", "Lungs", "Heart"], answer: 1 },
    { q: "What is the correct order from smallest to largest?", options: ["organ → cell → tissue → system", "cell → tissue → organ → organ system", "tissue → cell → organ → system", "system → organ → tissue → cell"], answer: 1 },
    { q: "When a person runs, the heart beats faster mainly to:", options: ["digest food faster", "deliver more oxygen to the muscles", "fight viruses", "produce DNA"], answer: 1, explain: "Muscles need more oxygen during exercise; the circulatory and respiratory systems work together." }
  ],
  writing: {
    prompt: "Explain in your own words how the respiratory and circulatory systems work together.",
    promptFa: "با کلمات خود توضیح دهید که سیستم تنفسی و سیستم دوران خون چطور با هم کار می‌کنند.",
    minWords: 50
  }
},

// ---------------- GED: SOCIAL STUDIES ----------------
{
  id: "ged-soc-01", track: "ged", group: "Social",
  title: "Social Studies 1: The Three Branches of US Government", titleFa: "علوم اجتماعی ۱: سه قوه‌ی حکومت امریکا",
  intro: "About half of GED Social Studies questions are about US government and civics.",
  vocab: [
    { w: "Constitution", fa: "قانون اساسی", ex: "The Constitution is the highest law in the US." },
    { w: "legislative", fa: "مقننه (قانون‌گذار)", ex: "Congress is the legislative branch." },
    { w: "executive", fa: "اجرائیه", ex: "The President leads the executive branch." },
    { w: "judicial", fa: "قضائیه", ex: "The Supreme Court is part of the judicial branch." },
    { w: "checks and balances", fa: "نظارت و توازن قوا", ex: "Checks and balances limit each branch's power." },
    { w: "veto", fa: "رد کردن (حق وتو)", ex: "The President can veto a bill." }
  ],
  reading: `
The US Constitution (1787) divides power among three branches so that no single person or group has too much power. This idea is called separation of powers.

1. LEGISLATIVE BRANCH — Congress (makes laws)
• Senate: 100 senators (2 per state), 6-year terms.
• House of Representatives: 435 members, based on population, 2-year terms.
• Powers: makes laws, approves the budget, declares war.

2. EXECUTIVE BRANCH — President (carries out laws)
• 4-year term, maximum two terms.
• Commander in chief of the military; can sign or veto bills; appoints judges and officials.

3. JUDICIAL BRANCH — Supreme Court and federal courts (interprets laws)
• 9 Supreme Court justices, appointed for life.
• Can declare a law unconstitutional (judicial review).

CHECKS AND BALANCES (examples)
• The President can veto a bill → Congress can override the veto with a two-thirds vote in both houses.
• The President appoints judges → the Senate must approve them.
• Courts can declare laws or actions unconstitutional.

The first ten amendments, the Bill of Rights (1791), protect individual freedoms such as freedom of speech, religion and the press.`,
  questions: [
    { q: "Which branch makes laws?", options: ["Executive", "Judicial", "Legislative", "Military"], answer: 2 },
    { q: "How many senators does each state have?", options: ["1", "2", "Based on population", "10"], answer: 1 },
    { q: "What can Congress do if the President vetoes a bill?", options: ["Nothing", "Override it with a two-thirds vote in both houses", "Ask the Supreme Court to sign it", "Hold a new election"], answer: 1 },
    { q: "Declaring a law unconstitutional is a power of the:", options: ["Senate", "President", "Supreme Court", "House of Representatives"], answer: 2 },
    { q: "Why does the Constitution use checks and balances?", options: ["To make government faster", "To prevent any one branch from becoming too powerful", "To give the President all power", "To reduce taxes"], answer: 1 }
  ],
  writing: {
    prompt: "Explain one example of checks and balances in your own words and why it is important for democracy.",
    promptFa: "یک مثال از «نظارت و توازن قوا» را با کلمات خود توضیح دهید و بنویسید چرا برای دموکراسی مهم است.",
    minWords: 60
  }
},
{
  id: "ged-soc-02", track: "ged", group: "Social",
  title: "Social Studies 2: Supply and Demand", titleFa: "علوم اجتماعی ۲: عرضه و تقاضا",
  intro: "Economics is part of GED Social Studies. Supply and demand is its most important idea.",
  vocab: [
    { w: "supply", fa: "عرضه (مقدار جنس در بازار)", ex: "The supply of apples is high in autumn." },
    { w: "demand", fa: "تقاضا (خواست خریداران)", ex: "Demand for coats rises in winter." },
    { w: "shortage", fa: "کمبود", ex: "A shortage of fuel raised prices." },
    { w: "surplus", fa: "اضافی، مازاد", ex: "A surplus of wheat made prices fall." },
    { w: "equilibrium", fa: "نقطه‌ی تعادل", ex: "At equilibrium, supply equals demand." }
  ],
  reading: `
SUPPLY AND DEMAND
• Demand: how much of a product buyers want at different prices. When the price goes UP, demand usually goes DOWN.
• Supply: how much producers are willing to sell. When the price goes UP, supply usually goes UP (selling is more profitable).
• Equilibrium price: the price where the amount supplied equals the amount demanded.

WHAT CHANGES PRICES?
• Shortage (demand > supply) → prices rise. Example: after a bad harvest, wheat becomes scarce and expensive.
• Surplus (supply > demand) → prices fall. Example: in summer, so many melons are in the market that sellers lower prices.

FACTORS THAT SHIFT DEMAND: income, popularity/trends, season, price of related goods.
FACTORS THAT SHIFT SUPPLY: cost of materials, weather, technology, number of sellers.

EXAMPLE
A new factory makes school bags faster and cheaper (better technology). Supply increases, so the price of school bags is likely to fall.`,
  questions: [
    { q: "If the price of a product rises, what usually happens to demand?", options: ["It rises", "It falls", "It stays the same", "It becomes zero"], answer: 1 },
    { q: "A drought destroys much of the wheat harvest. What will most likely happen to the price of flour?", options: ["It will fall", "It will rise", "It will not change", "It will become free"], answer: 1, explain: "Lower supply creates a shortage, so prices rise." },
    { q: "What is a surplus?", options: ["When demand is greater than supply", "When supply is greater than demand", "When price is at equilibrium", "When there are no buyers or sellers"], answer: 1 },
    { q: "Winter begins and many people want warm coats. This is an increase in:", options: ["supply", "demand", "surplus", "technology"], answer: 1 },
    { q: "New technology makes phones cheaper to produce. What is the likely effect?", options: ["Supply increases and prices fall", "Supply decreases and prices rise", "Demand disappears", "Nothing changes"], answer: 0 }
  ],
  writing: {
    prompt: "Give an example from a bazaar in Kabul where supply or demand changed the price of something. Explain why.",
    promptFa: "یک مثال از بازارهای کابل بیاورید که عرضه یا تقاضا قیمت یک جنس را تغییر داد. توضیح دهید چرا.",
    minWords: 60
  }
}
];

// ===== Speaking tasks (one per lesson) =====
(function () {
  const S = {
    "b1-01": "Talk for 1 minute about your last visit to a market or shop. What did you see and buy?",
    "b1-02": "Talk about your daily routine. Which habits are healthy, and which one do you want to change?",
    "b1-03": "Talk about something you learned online. What was it, and how did you learn it?",
    "b1-04": "Imagine you are calling a teacher. Introduce yourself and politely ask for extra practice materials.",
    "b2-01": "Do you spend too much time on your phone? Give your opinion with two reasons.",
    "b2-02": "Be a tour guide: describe a historic place in Afghanistan to visitors.",
    "b2-03": "Give advice to a friend who sleeps only five hours a night before exams.",
    "c1-01": "Explain the habit loop (cue, routine, reward) in your own words and give a personal example.",
    "c1-02": "Give a 2-minute talk: what should your community do about water scarcity? Mention one trade-off.",
    "ged-rla-01": "Summarize the library passage out loud in about 30 seconds: main idea and two details.",
    "ged-rla-02": "Say which passage is better supported and explain why, using evidence from the text.",
    "ged-math-01": "Explain out loud how to find the price of an $80 jacket with a 25% discount.",
    "ged-math-02": "Explain step by step, out loud, how to solve 3x + 7 = 22.",
    "ged-sci-01": "Explain the independent variable, the dependent variable and the control group in the bean experiment.",
    "ged-sci-02": "Explain how the heart and the lungs work together when you run.",
    "ged-soc-01": "Explain checks and balances to a younger sibling, with one example.",
    "ged-soc-02": "Explain why the price of fruit changes in different seasons, using supply and demand."
  };
  window.LESSONS.forEach((l) => { if (S[l.id]) l.speaking = S[l.id]; });
})();

// ===== TOEFL iBT (opens after level C1) =====
// Task names follow the 2026 TOEFL iBT format published by ETS.
window.LESSONS.push(
{
  id: "toefl-01", track: "english", group: "TOEFL",
  title: "TOEFL Reading: Complete the Words, Daily Life, Academic Passage",
  intro: "The TOEFL Reading section (about 30 minutes) has three task types: Complete the Words, Read in Daily Life, and Read an Academic Passage. Scores are given in bands from 1 to 6.",
  gaps: {
    title: "Complete the Words",
    text: `Bees are among the most important insects on Earth. They {{pol|linate}} many of the plants that {{hum|ans}} eat, including fruits and {{veget|ables}}. When a bee visits a {{flo|wer}} to collect nectar, pollen {{sti|cks}} to its body. The bee then {{car|ries}} this pollen to the {{ne|xt}} flower, which helps the {{pla|nt}} produce seeds. In recent {{yea|rs}}, bee populations have declined in many {{coun|tries}}.`
  },
  readingTitle: "Read in Daily Life + Read an Academic Passage",
  reading: `
PART A — READ IN DAILY LIFE (a notice on a campus website)

LIBRARY NOTICE: From March 3 to March 14, the second floor of the Central Library will be closed for new carpets and lighting. Quiet study rooms will move temporarily to the first floor. Printers will still be available near the main entrance. Books from the second floor can be requested online and picked up at the front desk within 24 hours. We apologize for the inconvenience.

PART B — READ AN ACADEMIC PASSAGE: Urban Heat Islands

Cities are often several degrees warmer than the countryside around them, a pattern known as the urban heat island effect. The main cause is the replacement of plants and soil with materials such as asphalt and concrete, which absorb sunlight during the day and release heat slowly at night.

Human activity adds to the problem. Cars, factories and air conditioners all release heat directly into the air. In addition, tall buildings can block wind, so warm air remains trapped in narrow streets.

The effect has serious consequences. Higher temperatures increase energy use for cooling, worsen air quality, and can be dangerous for elderly people during heat waves. To reduce these risks, many cities are planting trees, creating parks, and installing "cool roofs" painted in light colors that reflect sunlight rather than absorbing it.`,
  questions: [
    { section: "Read in Daily Life", q: "What is the main purpose of the notice?", options: ["To announce new library hours", "To inform students that part of the library will be closed", "To advertise new printers", "To ask students to return books"], answer: 1 },
    { q: "How can students get books from the second floor during the closure?", options: ["They cannot get them at all", "By going to the second floor at night", "By requesting them online and picking them up at the front desk", "By asking the printers"], answer: 2 },
    { section: "Read an Academic Passage", q: "According to the passage, what is the main cause of urban heat islands?", options: ["Too many trees in cities", "Replacing plants and soil with asphalt and concrete", "Cold winds from the countryside", "Rain in the city"], answer: 1 },
    { q: "Why do tall buildings make the problem worse?", options: ["They reflect sunlight", "They block wind and trap warm air", "They use solar energy", "They cool the streets"], answer: 1 },
    { q: "The word \"consequences\" in paragraph 3 is closest in meaning to:", options: ["causes", "results", "solutions", "questions"], answer: 1 },
    { q: "What is the purpose of \"cool roofs\"?", options: ["To absorb more sunlight", "To reflect sunlight and reduce heat", "To collect rain water", "To make buildings taller"], answer: 1 }
  ]
},
{
  id: "toefl-02", track: "english", group: "TOEFL",
  title: "TOEFL Listening: Responses, Conversation, Announcement, Academic Talk",
  intro: "The TOEFL Listening section (about 29 minutes) has four task types: Listen and Choose a Response, Listen to a Conversation, Listen to an Announcement, and Listen to an Academic Talk. Here the computer reads the audio. Do not read the transcript until you check your answers.",
  listening: [
    { label: "1. Choose a Response", script: "Excuse me, do you know what time the library closes today?" },
    { label: "2. Choose a Response", script: "I didn't really understand the homework. Could you explain it to me again?" },
    { label: "3. Conversation (student and advisor)", script: "Student: Hi, I'd like to change my biology class. It meets at eight in the morning, and I work late at night. Advisor: I see. There's another section on Tuesday and Thursday afternoons, but it's almost full. Student: Can I still join it? Advisor: Yes, there are two seats left. If you register today, you should get one. Student: Great, I'll do it right now." },
    { label: "4. Announcement", script: "Attention, students. Because of the snow this morning, all classes before twelve noon are canceled. Afternoon classes will start at the normal time. The dining hall and the library are open. Please check your email for updates from your teachers." },
    { label: "5. Academic Talk", script: "Today we're going to talk about bird migration. Every year, billions of birds travel thousands of kilometers between the places where they breed and the places where they spend the winter. But how do they find their way? Scientists believe birds use several tools. First, many birds use the position of the sun during the day and the stars at night. Second, some birds can sense Earth's magnetic field, almost like a natural compass. And third, older birds remember landmarks such as mountains, rivers and coastlines. Young birds often learn the route by following experienced adults." }
  ],
  questions: [
    { section: "Listen and Choose a Response", q: "(Audio 1) Choose the best response.", options: ["Yes, I read that book.", "I think it closes at nine tonight.", "The library is very big.", "I go there every week."], answer: 1 },
    { q: "(Audio 2) Choose the best response.", options: ["Sure, let's go through it together.", "No, I didn't buy it.", "It was a long movie.", "Yes, it's raining."], answer: 0 },
    { section: "Listen to a Conversation", q: "(Audio 3) Why does the student want to change her class?", options: ["The teacher is too strict", "The class is too difficult", "The class time conflicts with her work schedule", "She wants a chemistry class"], answer: 2 },
    { q: "(Audio 3) What will the student probably do next?", options: ["Wait until next semester", "Register for the afternoon section", "Quit her job", "Talk to the biology teacher"], answer: 1 },
    { section: "Listen to an Announcement", q: "(Audio 4) What is the main point of the announcement?", options: ["The library is closed", "Morning classes are canceled because of snow", "All classes are canceled for the day", "The dining hall is closed"], answer: 1 },
    { q: "(Audio 4) What should students do for updates?", options: ["Call the library", "Check their email", "Go to the dining hall", "Wait outside"], answer: 1 },
    { section: "Listen to an Academic Talk", q: "(Audio 5) What is the talk mainly about?", options: ["Why birds sing", "How birds find their way during migration", "What birds eat in winter", "How to build bird houses"], answer: 1 },
    { q: "(Audio 5) According to the speaker, which is NOT a tool birds use to navigate?", options: ["The sun and stars", "Earth's magnetic field", "Landmarks like rivers", "Following airplanes"], answer: 3 },
    { q: "(Audio 5) How do young birds often learn the route?", options: ["From books", "By following experienced adults", "By flying alone at night", "They never learn it"], answer: 1 }
  ]
},
{
  id: "toefl-03", track: "english", group: "TOEFL",
  title: "TOEFL Writing: Build a Sentence + Write an Email",
  intro: "The TOEFL Writing section (about 23 minutes) has three task types: Build a Sentence, Write an Email, and Write for an Academic Discussion. This lesson practices the first two.",
  build: [
    { context: "A: Where did you put my notebook?", words: ["desk", "I", "it", "your", "left", "on"], answer: "I left it on your desk" },
    { context: "A: Why were you late for class?", words: ["not", "bus", "on", "The", "come", "did", "time"], answer: "The bus did not come on time" },
    { context: "A: What do you want to study at university?", words: ["engineering", "like", "I", "study", "to", "would"], answer: "I would like to study engineering" },
    { context: "A: Have you seen the new library?", words: ["bigger", "it", "Yes", "old", "is", "than", "much", "the", "one"], answer: "Yes it is much bigger than the old one" },
    { context: "A: Could you help me with this question?", words: ["look", "course", "take", "Of", "me", "a", "let"], answer: "Of course let me take a look" },
    { context: "A: How often do you practice English?", words: ["day", "for", "I", "minutes", "every", "practice", "thirty"], answer: "I practice for thirty minutes every day" }
  ],
  writing: {
    title: "Write an Email",
    context: `You are taking an online course. Yesterday you missed a live class because your internet connection was lost. The teacher, Ms. Lopez, said there would be a short quiz next week about yesterday's lesson.`,
    prompt: "Write an email to Ms. Lopez. In your email: explain why you missed the class, ask how you can get the lesson materials, and ask one question about the quiz.",
    minWords: 100, timeMin: 7
  },
  speaking: null
},
{
  id: "toefl-04", track: "english", group: "TOEFL",
  title: "TOEFL Writing: Academic Discussion",
  intro: "In \"Write for an Academic Discussion\" you read a professor's question and two students' posts, then write your own post. Give a clear opinion, support it with reasons and an example, and add something new to the discussion.",
  vocab: [
    { w: "In my opinion,", fa: "به نظر من", ex: "In my opinion, online classes are useful." },
    { w: "I agree with ... because", fa: "با ... موافقم چون", ex: "I agree with Ali because practice is important." },
    { w: "For example,", fa: "برای مثال", ex: "For example, my sister learned to code online." },
    { w: "On the other hand,", fa: "از طرف دیگر", ex: "On the other hand, some students feel lonely." },
    { w: "Furthermore,", fa: "علاوه بر این", ex: "Furthermore, it saves time and money." },
    { w: "Overall,", fa: "در کل، به طور کلی", ex: "Overall, I believe the benefits are greater." }
  ],
  writing: {
    title: "Write for an Academic Discussion",
    context: `PROFESSOR (Dr. Khan): This week we are discussing technology in education. Some people believe students learn better when they use computers and tablets in class. Others think these devices distract students and should be limited. What is your view? Explain why.

STUDENT 1 (Ali): I think devices help a lot. Students can find information quickly, watch videos that explain difficult topics, and practice with interactive exercises.

STUDENT 2 (Sara): I disagree. In my experience, many students use their devices for social media during class. Paper and books help me focus better.`,
    prompt: "Write a post that responds to the professor's question. Give your opinion and support it with reasons and an example. Try to add a new idea that Ali and Sara did not mention.",
    minWords: 100, timeMin: 10
  },
  speaking: null
},
{
  id: "toefl-05", track: "english", group: "TOEFL",
  title: "TOEFL Speaking: Listen and Repeat + Take an Interview",
  intro: "The TOEFL Speaking section (about 8 minutes) has two task types: Listen and Repeat (repeat sentences exactly) and Take an Interview (answer questions about yourself and your opinions). Speak clearly, not too fast.",
  repeat: [
    "Welcome to the student center.",
    "The library is on the second floor.",
    "Please show your student card at the front desk.",
    "Lunch is served from twelve to two o'clock.",
    "If you have questions, you can ask any member of our staff.",
    "The computer lab is closed for maintenance until Monday morning.",
    "Students who want to join the science club should register online before Friday."
  ],
  interview: [
    "Hello. Can you tell me a little about yourself and where you are from?",
    "What do you usually do to improve your English?",
    "Some people prefer to study alone, while others prefer to study in groups. Which do you prefer, and why?",
    "If you could study any subject at university, what would you choose? Explain your reasons."
  ]
}
);
window.LESSONS.forEach((l) => { if (l.speaking === null) delete l.speaking; });

// ===== Level final exams (open after all lessons of the level; 70% to pass) =====
window.LESSONS.push({
  id: "b1-exam", track: "english", group: "B1", exam: true, passScore: 0.7,
  title: "Level B1 Final Exam",
  intro: "This exam checks everything you learned in Level B1: grammar, vocabulary, reading, listening and writing. Take your time. You need 70% to pass. If you do not pass, review your lessons and try again.",
  readingTitle: "Reading",
  reading: `
A New Start in a New City

When Laila moved to a new city for work, she did not know anyone. For the first few weeks, she felt lonely. After work she usually stayed at home, cooked dinner and watched videos on her phone.

One day, a colleague told her about a reading club at the local library. The members met every Saturday morning to talk about a book they had read during the week. Laila was nervous, because she was shy and her English was not perfect. However, she decided to try.

At the first meeting, everyone was friendly. An older woman named Mrs. Davis helped her understand some difficult words, and a young student invited her for tea after the meeting. Soon Laila was going every week. Her English improved, and she started to feel at home.

Six months later, the club asked Laila to choose the book for the month. She chose a novel from her own country, translated into English. The members loved it, and they asked her many questions about her culture.`,
  listening: [
    { label: "Listening 1: A phone message", script: "Hi Laila, it's Sara from the reading club. I'm calling because this Saturday's meeting will not be at the library. The library is closed for repairs, so we will meet at the coffee shop on Park Street instead. The time is the same, ten o'clock. Please bring your copy of the book. See you there!" },
    { label: "Listening 2: A short talk", script: "Good morning, everyone. Today I want to give you three tips for learning new words. First, write every new word in a notebook with an example sentence. Second, review your notebook for five minutes every day. And third, try to use each new word when you speak or write. If you use a word three times, you will probably remember it." }
  ],
  questions: [
    { section: "Part 1 — Grammar and vocabulary", q: "Yesterday I ___ to the bazaar with my mother.", options: ["go", "goes", "went", "going"], answer: 2 },
    { q: "She has lived in Kabul ___ ten years.", options: ["since", "for", "during", "from"], answer: 1 },
    { q: "If it rains tomorrow, we ___ at home.", options: ["stay", "will stay", "stayed", "would stayed"], answer: 1 },
    { q: "This book is ___ than the one I read last week.", options: ["interesting", "more interesting", "most interesting", "interestinger"], answer: 1 },
    { q: "I'm not good ___ mathematics, but I am improving.", options: ["in", "on", "at", "for"], answer: 2 },
    { q: "Choose the polite request:", options: ["Give me the book.", "Could you please give me the book?", "You give book.", "Book, now."], answer: 1 },
    { q: "We couldn't ___ the expensive carpet, so we bought a small one.", options: ["afford", "avoid", "improve", "attach"], answer: 0 },
    { q: "Drinking water every morning is a good ___.", options: ["stall", "habit", "subject", "customer"], answer: 1 },
    { q: "While I ___ my homework, the electricity went off.", options: ["do", "was doing", "am doing", "did doing"], answer: 1 },
    { q: "\"Progress\" means:", options: ["moving forward and improving", "a type of food", "a short holiday", "an old building"], answer: 0 },
    { section: "Part 2 — Reading", q: "How did Laila feel during her first weeks in the new city?", options: ["Excited", "Lonely", "Angry", "Bored at work"], answer: 1 },
    { q: "How did Laila learn about the reading club?", options: ["From a poster", "From the internet", "From a colleague", "From her family"], answer: 2 },
    { q: "Why was Laila nervous about going to the club?", options: ["She didn't like books", "She was shy and her English was not perfect", "The club was expensive", "It was far away"], answer: 1 },
    { q: "What happened six months later?", options: ["Laila left the club", "Laila chose the book for the month", "The club closed", "Laila moved to another city"], answer: 1 },
    { q: "What is the main idea of the story?", options: ["Libraries are quiet places", "Joining a community can help you feel at home and improve your English", "Reading is difficult", "Moving to a new city is always easy"], answer: 1 },
    { section: "Part 3 — Listening", q: "(Listening 1) Where will the club meet this Saturday?", options: ["At the library", "At the coffee shop on Park Street", "At Laila's house", "At school"], answer: 1 },
    { q: "(Listening 1) Why is the meeting place different?", options: ["The library is closed for repairs", "It is raining", "There are too many members", "The coffee shop is cheaper"], answer: 0 },
    { q: "(Listening 1) What time is the meeting?", options: ["9:00", "10:00", "11:00", "12:00"], answer: 1 },
    { q: "(Listening 2) What is the first tip for learning new words?", options: ["Watch movies", "Write each word with an example sentence", "Ask a teacher", "Read a dictionary"], answer: 1 },
    { q: "(Listening 2) According to the speaker, when will you probably remember a word?", options: ["After you hear it once", "After you use it three times", "After one year", "Never"], answer: 1 }
  ],
  writing: {
    title: "Part 4 — Writing",
    prompt: "Write about a time you tried something new (a class, a club, a job or a hobby). How did you feel at the beginning, what happened, and what did you learn?",
    minWords: 120
  }
});

// ===== B1 lessons 5–14 (with grammar) =====
window.LESSONS.push(
{
  id: "b1-05", track: "english", group: "B1",
  title: "A Day in the Life of a Nurse", grammar: {
    title: "Present simple vs. present continuous",
    explain: `Use the PRESENT SIMPLE for habits, routines and facts: "She works at a hospital." "Nurses help patients."

Use the PRESENT CONTINUOUS (am/is/are + verb-ing) for actions happening now or around now: "She is checking a patient right now." "This month she is working at night."

Signal words — present simple: every day, usually, often, always, never. Present continuous: now, right now, at the moment, today, this week.`,
    examples: ["Zahra usually starts work at 7 a.m. (habit)", "Today she is starting at 9 because of a meeting. (now / temporary)", "Water boils at 100°C. (fact)"],
    fa: "حال ساده برای عادت و حقیقت؛ حال استمراری برای کاری که همین حالا یا این روزها در جریان است."
  },
  vocab: [
    { w: "patient", fa: "مریض", ex: "The nurse checks every patient twice a day." },
    { w: "shift", fa: "نوبت کاری", ex: "Her shift starts at seven in the morning." },
    { w: "medicine", fa: "دوا", ex: "She gives the medicine on time." },
    { w: "temperature", fa: "حرارت بدن، درجه‌ی حرارت", ex: "The nurse is taking his temperature." },
    { w: "calm", fa: "آرام", ex: "Nurses must stay calm in difficult moments." },
    { w: "tired", fa: "خسته", ex: "After a long shift, she feels tired but happy." }
  ],
  reading: `
Zahra is a nurse at a busy hospital. Her day usually starts at six o'clock in the morning. She has a quick breakfast, and her brother drives her to work. Her shift begins at seven and finishes at three in the afternoon.

At the start of every shift, Zahra talks with the night nurses. They tell her about each patient: who slept well, who has a fever, and who needs new medicine. Then she visits the patients one by one. She checks their temperature, gives medicine and writes everything in a notebook.

Today is a little different. A new doctor is visiting the hospital, so Zahra is showing him around the ward. At the moment, she is explaining how the nurses organize their work. The doctor is listening carefully and asking many questions.

Zahra loves her job, but it is not easy. Some days are very busy, and she rarely has time to sit down. Sometimes patients are scared, and she needs to stay calm and kind. "The most important medicine," she often says, "is a friendly smile."

When Zahra gets home, she is tired, but she feels proud. She knows that her work helps people every day.`,
  questions: [
    { section: "Reading", q: "What time does Zahra's shift usually begin?", options: ["Six o'clock", "Seven o'clock", "Nine o'clock", "Three o'clock"], answer: 1 },
    { q: "What does Zahra do at the start of every shift?", options: ["She has breakfast", "She talks with the night nurses", "She goes home", "She visits the doctor's house"], answer: 1 },
    { q: "Why is today different?", options: ["Zahra is sick", "A new doctor is visiting", "The hospital is closed", "Zahra is working at night"], answer: 1 },
    { q: "According to Zahra, what is \"the most important medicine\"?", options: ["Sleep", "Water", "A friendly smile", "Vitamins"], answer: 2 },
    { q: "How does Zahra feel after work?", options: ["Angry and bored", "Tired but proud", "Sad", "Nervous"], answer: 1 },
    { section: "Grammar", q: "Zahra ___ to work every day at seven.", options: ["is going", "goes", "go", "going"], answer: 1 },
    { q: "Look! The doctor ___ a question.", options: ["asks", "ask", "is asking", "asked"], answer: 2 },
    { q: "Which sentence describes a habit?", options: ["She is talking on the phone now.", "She usually drinks tea after work.", "They are watching a movie at the moment.", "I am studying this week."], answer: 1 }
  ],
  speaking: "Describe your usual day. Then say what you are doing this week that is different from usual.",
  writing: { prompt: "Write about the daily routine of someone in your family. Use the present simple for their habits and one or two sentences in the present continuous about what they are doing these days.", minWords: 80 }
},
{
  id: "b1-06", track: "english", group: "B1",
  title: "A Trip to Band-e Amir", grammar: {
    title: "Past simple (regular and irregular verbs)",
    explain: `Use the PAST SIMPLE for finished actions in the past: "We visited Bamyan last year."

Regular verbs add -ed: visit → visited, walk → walked, stop → stopped.
Irregular verbs have special forms: go → went, see → saw, take → took, eat → ate, buy → bought.

Negative: did not (didn't) + base verb: "We didn't stay long."
Question: Did + subject + base verb: "Did you swim in the lake?"`,
    examples: ["We left Kabul early in the morning.", "I didn't see any snow.", "Did you take many photos? — Yes, I did."],
    fa: "گذشته‌ی ساده برای کاری که در گذشته تمام شده است. در منفی و سؤال بعد از did فعل به شکل ساده می‌آید."
  },
  vocab: [
    { w: "lake", fa: "جهیل", ex: "The water in the lake was deep blue." },
    { w: "national park", fa: "پارک ملی", ex: "Band-e Amir is Afghanistan's first national park." },
    { w: "journey", fa: "سفر", ex: "The journey took about eight hours." },
    { w: "view", fa: "منظره", ex: "The view from the hill was amazing." },
    { w: "pilgrim / visitor", fa: "زایر / بازدیدکننده", ex: "Many visitors come in summer." },
    { w: "unforgettable", fa: "فراموش‌نشدنی", ex: "It was an unforgettable day." }
  ],
  reading: `
Last summer, Hamid and his family traveled from Kabul to Band-e Amir, a group of six deep blue lakes in Bamyan province. Band-e Amir became Afghanistan's first national park in 2009, and many families visit it every year.

They left home at five o'clock in the morning. The journey was long, and the road went through high mountains and green valleys. They stopped in a small village for breakfast and ate fresh bread, eggs and yogurt. Hamid's little sister slept for most of the trip.

When they finally arrived, everyone was quiet for a moment. The color of the water was incredible — some parts looked turquoise, and other parts were dark blue. The lakes are separated by natural walls of white stone.

The family walked along the shore, took many photos and rented a small swan-shaped boat. Hamid's father told them old stories about the lakes. In the afternoon they had a picnic and drank green tea.

They didn't want to leave, but they needed to drive back before dark. On the way home, Hamid wrote in his diary: "It was an unforgettable day. I want to come back again."`,
  questions: [
    { section: "Reading", q: "What is Band-e Amir?", options: ["A city in Kabul", "A group of six lakes in Bamyan", "A mountain", "A village restaurant"], answer: 1 },
    { q: "When did Band-e Amir become a national park?", options: ["1990", "2001", "2009", "2019"], answer: 2 },
    { q: "Where did the family have breakfast?", options: ["At home", "In a small village", "At the lake", "In a hotel"], answer: 1 },
    { q: "What separates the lakes?", options: ["Natural walls of white stone", "Roads", "Trees", "Houses"], answer: 0 },
    { q: "Why did they leave in the afternoon?", options: ["It started to rain", "They were bored", "They needed to drive back before dark", "The park closed"], answer: 2 },
    { section: "Grammar", q: "Last year we ___ to Herat.", options: ["go", "goes", "went", "going"], answer: 2 },
    { q: "She ___ any photos because her phone was broken.", options: ["didn't take", "didn't took", "not took", "doesn't took"], answer: 0 },
    { q: "Choose the correct question:", options: ["Did you saw the lake?", "Did you see the lake?", "You did see the lake?", "Saw you the lake?"], answer: 1 }
  ],
  speaking: "Tell the story of a trip you took. Where did you go, how did you travel, and what did you do there? Use the past simple.",
  writing: { prompt: "Write a diary entry about a special day in your life. Use at least eight verbs in the past simple.", minWords: 90 }
},
{
  id: "b1-07", track: "english", group: "B1",
  title: "The Day the Lights Went Out", grammar: {
    title: "Past continuous and past simple",
    explain: `Use the PAST CONTINUOUS (was/were + verb-ing) for an action that was in progress at a moment in the past: "At 8 p.m. I was reading."

We often use it with the PAST SIMPLE for a short action that interrupted it: "I was reading when the lights went out."

"While" usually goes with the past continuous: "While we were eating, the phone rang."`,
    examples: ["My mother was cooking when the power cut happened.", "While I was walking home, it started to rain.", "What were you doing at nine o'clock last night?"],
    fa: "گذشته‌ی استمراری کاری است که در گذشته در جریان بود؛ گذشته‌ی ساده کار کوتاهی است که وسط آن اتفاق افتاد."
  },
  vocab: [
    { w: "power cut", fa: "قطع برق", ex: "We had a power cut last night." },
    { w: "candle", fa: "شمع", ex: "She lit a candle in the kitchen." },
    { w: "suddenly", fa: "ناگهان", ex: "Suddenly, everything was dark." },
    { w: "neighbor", fa: "همسایه", ex: "Our neighbor brought us a lamp." },
    { w: "darkness", fa: "تاریکی", ex: "The children were afraid of the darkness." },
    { w: "share", fa: "شریک ساختن، تقسیم کردن", ex: "We shared stories and fruit." }
  ],
  reading: `
It was a cold evening in December. Mina was doing her mathematics homework at the kitchen table, and her mother was cooking soup. Her father was watching the news, and her two little brothers were playing a noisy game in the corner.

Suddenly, the lights went out. The television went silent, and the whole house was dark. For a moment nobody moved. Then the youngest brother started to cry.

Mina's mother calmly found a candle and some matches. While she was lighting the candle, someone knocked on the door. It was their neighbor, Mr. Rahimi, with a small solar lamp. "The whole street has no electricity," he said. "Would you like to join us? We have tea."

So the two families sat together in the neighbor's living room. While the soup was getting warm on a small gas stove, the grandparents were telling stories about their childhood, when there was no electricity in their village at all. The children were listening with wide eyes.

The electricity came back three hours later. Everyone was surprised — the time passed so quickly. "I didn't finish my homework," Mina said, "but it was the best evening of the winter."`,
  questions: [
    { section: "Reading", q: "What was Mina doing when the lights went out?", options: ["Cooking soup", "Watching the news", "Doing her math homework", "Playing a game"], answer: 2 },
    { q: "What did Mr. Rahimi bring?", options: ["A candle", "A solar lamp", "Soup", "A television"], answer: 1 },
    { q: "Where did the two families spend the evening?", options: ["In Mina's kitchen", "In the neighbor's living room", "Outside on the street", "At a restaurant"], answer: 1 },
    { q: "What were the grandparents doing?", options: ["Sleeping", "Telling stories about their childhood", "Fixing the electricity", "Cooking"], answer: 1 },
    { q: "How did Mina feel about the evening?", options: ["It was the worst evening", "It was boring", "It was the best evening of the winter", "She was angry about her homework"], answer: 2 },
    { section: "Grammar", q: "I ___ TV when my friend called.", options: ["watched", "was watching", "am watching", "watch"], answer: 1 },
    { q: "While they were walking, it ___ to rain.", options: ["was starting", "starts", "started", "start"], answer: 2 },
    { q: "What ___ you doing at 10 p.m. yesterday?", options: ["was", "were", "did", "are"], answer: 1 }
  ],
  speaking: "Talk about a time when something unexpected happened. What were you doing when it happened?",
  writing: { prompt: "Write a short story that starts with: \"I was walking home when...\". Use the past continuous and the past simple.", minWords: 90 }
},
{
  id: "b1-08", track: "english", group: "B1",
  title: "Plans for Nowruz", grammar: {
    title: "Future: will and going to",
    explain: `Use GOING TO for plans and intentions you decided before: "We are going to visit our grandparents for Nowruz."
Also use going to when you can see that something will happen: "Look at those clouds! It's going to rain."

Use WILL for decisions made at the moment of speaking, promises, offers and predictions: "I'll help you clean the house." "I think it will be a sunny spring."`,
    examples: ["I'm going to buy new clothes next week. (plan)", "The phone is ringing. — I'll answer it! (quick decision)", "Don't worry, I will call you. (promise)"],
    fa: "going to برای برنامه‌ای که از قبل گرفته‌ایم؛ will برای تصمیم فوری، وعده، کمک و پیش‌بینی."
  },
  vocab: [
    { w: "celebrate", fa: "تجلیل کردن، جشن گرفتن", ex: "We celebrate Nowruz on the first day of spring." },
    { w: "tradition", fa: "رسم و رواج، سنت", ex: "Eating haft-mewa is an old tradition." },
    { w: "relatives", fa: "خویشاوندان، اقارب", ex: "We visit our relatives during the holiday." },
    { w: "prepare", fa: "آماده کردن", ex: "My mother prepares special food." },
    { w: "spring", fa: "بهار", ex: "Spring brings flowers and fresh air." },
    { w: "promise", fa: "وعده دادن", ex: "I promise I will help you." }
  ],
  reading: `
Nowruz, the Persian New Year, begins on the first day of spring, around March 21. In Afghanistan and many other countries, it is a time for new beginnings, family visits and special food.

This year, Shabnam's family has big plans. "We are going to clean the whole house next week," her mother announced. "Then we are going to buy new clothes for the children." Shabnam's father is going to bring dried fruit from the bazaar to make haft-mewa, a traditional mix of seven fruits and nuts soaked in water.

On the first day of the new year, they are going to visit Shabnam's grandparents. Her uncles, aunts and cousins will be there too, so the house will be very crowded and noisy. Shabnam's grandmother always makes delicious samanak, a sweet dish made from wheat that takes a whole night to cook.

Last night, Shabnam's little brother asked, "Can I help with the cooking this year?" Their mother smiled and said, "Of course. You'll wash the fruit, and Shabnam will help me with the rice."

Shabnam is excited. She thinks this Nowruz will be the best one ever. "I'm going to write down my goals for the new year," she said, "and I'm sure I will achieve them."`,
  questions: [
    { section: "Reading", q: "When does Nowruz begin?", options: ["On the first day of winter", "On the first day of spring, around March 21", "In December", "In the summer"], answer: 1 },
    { q: "What is haft-mewa?", options: ["A type of bread", "A mix of seven fruits and nuts soaked in water", "A new year song", "A kind of rice"], answer: 1 },
    { q: "Where will the family go on the first day of the new year?", options: ["To the bazaar", "To school", "To the grandparents' house", "To another city"], answer: 2 },
    { q: "What is samanak made from?", options: ["Rice", "Wheat", "Apples", "Milk"], answer: 1 },
    { q: "What is Shabnam going to do for the new year?", options: ["Write down her goals", "Travel abroad", "Start a new job", "Paint the house"], answer: 0 },
    { section: "Grammar", q: "We have decided: we ___ visit Mazar next summer.", options: ["will to", "are going to", "going", "go to"], answer: 1 },
    { q: "\"This bag is heavy.\" — \"Don't worry, I ___ carry it for you.\"", options: ["am going to", "will", "going to", "carry"], answer: 1 },
    { q: "Look at the sky! It ___ snow.", options: ["is going to", "will to", "going", "is snow"], answer: 0 }
  ],
  speaking: "Talk about your plans for the next holiday or the next month. Use \"going to\" for plans and \"will\" for predictions.",
  writing: { prompt: "Write about your goals for this year. Explain what you are going to do and why you think you will succeed.", minWords: 90 }
},
{
  id: "b1-09", track: "english", group: "B1",
  title: "Mountains and Rivers of Afghanistan", grammar: {
    title: "Comparatives and superlatives",
    explain: `To compare two things, use the COMPARATIVE:
• short adjectives + -er + than: tall → taller than, cold → colder than
• long adjectives: more + adjective + than: beautiful → more beautiful than

To say something is number one in a group, use the SUPERLATIVE:
• the + -est: the tallest, the coldest
• the most + long adjective: the most beautiful

Irregular: good → better → the best; bad → worse → the worst; far → farther → the farthest.`,
    examples: ["The Hindu Kush is higher than the hills near Kabul.", "Noshaq is the highest mountain in Afghanistan.", "This lesson is more interesting than the last one."],
    fa: "برای مقایسه‌ی دو چیز: er + than یا more ... than. برای بهترین در یک گروه: the ... est یا the most."
  },
  vocab: [
    { w: "peak", fa: "قله", ex: "The peak is covered with snow all year." },
    { w: "range", fa: "سلسله‌کوه", ex: "The Hindu Kush is a long mountain range." },
    { w: "border", fa: "سرحد، مرز", ex: "The river forms part of the northern border." },
    { w: "valley", fa: "دره", ex: "Many villages are in green valleys." },
    { w: "melt", fa: "آب شدن (برف)", ex: "Snow melts in spring and fills the rivers." },
    { w: "landscape", fa: "چشم‌انداز، منظره‌ی طبیعی", ex: "Afghanistan has a beautiful landscape." }
  ],
  reading: `
Afghanistan is a land of mountains. The great Hindu Kush range crosses the country from the northeast to the west, and it divides the north from the south. Many peaks are higher than 6,000 meters, and some are covered with snow all year.

The highest mountain in Afghanistan is Noshaq, in the Wakhan corridor in the far northeast. It is 7,492 meters high — almost as high as some of the mountains in the Himalayas. Climbing Noshaq is much more difficult than climbing the hills around Kabul, and only experienced climbers try it.

The mountains are important for more than their beauty. In winter, snow collects on the peaks. In spring, when the weather gets warmer, the snow melts and fills the rivers. This water is the most important source for farmers in the valleys.

The Helmand is the longest river that flows completely inside Afghanistan. It starts in the mountains west of Kabul and travels southwest across the country. In the north, the Amu Darya is wider and stronger, and it forms part of the border with Afghanistan's northern neighbors.

From the cold peaks of the northeast to the hot deserts of the southwest, Afghanistan has one of the most varied landscapes in the region.`,
  questions: [
    { section: "Reading", q: "Which is the highest mountain in Afghanistan?", options: ["Hindu Kush", "Noshaq", "Wakhan", "Helmand"], answer: 1 },
    { q: "How high is Noshaq?", options: ["6,000 meters", "7,492 meters", "8,848 meters", "4,500 meters"], answer: 1 },
    { q: "Why are the mountains important for farmers?", options: ["Melting snow fills the rivers", "They block the wind", "They have many shops", "They are good for tourism only"], answer: 0 },
    { q: "Which river flows completely inside Afghanistan and is the longest?", options: ["Amu Darya", "Kabul River", "Helmand", "Indus"], answer: 2 },
    { q: "What does the last paragraph say about Afghanistan's landscape?", options: ["It is all desert", "It is very varied", "It has no mountains", "It is the same everywhere"], answer: 1 },
    { section: "Grammar", q: "Noshaq is ___ mountain in Afghanistan.", options: ["higher", "the highest", "the most high", "more high"], answer: 1 },
    { q: "The Amu Darya is ___ than many other rivers.", options: ["wide", "wider", "the widest", "more wide"], answer: 1 },
    { q: "My English is ___ than last year.", options: ["good", "gooder", "better", "the best"], answer: 2 }
  ],
  speaking: "Compare two cities or two places you know. Which is bigger, older, more beautiful? Which one is the best for you, and why?",
  writing: { prompt: "Compare two seasons (for example, winter and summer). Use at least four comparatives and two superlatives.", minWords: 90 }
},
{
  id: "b1-10", track: "english", group: "B1",
  title: "Have You Ever Learned a New Skill?", grammar: {
    title: "Present perfect (ever, never, already, yet, just)",
    explain: `Form: have/has + past participle (worked, done, seen, written).

Use the PRESENT PERFECT for experiences in your life (no exact time): "I have visited Herat." "Have you ever made bread?" "I have never seen the sea."

Also for recent actions connected to now: "She has just finished her homework." "I have already eaten." "Have you finished yet? — No, not yet."

If you say WHEN it happened, use the past simple: "I visited Herat in 2022."`,
    examples: ["Have you ever used a sewing machine?", "My sister has already learned 200 new words.", "I haven't finished the book yet."],
    fa: "حال کامل برای تجربه‌های زندگی (بدون زمان دقیق) و کارهایی که تازه تمام شده است. اگر زمان را بگویید، گذشته‌ی ساده بکار ببرید."
  },
  vocab: [
    { w: "skill", fa: "مهارت", ex: "Typing fast is a useful skill." },
    { w: "practice", fa: "تمرین کردن", ex: "She practices for an hour every day." },
    { w: "mistake", fa: "اشتباه", ex: "Everyone makes mistakes when they learn." },
    { w: "patience", fa: "صبر، حوصله", ex: "Learning a language needs patience." },
    { w: "achieve", fa: "به دست آوردن، رسیدن به", ex: "She has achieved her goal." },
    { w: "confident", fa: "با اعتماد به نفس", ex: "Now I feel more confident when I speak." }
  ],
  reading: `
Have you ever tried to learn something completely new? For Parwana, a 19-year-old from Kabul, the answer is yes — many times.

Two years ago, she decided to learn to sew. At first, it was frustrating. She broke three needles in the first week and made many mistakes. But she didn't give up. Since then, she has made dresses for her sisters, curtains for the living room and even a small bag that she sold to a neighbor.

Last year, Parwana started a new challenge: computer skills. She has watched dozens of free online videos, and she has already learned how to type with ten fingers and how to make a simple spreadsheet. "I haven't learned programming yet," she says, "but it's my next goal."

What is her secret? "Patience," she explains. "When you learn a new skill, you will make mistakes. That's normal. I have never learned anything perfectly on the first try. The important thing is to practice a little every day."

Parwana has just started a small online group where she helps other girls learn to sew. "Teaching others is the best way to become confident," she says. "I have learned so much from my students."`,
  questions: [
    { section: "Reading", q: "What was Parwana's first new skill?", options: ["Programming", "Sewing", "Cooking", "Driving"], answer: 1 },
    { q: "What happened in her first week of sewing?", options: ["She made a dress", "She broke three needles", "She sold a bag", "She gave up"], answer: 1 },
    { q: "Which computer skill has she NOT learned yet?", options: ["Typing with ten fingers", "Making a spreadsheet", "Programming", "Watching videos"], answer: 2 },
    { q: "According to Parwana, what is the secret of learning?", options: ["Money", "Patience and daily practice", "A good computer", "Luck"], answer: 1 },
    { q: "What has she just started?", options: ["A new job", "A university course", "An online group to help girls learn to sew", "A shop"], answer: 2 },
    { section: "Grammar", q: "___ you ever ___ a cake?", options: ["Did / made", "Have / made", "Have / make", "Do / made"], answer: 1 },
    { q: "She has ___ finished her lunch, so she isn't hungry.", options: ["yet", "already", "ever", "since"], answer: 1 },
    { q: "Choose the correct sentence:", options: ["I have visited Herat in 2022.", "I visited Herat in 2022.", "I have visit Herat in 2022.", "I visiting Herat in 2022."], answer: 1 }
  ],
  speaking: "Talk about a skill you have learned and one you have never tried but want to learn. Use the present perfect.",
  writing: { prompt: "Write about three experiences in your life using \"I have ...\" and one thing you have never done but would like to do.", minWords: 90 }
},
{
  id: "b1-11", track: "english", group: "B1",
  title: "Staying Safe Online", grammar: {
    title: "Modal verbs: should, must, have to, don't have to",
    explain: `SHOULD / SHOULDN'T = advice: "You should use a strong password." "You shouldn't share your password."

MUST / MUSTN'T = strong rule or necessity (often the speaker's opinion): "You must not open strange links."

HAVE TO = an obligation from outside (rules, laws): "You have to be 13 to open this account."
DON'T HAVE TO = it is not necessary (but you can): "You don't have to pay; the course is free."

After should/must, use the base verb (no "to"): "You should check" — NOT "should to check".`,
    examples: ["You should update your phone regularly.", "Students must not copy answers.", "We don't have to wear a uniform on Fridays."],
    fa: "should برای نصیحت؛ must برای قاعده‌ی محکم؛ have to برای اجبار بیرونی؛ don't have to یعنی لازم نیست."
  },
  vocab: [
    { w: "password", fa: "رمز", ex: "Choose a long password." },
    { w: "account", fa: "حساب (آنلاین)", ex: "She opened an email account." },
    { w: "link", fa: "لینک", ex: "Don't click on strange links." },
    { w: "personal information", fa: "معلومات شخصی", ex: "Never post your personal information." },
    { w: "scam", fa: "فریب، کلاه‌برداری", ex: "That message was a scam." },
    { w: "update", fa: "به‌روز کردن", ex: "Update your apps every month." }
  ],
  reading: `
The internet helps us learn, work and stay in touch with family. But it also has dangers. Here are some simple rules to stay safe online.

First, protect your passwords. A good password is long and difficult to guess — for example, three random words with numbers. You should use a different password for each important account, and you must never share your passwords with strangers. Many people think their birthday is a good password, but it isn't, because others can easily find it.

Second, be careful with messages and links. Scammers often send messages that say "You have won a prize!" or "Your account is in danger, click here." You shouldn't click on links in messages from people you don't know. Real companies don't usually ask for your password by message.

Third, think before you share. You don't have to post every photo. Photos can show where you live or study, and once something is online, it is very difficult to delete it.

Finally, keep your devices updated. Updates fix security problems, so you should install them when your phone or computer asks.

Being careful doesn't mean you have to be afraid of the internet. It just means you should use it wisely.`,
  questions: [
    { section: "Reading", q: "What makes a good password, according to the text?", options: ["Your birthday", "Your name", "Long and difficult to guess", "The same for every account"], answer: 2 },
    { q: "Why is a birthday a bad password?", options: ["It is too long", "Others can easily find it", "It has no letters", "It changes every year"], answer: 1 },
    { q: "What do scam messages often say?", options: ["\"You have won a prize!\"", "\"Have a nice day\"", "\"Your lesson is ready\"", "\"Thank you for shopping\""], answer: 0 },
    { q: "Why should you install updates?", options: ["They make the phone heavier", "They fix security problems", "They delete your photos", "They are required by law"], answer: 1 },
    { q: "What is the main message of the last paragraph?", options: ["Stop using the internet", "Use the internet wisely, without fear", "Only use the internet at school", "Share everything online"], answer: 1 },
    { section: "Grammar", q: "You look tired. You ___ go to bed early.", options: ["should", "should to", "have", "musting"], answer: 0 },
    { q: "The course is free. You ___ pay anything.", options: ["mustn't", "don't have to", "shouldn't to", "have to"], answer: 1 },
    { q: "Passengers ___ show their ticket. It's the rule.", options: ["don't have to", "have to", "should to", "has to"], answer: 1 }
  ],
  speaking: "Give advice to a younger sister who just got her first phone. Use should, shouldn't and must.",
  writing: { prompt: "Write five rules for using the internet safely at home, and explain why each rule is important. Use should, must and have to.", minWords: 90 }
},
{
  id: "b1-12", track: "english", group: "B1",
  title: "Saving Money as a Family", grammar: {
    title: "First conditional (if + present, will + verb)",
    explain: `Use the FIRST CONDITIONAL for real or possible situations in the future:
If + present simple, ... will + base verb.

"If we save 100 afghanis every week, we will have 5,200 afghanis in a year."
"If you don't study, you won't pass the exam."

You can change the order (no comma needed): "We will buy a new carpet if we save enough."
Don't use "will" in the if-part: NOT "If it will rain..." → "If it rains..."`,
    examples: ["If I finish early, I will help you.", "If prices go up, we will buy less meat.", "She won't be late if she leaves now."],
    fa: "شرطی نوع اول برای حالت‌های ممکن در آینده: if + حال ساده، will + فعل."
  },
  vocab: [
    { w: "budget", fa: "بودجه", ex: "We make a budget every month." },
    { w: "income", fa: "درآمد", ex: "Their monthly income is not very high." },
    { w: "expense", fa: "مصرف، خرچ", ex: "Rent is our biggest expense." },
    { w: "save", fa: "پس‌انداز کردن", ex: "She saves a little money every week." },
    { w: "afford", fa: "توان خریدن داشتن", ex: "If we save, we will afford a new fridge." },
    { w: "emergency", fa: "حالت اضطراری", ex: "Keep some money for emergencies." }
  ],
  reading: `
In many families, money is tight. Prices go up, and income does not always grow at the same speed. However, with a simple plan, most families can save a little every month.

The first step is to make a budget. Sit together as a family and write down your monthly income and all your expenses: rent, food, electricity, transport, school fees and so on. If you write everything down, you will see where the money goes.

The second step is to find small savings. For example, if you buy rice and oil in large bags, you will often pay less. If you turn off lights in empty rooms, your electricity bill will be lower. If you cook at home instead of buying food outside, you will save a lot.

The third step is to save first, not last. Many people try to save "what is left" at the end of the month — but usually nothing is left. Instead, put a small amount aside as soon as you receive your income. If you save even 5% every month, you will have an emergency fund in one or two years.

Finally, involve the children. If children understand the family budget, they will make better decisions about money in the future.`,
  questions: [
    { section: "Reading", q: "What is the first step to saving money?", options: ["Buying expensive things", "Making a budget", "Borrowing money", "Eating outside"], answer: 1 },
    { q: "According to the text, how can you pay less for rice and oil?", options: ["Buy in large bags", "Buy every day", "Buy online only", "Buy imported brands"], answer: 0 },
    { q: "Why doesn't saving \"what is left\" usually work?", options: ["Because banks are closed", "Because usually nothing is left", "Because it is illegal", "Because it is too much money"], answer: 1 },
    { q: "What is an emergency fund?", options: ["Money for holidays", "Money saved for unexpected problems", "A loan from a bank", "School fees"], answer: 1 },
    { q: "Why should children be involved?", options: ["They will earn money", "They will make better money decisions in the future", "They can pay the rent", "They like numbers"], answer: 1 },
    { section: "Grammar", q: "If it ___ tomorrow, we will stay at home.", options: ["will rain", "rains", "rained", "raining"], answer: 1 },
    { q: "If you study every day, you ___ the exam.", options: ["pass", "passed", "will pass", "would passing"], answer: 2 },
    { q: "Choose the correct sentence:", options: ["If I will see her, I tell her.", "If I see her, I will tell her.", "If I saw her, I will tell her.", "If I see her, I telling her."], answer: 1 }
  ],
  speaking: "Explain how your family could save a little money each month. Use at least three sentences with \"If ..., we will ...\".",
  writing: { prompt: "Imagine you receive 2,000 afghanis. Write a plan: how will you spend or save it? Use the first conditional at least four times.", minWords: 90 }
},
{
  id: "b1-13", track: "english", group: "B1",
  title: "Cooking Qabuli Palaw", grammar: {
    title: "Countable and uncountable nouns: some, any, much, many, a lot of",
    explain: `COUNTABLE nouns can be counted: one carrot, two carrots, three onions.
UNCOUNTABLE nouns cannot be counted: rice, water, oil, salt, meat, money, information.

• some — positive sentences: "We need some rice and some carrots."
• any — questions and negatives: "Do we have any raisins?" "There isn't any oil."
• many — countable (questions/negatives): "How many onions?"
• much — uncountable (questions/negatives): "How much salt?"
• a lot of — both, in positive sentences: "a lot of rice", "a lot of carrots".`,
    examples: ["How much rice do we need? — About one kilo.", "How many carrots? — Four large ones.", "There aren't any almonds, but there are some raisins."],
    fa: "اسم‌های قابل شمارش و غیرقابل شمارش؛ many برای قابل شمارش، much برای غیرقابل شمارش، some در جمله‌ی مثبت و any در سؤال و منفی."
  },
  vocab: [
    { w: "ingredients", fa: "مواد (پخت‌وپز)", ex: "Write the ingredients before you go shopping." },
    { w: "raisins", fa: "کشمش", ex: "Qabuli palaw has sweet raisins on top." },
    { w: "carrot", fa: "زردک", ex: "Cut the carrots into thin pieces." },
    { w: "fry", fa: "سرخ کردن", ex: "Fry the onions until they are brown." },
    { w: "boil", fa: "جوش دادن", ex: "Boil the rice for a few minutes." },
    { w: "serve", fa: "پیش کردن (غذا)", ex: "Serve the palaw on a large plate." }
  ],
  reading: `
Qabuli palaw is often called the national dish of Afghanistan. It is served at weddings, holidays and family gatherings, and every family has its own small secrets. Here is a simple version for six people.

INGREDIENTS: one kilo of meat (lamb or chicken), about 700 grams of long-grain rice, three large onions, four carrots, a cup of raisins, some almonds, oil, salt, a little sugar, and some spices such as cumin and cardamom.

First, soak the rice in water for at least one hour. Meanwhile, fry the onions in oil until they are dark brown. Add the meat, salt and a lot of water, and cook it slowly until the meat is soft. Don't throw away the liquid — it gives the rice its color and flavor.

Next, cut the carrots into thin strips. Fry them in a little oil with some sugar, then fry the raisins for a few seconds until they become round.

Boil the rice for about five minutes and drain it. Mix the rice with the meat liquid and spices, put the meat in the middle, and cook everything on very low heat for about 30–40 minutes.

To serve, put the rice on a large plate, place the meat underneath, and cover the top with carrots, raisins and almonds. How many people will you invite?`,
  questions: [
    { section: "Reading", q: "When is Qabuli palaw often served?", options: ["Only for breakfast", "At weddings, holidays and family gatherings", "Only in restaurants", "Only in summer"], answer: 1 },
    { q: "How long should you soak the rice?", options: ["Five minutes", "At least one hour", "One day", "It's not necessary"], answer: 1 },
    { q: "Why shouldn't you throw away the meat liquid?", options: ["It is expensive", "It gives the rice color and flavor", "It is for soup", "It keeps the meat cold"], answer: 1 },
    { q: "What do you fry with the carrots?", options: ["Some sugar", "Some salt", "Some rice", "Some water"], answer: 0 },
    { q: "What goes on top of the palaw?", options: ["Meat and onions", "Carrots, raisins and almonds", "Bread", "Yogurt"], answer: 1 },
    { section: "Grammar", q: "How ___ rice do we need?", options: ["many", "much", "any", "a"], answer: 1 },
    { q: "There aren't ___ eggs in the fridge.", options: ["some", "much", "any", "a lot"], answer: 2 },
    { q: "How ___ carrots did you buy?", options: ["much", "many", "any", "some"], answer: 1 }
  ],
  speaking: "Explain how to cook your favorite dish, step by step. Use first, next, then and finally.",
  writing: { prompt: "Write the recipe of a dish your family makes. Include a list of ingredients and the steps. Use some, any, much and many.", minWords: 90 }
},
{
  id: "b1-14", track: "english", group: "B1",
  title: "Women Who Changed Science", grammar: {
    title: "Relative clauses: who, which, that, where",
    explain: `Use relative clauses to give more information about a noun.

• WHO (or that) for people: "Marie Curie was a scientist who won two Nobel Prizes."
• WHICH (or that) for things: "She studied radioactivity, which was a new field."
• WHERE for places: "This is the university where she taught."

Join two sentences: "Ada Lovelace was a mathematician. She wrote the first computer program."
→ "Ada Lovelace was a mathematician who wrote the first computer program."`,
    examples: ["A nurse is a person who takes care of patients.", "This is the book which changed my life.", "Kabul is the city where my mother was born."],
    fa: "who برای انسان، which برای چیز، where برای جای. با این‌ها دو جمله را یکی می‌سازیم."
  },
  vocab: [
    { w: "scientist", fa: "دانشمند", ex: "She dreams of becoming a scientist." },
    { w: "discover", fa: "کشف کردن", ex: "Curie discovered two new elements." },
    { w: "prize", fa: "جایزه", ex: "She won a famous prize." },
    { w: "calculate", fa: "محاسبه کردن", ex: "She calculated the path of the spacecraft." },
    { w: "inspire", fa: "الهام بخشیدن", ex: "Her story inspires many young girls." },
    { w: "obstacle", fa: "مانع، مشکل", ex: "She faced many obstacles but continued." }
  ],
  reading: `
Throughout history, many women have made important discoveries, often while facing serious obstacles. Here are three of them.

Ada Lovelace (1815–1852) was an English mathematician who worked with Charles Babbage on an early design for a computing machine. In 1843 she published notes which included a method for calculating numbers with the machine. Today, many people consider it the first computer program, even though the machine was never fully built.

Marie Curie (1867–1934) was born in Poland, where women could not study at university at that time. She moved to Paris, which allowed her to continue her education. Together with her husband, Pierre, she studied radioactivity and discovered two new elements, polonium and radium. She was the first woman who won a Nobel Prize, and she is still the only person who has won Nobel Prizes in two different sciences: physics and chemistry.

Katherine Johnson (1918–2020) was an American mathematician who worked for NASA. Her careful calculations helped send the first Americans into space and later to the Moon. In 1962, the astronaut John Glenn asked for Johnson to check the computer's numbers personally before his flight.

These women had something in common: curiosity, hard work and courage. Their stories continue to inspire students around the world.`,
  questions: [
    { section: "Reading", q: "Why do many people call Ada Lovelace's work the first computer program?", options: ["She built the first computer", "Her notes included a method for calculating numbers with a machine", "She invented the internet", "She worked at NASA"], answer: 1 },
    { q: "Why did Marie Curie move to Paris?", options: ["To get married", "Women could not study at university in Poland then", "To work at NASA", "To become a teacher"], answer: 1 },
    { q: "What makes Marie Curie unique?", options: ["She lived for 100 years", "She won Nobel Prizes in two different sciences", "She was an astronaut", "She wrote computer programs"], answer: 1 },
    { q: "What did John Glenn ask Katherine Johnson to do?", options: ["Fly with him", "Check the computer's numbers", "Build a rocket", "Write a book"], answer: 1 },
    { q: "What did these three women have in common?", options: ["They lived in the same country", "Curiosity, hard work and courage", "They were all doctors", "They never faced problems"], answer: 1 },
    { section: "Grammar", q: "A teacher is a person ___ helps students learn.", options: ["which", "who", "where", "what"], answer: 1 },
    { q: "This is the phone ___ I bought last week.", options: ["who", "which", "where", "whom"], answer: 1 },
    { q: "That's the school ___ my sisters study.", options: ["which", "who", "where", "that is"], answer: 2 }
  ],
  speaking: "Talk about a woman you admire — someone famous or someone in your family. Use who, which and where.",
  writing: { prompt: "Write about a person who inspires you. Explain who she or he is, what she or he has done, and why you admire her or him. Use at least three relative clauses.", minWords: 100 }
}
);

// ===== Batch 3: more lessons for every program =====
window.LESSONS.push(
// ---------- B1 15–16 ----------
{
  id: "b1-15", track: "english", group: "B1",
  title: "Learning to Ride a Bicycle", grammar: {
    title: "Used to (past habits)",
    explain: `Use USED TO + base verb for habits or situations in the past that are not true now:
"I used to be afraid of bicycles." (but now I'm not)

Negative: didn't use to: "She didn't use to like vegetables."
Question: Did you use to ...?: "Did you use to walk to school?"

Don't use "used to" for the present. For present habits use the present simple: "I usually walk."`,
    examples: ["My grandfather used to work on a farm.", "We didn't use to have internet at home.", "Did you use to play outside with your cousins?"],
    fa: "used to برای عادت یا حالت گذشته که حالا دیگر نیست."
  },
  vocab: [
    { w: "balance", fa: "تعادل", ex: "Riding a bike needs good balance." },
    { w: "brave", fa: "شجاع، دلیر", ex: "She was brave and tried again." },
    { w: "fall", fa: "افتادن", ex: "I fell many times at the beginning." },
    { w: "encourage", fa: "تشویق کردن", ex: "My brother encouraged me to continue." },
    { w: "freedom", fa: "آزادی", ex: "A bicycle gives you a feeling of freedom." },
    { w: "neighborhood", fa: "محله، گذر", ex: "We rode around the neighborhood." }
  ],
  reading: `
When Nadia was a child, she used to watch the boys in her neighborhood riding bicycles. She wanted to try, but she was afraid. "What if I fall?" she used to think.

Years later, when she was sixteen, her older brother bought a small used bicycle. "It's for you," he said. "I'll teach you." The first day was difficult. Nadia couldn't keep her balance, and she fell three times. Her knees hurt, and she almost gave up.

But her brother encouraged her. "Everyone falls at the beginning," he said. "Look straight ahead, not at the ground." The next day she tried again, and the day after that. Slowly, her balance improved. On the fifth day, her brother let go of the bicycle without telling her — and she kept riding! When she realized it, she laughed so loudly that the neighbors came out to see.

Now Nadia rides her bicycle in the garden almost every evening. She used to think that some things were impossible for her, but she doesn't think that anymore. "The bicycle taught me something important," she says. "Being brave doesn't mean you are not afraid. It means you try even when you are afraid."`,
  questions: [
    { section: "Reading", q: "Why didn't Nadia try riding a bicycle as a child?", options: ["She didn't have time", "She was afraid of falling", "Her parents said no", "She didn't like bicycles"], answer: 1 },
    { q: "Who taught her to ride?", options: ["Her father", "A neighbor", "Her older brother", "Her teacher"], answer: 2 },
    { q: "What advice did her brother give?", options: ["Ride very fast", "Look straight ahead, not at the ground", "Close your eyes", "Only ride at night"], answer: 1 },
    { q: "What happened on the fifth day?", options: ["She fell again", "She rode alone without knowing it", "The bicycle broke", "She stopped trying"], answer: 1 },
    { q: "According to Nadia, what does being brave mean?", options: ["Never being afraid", "Trying even when you are afraid", "Riding very fast", "Doing everything alone"], answer: 1 },
    { section: "Grammar", q: "When I was young, I ___ in a village.", options: ["use to live", "used to live", "used to living", "was use to live"], answer: 1 },
    { q: "He ___ like coffee, but now he drinks it every day.", options: ["didn't used to", "didn't use to", "not used to", "doesn't use to"], answer: 1 },
    { q: "___ you use to play outside a lot?", options: ["Do", "Were", "Did", "Have"], answer: 2 }
  ],
  speaking: "Talk about three things you used to do as a child that you don't do now, and one new thing you do now.",
  writing: { prompt: "Write about something you used to be afraid of, and how you changed.", minWords: 90 }
},
{
  id: "b1-16", track: "english", group: "B1",
  title: "Visiting the Doctor", grammar: {
    title: "Asking polite questions (Could you...? Can I...? Would you mind...?)",
    explain: `For polite REQUESTS use: "Could you ...?" "Would you mind + verb-ing?"
"Could you repeat that, please?" "Would you mind speaking more slowly?"

To ask for PERMISSION use: "Can I ...?" or (more polite) "May I ...?"
"May I ask a question?"

Answers: "Of course." "Sure." "No problem." For "Would you mind...?", "Not at all" means YES, I will do it.`,
    examples: ["Could you tell me where the pharmacy is?", "May I sit here?", "Would you mind closing the window? — Not at all."],
    fa: "برای درخواست مؤدبانه: Could you…? / Would you mind…?؛ برای اجازه: Can I…? / May I…?"
  },
  vocab: [
    { w: "appointment", fa: "وقت ملاقات (نوبت)", ex: "I have an appointment at ten." },
    { w: "symptom", fa: "علامت بیماری", ex: "Fever is a common symptom." },
    { w: "prescription", fa: "نسخه‌ی داکتر", ex: "The doctor wrote a prescription." },
    { w: "pharmacy", fa: "دواخانه", ex: "Take the prescription to the pharmacy." },
    { w: "cough", fa: "سرفه", ex: "He has had a bad cough for three days." },
    { w: "rest", fa: "استراحت", ex: "You need to rest for two days." }
  ],
  reading: `
Last week, Laila woke up with a sore throat, a cough and a slight fever. After two days she didn't feel better, so her mother called the clinic and made an appointment.

At the clinic, the receptionist asked, "May I have your name and date of birth, please?" Then she said, "Could you wait over there? The doctor will call you soon."

When Laila went into the doctor's room, the doctor smiled and asked, "What seems to be the problem?" Laila explained her symptoms. The doctor listened to her chest, looked at her throat and took her temperature.

"It's a throat infection," the doctor said. "It's quite common in winter. I'll give you a prescription for some medicine. Take it three times a day after meals for five days. Drink a lot of warm water and get plenty of rest."

Laila had a question. "Excuse me, could you repeat how many times a day?" she asked. "Of course," the doctor answered. "Three times a day, after meals."

On the way home, Laila and her mother stopped at the pharmacy. The pharmacist explained the instructions again and wrote them on the box. Three days later, Laila was already feeling much better.`,
  questions: [
    { section: "Reading", q: "What were Laila's symptoms?", options: ["Headache and back pain", "Sore throat, cough and slight fever", "Stomach ache", "A broken arm"], answer: 1 },
    { q: "What did the receptionist ask for?", options: ["Money", "Name and date of birth", "Her phone", "A prescription"], answer: 1 },
    { q: "How often should Laila take the medicine?", options: ["Once a day", "Twice a day", "Three times a day after meals", "Only at night"], answer: 2 },
    { q: "What else did the doctor recommend?", options: ["Go to school", "Drink warm water and rest", "Eat cold food", "Play sports"], answer: 1 },
    { q: "Why did Laila ask the doctor a question?", options: ["She wanted a different medicine", "She wanted to check how many times a day", "She didn't like the doctor", "She wanted to go home"], answer: 1 },
    { section: "Grammar", q: "Choose the most polite request:", options: ["Repeat that.", "You repeat that.", "Could you repeat that, please?", "Repeat now."], answer: 2 },
    { q: "\"Would you mind opening the door?\" — \"Not at all.\" This means:", options: ["No, I won't open it.", "Yes, I'll open it.", "I don't understand.", "Maybe later."], answer: 1 },
    { q: "___ I use your pen, please?", options: ["May", "Would", "Do", "Am"], answer: 0 }
  ],
  speaking: "Role-play: you are at a clinic. Explain your symptoms to the doctor and ask two polite questions.",
  writing: { prompt: "Write a short dialogue between a patient and a doctor. Use at least three polite questions.", minWords: 90 }
},

// ---------- B2 4–6 ----------
{
  id: "b2-04", track: "english", group: "B2",
  title: "Fast Fashion and Its Hidden Costs", grammar: {
    title: "The passive voice",
    explain: `Use the PASSIVE when the action is more important than who does it, or when we don't know who does it.
Form: be + past participle.

Present: "Millions of clothes are made every day."
Past: "This shirt was produced in Bangladesh."
Present perfect: "New laws have been introduced."
Modal: "Old clothes can be recycled."

To say who did it, use "by": "The report was written by a group of scientists."`,
    examples: ["Cotton is grown in many countries.", "The factory was closed last year.", "More clothes should be repaired, not thrown away."],
    fa: "مجهول: be + اسم مفعول. وقتی خود کار مهم‌تر از کننده‌ی کار است."
  },
  vocab: [
    { w: "garment", fa: "لباس، پوشاک", ex: "Each garment is checked before it is sold." },
    { w: "landfill", fa: "محل دفن زباله", ex: "Tons of clothes end up in landfills." },
    { w: "durable", fa: "بادوام، محکم", ex: "Buy durable clothes that last for years." },
    { w: "wage", fa: "مزد، معاش", ex: "Factory workers often earn low wages." },
    { w: "consumer", fa: "مصرف‌کننده", ex: "Consumers can choose to buy less." },
    { w: "second-hand", fa: "دست دوم", ex: "She often buys second-hand clothes." }
  ],
  reading: `
Every year, around 100 billion new garments are produced worldwide, and the number has roughly doubled since the early 2000s. This trend, known as "fast fashion", means that new styles are designed, made and sold in just a few weeks, often at very low prices.

For consumers, fast fashion seems attractive: a new shirt can be bought for the price of a sandwich. However, the true costs are hidden. Many garments are made from cheap synthetic fibers, which are produced from oil and shed tiny plastic particles when they are washed. Growing cotton, on the other hand, requires huge amounts of water — several thousand liters can be used to produce a single pair of jeans.

There are human costs, too. Much of the world's clothing is sewn in factories where workers are paid low wages and work long hours. In 2013, more than 1,100 people were killed when the Rana Plaza factory building collapsed in Bangladesh, an event that shocked the world and led to new safety agreements.

Finally, there is the problem of waste. Because cheap clothes are not durable, they are often thrown away after being worn only a few times. Large amounts end up in landfills or are burned.

What can be done? Experts suggest buying fewer but better-quality items, repairing clothes instead of replacing them, and choosing second-hand clothing. Small changes, when they are made by millions of people, can have a big impact.`,
  questions: [
    { section: "Reading", q: "What does \"fast fashion\" mean?", options: ["Clothes for running", "New styles produced and sold very quickly and cheaply", "Expensive designer clothes", "Clothes made by hand"], answer: 1 },
    { q: "What environmental problem do synthetic fibers cause?", options: ["They need a lot of sunlight", "They shed tiny plastic particles when washed", "They make water cleaner", "They grow too quickly"], answer: 1 },
    { q: "What happened at Rana Plaza in 2013?", options: ["A new factory opened", "A factory building collapsed and over 1,100 people died", "Workers received higher wages", "A fashion show took place"], answer: 1 },
    { q: "Why are many cheap clothes thrown away quickly?", options: ["They are not durable", "They are too expensive", "They are too warm", "They are illegal"], answer: 0 },
    { q: "Which is NOT one of the experts' suggestions?", options: ["Buy fewer, better items", "Repair clothes", "Choose second-hand clothing", "Buy new clothes every week"], answer: 3 },
    { section: "Grammar", q: "These shoes ___ in Italy.", options: ["made", "were made", "are making", "have make"], answer: 1 },
    { q: "Plastic bottles can ___ into new products.", options: ["recycle", "be recycled", "recycled", "being recycled"], answer: 1 },
    { q: "Choose the passive sentence:", options: ["The workers built the house.", "The house was built by the workers.", "The workers are building.", "They build houses."], answer: 1 }
  ],
  speaking: "Do you think people buy too many clothes? Give your opinion and suggest two solutions.",
  writing: { prompt: "Write an article for a school magazine explaining the hidden costs of fast fashion and what students can do. Use at least four passive sentences.", minWords: 150 }
},
{
  id: "b2-05", track: "english", group: "B2",
  title: "The Power of Volunteering", grammar: {
    title: "Second conditional (imaginary situations)",
    explain: `Use the SECOND CONDITIONAL for imaginary or unlikely situations in the present or future:
If + past simple, ... would + base verb.

"If I had more time, I would volunteer at a library." (but I don't have more time)
"If you won a lot of money, what would you do?"

With "be", we often use "were" for all persons: "If I were you, I would apply."
Compare: First conditional = real possibility ("If it rains, I will stay home"). Second = imaginary ("If I were a bird, I would fly").`,
    examples: ["If I lived near the sea, I would swim every day.", "What would you do if you saw an accident?", "If I were you, I would talk to the teacher."],
    fa: "شرطی نوع دوم برای حالت خیالی: if + گذشته‌ی ساده، would + فعل."
  },
  vocab: [
    { w: "volunteer", fa: "داوطلب؛ داوطلبانه کار کردن", ex: "She volunteers at a children's center." },
    { w: "community", fa: "جامعه، اجتماع محلی", ex: "Volunteers help their community." },
    { w: "donate", fa: "اهدا کردن، کمک کردن", ex: "They donated books to the school." },
    { w: "benefit", fa: "فایده؛ سود بردن", ex: "Volunteering benefits both sides." },
    { w: "skills", fa: "مهارت‌ها", ex: "You can learn new skills by volunteering." },
    { w: "purpose", fa: "هدف، معنا", ex: "Helping others gives life purpose." }
  ],
  reading: `
Volunteering means giving your time and skills to help others without being paid. Around the world, millions of people volunteer: they teach children to read, help in hospitals, clean parks, or support elderly neighbors.

Most people think volunteering only helps the people who receive the help. In fact, research shows that volunteers benefit too. Studies have found that people who volunteer regularly often report lower stress, stronger friendships and a greater sense of purpose. For young people, volunteering is also a way to gain practical skills — such as teamwork, communication and organization — that can later help them find a job or get into university.

Volunteering does not always require leaving home. Many organizations now offer online opportunities: translating documents, tutoring students by video call, or helping to check information for websites. A student who speaks two languages, for example, could help a charity translate important information for refugees.

Of course, volunteering requires time, and many people are busy with work, studies and family. But even a small amount can make a difference. If everyone gave just one hour a week, communities would be stronger and many problems would be easier to solve.

Ask yourself: if you had one free hour every week, how would you use it to help someone?`,
  questions: [
    { section: "Reading", q: "What is volunteering?", options: ["A paid job", "Giving time and skills to help others without pay", "A type of school exam", "Selling things to neighbors"], answer: 1 },
    { q: "According to research, how do volunteers themselves benefit?", options: ["They earn more money", "Lower stress, stronger friendships and more purpose", "They become famous", "They sleep less"], answer: 1 },
    { q: "Which skill does the text mention young people can gain?", options: ["Driving", "Teamwork", "Cooking", "Swimming"], answer: 1 },
    { q: "Which is an example of online volunteering?", options: ["Cleaning a park", "Translating documents for a charity", "Visiting a hospital", "Building a house"], answer: 1 },
    { q: "What does the writer suggest about time?", options: ["You need many hours every day", "Even one hour a week can make a difference", "Only retired people can volunteer", "Busy people should not volunteer"], answer: 1 },
    { section: "Grammar", q: "If I ___ rich, I would build a school.", options: ["am", "was/were", "will be", "would be"], answer: 1 },
    { q: "What ___ you do if you found a wallet in the street?", options: ["will", "would", "did", "do"], answer: 1 },
    { q: "If I were you, I ___ to the doctor.", options: ["will go", "go", "would go", "went"], answer: 2 }
  ],
  speaking: "If you could volunteer anywhere, where would you volunteer and why? Use the second conditional.",
  writing: { prompt: "If you had one free hour every week, how would you use it to help your community? Explain your plan and its benefits.", minWords: 150 }
},
{
  id: "b2-06", track: "english", group: "B2",
  title: "Artificial Intelligence in Everyday Life", grammar: {
    title: "Reported speech",
    explain: `Use REPORTED SPEECH to tell what someone said. Usually the verb moves one step back in time:

present simple → past simple: "I like AI." → She said (that) she liked AI.
present continuous → past continuous: "I am studying." → He said he was studying.
will → would: "I will help." → She said she would help.
past simple → past perfect: "I bought a phone." → He said he had bought a phone.

Questions: "Do you use AI?" → She asked if I used AI. "Where do you live?" → He asked where I lived.`,
    examples: ["My teacher said that practice was the key.", "She told me she would call later.", "He asked me what I was doing."],
    fa: "نقل قول غیرمستقیم: فعل یک درجه به گذشته می‌رود."
  },
  vocab: [
    { w: "artificial intelligence (AI)", fa: "هوش مصنوعی", ex: "AI can translate languages." },
    { w: "accurate", fa: "دقیق", ex: "The translation was not always accurate." },
    { w: "rely on", fa: "تکیه کردن بر", ex: "Don't rely on AI for everything." },
    { w: "privacy", fa: "حریم خصوصی", ex: "Protect your privacy online." },
    { w: "replace", fa: "جایگزین کردن", ex: "Will AI replace teachers?" },
    { w: "critical thinking", fa: "تفکر انتقادی", ex: "Critical thinking helps you check information." }
  ],
  reading: `
Artificial intelligence, or AI, is no longer something that only appears in science-fiction films. Many people use it every day without noticing: when a phone suggests the next word in a message, when a map app finds the fastest route, or when a website translates a page into another language.

In education, AI tools can explain difficult topics, give practice questions and correct grammar. A student in Kabul told a journalist that an AI tutor had helped her understand algebra when she had no teacher available. "It was like having a patient teacher at any hour," she said.

However, experts warn that AI has limits. It can sound very confident even when its answers are not accurate. A university professor explained that students sometimes copied AI answers without checking them and repeated mistakes in their essays. For this reason, she said, critical thinking was more important than ever.

There are other concerns, too. Some people worry about privacy, because many AI tools collect information from users. Others ask whether AI will replace human jobs. Most researchers believe that AI will change many jobs rather than completely replace them, and that people who learn to use these tools wisely will have an advantage.

The key message is simple: AI can be a powerful assistant, but it should not do our thinking for us.`,
  questions: [
    { section: "Reading", q: "Which is an everyday example of AI mentioned in the text?", options: ["A bicycle", "A map app finding the fastest route", "A paper book", "A television"], answer: 1 },
    { q: "How did AI help the student in Kabul?", options: ["It found her a job", "It helped her understand algebra", "It paid her fees", "It wrote her essays"], answer: 1 },
    { q: "What problem did the professor describe?", options: ["Students copied AI answers without checking them", "AI was too slow", "Students didn't use AI", "AI only works in English"], answer: 0 },
    { q: "What do most researchers believe about jobs?", options: ["AI will replace all jobs", "AI will change many jobs rather than completely replace them", "AI has no effect on jobs", "Only doctors will lose jobs"], answer: 1 },
    { q: "What is the key message of the text?", options: ["Never use AI", "AI should do all our homework", "AI is a useful assistant, but we must still think for ourselves", "AI is always accurate"], answer: 2 },
    { section: "Grammar", q: "\"I am tired.\" → She said she ___ tired.", options: ["is", "was", "will be", "has been"], answer: 1 },
    { q: "\"I will call you.\" → He said he ___ call me.", options: ["will", "would", "can", "calls"], answer: 1 },
    { q: "\"Where do you study?\" → She asked me where I ___.", options: ["study", "studied", "do study", "am studying"], answer: 1 }
  ],
  speaking: "Report a conversation you had recently: what did the other person say, and what did you answer? Use reported speech.",
  writing: { prompt: "Write an opinion essay: Is AI more helpful or more harmful for students? Give reasons and an example, and include one sentence in reported speech.", minWords: 160 }
},

// ---------- C1 3–4 ----------
{
  id: "c1-03", track: "english", group: "C1",
  title: "The Ethics of Gene Editing",
  grammar: {
    title: "Hedging language (academic caution)",
    explain: `Academic writers avoid sounding too certain. This is called HEDGING.

Modal verbs: may, might, could ("This could lead to new treatments.")
Verbs: appear, seem, suggest, indicate ("The results suggest that...")
Adverbs: possibly, probably, arguably, potentially, to some extent
Phrases: "It is possible that...", "There is some evidence that..."

Compare: "Gene editing will cure all diseases." (too strong)
→ "Gene editing may eventually help to treat some genetic diseases." (hedged, academic)`,
    examples: ["The data appear to support this theory.", "This is arguably the most important discovery of the decade.", "Further research is likely to be needed."],
    fa: "در نوشتن علمی برای احتیاط از may، might، suggest، arguably و غیره استفاده می‌کنیم."
  },
  vocab: [
    { w: "inherited", fa: "ارثی", ex: "Some diseases are inherited from parents." },
    { w: "consent", fa: "رضایت", ex: "Patients must give informed consent." },
    { w: "unintended", fa: "ناخواسته", ex: "The change had unintended effects." },
    { w: "regulate", fa: "تنظیم کردن (با قانون)", ex: "Governments regulate medical research." },
    { w: "controversial", fa: "بحث‌برانگیز", ex: "The decision was highly controversial." },
    { w: "therapy", fa: "درمان", ex: "Gene therapy may treat rare diseases." }
  ],
  reading: `
In 2012, scientists described a tool called CRISPR-Cas9, which allows researchers to cut and modify DNA with remarkable precision. Its developers, Jennifer Doudna and Emmanuelle Charpentier, received the Nobel Prize in Chemistry in 2020. The technology is relatively cheap and easy to use, and it has rapidly transformed biological research.

The potential benefits are considerable. Gene editing may eventually allow doctors to treat inherited diseases such as sickle cell disease, and in 2023 the first CRISPR-based therapy for this condition was approved in the United Kingdom and the United States. In agriculture, edited crops could potentially resist drought or disease, which may be particularly valuable in regions affected by climate change.

Yet the technology also raises profound ethical questions. Editing the cells of a single adult patient affects only that person; editing embryos, by contrast, creates changes that would be passed on to future generations who cannot give consent. In 2018, a researcher in China announced that he had edited the genes of twin babies, provoking international condemnation, and he was later sentenced to prison.

Critics also warn of unintended consequences: an edit might affect other parts of the genome in ways that are not yet understood. Others fear a future in which wealthy families could select "enhanced" traits for their children, arguably deepening social inequality.

Most scientists appear to agree that gene editing should be carefully regulated rather than banned. The central challenge, it seems, is not whether we can change the code of life, but how wisely we decide to use that power.`,
  questions: [
    { section: "Reading", q: "Why did Doudna and Charpentier receive a Nobel Prize?", options: ["For discovering DNA", "For developing the CRISPR-Cas9 gene-editing tool", "For curing cancer", "For cloning animals"], answer: 1 },
    { q: "Why is editing embryos considered more ethically serious than editing an adult's cells?", options: ["It is cheaper", "Changes are passed on to future generations who cannot consent", "It is faster", "It only affects plants"], answer: 1 },
    { q: "What happened in 2018?", options: ["The first crop was edited", "A researcher announced he had edited the genes of twin babies", "CRISPR was banned worldwide", "A cure for all diseases was found"], answer: 1 },
    { q: "What social concern do critics raise?", options: ["Gene editing is too slow", "Wealthy families might choose enhanced traits, increasing inequality", "Farmers will lose jobs", "Hospitals will close"], answer: 1 },
    { q: "What is the writer's overall position?", options: ["Gene editing should be banned completely", "Gene editing should be used without limits", "Gene editing should be carefully regulated and used wisely", "Gene editing is unimportant"], answer: 2 },
    { section: "Grammar", q: "Which sentence is best hedged for academic writing?", options: ["This drug cures everyone.", "This drug may help some patients.", "This drug is perfect.", "This drug always works."], answer: 1 },
    { q: "\"The results ___ that the method is effective.\" Choose the hedging verb.", options: ["prove", "suggest", "guarantee", "show clearly"], answer: 1 },
    { q: "Which word is a hedging adverb?", options: ["definitely", "arguably", "certainly", "always"], answer: 1 }
  ],
  speaking: "Present both sides of the gene-editing debate in two minutes, then give your own careful (hedged) opinion.",
  writing: { prompt: "Write an academic essay: Should gene editing of human embryos be allowed? Discuss benefits and risks, and use hedging language throughout.", minWords: 220 }
},
{
  id: "c1-04", track: "english", group: "C1",
  title: "Why We Procrastinate",
  grammar: {
    title: "Inversion for emphasis",
    explain: `In formal English, some negative or limiting words at the start of a sentence cause INVERSION (auxiliary before subject), like a question:

Never have I seen such a beautiful view.
Rarely do students finish their work early.
Not only did she pass, but she also won a prize.
Only when the deadline approached did he start working.
Hardly had I arrived when it started to rain.

This makes writing more emphatic and is useful in C1 essays and TOEFL writing.`,
    examples: ["Seldom do we think about the reasons for our habits.", "Not only is procrastination stressful, but it also wastes time.", "Only after the exam did she realize her mistake."],
    fa: "با کلمه‌های منفی مثل Never، Rarely، Not only در اول جمله، فعل کمکی پیش از فاعل می‌آید."
  },
  vocab: [
    { w: "procrastinate", fa: "کار را به تعویق انداختن", ex: "I tend to procrastinate when a task is boring." },
    { w: "deadline", fa: "مهلت، آخرین تاریخ", ex: "The deadline is on Friday." },
    { w: "anxiety", fa: "اضطراب، نگرانی", ex: "Difficult tasks can cause anxiety." },
    { w: "short-term", fa: "کوتاه‌مدت", ex: "Short-term pleasure can cause long-term problems." },
    { w: "self-compassion", fa: "مهربانی با خود", ex: "Self-compassion reduces procrastination." },
    { w: "break down", fa: "تقسیم کردن (به بخش‌های کوچک)", ex: "Break the project down into small steps." }
  ],
  reading: `
Almost everyone has delayed an important task while doing something less important instead: tidying a desk before writing an essay, or watching "just one more" video. Researchers estimate that around one in five adults procrastinates chronically. Yet procrastination is widely misunderstood. It is not, as many assume, simply a matter of laziness or poor time management.

According to a growing body of psychological research, procrastination is primarily a problem of emotion regulation. When a task triggers unpleasant feelings — boredom, anxiety, confusion or fear of failure — avoiding it brings immediate relief. That short-term relief rewards the avoidance, so the pattern is repeated. Not only does the task remain unfinished, but the guilt that follows can make the next attempt even harder.

This insight suggests different solutions. Rather than relying on willpower alone, people can reduce the emotional cost of starting. Breaking a large project down into small, concrete steps makes it seem less threatening. Committing to work for only ten minutes often lowers resistance enough to begin; frequently, momentum then carries the person further.

Perhaps surprisingly, self-compassion also helps. In one well-known study, students who forgave themselves for procrastinating before a first exam procrastinated less before the next one. Harsh self-criticism, by contrast, tends to increase the negative emotions that cause avoidance in the first place.

Seldom is procrastination solved by working harder. More often, it is solved by understanding why we avoid what we avoid — and treating ourselves with a little more kindness.`,
  questions: [
    { section: "Reading", q: "According to the text, what is procrastination mainly about?", options: ["Laziness", "Poor time management only", "Regulating unpleasant emotions", "Lack of intelligence"], answer: 2 },
    { q: "Why is avoidance repeated?", options: ["Because it brings immediate relief, which rewards it", "Because tasks become easier", "Because teachers allow it", "Because people forget"], answer: 0 },
    { q: "Which strategy does the text recommend?", options: ["Working all night", "Committing to just ten minutes to begin", "Waiting for motivation", "Criticizing yourself strongly"], answer: 1 },
    { q: "What did the study about self-forgiveness find?", options: ["Students who forgave themselves procrastinated less next time", "Forgiveness made students lazier", "There was no effect", "Students failed the next exam"], answer: 0 },
    { q: "The word \"momentum\" in paragraph 3 is closest in meaning to:", options: ["fear", "the force that keeps something moving", "a short break", "a deadline"], answer: 1 },
    { section: "Grammar", q: "Choose the correct inversion:", options: ["Never I have seen this.", "Never have I seen this.", "Never seen I have this.", "I never have seen this."], answer: 1 },
    { q: "Not only ___ late, but he also forgot his book.", options: ["he was", "was he", "he is", "did he was"], answer: 1 },
    { q: "Only when the bell rang ___ the students leave.", options: ["did", "do", "they", "were"], answer: 0 }
  ],
  speaking: "Explain why you sometimes procrastinate and present a three-step plan to stop. Use at least one inversion.",
  writing: { prompt: "Write an essay explaining the real causes of procrastination and practical solutions. Use at least two inversions for emphasis.", minWords: 220 }
},

// ---------- GED: one more per subject ----------
{
  id: "ged-rla-03", track: "ged", group: "RLA",
  title: "RLA 3: Grammar and Language Editing", titleFa: "",
  intro: "Part of the GED RLA test asks you to choose the correct word or punctuation in a passage (\"drop-down\" questions). This lesson practices the most common errors.",
  vocab: [
    { w: "subject-verb agreement", fa: "هماهنگی فاعل و فعل", ex: "The list of items is long." },
    { w: "run-on sentence", fa: "جمله‌ی بدون نقطه‌گذاری درست", ex: "Fix run-on sentences with a period." },
    { w: "fragment", fa: "جمله‌ی ناقص", ex: "\"Because I was tired.\" is a fragment." },
    { w: "homophone", fa: "کلمه‌های هم‌صدا", ex: "\"their, there, they're\" are homophones." },
    { w: "transition", fa: "کلمه‌ی ربط", ex: "\"However\" is a transition word." }
  ],
  reading: `
COMMON GED LANGUAGE ERRORS

1. Subject–verb agreement: the verb must match the real subject.
✗ The box of books are heavy. ✓ The box of books is heavy. (subject = box)

2. Run-on sentences: two complete sentences joined without correct punctuation.
✗ I studied all night I was tired. ✓ I studied all night, so I was tired. / I studied all night. I was tired.

3. Fragments: an incomplete sentence.
✗ Because the store was closed. ✓ We went home because the store was closed.

4. Homophones: their (belongs to them), there (place), they're (they are); its (belongs to it), it's (it is); your / you're.

5. Transitions: choose the word that shows the right relationship.
Contrast: however, although. Result: therefore, as a result. Addition: moreover, in addition.

6. Commas: after an introductory phrase ("After lunch, we left.") and in a list ("apples, oranges, and pears").`,
  questions: [
    { q: "Choose the correct sentence.", options: ["The students in the class is ready.", "The students in the class are ready.", "The students in the class be ready.", "The students in the class was ready."], answer: 1, explain: "The subject is 'students' (plural), so the verb is 'are'." },
    { q: "Which is a sentence fragment?", options: ["She left early.", "Although she left early.", "She left early because she was sick.", "Leave early."], answer: 1, explain: "'Although she left early' is not a complete thought." },
    { q: "Choose the correct word: ___ going to the library after school.", options: ["Their", "There", "They're", "Theyre"], answer: 2, explain: "They're = they are." },
    { q: "Fix the run-on: \"It was raining we stayed inside.\"", options: ["It was raining we, stayed inside.", "It was raining, so we stayed inside.", "It was raining so, we stayed inside.", "It was, raining we stayed inside."], answer: 1, explain: "Use a comma + so to join two complete sentences." },
    { q: "The plan was expensive. ___, it was approved.", options: ["Therefore", "However", "Similarly", "For example"], answer: 1, explain: "'However' shows contrast between expensive and approved." },
    { q: "Choose the correct sentence.", options: ["The company changed it's logo.", "The company changed its logo.", "The company changed its' logo.", "The company changed it is logo."], answer: 1, explain: "'Its' (no apostrophe) shows possession." }
  ],
  writing: { prompt: "Write a paragraph (6–8 sentences) about your daily routine. Then check it yourself for subject–verb agreement, run-ons and fragments.", promptFa: "", minWords: 70 }
},
{
  id: "ged-math-03", track: "ged", group: "Math",
  title: "Math 3: Area, Perimeter and Volume", titleFa: "",
  intro: "Geometry is part of GED Math. A formula sheet is given in the test, but you must know how to use it.",
  vocab: [
    { w: "perimeter", fa: "محیط", ex: "The perimeter is the distance around a shape." },
    { w: "area", fa: "مساحت", ex: "Area is measured in square units." },
    { w: "volume", fa: "حجم", ex: "Volume is measured in cubic units." },
    { w: "radius", fa: "شعاع", ex: "The radius is half of the diameter." },
    { w: "rectangle", fa: "مستطیل", ex: "A rectangle has four right angles." }
  ],
  reading: `
KEY FORMULAS
• Rectangle: Perimeter = 2(length + width). Area = length × width.
• Triangle: Area = ½ × base × height.
• Circle: Circumference = 2πr. Area = πr². (π ≈ 3.14)
• Rectangular box: Volume = length × width × height.
• Cylinder: Volume = πr²h.

EXAMPLE 1: A room is 5 m long and 4 m wide.
Perimeter = 2(5 + 4) = 18 m. Area = 5 × 4 = 20 m².

EXAMPLE 2: A circle has a radius of 3 cm.
Area = 3.14 × 3² = 3.14 × 9 = 28.26 cm².

EXAMPLE 3: A water tank is 2 m long, 1.5 m wide and 1 m high.
Volume = 2 × 1.5 × 1 = 3 m³.

TIP: Always check the units. Perimeter → m, area → m², volume → m³.`,
  questions: [
    { q: "A rectangle is 8 cm long and 3 cm wide. What is its perimeter?", options: ["11 cm", "22 cm", "24 cm", "24 cm²"], answer: 1, explain: "2(8 + 3) = 22 cm" },
    { q: "What is the area of the same rectangle (8 cm × 3 cm)?", options: ["11 cm²", "22 cm²", "24 cm²", "48 cm²"], answer: 2, explain: "8 × 3 = 24 cm²" },
    { q: "A triangle has a base of 10 m and a height of 6 m. What is its area?", options: ["16 m²", "30 m²", "60 m²", "36 m²"], answer: 1, explain: "½ × 10 × 6 = 30 m²" },
    { q: "A circle has a radius of 5 cm. What is its area? (π ≈ 3.14)", options: ["15.7 cm²", "31.4 cm²", "78.5 cm²", "25 cm²"], answer: 2, explain: "3.14 × 25 = 78.5 cm²" },
    { q: "A box is 4 m × 3 m × 2 m. What is its volume?", options: ["9 m³", "14 m³", "24 m³", "24 m²"], answer: 2, explain: "4 × 3 × 2 = 24 m³" },
    { q: "A garden is 12 m long and 5 m wide. Fencing costs $4 per meter. How much does fencing cost?", options: ["$68", "$136", "$240", "$34"], answer: 1, explain: "Perimeter = 2(12 + 5) = 34 m; 34 × $4 = $136" }
  ],
  writing: { prompt: "Measure a room or table at home. Write its length and width, then calculate the perimeter and area step by step.", promptFa: "", minWords: 30 }
},
{
  id: "ged-sci-03", track: "ged", group: "Science",
  title: "Science 3: Energy and Ecosystems", titleFa: "",
  intro: "GED Science often asks about food chains, energy flow and how changes in one part of an ecosystem affect the rest.",
  vocab: [
    { w: "producer", fa: "تولیدکننده (گیاه)", ex: "Plants are producers." },
    { w: "consumer", fa: "مصرف‌کننده (حیوان)", ex: "A rabbit is a primary consumer." },
    { w: "decomposer", fa: "تجزیه‌کننده", ex: "Fungi are decomposers." },
    { w: "food chain", fa: "زنجیره‌ی غذایی", ex: "Grass → rabbit → fox is a food chain." },
    { w: "ecosystem", fa: "اکوسیستم، زیست‌بوم", ex: "A forest is an ecosystem." }
  ],
  reading: `
ENERGY IN ECOSYSTEMS
All energy in most ecosystems starts with the Sun. PRODUCERS (plants, algae) use sunlight to make food through photosynthesis.

CONSUMERS eat other organisms:
• Primary consumers (herbivores) eat plants — e.g., rabbits, grasshoppers.
• Secondary consumers eat primary consumers — e.g., snakes, small birds.
• Tertiary consumers eat secondary consumers — e.g., eagles.
DECOMPOSERS (bacteria, fungi) break down dead organisms and return nutrients to the soil.

THE 10% RULE: Only about 10% of the energy at one level passes to the next level; the rest is used for life processes or lost as heat. That's why there are fewer top predators than plants.

EXAMPLE FOOD CHAIN: grass (10,000 units of energy) → grasshopper (1,000) → frog (100) → snake (10).

CHANGES AFFECT EVERYTHING: If a disease kills many frogs, grasshoppers may increase (fewer predators) and snakes may decrease (less food).`,
  questions: [
    { q: "Where does energy in most ecosystems originally come from?", options: ["Water", "The Sun", "Soil", "Animals"], answer: 1 },
    { q: "Which organism is a producer?", options: ["Rabbit", "Mushroom", "Grass", "Eagle"], answer: 2 },
    { q: "What is the role of decomposers?", options: ["Make food from sunlight", "Break down dead organisms and return nutrients", "Hunt other animals", "Pollinate flowers"], answer: 1 },
    { q: "If grass has 5,000 units of energy, about how much reaches the grasshopper?", options: ["5,000", "2,500", "500", "50"], answer: 2, explain: "About 10% passes to the next level: 10% of 5,000 = 500." },
    { q: "In the chain grass → grasshopper → frog → snake, what happens if frogs disappear?", options: ["Grasshoppers decrease and snakes increase", "Grasshoppers increase and snakes decrease", "Nothing changes", "Grass increases and snakes increase"], answer: 1 },
    { q: "Why are there fewer top predators than plants?", options: ["Predators are lazy", "Energy decreases at each level of the food chain", "Plants eat predators", "Predators live longer"], answer: 1 }
  ],
  writing: { prompt: "Create a food chain with four living things from Afghanistan (for example, from a mountain or farm area). Explain what would happen if one of them disappeared.", promptFa: "", minWords: 60 }
},
{
  id: "ged-soc-03", track: "ged", group: "Social",
  title: "Social Studies 3: The Bill of Rights and Citizens' Rights", titleFa: "",
  intro: "GED Social Studies includes questions about the US Constitution's amendments and the rights of citizens.",
  vocab: [
    { w: "amendment", fa: "اصلاحیه، متمم (قانون اساسی)", ex: "The First Amendment protects free speech." },
    { w: "freedom of speech", fa: "آزادی بیان", ex: "Freedom of speech is protected by law." },
    { w: "trial", fa: "محاکمه", ex: "Everyone has the right to a fair trial." },
    { w: "jury", fa: "هیئت منصفه", ex: "The jury decided the case." },
    { w: "vote", fa: "رأی دادن", ex: "Citizens vote in elections." }
  ],
  reading: `
THE BILL OF RIGHTS (1791) — the first ten amendments to the US Constitution. Some key rights:
• 1st Amendment: freedom of religion, speech, press, peaceful assembly, and the right to petition the government.
• 2nd Amendment: the right to keep and bear arms.
• 4th Amendment: protection against unreasonable searches and seizures (police generally need a warrant).
• 5th Amendment: a person cannot be forced to testify against himself or herself; due process of law.
• 6th Amendment: the right to a speedy, public trial, a lawyer, and an impartial jury.
• 8th Amendment: no cruel and unusual punishment.

LATER AMENDMENTS ABOUT VOTING
• 15th Amendment (1870): voting cannot be denied because of race.
• 19th Amendment (1920): voting cannot be denied because of sex (women's right to vote).
• 26th Amendment (1971): voting age lowered to 18.

RESPONSIBILITIES OF CITIZENS: obey laws, pay taxes, serve on a jury when called, and participate in democracy by voting.`,
  questions: [
    { q: "Which amendment protects freedom of speech and religion?", options: ["1st", "4th", "8th", "19th"], answer: 0 },
    { q: "Police usually need a warrant to search a home. Which amendment is this?", options: ["2nd", "4th", "6th", "26th"], answer: 1 },
    { q: "Which amendment gave women the right to vote?", options: ["15th", "19th", "26th", "1st"], answer: 1 },
    { q: "What did the 26th Amendment do?", options: ["Ended slavery", "Lowered the voting age to 18", "Created the Senate", "Protected the press"], answer: 1 },
    { q: "A person accused of a crime has the right to a lawyer and a fair jury. Which amendment?", options: ["1st", "5th", "6th", "8th"], answer: 2 },
    { q: "Which is a responsibility (not a right) of citizens?", options: ["Freedom of speech", "Serving on a jury when called", "Freedom of religion", "A fair trial"], answer: 1 }
  ],
  writing: { prompt: "Which right in the Bill of Rights do you think is most important? Explain why, with an example.", promptFa: "", minWords: 70 }
}
);
