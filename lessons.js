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

// ===== Batch 4: B1 lessons 17–30 (harder texts, more grammar) =====
window.LESSONS.push(
{
  id: "b1-17", track: "english", group: "B1",
  title: "Moving to a New City", grammar: {
    title: "Present perfect vs. past simple",
    explain: `PAST SIMPLE = a finished time or a specific moment: "I moved to Herat in 2021." "She arrived yesterday."
PRESENT PERFECT = connection to now, no finished time: "I have lived here for three years." (still here) "She has made many friends." (result now)

Time words with past simple: yesterday, last year, in 2020, ago, when I was a child.
Time words with present perfect: for, since, ever, never, already, yet, just, so far, recently.

for + a period: for two years, for a month. since + a starting point: since 2021, since Monday.`,
    examples: ["We moved here two years ago, and we have been happy since then.", "Have you visited the old city yet? — Yes, I went there last week.", "She has worked at the bank since 2022."],
    fa: "گذشته‌ی ساده برای زمان تمام‌شده؛ حال کامل برای کاری که با حالا ارتباط دارد. for برای مدت، since برای شروع."
  },
  vocab: [
    { w: "adjust", fa: "عادت کردن، خود را وفق دادن", ex: "It took months to adjust to the new city." },
    { w: "homesick", fa: "دلتنگ خانه و وطن", ex: "She felt homesick during the first winter." },
    { w: "unfamiliar", fa: "ناآشنا", ex: "Everything in the market was unfamiliar." },
    { w: "accent", fa: "لهجه", ex: "People there speak with a different accent." },
    { w: "gradually", fa: "کم‌کم، به تدریج", ex: "Gradually, she found her way around." },
    { w: "belong", fa: "تعلق داشتن", ex: "Now she feels she belongs here." }
  ],
  reading: `
Three years ago, Farida's family moved from a small village in Ghazni to Kabul, because her father found a job in a construction company. Farida was fourteen at the time, and she remembers the first day clearly: the traffic was louder than anything she had heard before, the streets were crowded, and even the bread tasted different.

The first months were not easy. She felt homesick and missed her grandmother, her friends and the quiet evenings in the village. People in the city spoke quickly, and some of them laughed at her village accent. "I didn't want to talk to anyone," she says. "I stayed at home and read the same books again and again."

Things began to change when a neighbor invited her to join a small sewing and English class for girls. At first Farida only listened, but gradually she started to ask questions and make friends. Since then, she has learned to use a computer, she has improved her English, and she has even helped two younger girls who moved from the provinces.

Farida has visited her village twice since she left. Each time, she has noticed how much she has changed. "I still love the village," she says, "but I have also found a place where I belong here. Moving taught me that home is not only a place — it is also the people who welcome you."

Today, when she meets someone who has just arrived in the city, she always remembers her own first day and tries to be the friend she needed.`,
  questions: [
    { section: "Reading", q: "Why did Farida's family move to Kabul?", options: ["To study", "Her father found a job", "To visit relatives", "Her grandmother was sick"], answer: 1 },
    { q: "Why didn't Farida want to talk to people at first?", options: ["She was ill", "Some people laughed at her accent", "She didn't speak Dari", "She was too busy"], answer: 1 },
    { q: "What changed her situation?", options: ["A new school", "A neighbor invited her to a class", "Her family moved back", "She got a job"], answer: 1 },
    { q: "What has Farida done since then?", options: ["She has stopped reading", "She has learned computer skills and helped other girls", "She has moved to another city", "She has forgotten her village"], answer: 1 },
    { q: "What did moving teach her?", options: ["Cities are always better", "Home is also the people who welcome you", "Villages are boring", "It is better not to make friends"], answer: 1 },
    { section: "Grammar", q: "They ___ to Kabul three years ago.", options: ["have moved", "moved", "have been moving", "move"], answer: 1 },
    { q: "She ___ two younger girls since she arrived.", options: ["helped", "has helped", "helps", "was helping"], answer: 1 },
    { q: "I have known her ___ 2022.", options: ["for", "since", "ago", "during"], answer: 1 },
    { q: "___ you ever ___ to Mazar-e Sharif?", options: ["Did / went", "Have / been", "Have / went", "Did / been"], answer: 1 },
    { q: "Choose the correct sentence:", options: ["I have seen him yesterday.", "I saw him yesterday.", "I have saw him yesterday.", "I see him yesterday."], answer: 1 }
  ],
  speaking: "Talk about a big change in your life. When did it happen, and how have you changed since then? Use the past simple and the present perfect.",
  writing: { prompt: "Write about a time you went somewhere new (a school, a city, a class). Describe how you felt at first and what has changed since then.", minWords: 110 }
},
{
  id: "b1-18", track: "english", group: "B1",
  title: "A Family Bakery", grammar: {
    title: "Present perfect continuous (have been + -ing)",
    explain: `Use the PRESENT PERFECT CONTINUOUS for an activity that started in the past and is still continuing, or has just stopped, with focus on HOW LONG:
"They have been baking bread since five o'clock." "I've been waiting for an hour!"

Form: have/has + been + verb-ing.
Use it with for/since and "How long...?": "How long have you been learning English?"

Compare: "I have read three books" (result, how many) vs. "I have been reading all day" (activity, how long).
Stative verbs (know, like, believe, own) are not used in the continuous: "I have known him for years" — NOT "have been knowing".`,
    examples: ["My uncle has been running the bakery for twenty years.", "You look tired. Have you been working all night?", "It has been raining since morning."],
    fa: "حال کامل استمراری برای کاری که از گذشته شروع شده و هنوز ادامه دارد؛ تأکید بر مدت زمان."
  },
  vocab: [
    { w: "dough", fa: "خمیر", ex: "He kneads the dough by hand." },
    { w: "oven", fa: "تنور، داش", ex: "The bread is baked in a clay oven." },
    { w: "customer", fa: "مشتری", ex: "Regular customers come every morning." },
    { w: "flour", fa: "آرد", ex: "They buy flour in large bags." },
    { w: "profit", fa: "فایده، منفعت", ex: "The small profit supports the family." },
    { w: "generation", fa: "نسل", ex: "The bakery has passed through three generations." }
  ],
  reading: `
In a narrow street in old Kabul, there is a small bakery with a blue door. Every morning, long before sunrise, the smell of fresh naan fills the street. Haji Rahim and his sons have been running this bakery for more than thirty years. Before that, Haji Rahim's father baked bread in the same place, so the bakery has passed through three generations.

The work starts at four o'clock. One son mixes flour, water, salt and yeast into dough, while another heats the tandoor, a deep clay oven. Haji Rahim shapes each piece of dough by hand and slaps it onto the hot wall of the oven. A few minutes later, the bread comes out golden and soft. "I have been doing this since I was twelve," he says, "and my hands still remember everything."

The family's customers are mostly neighbors, and many of them have been buying bread here for decades. Some come with their children, who will probably become customers too. During difficult years, when prices of flour went up, the family sometimes made very little profit. Still, they kept their prices low, because they knew that many families depended on cheap bread.

Recently, the youngest son has been trying something new. He has been posting photos and short videos of the baking process on social media, and the bakery has received orders for weddings and celebrations. "My father thinks the internet is strange," he laughs, "but he likes the new customers."

When asked about the secret of their success, Haji Rahim answers simply: "Good flour, a hot oven, and honesty."`,
  questions: [
    { section: "Reading", q: "How long has the family been running the bakery?", options: ["Ten years", "More than thirty years", "Five years", "One year"], answer: 1 },
    { q: "What is a tandoor?", options: ["A type of flour", "A deep clay oven", "A bread knife", "A shop"], answer: 1 },
    { q: "Why did the family keep prices low in difficult years?", options: ["They had too much flour", "Many families depended on cheap bread", "The government told them", "They wanted to close the bakery"], answer: 1 },
    { q: "What has the youngest son been doing recently?", options: ["Studying abroad", "Posting photos and videos on social media", "Opening a second bakery", "Selling flour"], answer: 1 },
    { q: "According to Haji Rahim, what is the secret of success?", options: ["Advertising", "Good flour, a hot oven and honesty", "High prices", "New machines"], answer: 1 },
    { section: "Grammar", q: "She ___ English for two years.", options: ["has been studying", "is studying", "studied since", "have been study"], answer: 0 },
    { q: "How long ___ you ___ here?", options: ["did / wait", "have / been waiting", "are / waiting", "have / waiting"], answer: 1 },
    { q: "I ___ him since we were children.", options: ["have been knowing", "have known", "am knowing", "knew since"], answer: 1 },
    { q: "Your hands are white! ___ you ___ bread?", options: ["Have / been making", "Did / made", "Are / make", "Have / make"], answer: 0 },
    { q: "Choose the sentence that focuses on HOW MANY (result):", options: ["I have been writing all morning.", "I have written five emails.", "I have been working since 8.", "It has been raining."], answer: 1 }
  ],
  speaking: "Describe a hobby or activity you have been doing for a long time. How long have you been doing it, and why do you like it?",
  writing: { prompt: "Write about a family business or a job someone in your family has been doing for many years. Use the present perfect continuous at least three times.", minWords: 110 }
},
{
  id: "b1-19", track: "english", group: "B1",
  title: "The Lost Wallet", grammar: {
    title: "Past perfect (had + past participle)",
    explain: `Use the PAST PERFECT for an action that happened BEFORE another action in the past:
"When I arrived at the bus stop, the bus had already left." (first the bus left, then I arrived)

Form: had + past participle (had gone, had eaten, had seen).
Common words: already, before, after, by the time, just, never ... before.

Compare:
"When I arrived, the film started." (I arrived, then it started)
"When I arrived, the film had started." (it started before I arrived)`,
    examples: ["She realized she had left her phone at home.", "By the time we got there, the shop had closed.", "I had never seen snow before I visited Bamyan."],
    fa: "گذشته‌ی کامل برای کاری که پیش از کار دیگری در گذشته اتفاق افتاده بود."
  },
  vocab: [
    { w: "wallet", fa: "بکس پول، کیف جیبی", ex: "He keeps his ID card in his wallet." },
    { w: "realize", fa: "متوجه شدن", ex: "I realized my mistake too late." },
    { w: "panic", fa: "وحشت کردن، دستپاچه شدن", ex: "Don't panic; let's look for it." },
    { w: "honest", fa: "صادق، راستکار", ex: "An honest driver returned the money." },
    { w: "reward", fa: "پاداش، انعام", ex: "He offered a reward, but she refused it." },
    { w: "relief", fa: "آسودگی", ex: "What a relief to find it!" }
  ],
  reading: `
It was a hot afternoon when Jawad got out of the taxi near the university gate. He paid the driver, thanked him, and walked quickly towards the building because he was late for an exam. Only when he reached the classroom did he realize that his wallet was missing. He checked his pockets again and again. He had put it on the seat of the taxi when he was paying, and he had forgotten to pick it up.

Jawad began to panic. The wallet didn't contain much money, but it had his student card, his ID card and a photo of his late grandfather, which he had kept for years. By the time the exam finished, he had already imagined the worst: that he would never see the wallet again.

That evening, his phone rang. It was an unknown number. "Is this Jawad?" a man asked. "I think I have something of yours." The taxi driver had found the wallet after Jawad left. He had looked inside, found a business card from Jawad's father's shop, and called the shop to get Jawad's number.

The next morning they met at the same university gate. The driver handed him the wallet; nothing was missing. Jawad felt enormous relief. He tried to give the driver a reward, but the man refused. "Someone returned my bag once when I had lost it," he explained. "Now it's my turn."

Jawad has never forgotten that day. Since then, whenever he finds something that someone has lost, he tries to return it — just as the driver had done for him.`,
  questions: [
    { section: "Reading", q: "When did Jawad realize his wallet was missing?", options: ["In the taxi", "When he reached the classroom", "At home in the evening", "Before he left home"], answer: 1 },
    { q: "Why was the wallet important to him?", options: ["It had a lot of money", "It had his cards and a photo of his late grandfather", "It was very expensive", "It was a gift from a friend"], answer: 1 },
    { q: "How did the driver find Jawad's number?", options: ["From the university", "He called the shop on a business card in the wallet", "From the police", "From social media"], answer: 1 },
    { q: "Why did the driver refuse the reward?", options: ["He was rich", "Someone had once returned his lost bag", "He was in a hurry", "Jawad offered too little"], answer: 1 },
    { q: "What is the main lesson of the story?", options: ["Never take taxis", "Honesty can be passed from person to person", "Wallets are not important", "Exams are stressful"], answer: 1 },
    { section: "Grammar", q: "When we arrived, the train ___.", options: ["has left", "had left", "leaves", "was leave"], answer: 1 },
    { q: "She told me she ___ her homework before dinner.", options: ["had finished", "has finished", "finishes", "finishing"], answer: 0 },
    { q: "By the time the doctor came, the pain ___ .", options: ["had stopped", "has stopped", "stops", "is stopping"], answer: 0 },
    { q: "I ___ never ___ the sea before I traveled to Karachi.", options: ["have / seen", "had / seen", "did / see", "was / seen"], answer: 1 },
    { q: "Which action happened first? \"When I called, she had already gone out.\"", options: ["I called", "She went out", "Both at the same time", "Neither"], answer: 1 }
  ],
  speaking: "Tell a story about a time you lost something. What had happened before you noticed? Use the past perfect.",
  writing: { prompt: "Write a story that begins: \"When I got home, I realized that I had ...\". Use the past perfect at least three times.", minWords: 110 }
},
{
  id: "b1-20", track: "english", group: "B1",
  title: "Choosing a Career", grammar: {
    title: "Gerunds and infinitives",
    explain: `Some verbs are followed by a GERUND (verb-ing): enjoy, avoid, finish, mind, practice, consider, suggest, keep.
"She enjoys solving problems." "Avoid making quick decisions."

Some verbs are followed by an INFINITIVE (to + verb): want, decide, hope, plan, learn, need, agree, promise, would like.
"I want to become an engineer." "She decided to study medicine."

After PREPOSITIONS always use a gerund: "interested in designing", "good at drawing", "before choosing".
A gerund can also be the subject: "Choosing a career is not easy."`,
    examples: ["I'm considering applying to a nursing program.", "He hopes to open his own workshop.", "Learning a new skill takes patience."],
    fa: "بعضی فعل‌ها بعدشان فعل با ing می‌آید و بعضی to + فعل. بعد از حرف اضافه همیشه ing."
  },
  vocab: [
    { w: "career", fa: "مسیر شغلی، حرفه", ex: "She wants a career in medicine." },
    { w: "passion", fa: "علاقه‌ی زیاد، شوق", ex: "Follow your passion, but be realistic." },
    { w: "realistic", fa: "واقع‌بینانه", ex: "Make a realistic plan." },
    { w: "salary", fa: "معاش، حقوق", ex: "The salary is not the only thing that matters." },
    { w: "demand", fa: "تقاضا، نیاز بازار", ex: "There is high demand for nurses." },
    { w: "advice", fa: "مشوره، نصیحت", ex: "Ask for advice from people in that job." }
  ],
  reading: `
Choosing a career is one of the most important decisions in a young person's life, and it can feel overwhelming. Should you follow your passion, choose a job with a good salary, or do what your family expects? Career advisers suggest thinking about four questions before deciding.

First, what do you enjoy doing? Some people enjoy working with numbers, others love helping people, and others prefer creating things with their hands. Making a list of activities that make you lose track of time can reveal useful clues.

Second, what are you good at? Passion is important, but skills matter too. If you are interested in becoming a doctor but you avoid studying biology, you may need to rethink your plan — or decide to work much harder on that subject.

Third, is there demand for this job? Some fields, such as health care, teaching and technology, need many workers in most countries. Researching which jobs are in demand can help you avoid spending years on training for a career with few opportunities.

Fourth, what do people in that job actually do every day? Many students imagine a career in a romantic way. Talking to people who already work in the field, or volunteering for a short time, can show you the reality.

Finally, remember that a career is not a prison. Many adults change jobs several times in their lives. Learning new skills, staying curious and being willing to adapt are often more valuable than choosing the "perfect" job at eighteen.`,
  questions: [
    { section: "Reading", q: "How many questions do career advisers suggest thinking about?", options: ["Two", "Three", "Four", "Five"], answer: 2 },
    { q: "Why does the text suggest listing activities that make you lose track of time?", options: ["To waste less time", "They can show what you enjoy", "To plan holidays", "To choose friends"], answer: 1 },
    { q: "Which fields does the text say are in demand in most countries?", options: ["Fashion and sports", "Health care, teaching and technology", "Only engineering", "Music and art"], answer: 1 },
    { q: "Why should you talk to people who already work in a field?", options: ["To get a job immediately", "To see the reality of the job", "To get money", "To avoid studying"], answer: 1 },
    { q: "What does \"a career is not a prison\" mean?", options: ["Jobs are dangerous", "You can change careers later", "You must never change jobs", "Prisons need workers"], answer: 1 },
    { section: "Grammar", q: "She enjoys ___ with children.", options: ["to work", "working", "work", "worked"], answer: 1 },
    { q: "I have decided ___ computer science.", options: ["studying", "to study", "study", "studied"], answer: 1 },
    { q: "He is interested in ___ his own business.", options: ["to start", "start", "starting", "started"], answer: 2 },
    { q: "Please avoid ___ during the exam.", options: ["to talk", "talking", "talk", "talked"], answer: 1 },
    { q: "___ a good career takes time and thought.", options: ["Choose", "Chosen", "Choosing", "To choosing"], answer: 2 }
  ],
  speaking: "What career would you like to have? Explain what you enjoy, what you are good at, and what you need to learn. Use gerunds and infinitives.",
  writing: { prompt: "Write about the career you want. Answer the four questions from the text, and use at least three gerunds and three infinitives.", minWords: 120 }
},
{
  id: "b1-21", track: "english", group: "B1",
  title: "Weather, Climate and Farming", grammar: {
    title: "Zero and first conditional; unless, when, as soon as",
    explain: `ZERO CONDITIONAL — facts and things that are always true: If + present, present.
"If you heat ice, it melts." "If it doesn't rain, the crops die."

FIRST CONDITIONAL — real possibilities in the future: If + present, will + verb.
"If it rains next week, the wheat will grow well."

UNLESS = if ... not: "The crops will fail unless it rains." (= if it doesn't rain)
WHEN / AS SOON AS for things we are sure will happen: "When the snow melts, the rivers will rise."
Remember: no "will" after if / unless / when / as soon as.`,
    examples: ["If plants don't get water, they die.", "We will plant the seeds as soon as the ground is warm.", "You won't pass unless you practice."],
    fa: "شرطی صفر برای حقیقت‌ها؛ شرطی اول برای آینده‌ی ممکن. unless یعنی «اگر ... نه»."
  },
  vocab: [
    { w: "climate", fa: "اقلیم، آب و هوای درازمدت", ex: "The climate is getting warmer." },
    { w: "harvest", fa: "حاصل، درو", ex: "The harvest was small this year." },
    { w: "irrigate", fa: "آبیاری کردن", ex: "Farmers irrigate fields with river water." },
    { w: "seed", fa: "تخم (کاشتنی)", ex: "Drought-resistant seeds need less water." },
    { w: "drought", fa: "خشکسالی", ex: "The drought lasted two years." },
    { w: "predict", fa: "پیش‌بینی کردن", ex: "It is hard to predict the weather in spring." }
  ],
  reading: `
Weather and climate are not the same thing. Weather is what happens in the sky today or this week: sun, rain, wind or snow. Climate is the usual pattern of weather in a place over many years. A single cold day doesn't tell us much about climate, but thirty years of rising temperatures do.

For farmers, both are extremely important. In Afghanistan, most farming depends on snow that falls in the mountains during winter. When the snow melts in spring, it fills the rivers and the irrigation channels. If there is little snow, the rivers are low, and farmers cannot irrigate their fields properly. In recent decades, droughts have become more frequent, and many families have lost part of their harvest.

Farmers are learning to adapt. Some are planting seeds that need less water or grow faster. Others are using drip irrigation, which delivers water directly to the roots of plants instead of flooding the whole field. Many villages are also repairing traditional karez channels, which carry water underground and lose less of it to the sun.

Experts also recommend planting trees on hillsides. If there are trees, rainwater soaks into the soil instead of rushing down the slope, and floods are less dangerous. Trees also protect the soil from wind.

No one can stop the weather, but communities can prepare for it. As one farmer in Balkh said: "If we plan together, we will survive the dry years. Unless we change our methods, our children won't be able to farm this land."`,
  questions: [
    { section: "Reading", q: "What is the difference between weather and climate?", options: ["There is no difference", "Weather is short-term; climate is the pattern over many years", "Climate is about today only", "Weather is only about rain"], answer: 1 },
    { q: "Why is mountain snow important for farmers in Afghanistan?", options: ["It makes the mountains beautiful", "Melting snow fills rivers and irrigation channels", "It keeps animals warm", "It stops the wind"], answer: 1 },
    { q: "What is drip irrigation?", options: ["Flooding the whole field", "Delivering water directly to plant roots", "Using only rain water", "Watering at night"], answer: 1 },
    { q: "How do trees on hillsides help?", options: ["They make floods worse", "Rainwater soaks into the soil and floods are less dangerous", "They use all the water", "They attract snow"], answer: 1 },
    { q: "What does the farmer from Balkh mean?", options: ["Farming is impossible", "Planning together and changing methods are necessary", "Children should leave the village", "Dry years are not a problem"], answer: 1 },
    { section: "Grammar", q: "If you mix blue and yellow, you ___ green.", options: ["will got", "get", "got", "would get"], answer: 1 },
    { q: "If it ___ tomorrow, we will stay at home.", options: ["will rain", "rains", "rained", "raining"], answer: 1 },
    { q: "The plants will die ___ you water them.", options: ["if", "unless", "when", "as soon as"], answer: 1 },
    { q: "I'll call you as soon as I ___ home.", options: ["will get", "get", "got", "am get"], answer: 1 },
    { q: "Which sentence is a zero conditional (a general fact)?", options: ["If I see him, I'll tell him.", "If water reaches 100°C, it boils.", "If I were rich, I'd travel.", "If it rains tomorrow, I'll stay home."], answer: 1 }
  ],
  speaking: "Explain how weather affects life in your area. Use zero and first conditional sentences, and at least one sentence with \"unless\".",
  writing: { prompt: "Imagine your village or city faces a dry year. Write a plan: what will people do if there is little rain? Use if, unless, when and as soon as.", minWords: 120 }
},
{
  id: "b1-22", track: "english", group: "B1",
  title: "How Paper Is Made", grammar: {
    title: "The passive (present and past simple)",
    explain: `Use the PASSIVE when the action is more important than who does it, for example in processes and history.
Present simple passive: am/is/are + past participle. "Paper is made from wood."
Past simple passive: was/were + past participle. "Paper was invented in China."

Active: "Workers cut the trees." → Passive: "The trees are cut (by workers)."
Use "by" only when it is important to say who does the action.
Questions: "Where is paper made?" "When was it invented?"`,
    examples: ["Rice is grown in many Asian countries.", "The bridge was built in 1950.", "These carpets are woven by hand."],
    fa: "مجهول ساده: am/is/are یا was/were + اسم مفعول. برای توضیح مراحل ساختن و تاریخ."
  },
  vocab: [
    { w: "invent", fa: "اختراع کردن", ex: "Paper was invented about 2,000 years ago." },
    { w: "pulp", fa: "خمیر کاغذ", ex: "The wood is turned into pulp." },
    { w: "fiber", fa: "رشته، الیاف", ex: "Paper is made of plant fibers." },
    { w: "process", fa: "مراحل، فرایند", ex: "The process takes several days." },
    { w: "recycle", fa: "بازیافت کردن", ex: "Old newspapers can be recycled." },
    { w: "spread", fa: "پخش شدن", ex: "The technique spread to other countries." }
  ],
  reading: `
Paper is used every day for books, notebooks, packaging and money, but few people know how it is made. Its history is long and fascinating.

According to Chinese records, paper was developed in China about 2,000 years ago. A court official named Cai Lun is traditionally credited with improving the method around the year 105. Early paper was made from tree bark, old cloth and plant fibers, which were soaked, beaten into a soft mass and spread on screens to dry. For centuries, the technique was kept secret.

Over time, papermaking spread along trade routes. It reached Samarkand in Central Asia in the eighth century, and from there it was taken to Baghdad and other parts of the Islamic world, where large paper mills were built. Much later, the technique was introduced to Europe. Cheap paper helped books and knowledge spread much faster than before.

Today, most paper is made in large factories. First, trees are cut down and the bark is removed. The wood is cut into small chips, which are cooked with water and chemicals until they become pulp. The pulp is cleaned, and sometimes it is whitened. Then it is spread onto huge moving screens, where the water is removed. Finally, the paper is pressed, dried and rolled.

Making paper uses a lot of water and energy, so recycling is important. When old paper is recycled, it is mixed with water, cleaned and turned into pulp again. Many types of paper can be recycled several times.`,
  questions: [
    { section: "Reading", q: "Where was paper first developed, according to Chinese records?", options: ["Egypt", "China", "Europe", "Baghdad"], answer: 1 },
    { q: "What was early paper made from?", options: ["Plastic", "Tree bark, old cloth and plant fibers", "Stone", "Metal"], answer: 1 },
    { q: "Which Central Asian city did papermaking reach in the eighth century?", options: ["Kabul", "Samarkand", "Delhi", "Cairo"], answer: 1 },
    { q: "In modern factories, what happens to the wood chips?", options: ["They are burned", "They are cooked with water and chemicals to make pulp", "They are painted", "They are sold as firewood"], answer: 1 },
    { q: "Why is recycling paper important?", options: ["Paper is dangerous", "Making paper uses a lot of water and energy", "Recycled paper is more expensive", "Old paper cannot be used"], answer: 1 },
    { section: "Grammar", q: "English ___ in many countries.", options: ["speaks", "is spoken", "spoken", "is speaking"], answer: 1 },
    { q: "The museum ___ in 1931.", options: ["built", "was built", "is built", "was build"], answer: 1 },
    { q: "Active: \"They clean the rooms every day.\" Passive:", options: ["The rooms clean every day.", "The rooms are cleaned every day.", "The rooms were cleaning every day.", "The rooms is cleaned every day."], answer: 1 },
    { q: "When ___ the telephone invented?", options: ["is", "did", "was", "were"], answer: 2 },
    { q: "These shoes ___ in Herat.", options: ["were made", "made", "was made", "are make"], answer: 0 }
  ],
  speaking: "Explain how something is made or done step by step (bread, tea, a carpet). Use the passive.",
  writing: { prompt: "Describe the process of making something from your culture (e.g., naan, carpets, dried fruit). Use at least five passive sentences.", minWords: 110 }
},
{
  id: "b1-23", track: "english", group: "B1",
  title: "Great Poets of Our Region", grammar: {
    title: "Defining and non-defining relative clauses",
    explain: `DEFINING relative clauses give necessary information (no commas):
"The poet who wrote these lines was born in Balkh." (which poet? the one who wrote these lines)

NON-DEFINING relative clauses give extra information (with commas). You can remove them and the sentence is still clear:
"Rumi, who was born in Balkh, is read all over the world."

Use who (people), which (things), where (places), whose (possession), when (time).
In non-defining clauses you cannot use "that": "Herat, which is an old city, ..." — NOT "Herat, that is ..."`,
    examples: ["A poet whose books are translated into many languages becomes famous worldwide.", "Balkh, where Rumi was born, is in northern Afghanistan.", "This is the book that I told you about."],
    fa: "جمله‌ی موصولی تعریفی بدون ویرگول (اطلاعات لازم)؛ غیرتعریفی با ویرگول (اطلاعات اضافه). در غیرتعریفی that نمی‌آید."
  },
  vocab: [
    { w: "poet", fa: "شاعر", ex: "Many Afghans can recite lines from their favorite poet." },
    { w: "verse", fa: "شعر، بیت", ex: "He memorized a verse by heart." },
    { w: "translate", fa: "ترجمه کردن", ex: "His poems were translated into English." },
    { w: "mystic", fa: "عارف", ex: "Rumi was a great mystic poet." },
    { w: "legacy", fa: "میراث", ex: "Their legacy lives in their poems." },
    { w: "inspire", fa: "الهام بخشیدن", ex: "Her life inspired many writers." }
  ],
  reading: `
Poetry has a special place in the culture of Afghanistan and the wider Persian-speaking world. At weddings, gatherings and even in everyday conversation, people often quote lines from poets who lived centuries ago.

One of the most famous is Jalaluddin Mohammad Balkhi, who is known in the West as Rumi. He was born in 1207 in the region of Balkh, which today is in northern Afghanistan. When he was a child, his family left the area and eventually settled in Konya, in present-day Turkey, where he became a teacher and a mystic. His long poem, the Masnavi, is one of the most important works of Persian literature. Today Rumi's poems, which have been translated into dozens of languages, are read by millions of people around the world.

Another important figure is Rabia Balkhi, who lived in the tenth century and is often described as one of the first women to write poetry in the Persian language. The stories about her life, which mix history and legend, say that she wrote poems of love and courage. Her tomb in Balkh is still visited by many people, and schools and hospitals in Afghanistan have been named after her.

In the twentieth century, Khalilullah Khalili, whose poems combine classical style with modern themes, became one of the best-known Afghan poets of his time.

These poets lived in very different periods, but their words continue to connect people across languages, borders and generations. A verse that was written eight hundred years ago can still comfort someone today.`,
  questions: [
    { section: "Reading", q: "Where was Rumi born?", options: ["Konya", "The region of Balkh", "Herat", "Tehran"], answer: 1 },
    { q: "What is the Masnavi?", options: ["A city", "A long poem by Rumi", "A school", "A type of music"], answer: 1 },
    { q: "Why is Rabia Balkhi important?", options: ["She was a queen", "She is described as one of the first women poets in Persian", "She built Konya", "She translated Rumi"], answer: 1 },
    { q: "What do Khalili's poems combine?", options: ["Science and math", "Classical style with modern themes", "English and Dari", "Music and painting"], answer: 1 },
    { q: "What is the main idea of the last paragraph?", options: ["Old poems are not useful today", "Poetry connects people across time and borders", "Only scholars read poetry", "Poets should write modern poems"], answer: 1 },
    { section: "Grammar", q: "The woman ___ lives next door is a teacher.", options: ["which", "who", "where", "whose"], answer: 1 },
    { q: "Herat, ___ is a very old city, has a famous mosque.", options: ["that", "which", "who", "where"], answer: 1 },
    { q: "This is the village ___ my father was born.", options: ["which", "who", "where", "whose"], answer: 2 },
    { q: "He is the student ___ essay won the prize.", options: ["who", "whose", "which", "that's"], answer: 1 },
    { q: "Which sentence is correct?", options: ["Kabul, that is the capital, is large.", "Kabul, which is the capital, is large.", "Kabul which is the capital, is large.", "Kabul, who is the capital, is large."], answer: 1 }
  ],
  speaking: "Recite or describe a poem or saying you love. Who wrote it, and why is it special to you? Use relative clauses.",
  writing: { prompt: "Write about a poet, writer or storyteller you admire. Use at least two defining and two non-defining relative clauses.", minWords: 120 }
}
);

window.LESSONS.push(
{
  id: "b1-24", track: "english", group: "B1",
  title: "The Mystery of the Empty Classroom", grammar: {
    title: "Modals of deduction: must, might, could, can't",
    explain: `Use these modals to guess about the present when you are not 100% sure:

MUST = I'm almost sure it is true: "The lights are off. They must be at home." 
MIGHT / MAY / COULD = it's possible: "She might be in the library."
CAN'T = I'm almost sure it is NOT true: "He can't be hungry — he just ate."

For the past: modal + have + past participle:
"They must have left early." "She might have forgotten." "He can't have seen us."`,
    examples: ["Someone is knocking. It must be the postman.", "I'm not sure where Ali is. He could be at the shop.", "The door is locked. They can't have gone far."],
    fa: "must = حتماً (تقریباً یقین)؛ might/could = شاید؛ can't = محال است. برای گذشته: + have + اسم مفعول."
  },
  vocab: [
    { w: "clue", fa: "سرنخ", ex: "The footprints were an important clue." },
    { w: "conclusion", fa: "نتیجه‌گیری", ex: "Don't jump to conclusions." },
    { w: "evidence", fa: "شاهد، مدرک", ex: "We need more evidence." },
    { w: "suspect", fa: "مظنون بودن؛ گمان کردن", ex: "I suspect they went outside." },
    { w: "puzzled", fa: "گیج، حیران", ex: "The teacher looked puzzled." },
    { w: "explanation", fa: "توضیح", ex: "There was a simple explanation." }
  ],
  reading: `
When Ms. Karimi opened the door of Classroom 4 at eight o'clock, she stopped in surprise. The room was completely empty. Normally, twenty-five students would be sitting at their desks, talking loudly and opening their books. Today, there was silence.

She looked around carefully, like a detective. The students' bags were not there, so they couldn't have arrived and then left the room for a moment. On the board, someone had written the date in neat handwriting. "That must be Sima's writing," she thought, "she always writes like that." So at least one student had been in the room earlier that morning.

On the teacher's desk, there was a small piece of paper with a drawing of a tree and an arrow. Ms. Karimi was puzzled. Was it a joke? She looked out of the window and noticed that the school garden, which was usually empty in the morning, had chairs in it. "They might be outside," she thought, "but why would they go there without me?"

Then she remembered something: two weeks earlier, she had told the class that her birthday was in December. She checked the calendar. It was the fifth of December — her birthday!

When she walked into the garden, twenty-five students jumped up and shouted "Happy birthday!" They had decorated the big tree with paper flowers and prepared tea and cake. "You must have planned this for days," she laughed. "We started last week," Sima admitted. "You can't have guessed, can you?" Ms. Karimi smiled. "Well, the clue on my desk helped a little."`,
  questions: [
    { section: "Reading", q: "Why was Ms. Karimi surprised?", options: ["The classroom was dirty", "The classroom was empty", "The students were sleeping", "The door was broken"], answer: 1 },
    { q: "Why did she think Sima had been in the room?", options: ["Sima's bag was there", "The handwriting on the board looked like Sima's", "Sima called her", "Sima left her phone"], answer: 1 },
    { q: "What clue was on the desk?", options: ["A letter", "A drawing of a tree and an arrow", "A key", "A cake"], answer: 1 },
    { q: "Why had the students gone to the garden?", options: ["For a sports lesson", "To prepare a birthday surprise", "Because the room was cold", "To clean the garden"], answer: 1 },
    { q: "When did the students start planning?", options: ["That morning", "Last week", "Last year", "Two months ago"], answer: 1 },
    { section: "Grammar", q: "She's wearing a coat and boots. It ___ be cold outside.", options: ["can't", "must", "mustn't", "doesn't"], answer: 1 },
    { q: "I'm not sure where my keys are. They ___ be in the car.", options: ["must", "might", "can't", "are"], answer: 1 },
    { q: "He ___ be the thief — he was with me all evening.", options: ["must", "might", "can't", "could"], answer: 2 },
    { q: "The ground is wet. It ___ rained last night.", options: ["must have", "must", "can't have", "might"], answer: 0 },
    { q: "She didn't answer the phone. She ___ been asleep.", options: ["might have", "can't", "must", "has"], answer: 0 }
  ],
  speaking: "Look around your room. Make guesses about objects or people using must, might and can't (for example: \"This book must belong to my sister\").",
  writing: { prompt: "Write a short mystery story with clues. Use must, might, can't and at least one modal + have for the past.", minWords: 120 }
},
{
  id: "b1-25", track: "english", group: "B1",
  title: "An Interview with a Young Engineer", grammar: {
    title: "Reported speech: say, tell, ask",
    explain: `When we report what someone said, the verb usually moves back one tense:
"I work in solar energy." → She said (that) she worked in solar energy.
"We are building a new system." → She said they were building a new system.
"I will finish next year." → She said she would finish next year.
"I have finished." → She said she had finished.

SAY vs TELL: say something (to someone); tell someone something.
"She said that..." / "She told me that..." (NOT "She said me")

Questions: "Do you like your job?" → He asked if/whether she liked her job.
"Where do you work?" → He asked where she worked. (no question order)`,
    examples: ["He told me that he was tired.", "She said she would call later.", "They asked me what I wanted to study."],
    fa: "نقل قول غیرمستقیم: فعل یک قدم به گذشته می‌رود. tell بعدش شخص می‌آید؛ say نه."
  },
  vocab: [
    { w: "solar panel", fa: "پنل آفتابی (برق خورشیدی)", ex: "The school has solar panels on the roof." },
    { w: "electricity", fa: "برق", ex: "Many villages need reliable electricity." },
    { w: "install", fa: "نصب کردن", ex: "They installed the system in two days." },
    { w: "reliable", fa: "قابل اعتماد، مطمئن", ex: "Solar power is reliable in sunny areas." },
    { w: "challenge", fa: "چالش، مشکل", ex: "The biggest challenge was transport." },
    { w: "maintain", fa: "نگهداری کردن", ex: "Villagers learned to maintain the panels." }
  ],
  reading: `
Last month, a local radio station interviewed Shukria, a 26-year-old electrical engineer who designs small solar power systems for rural schools and clinics. Here is a report of the interview.

The interviewer first asked Shukria why she had chosen engineering. She said that she had always loved taking things apart as a child, and that her father had encouraged her to understand how machines worked. She told the listeners that many people had been surprised when she chose engineering, but that she had never regretted it.

The interviewer then asked what her team was working on. Shukria explained that they were installing solar panels on the roofs of schools in villages that had no reliable electricity. She said that with electricity, students could use computers and lights, and clinics could keep medicines cold.

When the interviewer asked about the biggest challenges, Shukria said that transporting equipment on mountain roads was very difficult, especially in winter. She added that training local people to maintain the systems was just as important as installing them. "A machine that nobody can repair is only a temporary solution," she said.

Finally, the interviewer asked what advice she would give to young people. Shukria told them not to be afraid of mathematics and to practice problem-solving every day. She said she hoped that more girls would become engineers in the future, and that she would be happy to help anyone who wanted to learn.`,
  questions: [
    { section: "Reading", q: "What does Shukria design?", options: ["Bridges", "Small solar power systems for schools and clinics", "Mobile phones", "Cars"], answer: 1 },
    { q: "Why did she choose engineering?", options: ["She wanted a high salary", "She loved taking things apart as a child", "Her school forced her", "She failed other subjects"], answer: 1 },
    { q: "How does electricity help clinics, according to her?", options: ["They can keep medicines cold", "They can close earlier", "They need fewer doctors", "They can play music"], answer: 0 },
    { q: "Why is training local people important?", options: ["It is cheaper than panels", "So the systems can be repaired and maintained", "Because engineers are lazy", "It is required by law"], answer: 1 },
    { q: "What advice did she give young people?", options: ["Avoid mathematics", "Don't be afraid of math and practice problem-solving", "Study only languages", "Leave the country"], answer: 1 },
    { section: "Grammar", q: "\"I am busy.\" → He said he ___ busy.", options: ["is", "was", "has been", "be"], answer: 1 },
    { q: "She ___ me that she would be late.", options: ["said", "told", "say", "asked"], answer: 1 },
    { q: "\"We will win.\" → They said they ___ win.", options: ["will", "would", "won", "are"], answer: 1 },
    { q: "\"Do you speak English?\" → She asked me ___ English.", options: ["do I speak", "if I spoke", "that I speak", "did I speak"], answer: 1 },
    { q: "\"Where does he live?\" → I asked ___.", options: ["where does he live", "where he lived", "where did he live", "where lives he"], answer: 1 }
  ],
  speaking: "Report a conversation you had with a family member yesterday. What did they say, tell you and ask you?",
  writing: { prompt: "Interview a family member about their work or childhood, then write a report of the interview using reported speech (said, told, asked).", minWords: 120 }
},
{
  id: "b1-26", track: "english", group: "B1",
  title: "The Story of Tea", grammar: {
    title: "Articles: a, an, the, no article",
    explain: `A / AN — one thing, mentioned for the first time, or a job: "I drank a cup of tea." "She is an engineer." (an before a vowel SOUND: an hour, a university)

THE — something specific or already mentioned, or there is only one: "The tea was hot." "the sun", "the Silk Road", "the best tea".

NO ARTICLE — general plural or uncountable nouns: "Tea is popular." "People drink tea everywhere."
Also no article with most countries, cities and meals: "in Afghanistan", "after lunch".
But: the United States, the United Kingdom, the Netherlands.`,
    examples: ["I bought a kettle. The kettle is green.", "Green tea is healthy.", "The tea that my grandmother makes is the best."],
    fa: "a/an برای یکی و بار اول؛ the برای چیز مشخص؛ برای حرف کلی دربارهٔ جمع یا غیرقابل شمارش، حرف تعریف نمی‌آید."
  },
  vocab: [
    { w: "leaf (leaves)", fa: "برگ", ex: "Tea is made from the leaves of a plant." },
    { w: "kettle", fa: "چاینک", ex: "Put the kettle on the stove." },
    { w: "hospitality", fa: "مهمان‌نوازی", ex: "Offering tea is a sign of hospitality." },
    { w: "trade", fa: "تجارت", ex: "Tea was an important part of trade." },
    { w: "tradition", fa: "رسم، سنت", ex: "Drinking tea after meals is a tradition." },
    { w: "brew", fa: "دم کردن", ex: "Let the tea brew for a few minutes." }
  ],
  reading: `
In Afghanistan, when a guest arrives, the first thing they usually receive is a cup of tea. Green tea or black tea, often with sugar, cardamom or sweets on the side, is a symbol of hospitality. But where does tea come from, and how did it become so important?

All true tea comes from the leaves of one plant, Camellia sinensis, which grows in warm, wet climates. The plant is native to the region of southern China and its neighbors, and people in China have drunk tea for well over a thousand years. At first, it was used as a medicine; later, it became an everyday drink and an important part of art and culture.

Tea traveled along trade routes. Merchants carried bricks of pressed tea across Central Asia, where it became popular among people who lived far from the plantations. Much later, European traders brought tea to Europe, where it became fashionable, especially in Britain. In the nineteenth century, the British started large tea plantations in India and Sri Lanka, which became some of the biggest tea producers in the world.

Different cultures prepare tea in different ways. In Afghanistan, tea is usually brewed in a kettle and served in small glasses or cups throughout the day. In Britain, many people add milk. In Morocco, green tea is mixed with fresh mint. In Tibet, it is sometimes mixed with butter and salt.

Wherever it is served, tea brings people together. As an Afghan saying suggests, a conversation without tea is like a meal without salt.`,
  questions: [
    { section: "Reading", q: "What does offering tea to a guest show in Afghanistan?", options: ["Wealth", "Hospitality", "Hurry", "Disagreement"], answer: 1 },
    { q: "What plant does true tea come from?", options: ["Mint", "Camellia sinensis", "Cardamom", "Coffee"], answer: 1 },
    { q: "How was tea first used in China?", options: ["As a medicine", "As money", "As a dye", "As fuel"], answer: 0 },
    { q: "How was tea carried across Central Asia?", options: ["In glass bottles", "As bricks of pressed tea", "In ships", "As seeds only"], answer: 1 },
    { q: "How is tea often served in Morocco?", options: ["With milk", "With butter and salt", "With fresh mint", "With lemon only"], answer: 2 },
    { section: "Grammar", q: "She is ___ honest person.", options: ["a", "an", "the", "—"], answer: 1 },
    { q: "I saw a cat. ___ cat was black.", options: ["A", "An", "The", "—"], answer: 2 },
    { q: "___ water is necessary for life.", options: ["A", "An", "The", "— (no article)"], answer: 3 },
    { q: "He lives in ___ United States.", options: ["a", "an", "the", "—"], answer: 2 },
    { q: "This is ___ best tea I have ever had.", options: ["a", "an", "the", "—"], answer: 2 }
  ],
  speaking: "Describe how tea or another drink is prepared and served in your home. Pay attention to a, an and the.",
  writing: { prompt: "Write about a food or drink that is important in your culture: its history, how it is prepared and when people enjoy it. Check every article (a, an, the).", minWords: 120 }
},
{
  id: "b1-27", track: "english", group: "B1",
  title: "Starting a Small Business", grammar: {
    title: "Common phrasal verbs",
    explain: `A PHRASAL VERB = verb + small word (up, out, on, off, down...). The meaning is often different from the separate words.

set up = start (a business)
find out = discover information
look for = try to find
give up = stop trying
come up with = think of (an idea)
run out of = have no more of something
take off = become successful quickly
carry on = continue
work out = solve / calculate
turn down = refuse

Some can be separated: "set up a shop" / "set a shop up" / "set it up" (with a pronoun, put it in the middle).`,
    examples: ["She set up an online shop last year.", "We ran out of money in the first month.", "Don't give up — carry on trying!"],
    fa: "فعل‌های دوکلمه‌ای (phrasal verbs) معنای خاص دارند و باید مثل لغت نو یاد گرفته شوند."
  },
  vocab: [
    { w: "customer", fa: "مشتری", ex: "Happy customers come back." },
    { w: "budget", fa: "بودجه", ex: "Plan a small budget first." },
    { w: "loan", fa: "قرض", ex: "She didn't take a loan." },
    { w: "advertise", fa: "اعلان کردن، تبلیغ کردن", ex: "They advertise on social media." },
    { w: "income", fa: "درآمد", ex: "The shop gives a small income." },
    { w: "risk", fa: "خطر، ریسک", ex: "Every business has some risk." }
  ],
  reading: `
Two years ago, Mursal was looking for a way to earn money from home. She had always been good at embroidery, so she came up with an idea: she would make embroidered scarves and pillow covers and sell them online.

First, she had to find out whether people would actually buy them. She made ten items and showed them to relatives and neighbors. To her surprise, eight were sold in one week. Encouraged, she decided to set up a small online shop using a free social media page.

The beginning was not easy. In the first month, she ran out of thread twice because she hadn't planned her budget carefully. Some customers wanted special colors, and she didn't know how to price her work. At one point, she almost gave up. "I thought maybe business was not for me," she says.

Instead, she worked out a simple system. She wrote down the cost of every material and the hours each item took, and she added a fair profit. She took good photos in daylight and wrote clear descriptions. She also asked happy customers to share her page with their friends.

Slowly, the business took off. Orders started coming from other provinces and even from Afghans living abroad. Mursal now works with three other women from her neighborhood, who also earn an income from their skills. She has turned down a few large orders because she wants to keep the quality high.

"My advice is simple," she says. "Start small, learn from your mistakes, and carry on even when it's difficult."`,
  questions: [
    { section: "Reading", q: "What does Mursal make and sell?", options: ["Bread", "Embroidered scarves and pillow covers", "Jewelry", "Computers"], answer: 1 },
    { q: "How did she test her idea first?", options: ["She took a loan", "She showed ten items to relatives and neighbors", "She opened a big shop", "She asked a bank"], answer: 1 },
    { q: "What problem did she have in the first month?", options: ["No customers at all", "She ran out of thread because of poor budgeting", "Her page was deleted", "She was sick"], answer: 1 },
    { q: "How did she decide her prices?", options: ["She copied other shops", "She calculated material costs, hours and a fair profit", "Customers chose the price", "She guessed"], answer: 1 },
    { q: "Why has she turned down some large orders?", options: ["She is lazy", "She wants to keep the quality high", "She doesn't need money", "The customers were rude"], answer: 1 },
    { section: "Grammar", q: "We need to ___ who broke the window.", options: ["find out", "give up", "turn down", "take off"], answer: 0 },
    { q: "I'm tired, but I won't ___. I'll finish this.", options: ["set up", "give up", "come up", "look for"], answer: 1 },
    { q: "Our car ___ petrol in the middle of the road.", options: ["ran out of", "came up with", "found out", "took off"], answer: 0 },
    { q: "She ___ a great idea for the school project.", options: ["turned down", "came up with", "ran out", "carried on"], answer: 1 },
    { q: "He offered me the job, but I ___ it ___ because the salary was too low.", options: ["turned / down", "set / up", "looked / for", "found / out"], answer: 0 }
  ],
  speaking: "Describe a small business idea you have. How would you set it up, find out what customers want, and keep going when it's difficult? Use phrasal verbs.",
  writing: { prompt: "Write a plan for a small business you could start. Use at least six phrasal verbs from the lesson.", minWords: 120 }
},
{
  id: "b1-28", track: "english", group: "B1",
  title: "Bored or Boring? Feelings and Opinions", grammar: {
    title: "-ed and -ing adjectives; adjectives vs. adverbs",
    explain: `-ED adjectives describe how a PERSON feels: bored, interested, tired, excited, surprised, confused.
-ING adjectives describe the THING (or person) that causes the feeling: boring, interesting, tiring, exciting, surprising, confusing.
"The lesson was boring, so I was bored."

ADJECTIVES describe nouns: "a careful driver", "She is quick."
ADVERBS describe verbs (how?): "He drives carefully." "She runs quickly." (usually adjective + -ly)
Irregular: good → well, fast → fast, hard → hard. "She speaks English well." (NOT good)`,
    examples: ["I was confused because the instructions were confusing.", "He works hard and speaks politely.", "The news was surprising; everyone was surprised."],
    fa: "-ed برای حس آدم؛ -ing برای چیزی که آن حس را می‌آورد. صفت برای اسم، قید (معمولاً ly-) برای فعل."
  },
  vocab: [
    { w: "attitude", fa: "طرز فکر، نگرش", ex: "A positive attitude helps you learn." },
    { w: "curious", fa: "کنجکاو", ex: "Curious people ask many questions." },
    { w: "motivated", fa: "باانگیزه", ex: "She feels motivated in the morning." },
    { w: "frustrating", fa: "آزاردهنده، ناامیدکننده", ex: "Slow internet is frustrating." },
    { w: "routine", fa: "روال روزانه", ex: "A boring routine can be changed." },
    { w: "perspective", fa: "دیدگاه", ex: "Try to see it from a new perspective." }
  ],
  reading: `
Have you ever had a day when everything felt boring? You wake up, do the same tasks, and feel tired and bored by the afternoon. Interestingly, psychologists say that boredom is not always caused by the activity itself, but often by our attitude toward it.

Consider two students, Hamid and Zahra, who have the same history lesson. Hamid sits quietly and waits for the lesson to end. He thinks history is boring, so he is bored, and the time passes very slowly. Zahra, on the other hand, is curious. She asks herself questions: "Why did this happen? What would I have done?" She finds the lesson surprisingly interesting, and she leaves the class feeling excited.

Of course, some tasks really are tiring or repetitive. But even then, small changes can help. Researchers suggest setting a small challenge, such as trying to finish a task more quickly or more carefully than yesterday. Others recommend connecting the task to a bigger goal: "I'm practicing English because I want to study at university."

Boredom can also be useful. When we are bored, our minds sometimes wander, and that is when creative ideas appear. Some inventors and writers say their best ideas came on long, uneventful afternoons.

The next time you feel bored, ask yourself: is the activity really boring, or am I looking at it from a boring perspective? Changing your attitude might turn a frustrating day into an interesting one.`,
  questions: [
    { section: "Reading", q: "According to psychologists, what often causes boredom?", options: ["Only the activity", "Our attitude toward the activity", "The weather", "Too much sleep"], answer: 1 },
    { q: "How is Zahra different from Hamid?", options: ["She sleeps in class", "She is curious and asks herself questions", "She skips the lesson", "She dislikes history"], answer: 1 },
    { q: "Which strategy do researchers suggest?", options: ["Stop doing the task", "Set a small challenge", "Complain to the teacher", "Do it at night"], answer: 1 },
    { q: "How can boredom be useful?", options: ["It helps you sleep", "Creative ideas may appear when the mind wanders", "It makes you stronger", "It saves money"], answer: 1 },
    { q: "What is the main message?", options: ["Avoid all boring tasks", "Changing your attitude can make things more interesting", "History is always boring", "Boredom is dangerous"], answer: 1 },
    { section: "Grammar", q: "The film was very long and ___.", options: ["bored", "boring", "boringly", "bore"], answer: 1 },
    { q: "I was ___ by the news.", options: ["surprising", "surprised", "surprise", "surprisingly"], answer: 1 },
    { q: "Please drive ___. The road is dangerous.", options: ["careful", "carefully", "care", "caring"], answer: 1 },
    { q: "She speaks English very ___.", options: ["good", "well", "goodly", "better"], answer: 1 },
    { q: "These instructions are ___; I don't understand them.", options: ["confused", "confusing", "confuse", "confusedly"], answer: 1 }
  ],
  speaking: "Describe a boring day and an exciting day you have had. Use -ed and -ing adjectives and some adverbs.",
  writing: { prompt: "Write about an activity you find boring and explain how you could make it more interesting. Use at least four -ed/-ing adjectives and four adverbs.", minWords: 120 }
},
{
  id: "b1-29", track: "english", group: "B1",
  title: "At the Job Interview", grammar: {
    title: "Question tags and indirect questions",
    explain: `QUESTION TAGS check information. Positive sentence → negative tag; negative sentence → positive tag:
"You are a student, aren't you?" "She doesn't drive, does she?" "They have finished, haven't they?" "You worked here before, didn't you?"
Special: "I am late, aren't I?"

INDIRECT QUESTIONS are more polite. After the opening phrase, use normal sentence order (no do/does/did):
"Where is the office?" → "Could you tell me where the office is?"
"When does the interview start?" → "Do you know when the interview starts?"
Yes/no questions use if/whether: "Can you tell me if the job is full-time?"`,
    examples: ["You speak English, don't you?", "Could you tell me what the salary is?", "I wonder whether they will call me back."],
    fa: "سؤال دنباله‌دار برای تأیید؛ سؤال غیرمستقیم برای ادب: بعد از Could you tell me… ترتیب جمله‌ی عادی."
  },
  vocab: [
    { w: "applicant", fa: "متقاضی", ex: "Ten applicants came for the job." },
    { w: "experience", fa: "تجربه", ex: "Do you have any work experience?" },
    { w: "strength", fa: "نقطه‌ی قوت", ex: "My biggest strength is organization." },
    { w: "weakness", fa: "نقطه‌ی ضعف", ex: "Talk about a weakness and how you improve it." },
    { w: "responsible", fa: "مسئول، با احساس مسئولیت", ex: "She is responsible and hardworking." },
    { w: "confident", fa: "با اعتماد به نفس", ex: "Speak in a calm, confident way." }
  ],
  reading: `
Nilofar had applied for a job as an assistant at a small NGO office, and she was invited to an interview on Monday morning. She prepared carefully: she read about the organization, practiced answers with her sister, and chose simple, clean clothes.

When she arrived, the receptionist smiled. "You're Nilofar, aren't you? Please take a seat. Mr. Haidari will see you in five minutes." Nilofar took a deep breath and reminded herself to speak slowly and clearly.

The interview began with easy questions. "You studied business administration, didn't you?" Mr. Haidari asked. "Yes, I did," she answered. Then he asked her to describe her experience. Nilofar explained that she had volunteered at a children's library for a year, where she had organized books and kept records.

Next came a harder question: "What is your biggest weakness?" Nilofar had prepared for this. "Sometimes I spend too much time making things perfect," she said, "so I've learned to set time limits for each task."

At the end, Mr. Haidari asked if she had any questions. Nilofar asked politely: "Could you tell me what a typical day in this job looks like? And do you know when you will make a decision?" Mr. Haidari looked pleased. "Good questions," he said. "Most applicants don't ask anything."

Three days later, the phone rang. She had got the job. Her preparation, polite questions and calm attitude had made a strong impression.`,
  questions: [
    { section: "Reading", q: "What job did Nilofar apply for?", options: ["Teacher", "Assistant at an NGO office", "Doctor", "Shopkeeper"], answer: 1 },
    { q: "How did she prepare?", options: ["She didn't prepare", "She researched the organization and practiced answers", "She asked a friend to go instead", "She bought expensive clothes"], answer: 1 },
    { q: "What experience did she describe?", options: ["Working in a bank", "Volunteering at a children's library", "Teaching math", "Running a shop"], answer: 1 },
    { q: "How did she answer the question about her weakness?", options: ["She said she had no weaknesses", "She named a weakness and explained how she improves it", "She refused to answer", "She changed the subject"], answer: 1 },
    { q: "Why was Mr. Haidari pleased at the end?", options: ["She asked good questions", "She arrived early", "She brought a gift", "She spoke very fast"], answer: 0 },
    { section: "Grammar", q: "You are from Kabul, ___?", options: ["are you", "aren't you", "don't you", "isn't it"], answer: 1 },
    { q: "She didn't call, ___?", options: ["didn't she", "did she", "does she", "was she"], answer: 1 },
    { q: "They have finished, ___?", options: ["haven't they", "have they", "didn't they", "don't they"], answer: 0 },
    { q: "Could you tell me where ___?", options: ["is the bank", "the bank is", "does the bank", "is bank"], answer: 1 },
    { q: "Do you know ___ the meeting starts?", options: ["when", "when does", "when do", "when is"], answer: 0 }
  ],
  speaking: "Practice a job interview: introduce yourself, describe one strength and one weakness, and ask two polite indirect questions.",
  writing: { prompt: "Write a dialogue of a job interview for a job you would like. Include at least three question tags and three indirect questions.", minWords: 120 }
},
{
  id: "b1-30", track: "english", group: "B1",
  title: "Water in the City", grammar: {
    title: "Linking words: although, however, despite, because of, so, therefore",
    explain: `CONTRAST:
• although / even though + clause: "Although the city is growing, water is limited."
• however (new sentence, with a comma): "The city is growing. However, water is limited."
• despite / in spite of + noun or -ing: "Despite the drought, the trees survived." "Despite having little water, ..."

REASON: because + clause ("because it didn't rain"); because of + noun ("because of the drought").
RESULT: so + clause ("It didn't rain, so the wells dried up."); therefore (more formal, often after a period or semicolon).`,
    examples: ["Although she was tired, she finished her homework.", "Despite the cold, we went outside.", "The road was closed because of the snow; therefore, we stayed home."],
    fa: "although + جمله؛ despite + اسم یا ing؛ however در جمله‌ی نو. because + جمله؛ because of + اسم."
  },
  vocab: [
    { w: "groundwater", fa: "آب زیرزمینی", ex: "Many wells use groundwater." },
    { w: "well", fa: "چاه", ex: "The family dug a deeper well." },
    { w: "population", fa: "نفوس، جمعیت", ex: "The population of the city has grown." },
    { w: "shortage", fa: "کمبود", ex: "There is a shortage of clean water." },
    { w: "conserve", fa: "صرفه‌جویی کردن، حفظ کردن", ex: "We must conserve water at home." },
    { w: "waste", fa: "اسراف کردن؛ ضایعات", ex: "Don't waste water when washing." }
  ],
  reading: `
Water is essential for life, yet many large cities in dry regions face serious water problems. Kabul is one example. Although the city is surrounded by mountains that receive snow in winter, much of its drinking water comes from groundwater, which is pumped from wells.

Over the past few decades, the city's population has grown very quickly. As a result, more and more wells have been dug, and more water has been pumped from under the ground. However, groundwater refills slowly, mainly from rain, snow and rivers. Reports by researchers and aid organizations have warned that the water level under parts of the city has been falling, so some families have had to dig deeper wells or buy water from tankers.

Despite these problems, there are reasons for hope. Water experts suggest several solutions. Cities can collect rainwater from roofs and store it. Leaking pipes can be repaired, because a lot of water is lost before it reaches homes. Parks and green areas can be designed so that rainwater soaks into the ground instead of running away.

Individuals can help too. Turning off the tap while washing dishes, fixing leaks quickly and reusing water from washing vegetables for plants may seem like small actions. However, when millions of people do them, the savings are large.

Therefore, protecting water is not only the job of governments or engineers. It is a shared responsibility. Even though one family cannot solve the problem alone, every drop that is saved makes a difference.`,
  questions: [
    { section: "Reading", q: "Where does much of Kabul's drinking water come from?", options: ["The sea", "Groundwater pumped from wells", "Bottled water only", "Rain tanks only"], answer: 1 },
    { q: "Why has more water been pumped?", options: ["The population has grown quickly", "It rains more", "Wells are cheaper", "Farmers left the city"], answer: 0 },
    { q: "What have some families had to do?", options: ["Move to the mountains", "Dig deeper wells or buy water from tankers", "Stop using water", "Build rivers"], answer: 1 },
    { q: "Which is a solution mentioned for cities?", options: ["Building more roads", "Repairing leaking pipes", "Cutting trees", "Pumping more groundwater"], answer: 1 },
    { q: "What is the main message of the last paragraph?", options: ["Only the government can help", "Protecting water is a shared responsibility", "The problem cannot be solved", "Engineers waste water"], answer: 1 },
    { section: "Grammar", q: "___ it was raining, we went for a walk.", options: ["Despite", "Although", "However", "Because of"], answer: 1 },
    { q: "___ the rain, we went for a walk.", options: ["Although", "Even though", "Despite", "So"], answer: 2 },
    { q: "The shop was closed ___ the holiday.", options: ["because", "because of", "although", "so"], answer: 1 },
    { q: "It was very cold, ___ we stayed inside.", options: ["so", "because", "although", "despite"], answer: 0 },
    { q: "The plan was good. ___, it was too expensive.", options: ["Because", "However", "Despite", "So that"], answer: 1 }
  ],
  speaking: "Talk about a problem in your city or village and possible solutions. Use although, however, despite, because of and so.",
  writing: { prompt: "Write an opinion paragraph about how families can save water. Use at least five different linking words from the lesson.", minWords: 130 }
}
);

// ===== Batch 5: GED RLA 04–10 and Math 04–10 =====
window.LESSONS.push(
{
  id: "ged-rla-04", track: "ged", group: "RLA",
  title: "RLA 4: Author's Purpose and Point of View",
  intro: "GED questions often ask WHY an author wrote a text and what the author believes. Look for opinion words, examples the author chooses, and the tone.",
  vocab: [
    { w: "purpose", fa: "هدف", ex: "The author's purpose is to persuade." },
    { w: "point of view", fa: "دیدگاه", ex: "The author's point of view is clear." },
    { w: "persuade", fa: "قانع کردن", ex: "Advertisements try to persuade us." },
    { w: "inform", fa: "آگاه کردن", ex: "News articles mainly inform." },
    { w: "bias", fa: "جانبداری، تعصب", ex: "Check the text for bias." }
  ],
  reading: `
THE FOUR MAIN PURPOSES
• To inform — give facts (news reports, textbooks).
• To persuade — convince the reader (opinion articles, ads, speeches).
• To entertain — tell a story (novels, jokes).
• To explain/instruct — show how to do something (manuals, recipes).

FINDING THE POINT OF VIEW
Look for opinion words (should, must, best, unfortunately), the evidence the author chooses, and what the author leaves out.

PRACTICE PASSAGE
Every city should invest in public libraries. Some leaders argue that libraries are outdated because people can find information online. Unfortunately, this argument ignores millions of residents who do not have reliable internet at home. Libraries provide free computers, quiet study spaces, and trained staff who help people search for jobs. A modest investment in libraries pays off in a better-educated, more employable community. City councils must stop treating libraries as a luxury and start treating them as essential infrastructure.`,
  questions: [
    { q: "What is the author's main purpose?", options: ["To entertain", "To persuade readers that cities should invest in libraries", "To explain how to use a library", "To tell the history of libraries"], answer: 1, explain: "The author uses 'should' and 'must' and argues for one side." },
    { q: "Which word shows the author's opinion most clearly?", options: ["residents", "Unfortunately", "computers", "community"], answer: 1, explain: "'Unfortunately' expresses the author's judgment." },
    { q: "How does the author respond to the opposing view?", options: ["Agrees with it completely", "Says it ignores people without reliable internet", "Ignores it", "Says libraries should close"], answer: 1 },
    { q: "Which evidence does the author use?", options: ["Personal stories only", "Services libraries provide, such as free computers and job help", "Statistics about crime", "A famous quote"], answer: 1 },
    { q: "Which phrase shows the author's point of view about libraries?", options: ["outdated", "a luxury", "essential infrastructure", "online"], answer: 2, explain: "The author believes libraries are essential." },
    { q: "Which type of text most likely has the purpose to INFORM?", options: ["A political speech", "A newspaper report about a flood", "A funny short story", "An advertisement"], answer: 1 }
  ],
  writing: { prompt: "Write a short paragraph that PERSUADES your city to build a park. Use one opinion word, one piece of evidence and one response to an opposing view.", promptFa: "", minWords: 80 }
},
{
  id: "ged-rla-05", track: "ged", group: "RLA",
  title: "RLA 5: Comparing Two Texts",
  intro: "The GED often gives two passages on the same topic. You must compare their claims, evidence and tone.",
  vocab: [
    { w: "compare", fa: "مقایسه کردن", ex: "Compare the two passages." },
    { w: "contrast", fa: "تفاوت گذاشتن، مقایسه‌ی تفاوت‌ها", ex: "Contrast their opinions." },
    { w: "claim", fa: "ادعا", ex: "Each passage makes a claim." },
    { w: "tone", fa: "لحن", ex: "The tone of the second text is angry." },
    { w: "similar", fa: "مشابه", ex: "Both authors use similar evidence." }
  ],
  reading: `
PASSAGE A — "Four-Day School Weeks Help Students"
Several rural school districts have moved to a four-day week. Supporters report that attendance improved and that teachers were less likely to quit. Families say the extra day allows time for medical appointments and part-time jobs. A study of one state found that student test scores stayed about the same, while the district saved money on transportation and heating.

PASSAGE B — "Four-Day Weeks Leave Children Behind"
A four-day week may save money, but who pays the price? Working parents must find and pay for childcare on the fifth day. Children from low-income families often depend on school meals, and a missing school day can mean a missing meal. Some research suggests that, over several years, achievement in certain subjects can fall slightly. Schools exist to serve children first, not budgets.

TIP: For each passage ask — What is the claim? What evidence is used? What is the tone? What does one passage mention that the other ignores?`,
  questions: [
    { q: "What is the main claim of Passage A?", options: ["Four-day weeks harm students", "Four-day weeks bring benefits without hurting scores", "Schools should close", "Teachers should work more"], answer: 1 },
    { q: "Which concern appears in Passage B but NOT in Passage A?", options: ["Saving money", "Childcare costs for working parents and missing school meals", "Teacher retention", "Transportation"], answer: 1 },
    { q: "Both passages discuss:", options: ["Sports programs", "The financial side of four-day weeks", "School uniforms", "Homework rules"], answer: 1 },
    { q: "How is the tone of Passage B different from Passage A?", options: ["B is more neutral", "B is more emotional and critical", "B is humorous", "There is no difference"], answer: 1, explain: "B uses a rhetorical question and 'who pays the price?'" },
    { q: "Which statement would the author of Passage B most likely agree with?", options: ["Budgets are more important than children", "School decisions should put children's needs first", "Four-day weeks are always good", "Parents don't need help"], answer: 1 },
    { q: "Which evidence in Passage A is the most specific?", options: ["Families like it", "A state study found scores stayed about the same", "It is popular", "Teachers are happy"], answer: 1 }
  ],
  writing: { prompt: "Write a paragraph comparing the two passages: explain one similarity, one difference, and which argument is better supported.", promptFa: "", minWords: 100 }
},
{
  id: "ged-rla-06", track: "ged", group: "RLA",
  title: "RLA 6: Making Inferences from Evidence",
  intro: "An inference is a logical conclusion based on clues in the text. On the GED, the correct inference is always supported by details in the passage.",
  vocab: [
    { w: "infer", fa: "استنباط کردن", ex: "We can infer that she was nervous." },
    { w: "imply", fa: "تلویحاً گفتن", ex: "The author implies the plan failed." },
    { w: "detail", fa: "جزئیات", ex: "Use details from the text." },
    { w: "conclude", fa: "نتیجه گرفتن", ex: "What can you conclude?" },
    { w: "support", fa: "تأیید کردن، پشتیبانی کردن", ex: "Which detail supports your answer?" }
  ],
  reading: `
HOW TO INFER
1. Read the question carefully.
2. Find details in the text that relate to it.
3. Choose the answer that the details SUPPORT — not one that is just possible or that you know from outside the text.

PRACTICE PASSAGE
Maria checked the clock for the third time in five minutes. Her coffee had gone cold beside the stack of papers she hadn't touched. When the phone finally rang, she grabbed it before the first ring had finished. "Yes, this is Maria," she said, her voice higher than usual. She listened for a long moment, then sat back in her chair and closed her eyes. A slow smile spread across her face. "Thank you," she whispered. "Thank you so much. I'll be there on Monday."

Later that evening, she took the framed university diploma from the closet, where it had been for two years, and hung it on the wall of the living room.`,
  questions: [
    { q: "How was Maria feeling before the phone call?", options: ["Bored", "Anxious and impatient", "Angry", "Sleepy"], answer: 1, explain: "She checked the clock repeatedly and answered immediately." },
    { q: "What can you infer about the phone call?", options: ["It was bad news", "She was offered something she wanted, probably a job", "It was a wrong number", "Her friend was sick"], answer: 1, explain: "She smiled, said thank you, and will 'be there on Monday'." },
    { q: "Which detail BEST supports that she had been waiting for this call?", options: ["Her coffee was cold", "She grabbed the phone before the first ring finished", "She hung a diploma", "She said thank you"], answer: 1 },
    { q: "What does hanging the diploma most likely suggest?", options: ["She is moving house", "She feels proud and that her education finally paid off", "She dislikes the closet", "She wants to sell it"], answer: 1 },
    { q: "Why is \"Maria works in a hospital\" NOT a good inference?", options: ["It is impossible", "The passage gives no details that support it", "Maria hates hospitals", "It is stated directly"], answer: 1 },
    { q: "How long had the diploma been in the closet?", options: ["Two days", "Two weeks", "Two years", "It is not stated"], answer: 2 }
  ],
  writing: { prompt: "Write 5–6 sentences describing a character who is nervous, WITHOUT using the word \"nervous\". Use actions and details so the reader can infer the feeling.", promptFa: "", minWords: 70 }
},
{
  id: "ged-rla-07", track: "ged", group: "RLA",
  title: "RLA 7: Fiction — Character, Conflict and Theme",
  intro: "About a quarter of GED reading passages are fiction. Questions ask about characters, conflict, the setting and the theme (the message).",
  vocab: [
    { w: "character", fa: "شخصیت (داستان)", ex: "The main character is a farmer." },
    { w: "conflict", fa: "کشمکش، مشکل اصلی داستان", ex: "The conflict is between father and son." },
    { w: "setting", fa: "زمان و مکان داستان", ex: "The setting is a small village in winter." },
    { w: "theme", fa: "پیام اصلی", ex: "The theme is the value of honesty." },
    { w: "resolution", fa: "پایان و حل مشکل", ex: "In the resolution, they forgive each other." }
  ],
  reading: `
PRACTICE PASSAGE
The old man had repaired shoes in the same small shop for forty years. Every morning he unlocked the heavy wooden door, swept the floor, and arranged his tools in a perfect line. When the new shopping center opened across the street, with its bright lights and cheap shoes that nobody repaired, his customers began to disappear.

His grandson, Omid, visited one afternoon. "Grandfather, people don't fix shoes anymore. They just buy new ones," he said. "You should close the shop and rest."

The old man said nothing. He picked up a worn leather boot, studied it, and began to stitch the sole. Weeks later, Omid returned with a broken pair of expensive sneakers he had bought at the new center. "Nobody there can fix them," he admitted, embarrassed. "They said I should throw them away."

The old man smiled and held out his hand. By evening the sneakers looked almost new. Omid watched him work in silence. The next Saturday, Omid arrived early, swept the floor, and asked his grandfather to teach him how to hold the needle.

KEY TERMS: The CONFLICT is the main problem. The THEME is the lesson about life — it is usually not stated directly; you infer it from what changes.`,
  questions: [
    { q: "What is the main conflict in the story?", options: ["Omid and his grandfather fight about money", "The old shop is threatened by the new shopping center", "The shop catches fire", "Omid loses his shoes"], answer: 1 },
    { q: "How does Omid change during the story?", options: ["He becomes angry", "He goes from doubting the shop to wanting to learn the craft", "He moves away", "He buys a new shop"], answer: 1 },
    { q: "Why doesn't the old man answer Omid's suggestion?", options: ["He didn't hear", "He shows his answer through his work instead of words", "He is angry", "He agrees silently"], answer: 1 },
    { q: "What is the best statement of the theme?", options: ["Shopping centers are bad", "Old skills and careful work still have value", "Young people are lazy", "Shoes are expensive"], answer: 1 },
    { q: "What is the setting?", options: ["A school", "A small shoe-repair shop across from a new shopping center", "A farm", "A hospital"], answer: 1 },
    { q: "What does Omid's arriving early on Saturday suggest?", options: ["He wants money", "He has come to respect and continue his grandfather's work", "He is bored", "He wants to close the shop"], answer: 1 }
  ],
  writing: { prompt: "Write a paragraph explaining the theme of the story and how the character Omid helps show it. Use two details from the text.", promptFa: "", minWords: 90 }
},
{
  id: "ged-rla-08", track: "ged", group: "RLA",
  title: "RLA 8: Word Meaning in Context and Tone",
  intro: "The GED asks what a word or phrase means in a specific sentence, and how word choice creates tone. Use the words around it (context clues).",
  vocab: [
    { w: "context", fa: "زمینه، متن اطراف", ex: "Use the context to guess the word." },
    { w: "connotation", fa: "معنای ضمنی (احساس کلمه)", ex: "\"Cheap\" has a negative connotation." },
    { w: "figurative", fa: "مجازی", ex: "\"A sea of people\" is figurative language." },
    { w: "literal", fa: "حقیقی، تحت‌اللفظی", ex: "The literal meaning is different." },
    { w: "tone", fa: "لحن", ex: "The tone is hopeful." }
  ],
  reading: `
CONTEXT CLUES
• Definition: "Arid, or very dry, land covers much of the region."
• Example: "Perennial plants, such as roses and tulips, return every year."
• Contrast: "Unlike her gregarious brother, she was shy." → gregarious = sociable.

CONNOTATION: words with similar meanings can feel different.
thrifty (positive) vs. cheap (negative); confident (positive) vs. arrogant (negative); curious vs. nosy.

FIGURATIVE LANGUAGE: "The classroom was a zoo" = very noisy and chaotic (not real animals).

PRACTICE SENTENCES
1. "The committee's decision was arbitrary; they offered no reasons and seemed to choose at random."
2. "After the long drought, the first rain was a gift that the whole valley celebrated."
3. "The manager's terse reply — just two words — made it clear he did not want to talk."
4. "Instead of hoarding the supplies, the volunteers distributed them to every family."`,
  questions: [
    { q: "In sentence 1, \"arbitrary\" most nearly means:", options: ["careful", "based on chance, without reasons", "popular", "expensive"], answer: 1, explain: "Context: 'no reasons', 'at random'." },
    { q: "In sentence 3, \"terse\" most nearly means:", options: ["very short and unfriendly", "loud", "polite", "long"], answer: 0, explain: "Context: 'just two words'." },
    { q: "In sentence 4, \"hoarding\" means:", options: ["sharing", "keeping a lot for yourself", "selling", "losing"], answer: 1, explain: "Contrast with 'distributed them'." },
    { q: "In sentence 2, the tone is best described as:", options: ["angry", "joyful and grateful", "bored", "fearful"], answer: 1 },
    { q: "Which word has the most NEGATIVE connotation?", options: ["thrifty", "economical", "careful with money", "stingy"], answer: 3 },
    { q: "\"Her words were a knife\" is an example of:", options: ["literal language", "figurative language", "a definition", "a question"], answer: 1 }
  ],
  writing: { prompt: "Write four sentences, each using a new word from this lesson with a context clue (definition, example or contrast) that helps a reader guess its meaning.", promptFa: "", minWords: 60 }
},
{
  id: "ged-rla-09", track: "ged", group: "RLA",
  title: "RLA 9: Planning and Writing the Extended Response",
  intro: "On the GED you have 45 minutes to read two texts and write an argument analysis. A clear structure earns points even if your English is not perfect.",
  vocab: [
    { w: "thesis", fa: "ادعای اصلی مقاله", ex: "State your thesis in the introduction." },
    { w: "outline", fa: "طرح کلی", ex: "Make a quick outline before writing." },
    { w: "body paragraph", fa: "پاراگراف بدنه", ex: "Each body paragraph has one main idea." },
    { w: "cite", fa: "نقل کردن (از متن)", ex: "Cite evidence from both passages." },
    { w: "proofread", fa: "بازخوانی و اصلاح", ex: "Leave five minutes to proofread." }
  ],
  reading: `
TIME PLAN (45 minutes)
• 10 min — read both passages, underline claims and evidence.
• 5 min — outline.
• 25 min — write.
• 5 min — proofread.

FIVE-PARAGRAPH TEMPLATE
1. INTRODUCTION: Name the topic and both positions. Thesis: "Passage A presents the stronger argument because it uses specific data and expert sources, while Passage B relies mainly on emotional appeals."
2. BODY 1: First reason (e.g., quality of evidence). Quote or describe evidence from Passage A.
3. BODY 2: Second reason (e.g., credibility of sources / logic).
4. BODY 3: Weakness of the other passage (e.g., anecdotes, exaggeration, unsupported claims).
5. CONCLUSION: Restate the thesis in new words and summarize the reasons.

USEFUL PHRASES
"The author supports this claim by..." "This evidence is convincing because..." "In contrast, Passage B..." "Although Passage B raises a valid concern, it..."

IMPORTANT: The GED does not ask which side YOU agree with. It asks which argument is BETTER SUPPORTED.`,
  questions: [
    { q: "How long is the GED Extended Response task?", options: ["15 minutes", "30 minutes", "45 minutes", "90 minutes"], answer: 2 },
    { q: "What does the GED Extended Response mainly ask you to evaluate?", options: ["Which side you personally agree with", "Which argument is better supported", "Grammar mistakes in the passages", "The authors' biographies"], answer: 1 },
    { q: "Where should your thesis appear?", options: ["In the conclusion only", "In the introduction", "In the title", "It is not needed"], answer: 1 },
    { q: "What is the best use of the last 5 minutes?", options: ["Start a new essay", "Proofread for errors", "Read the passages again", "Count words"], answer: 1 },
    { q: "Which is a strong thesis?", options: ["Both passages are interesting.", "Passage A is stronger because it uses specific data and expert sources.", "I like Passage B.", "This essay is about two passages."], answer: 1 },
    { q: "Which phrase is good for introducing evidence?", options: ["I think maybe...", "The author supports this claim by...", "Whatever...", "In my life..."], answer: 1 }
  ],
  writing: { prompt: "Use the template to write a full Extended Response about the four-day school week passages from RLA lesson 5. Which passage is better supported? (4–5 paragraphs)", promptFa: "", minWords: 280 }
},
{
  id: "ged-rla-10", track: "ged", group: "RLA",
  title: "RLA 10: Practice Test (Mixed Skills)",
  intro: "This practice test mixes everything from RLA lessons 1–9. Try to finish in 25 minutes without looking back at the lessons.",
  reading: `
PASSAGE
(1) Community gardens are appearing in vacant lots across many cities. (2) In these shared spaces, neighbors grow vegetables, herbs, and flowers together. (3) Supporters say the gardens provides fresh food in neighborhoods where grocery stores are scarce. (4) They also point to research suggesting that green spaces can reduce stress and strengthen relationships among neighbors.

(5) Critics, however, worry about the cost of water and the risk of soil contamination on former industrial land. (6) Some property owners would rather sell the lots to developers, who can build housing that the city badly needs.

(7) The debate reflects a larger question: what do cities value most? (8) A garden cannot solve every problem. (9) Yet for many residents, the sight of tomatoes growing where trash once piled up is a powerful sign that change is possible.`,
  questions: [
    { q: "Which sentence contains a subject–verb agreement error?", options: ["Sentence 2", "Sentence 3", "Sentence 4", "Sentence 6"], answer: 1, explain: "'the gardens provides' should be 'the gardens provide'." },
    { q: "What is the main idea of the passage?", options: ["Gardens are dangerous", "Community gardens offer benefits but also raise concerns", "Cities should build only housing", "Tomatoes are easy to grow"], answer: 1 },
    { q: "In sentence 3, \"scarce\" most nearly means:", options: ["expensive", "hard to find, rare", "very large", "dirty"], answer: 1 },
    { q: "What is the author's purpose in paragraph 2?", options: ["To present the critics' concerns", "To entertain", "To give gardening instructions", "To praise developers"], answer: 0 },
    { q: "Which word in sentence 5 signals contrast?", options: ["Critics", "however", "worry", "cost"], answer: 1 },
    { q: "What can you infer about the author's attitude in the last paragraph?", options: ["Strongly against gardens", "Balanced but somewhat hopeful about gardens", "Completely neutral with no opinion", "Angry at residents"], answer: 1 },
    { q: "Which detail supports the claim that gardens help neighbors' relationships?", options: ["Cost of water", "Research suggesting green spaces strengthen relationships", "Developers can build housing", "Soil contamination"], answer: 1 },
    { q: "\"The sight of tomatoes growing where trash once piled up\" is an example of:", options: ["a statistic", "an image that creates a hopeful tone", "a definition", "a counterargument"], answer: 1 }
  ],
  writing: { prompt: "Write one paragraph: Should your city turn empty land into community gardens or housing? Use evidence from the passage and respond to the other side.", promptFa: "", minWords: 120 }
},

// ---------- GED MATH 04–10 ----------
{
  id: "ged-math-04", track: "ged", group: "Math",
  title: "Math 4: Ratios, Rates and Proportions",
  intro: "Ratios and proportions appear in many GED word problems: recipes, maps, speed and prices.",
  vocab: [
    { w: "ratio", fa: "نسبت", ex: "The ratio of boys to girls is 2:3." },
    { w: "rate", fa: "میزان (مثل سرعت یا قیمت در واحد)", ex: "The rate is 60 km per hour." },
    { w: "proportion", fa: "تناسب", ex: "Solve the proportion to find x." },
    { w: "unit price", fa: "قیمت فی واحد", ex: "Compare unit prices to save money." },
    { w: "scale", fa: "مقیاس", ex: "The map scale is 1 cm : 10 km." }
  ],
  reading: `
RATIO: compares two quantities. 3 boys to 5 girls = 3:5 = 3/5.
Parts of a total: if the ratio is 3:5, the total has 3 + 5 = 8 parts.

RATE: a ratio with different units. Speed = distance ÷ time. Unit price = price ÷ quantity.

PROPORTION: two equal ratios. Solve by cross-multiplying.
x/4 = 6/8 → 8x = 24 → x = 3.

EXAMPLE 1: A class has boys and girls in the ratio 2:3. There are 30 students. How many girls?
Total parts = 5. One part = 30 ÷ 5 = 6. Girls = 3 × 6 = 18.

EXAMPLE 2: 3 kg of rice cost 240 afghanis. How much do 5 kg cost?
240 ÷ 3 = 80 per kg → 5 × 80 = 400 afghanis.

EXAMPLE 3: Map scale 1 cm : 25 km. Two cities are 4 cm apart → 100 km.`,
  questions: [
    { q: "The ratio of boys to girls is 3:5. There are 40 students. How many are girls?", options: ["15", "24", "25", "30"], answer: 2, explain: "8 parts; 40 ÷ 8 = 5; girls = 5 × 5 = 25." },
    { q: "A recipe uses 2 cups of rice for 4 people. How many cups for 10 people?", options: ["4", "5", "6", "8"], answer: 1, explain: "0.5 cup per person × 10 = 5." },
    { q: "A car travels 180 km in 3 hours. What is its speed?", options: ["50 km/h", "60 km/h", "90 km/h", "540 km/h"], answer: 1 },
    { q: "Which is the better deal? A: 3 kg for $12. B: 5 kg for $18.", options: ["A ($4/kg)", "B ($3.60/kg)", "They are equal", "Not enough information"], answer: 1 },
    { q: "A map scale is 1 cm : 20 km. Two towns are 7.5 cm apart. Real distance?", options: ["27.5 km", "75 km", "150 km", "200 km"], answer: 2 },
    { q: "Solve: x/8 = 15/24", options: ["x = 3", "x = 5", "x = 6", "x = 45"], answer: 1, explain: "24x = 120 → x = 5." }
  ],
  writing: { prompt: "Write and solve a real-life proportion problem (for example, cooking for more people or comparing prices at the bazaar). Show each step.", promptFa: "", minWords: 40 }
},
{
  id: "ged-math-05", track: "ged", group: "Math",
  title: "Math 5: Mean, Median, Mode and Range",
  intro: "GED Math includes data questions. You must find and interpret mean, median, mode and range.",
  vocab: [
    { w: "mean (average)", fa: "اوسط، میانگین", ex: "The mean of 2, 4 and 6 is 4." },
    { w: "median", fa: "میانه", ex: "The median is the middle number." },
    { w: "mode", fa: "مُد (پرتکرارترین)", ex: "The mode is the most common value." },
    { w: "range", fa: "دامنه (فرق بزرگ‌ترین و کوچک‌ترین)", ex: "The range is 10 − 2 = 8." },
    { w: "data", fa: "داده‌ها", ex: "Organize the data in order." }
  ],
  reading: `
DEFINITIONS
• Mean = sum of values ÷ number of values.
• Median = the middle value when the data is in order. If there are two middle values, take their mean.
• Mode = the value that appears most often (there can be more than one, or none).
• Range = largest − smallest.

EXAMPLE: 4, 7, 7, 9, 13
Mean = (4 + 7 + 7 + 9 + 13) ÷ 5 = 40 ÷ 5 = 8
Median = 7 (middle of 5 values)
Mode = 7
Range = 13 − 4 = 9

EVEN NUMBER OF VALUES: 3, 5, 8, 10 → median = (5 + 8) ÷ 2 = 6.5

FINDING A MISSING VALUE: Your test scores are 80, 85 and 90. What do you need on the 4th test to have a mean of 85?
Total needed = 85 × 4 = 340. Current total = 255. Needed = 340 − 255 = 85.

OUTLIERS: one very large or very small value changes the mean much more than the median.`,
  questions: [
    { q: "Find the mean of 80, 90, 70 and 100.", options: ["80", "85", "90", "340"], answer: 1 },
    { q: "Find the median of 12, 3, 9, 15, 6.", options: ["6", "9", "12", "45"], answer: 1, explain: "In order: 3, 6, 9, 12, 15 → middle is 9." },
    { q: "Find the median of 3, 5, 8, 10.", options: ["5", "6.5", "8", "6"], answer: 1 },
    { q: "What is the mode of 2, 4, 4, 6, 6, 6, 9?", options: ["4", "6", "9", "5.3"], answer: 1 },
    { q: "Daily temperatures: 18, 22, 15, 25, 20. What is the range?", options: ["7", "10", "20", "25"], answer: 1 },
    { q: "Scores: 70, 75, 80. What score is needed on a 4th test for a mean of 80?", options: ["80", "85", "90", "95"], answer: 3, explain: "80 × 4 = 320; 320 − 225 = 95." }
  ],
  writing: { prompt: "Write down how many minutes you studied each day for the last 5 days. Calculate the mean, median, mode and range, and explain what they show.", promptFa: "", minWords: 40 }
},
{
  id: "ged-math-06", track: "ged", group: "Math",
  title: "Math 6: Probability",
  intro: "Probability measures how likely an event is, from 0 (impossible) to 1 (certain).",
  vocab: [
    { w: "probability", fa: "احتمال", ex: "The probability of rain is 30%." },
    { w: "outcome", fa: "نتیجه‌ی ممکن", ex: "A die has six outcomes." },
    { w: "event", fa: "رویداد", ex: "Rolling an even number is an event." },
    { w: "independent", fa: "مستقل", ex: "Two coin flips are independent." },
    { w: "likely", fa: "محتمل", ex: "It is likely to rain today." }
  ],
  reading: `
BASIC FORMULA
P(event) = number of favorable outcomes ÷ total number of outcomes

EXAMPLE 1: A bag has 3 red, 5 blue and 2 green marbles (10 total).
P(blue) = 5/10 = 1/2. P(not red) = 7/10.

EXAMPLE 2: A fair die has 6 sides. P(even) = 3/6 = 1/2. P(5) = 1/6.

INDEPENDENT EVENTS (one doesn't affect the other): multiply.
Two coins: P(heads and heads) = 1/2 × 1/2 = 1/4.

WITH REPLACEMENT vs. WITHOUT:
If you put the marble back, the probabilities stay the same. If you don't, the total changes.

PERCENT: probability can also be written as a percent: 1/4 = 25%.`,
  questions: [
    { q: "A bag has 3 red, 5 blue and 2 green marbles. P(blue)?", options: ["1/5", "1/2", "3/10", "5/3"], answer: 1 },
    { q: "Same bag: P(not red)?", options: ["3/10", "7/10", "1/2", "2/5"], answer: 1 },
    { q: "You roll a fair die. P(even number)?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2 },
    { q: "You flip two coins. P(both heads)?", options: ["1/2", "1/3", "1/4", "1"], answer: 2 },
    { q: "A spinner has 4 equal parts numbered 1–4. P(NOT landing on 1)?", options: ["1/4", "1/2", "3/4", "1"], answer: 2 },
    { q: "A bag has 4 blue and 4 red marbles. You pick one, put it back, then pick again. P(blue both times)?", options: ["1/2", "1/4", "1/8", "1/16"], answer: 1, explain: "1/2 × 1/2 = 1/4 (with replacement)." }
  ],
  writing: { prompt: "Describe a game with dice or cards. Write two probability questions about it and solve them.", promptFa: "", minWords: 40 }
},
{
  id: "ged-math-07", track: "ged", group: "Math",
  title: "Math 7: Exponents, Square Roots and Scientific Notation",
  intro: "GED Math uses exponents, roots and scientific notation, especially in science-type problems.",
  vocab: [
    { w: "exponent", fa: "توان", ex: "In 2³, the exponent is 3." },
    { w: "square root", fa: "جذر", ex: "The square root of 49 is 7." },
    { w: "base", fa: "پایه", ex: "In 5², the base is 5." },
    { w: "scientific notation", fa: "نماد علمی", ex: "3,000 = 3 × 10³." },
    { w: "negative", fa: "منفی", ex: "(−2)² is positive." }
  ],
  reading: `
EXPONENTS: aⁿ means a multiplied by itself n times. 2⁵ = 2×2×2×2×2 = 32.
Rules:
• aᵐ × aⁿ = aᵐ⁺ⁿ → 3² × 3³ = 3⁵ = 243
• aᵐ ÷ aⁿ = aᵐ⁻ⁿ → 5⁶ ÷ 5⁴ = 5² = 25
• a⁰ = 1 → 7⁰ = 1
• Negative base: (−2)² = 4, (−2)³ = −8

SQUARE ROOTS: √81 = 9 because 9² = 81. √(16) = 4. √50 is between 7 and 8.

SCIENTIFIC NOTATION: a number between 1 and 10 × a power of 10.
• 4,500 = 4.5 × 10³ (move the decimal 3 places left)
• 0.00072 = 7.2 × 10⁻⁴ (move 4 places right → negative exponent)
• 6 × 10² = 600`,
  questions: [
    { q: "2⁵ = ?", options: ["10", "25", "32", "64"], answer: 2 },
    { q: "3² × 3³ = ?", options: ["3⁶", "3⁵ = 243", "9⁵", "15"], answer: 1 },
    { q: "√81 = ?", options: ["8", "9", "40.5", "18"], answer: 1 },
    { q: "Write 4,500 in scientific notation.", options: ["45 × 10²", "4.5 × 10³", "4.5 × 10⁴", "0.45 × 10⁴"], answer: 1 },
    { q: "Write 0.00072 in scientific notation.", options: ["7.2 × 10⁴", "7.2 × 10⁻⁴", "72 × 10⁻⁵", "0.72 × 10⁻³"], answer: 1 },
    { q: "(−2)³ = ?", options: ["8", "−8", "−6", "6"], answer: 1 }
  ],
  writing: { prompt: "Explain in your own words, with one example each, how to multiply powers with the same base and how to write a large number in scientific notation.", promptFa: "", minWords: 40 }
},
{
  id: "ged-math-08", track: "ged", group: "Math",
  title: "Math 8: Slope and Linear Equations (y = mx + b)",
  intro: "Graphs and linear equations are a big part of GED Math. y = mx + b: m is the slope, b is the y-intercept.",
  vocab: [
    { w: "slope", fa: "شیب", ex: "The slope shows how steep the line is." },
    { w: "intercept", fa: "عرض از مبدأ (نقطه‌ی برخورد)", ex: "The y-intercept is where the line crosses the y-axis." },
    { w: "coordinate", fa: "مختصات", ex: "The point (2, 5) has two coordinates." },
    { w: "graph", fa: "گراف، نمودار", ex: "Draw the line on the graph." },
    { w: "parallel", fa: "موازی", ex: "Parallel lines have the same slope." }
  ],
  reading: `
SLOPE between two points (x₁, y₁) and (x₂, y₂):
m = (y₂ − y₁) ÷ (x₂ − x₁) = rise ÷ run

EXAMPLE: (1, 2) and (3, 8) → m = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.

SLOPE-INTERCEPT FORM: y = mx + b
• m = slope, b = y-intercept (the value of y when x = 0).
• y = 2x + 3: slope 2, crosses the y-axis at 3. When x = 4, y = 2(4) + 3 = 11.

REAL-LIFE LINES: A taxi charges $4 to start plus $1.50 per km: y = 1.5x + 4.
For 10 km: y = 1.5(10) + 4 = $19.

FACTS
• Positive slope: line goes up. Negative slope: line goes down.
• Parallel lines have the same slope.
• Horizontal line: slope 0.`,
  questions: [
    { q: "What is the slope between (1, 2) and (3, 8)?", options: ["2", "3", "6", "1/3"], answer: 1 },
    { q: "For y = 2x + 3, what is y when x = 4?", options: ["9", "10", "11", "14"], answer: 2 },
    { q: "What is the y-intercept of y = −3x + 7?", options: ["−3", "3", "7", "−7"], answer: 2 },
    { q: "Which equation has slope 2 and passes through (0, 1)?", options: ["y = x + 2", "y = 2x + 1", "y = 2x − 1", "y = 1x + 2"], answer: 1 },
    { q: "A taxi costs y = 1.5x + 4 dollars for x km. What is the cost of 10 km?", options: ["$15", "$19", "$40", "$5.50"], answer: 1 },
    { q: "Which line is parallel to y = 4x − 2?", options: ["y = −4x + 1", "y = 4x + 5", "y = 2x − 2", "y = x/4"], answer: 1 }
  ],
  writing: { prompt: "A phone plan costs $5 per month plus $2 per GB. Write the equation (y = mx + b), explain what m and b mean, and find the cost for 6 GB.", promptFa: "", minWords: 40 }
},
{
  id: "ged-math-09", track: "ged", group: "Math",
  title: "Math 9: Inequalities and Simple Quadratics",
  intro: "The GED includes inequalities (>, <, ≥, ≤) and basic quadratic equations.",
  vocab: [
    { w: "inequality", fa: "نامساوی", ex: "x > 4 is an inequality." },
    { w: "solution", fa: "جواب، حل", ex: "Find the solution of the equation." },
    { w: "quadratic", fa: "درجه‌ی دوم", ex: "x² − 9 = 0 is a quadratic equation." },
    { w: "factor", fa: "تجزیه کردن (به عوامل)", ex: "Factor x² − 5x + 6." },
    { w: "expand", fa: "باز کردن (ضرب پرانتزها)", ex: "Expand (x + 2)(x + 3)." }
  ],
  reading: `
INEQUALITIES: solve like equations, BUT if you multiply or divide by a NEGATIVE number, flip the sign.
2x + 3 > 11 → 2x > 8 → x > 4
−3x ≤ 12 → x ≥ −4 (divided by −3, sign flips)

QUADRATICS
• x² = 49 → x = 7 or x = −7
• Factoring: x² − 5x + 6 = 0 → find two numbers that multiply to 6 and add to −5: −2 and −3.
(x − 2)(x − 3) = 0 → x = 2 or x = 3
• Expanding (FOIL): (x + 3)(x − 2) = x² − 2x + 3x − 6 = x² + x − 6

WORD PROBLEM: A square has an area of 64 m². Side = √64 = 8 m.
The GED formula sheet also gives the quadratic formula for harder equations.`,
  questions: [
    { q: "Solve: 2x + 3 > 11", options: ["x > 4", "x < 4", "x > 7", "x > 8"], answer: 0 },
    { q: "Solve: −3x ≤ 12", options: ["x ≤ −4", "x ≥ −4", "x ≥ 4", "x ≤ 4"], answer: 1, explain: "Dividing by −3 flips the sign." },
    { q: "Solve: x² = 49", options: ["x = 7 only", "x = 7 or x = −7", "x = 24.5", "x = 49"], answer: 1 },
    { q: "Solve: x² − 5x + 6 = 0", options: ["x = 2 or 3", "x = −2 or −3", "x = 1 or 6", "x = 5 or 6"], answer: 0 },
    { q: "Expand: (x + 3)(x − 2)", options: ["x² − 6", "x² + x − 6", "x² + 5x − 6", "x² − x + 6"], answer: 1 },
    { q: "You need at least 70 points to pass. You have 52. Which inequality shows the points (p) you still need?", options: ["p < 18", "p ≥ 18", "p > 70", "p ≤ 18"], answer: 1 }
  ],
  writing: { prompt: "Write a real-life situation that uses \"at least\" or \"at most\" (for example, saving money). Write it as an inequality and solve it.", promptFa: "", minWords: 40 }
},
{
  id: "ged-math-10", track: "ged", group: "Math",
  title: "Math 10: Practice Test (Mixed)",
  intro: "This practice test mixes topics from Math lessons 1–9. Try to finish in 20 minutes. You may use a calculator.",
  reading: `
REMINDERS
• Percent of a number: change percent to decimal and multiply.
• Solve equations with inverse operations.
• Mean = sum ÷ count.
• Area of rectangle = length × width.
• Slope = rise ÷ run.
• Probability = favorable ÷ total.
• Read each question twice and check units.`,
  questions: [
    { q: "What is 20% of 350?", options: ["35", "70", "175", "700"], answer: 1 },
    { q: "Solve: 5x − 7 = 18", options: ["x = 2.2", "x = 5", "x = 25", "x = 11"], answer: 1 },
    { q: "What is the mean of 12, 15 and 18?", options: ["14", "15", "16", "45"], answer: 1 },
    { q: "A rectangle is 9 m by 4 m. What is its area?", options: ["13 m²", "26 m²", "36 m²", "36 m"], answer: 2 },
    { q: "What is the slope between (2, 3) and (6, 11)?", options: ["2", "4", "8", "1/2"], answer: 0 },
    { q: "What is the probability of rolling a 5 on a fair die?", options: ["1/5", "1/6", "5/6", "1/2"], answer: 1 },
    { q: "3⁴ = ?", options: ["12", "27", "64", "81"], answer: 3 },
    { q: "A shirt costs $45 plus 10% tax. What is the total?", options: ["$45.10", "$49.50", "$50", "$55"], answer: 1 }
  ],
  writing: { prompt: "Choose the two questions that were hardest for you. Explain in English how you solved them (or where you made a mistake).", promptFa: "", minWords: 40 }
}
);

// ===== Batch 6: GED Science 04–10 and Social Studies 04–10 =====
window.LESSONS.push(
{
  id: "ged-sci-04", track: "ged", group: "Science",
  title: "Science 4: Matter — Atoms, Elements and States",
  intro: "Physical science is about 40% of the GED Science test. Start with the basics of matter.",
  vocab: [
    { w: "atom", fa: "اتم", ex: "Everything is made of atoms." },
    { w: "element", fa: "عنصر", ex: "Oxygen is an element." },
    { w: "compound", fa: "مرکب", ex: "Water is a compound of hydrogen and oxygen." },
    { w: "physical change", fa: "تغییر فیزیکی", ex: "Melting ice is a physical change." },
    { w: "chemical change", fa: "تغییر کیمیاوی", ex: "Burning wood is a chemical change." }
  ],
  reading: `
ATOMS: the smallest unit of an element. An atom has a nucleus (protons +, neutrons 0) and electrons (−) around it.
ELEMENTS: pure substances made of one kind of atom (oxygen O, iron Fe, carbon C). They are listed in the periodic table.
COMPOUNDS: two or more elements chemically joined: water H₂O, carbon dioxide CO₂, table salt NaCl.
MIXTURES: substances mixed but not chemically joined (salt water, air, salad); they can be separated physically.

STATES OF MATTER
• Solid: fixed shape and volume (particles vibrate in place).
• Liquid: fixed volume, takes the shape of its container.
• Gas: no fixed shape or volume; particles move fast and spread out.
Adding heat: solid → liquid (melting) → gas (boiling/evaporation). Removing heat: gas → liquid (condensation) → solid (freezing).

PHYSICAL vs CHEMICAL CHANGE
Physical: the substance stays the same (melting, cutting, dissolving sugar).
Chemical: a NEW substance forms (burning, rusting, cooking an egg). Signs: gas bubbles, color change, light/heat, new smell.`,
  questions: [
    { q: "Which particle has a negative charge?", options: ["Proton", "Neutron", "Electron", "Nucleus"], answer: 2 },
    { q: "Water (H₂O) is a:", options: ["element", "compound", "mixture", "single atom"], answer: 1 },
    { q: "Which is a mixture?", options: ["Oxygen", "Salt water", "Iron", "Carbon dioxide"], answer: 1 },
    { q: "Which state of matter has a fixed volume but takes the shape of its container?", options: ["Solid", "Liquid", "Gas", "Plasma only"], answer: 1 },
    { q: "Water vapor forming drops on a cold glass is called:", options: ["melting", "freezing", "condensation", "evaporation"], answer: 2 },
    { q: "Which is a chemical change?", options: ["Ice melting", "Paper being cut", "Iron rusting", "Sugar dissolving in tea"], answer: 2 }
  ],
  writing: { prompt: "Describe three changes you can see in your kitchen. For each, explain if it is a physical or a chemical change and why.", promptFa: "", minWords: 60 }
},
{
  id: "ged-sci-05", track: "ged", group: "Science",
  title: "Science 5: Chemical Reactions, Acids and Bases",
  intro: "GED Science asks you to read chemical equations, understand conservation of mass and use the pH scale.",
  vocab: [
    { w: "reactant", fa: "ماده‌ی واکنش‌دهنده", ex: "Hydrogen and oxygen are the reactants." },
    { w: "product", fa: "محصول (واکنش)", ex: "Water is the product." },
    { w: "conservation of mass", fa: "قانون بقای جرم", ex: "Mass is neither created nor destroyed." },
    { w: "acid", fa: "اسید (تیزاب)", ex: "Lemon juice is an acid." },
    { w: "base", fa: "باز (قلیا)", ex: "Soap is a base." }
  ],
  reading: `
CHEMICAL EQUATIONS
Reactants → Products. Example: 2H₂ + O₂ → 2H₂O (hydrogen + oxygen → water)

CONSERVATION OF MASS: atoms are rearranged, not created or destroyed. The total mass of the reactants equals the total mass of the products.
If 10 g of reactants react completely, 10 g of products form.

BALANCED EQUATIONS: the same number of each type of atom on both sides.
2H₂ + O₂ → 2H₂O: left 4 H, 2 O; right 4 H, 2 O ✓.

ENDOTHERMIC vs EXOTHERMIC
• Exothermic reactions release heat (burning fuel).
• Endothermic reactions absorb heat (an instant cold pack).

pH SCALE (0–14)
• Below 7 = acid (lemon juice ≈ 2, vinegar ≈ 3).
• 7 = neutral (pure water).
• Above 7 = base (baking soda ≈ 9, soap ≈ 10).
Acids and bases can neutralize each other.`,
  questions: [
    { q: "In 2H₂ + O₂ → 2H₂O, what are the reactants?", options: ["H₂O", "H₂ and O₂", "Only O₂", "2H₂O and O₂"], answer: 1 },
    { q: "If 25 g of reactants react completely, the products will have a mass of:", options: ["less than 25 g", "exactly 25 g", "more than 25 g", "it cannot be known"], answer: 1 },
    { q: "Burning wood releases heat. This reaction is:", options: ["endothermic", "exothermic", "neutral", "physical"], answer: 1 },
    { q: "A liquid has a pH of 3. It is:", options: ["a strong base", "neutral", "an acid", "pure water"], answer: 2 },
    { q: "Which pH is neutral?", options: ["0", "5", "7", "12"], answer: 2 },
    { q: "Which substance is most likely a base?", options: ["Vinegar", "Lemon juice", "Soap", "Orange juice"], answer: 2 }
  ],
  writing: { prompt: "Explain the law of conservation of mass in your own words and give one example from daily life.", promptFa: "", minWords: 50 }
},
{
  id: "ged-sci-06", track: "ged", group: "Science",
  title: "Science 6: Forces and Motion",
  intro: "Newton's laws and simple motion calculations often appear on the GED. Use the formula sheet when needed.",
  vocab: [
    { w: "force", fa: "نیرو", ex: "A push or pull is a force." },
    { w: "speed", fa: "سرعت", ex: "Speed = distance ÷ time." },
    { w: "acceleration", fa: "شتاب", ex: "The car's acceleration increased." },
    { w: "friction", fa: "اصطکاک", ex: "Friction slows things down." },
    { w: "gravity", fa: "جاذبه", ex: "Gravity pulls objects toward Earth." }
  ],
  reading: `
SPEED: speed = distance ÷ time. A runner covers 150 m in 30 s → 5 m/s.

NEWTON'S LAWS
1st law (inertia): an object stays at rest or keeps moving in a straight line unless a force acts on it. (Passengers move forward when a bus stops suddenly.)
2nd law: Force = mass × acceleration (F = ma). A 10 kg box with acceleration 3 m/s² needs 30 N.
3rd law: for every action there is an equal and opposite reaction. (A rocket pushes gas down; the gas pushes the rocket up.)

OTHER FORCES
• Gravity pulls objects toward Earth.
• Friction acts against motion between surfaces (it helps cars brake but wastes energy as heat).

WORK AND ENERGY: Work = force × distance. Energy changes form: a ball at the top of a hill has potential energy; when it rolls down, it has kinetic energy.`,
  questions: [
    { q: "A runner covers 150 m in 30 seconds. What is her speed?", options: ["3 m/s", "5 m/s", "120 m/s", "4,500 m/s"], answer: 1 },
    { q: "Using F = ma, what force is needed to accelerate a 10 kg box at 3 m/s²?", options: ["3.3 N", "13 N", "30 N", "300 N"], answer: 2 },
    { q: "Passengers lean forward when a bus stops suddenly. This shows Newton's:", options: ["1st law (inertia)", "2nd law", "3rd law", "law of gravity only"], answer: 0 },
    { q: "A rocket moves up because gas is pushed down. This shows Newton's:", options: ["1st law", "2nd law", "3rd law", "law of friction"], answer: 2 },
    { q: "Which force makes a sliding book stop on a table?", options: ["Gravity", "Friction", "Magnetism", "Acceleration"], answer: 1 },
    { q: "A ball rolling down a hill changes:", options: ["kinetic energy into potential energy", "potential energy into kinetic energy", "heat into light", "nothing"], answer: 1 }
  ],
  writing: { prompt: "Give three examples from daily life of Newton's laws (one example for each law) and explain them.", promptFa: "", minWords: 60 }
},
{
  id: "ged-sci-07", track: "ged", group: "Science",
  title: "Science 7: Earth and Space",
  intro: "Earth and space science is about 20% of the GED Science test: Earth's structure, plate tectonics, the water cycle and the solar system.",
  vocab: [
    { w: "crust", fa: "پوسته‌ی زمین", ex: "We live on Earth's crust." },
    { w: "plate tectonics", fa: "حرکت صفحات زمین", ex: "Plate tectonics causes earthquakes." },
    { w: "earthquake", fa: "زلزله", ex: "Earthquakes often happen near plate boundaries." },
    { w: "evaporation", fa: "تبخیر", ex: "The sun causes evaporation." },
    { w: "orbit", fa: "مدار؛ دور زدن", ex: "Earth orbits the Sun." }
  ],
  reading: `
EARTH'S LAYERS: crust (thin outer layer), mantle (hot, slowly moving rock), outer core (liquid), inner core (solid).

PLATE TECTONICS: the crust is broken into large plates that move a few centimeters per year. Where plates meet, we find mountains, volcanoes and earthquakes. The Hindu Kush region, for example, experiences frequent earthquakes because of plate collision in the region.

THE WATER CYCLE
Evaporation (water becomes vapor) → condensation (vapor forms clouds) → precipitation (rain, snow) → collection (rivers, lakes, groundwater) → repeat.

THE SOLAR SYSTEM
• The Sun is a star at the center. Eight planets orbit it; Earth is the third from the Sun.
• Earth rotates on its axis once a day (day and night) and orbits the Sun about once every 365 days (a year).
• Seasons happen because Earth's axis is tilted.
• The Moon orbits Earth about every 27 days; its gravity causes ocean tides.`,
  questions: [
    { q: "Which layer of Earth do we live on?", options: ["Mantle", "Crust", "Outer core", "Inner core"], answer: 1 },
    { q: "What causes many earthquakes?", options: ["Wind", "Movement of tectonic plates", "Rain", "The Moon"], answer: 1 },
    { q: "In the water cycle, clouds form during:", options: ["evaporation", "condensation", "precipitation", "collection"], answer: 1 },
    { q: "Why do we have day and night?", options: ["Earth orbits the Sun", "Earth rotates on its axis", "The Moon blocks the Sun", "The Sun moves around Earth"], answer: 1 },
    { q: "What causes the seasons?", options: ["Earth's distance from the Moon", "The tilt of Earth's axis", "Clouds", "Ocean tides"], answer: 1 },
    { q: "What mainly causes ocean tides?", options: ["Wind", "The Moon's gravity", "Earthquakes", "Rivers"], answer: 1 }
  ],
  writing: { prompt: "Explain the water cycle step by step, using an example from your region (snow in the mountains, rivers, wells).", promptFa: "", minWords: 60 }
},
{
  id: "ged-sci-08", track: "ged", group: "Science",
  title: "Science 8: Genetics and Heredity",
  intro: "GED Science includes questions about DNA, genes and Punnett squares.",
  vocab: [
    { w: "gene", fa: "ژن", ex: "Genes carry information from parents." },
    { w: "trait", fa: "صفت (ارثی)", ex: "Eye color is a trait." },
    { w: "dominant", fa: "غالب", ex: "Brown eyes are often dominant." },
    { w: "recessive", fa: "مغلوب", ex: "A recessive trait can skip a generation." },
    { w: "heredity", fa: "وراثت", ex: "Heredity explains family resemblance." }
  ],
  reading: `
DNA is the molecule that carries genetic instructions. A GENE is a section of DNA that controls a trait (like eye color). Each person gets one copy of each gene (an allele) from each parent.

DOMINANT allele (capital letter, B) shows its trait even if only one copy is present.
RECESSIVE allele (small letter, b) shows only if there are two copies (bb).
• BB = homozygous dominant, Bb = heterozygous (carrier), bb = homozygous recessive.

PUNNETT SQUARE — Bb × Bb:
      B     b
B   BB   Bb
b   Bb   bb
Results: 1 BB : 2 Bb : 1 bb → 75% show the dominant trait, 25% show the recessive trait.

BB × bb → all Bb (100% show the dominant trait).

MUTATIONS are changes in DNA. Most have no effect; some can be harmful or helpful.`,
  questions: [
    { q: "What is a gene?", options: ["A type of cell", "A section of DNA that controls a trait", "A protein in food", "A blood vessel"], answer: 1 },
    { q: "Which genotype shows a RECESSIVE trait?", options: ["BB", "Bb", "bb", "bB"], answer: 2 },
    { q: "In a Bb × Bb cross, what percent of offspring are expected to show the recessive trait?", options: ["0%", "25%", "50%", "75%"], answer: 1 },
    { q: "In a BB × bb cross, what genotype will the offspring have?", options: ["All BB", "All Bb", "All bb", "Half BB, half bb"], answer: 1 },
    { q: "A person with Bb is called:", options: ["homozygous dominant", "heterozygous (a carrier)", "homozygous recessive", "a mutation"], answer: 1 },
    { q: "How many copies of each gene does a person receive from each parent?", options: ["None", "One", "Two", "Four"], answer: 1 }
  ],
  writing: { prompt: "Draw (in words) a Punnett square for Bb × bb. Write the possible genotypes and the percentage of each.", promptFa: "", minWords: 40 }
},
{
  id: "ged-sci-09", track: "ged", group: "Science",
  title: "Science 9: Human Health, Nutrition and Disease",
  intro: "GED Science includes health topics: nutrients, how diseases spread and how the body fights them.",
  vocab: [
    { w: "nutrient", fa: "ماده‌ی مغذی", ex: "Proteins are important nutrients." },
    { w: "bacteria", fa: "باکتری", ex: "Some bacteria cause disease." },
    { w: "virus", fa: "ویروس", ex: "The flu is caused by a virus." },
    { w: "vaccine", fa: "واکسین", ex: "Vaccines help prevent disease." },
    { w: "antibiotic", fa: "انتی‌بیوتیک", ex: "Antibiotics treat bacterial infections." }
  ],
  reading: `
NUTRIENTS
• Carbohydrates (bread, rice): main source of energy.
• Proteins (beans, eggs, meat): build and repair tissues.
• Fats (oil, nuts): store energy; needed in moderate amounts.
• Vitamins and minerals (fruits, vegetables): help the body work properly (e.g., vitamin C, iron).
• Water: necessary for almost every body process.

INFECTIOUS DISEASES are caused by pathogens: bacteria, viruses, fungi or parasites. They spread through air, water, food, insects or contact.
• Antibiotics work against BACTERIA, not viruses. Using antibiotics incorrectly can create antibiotic-resistant bacteria.
• Vaccines train the immune system to recognize a pathogen before a real infection.

NON-INFECTIOUS DISEASES (not spread person to person): diabetes, heart disease, many cancers. Risk factors include diet, smoking, lack of exercise and genetics.

PREVENTION: wash hands, drink clean water, eat a balanced diet, exercise, sleep, and get vaccinated.`,
  questions: [
    { q: "Which nutrient is the body's main source of energy?", options: ["Proteins", "Carbohydrates", "Vitamins", "Minerals"], answer: 1 },
    { q: "Which nutrient builds and repairs tissues?", options: ["Fats", "Water", "Proteins", "Sugar"], answer: 2 },
    { q: "Antibiotics are effective against:", options: ["viruses", "bacteria", "all diseases", "vitamins"], answer: 1 },
    { q: "How do vaccines work?", options: ["They kill all bacteria in the body", "They train the immune system to recognize a pathogen", "They replace food", "They cure diabetes"], answer: 1 },
    { q: "Which is a non-infectious disease?", options: ["Flu", "Cholera", "Diabetes", "Tuberculosis"], answer: 2 },
    { q: "Which action best helps prevent waterborne disease?", options: ["Drinking clean, boiled water", "Taking antibiotics every day", "Eating more sugar", "Sleeping less"], answer: 0 }
  ],
  writing: { prompt: "Plan a healthy one-day menu for your family. Explain which nutrients each meal provides.", promptFa: "", minWords: 60 }
},
{
  id: "ged-sci-10", track: "ged", group: "Science",
  title: "Science 10: Practice Test (Reading Data and Experiments)",
  intro: "This practice test mixes topics from Science lessons 1–9, with a focus on reading data. Try to finish in 20 minutes.",
  reading: `
EXPERIMENT
A student tested how the temperature of water affects how quickly sugar dissolves. She used the same amount of water (200 mL) and the same amount of sugar (10 g) each time, and stirred at the same speed.

Water temperature → Time to dissolve
10°C → 120 seconds
30°C → 75 seconds
50°C → 40 seconds
70°C → 20 seconds`,
  questions: [
    { q: "What is the independent variable?", options: ["Time to dissolve", "Water temperature", "Amount of sugar", "Stirring speed"], answer: 1 },
    { q: "What is the dependent variable?", options: ["Water temperature", "Time to dissolve", "Amount of water", "Type of cup"], answer: 1 },
    { q: "What pattern does the data show?", options: ["Hotter water dissolves sugar more slowly", "Hotter water dissolves sugar faster", "Temperature has no effect", "Sugar never dissolves"], answer: 1 },
    { q: "Predict the time at about 60°C.", options: ["About 10 s", "About 30 s", "About 90 s", "About 150 s"], answer: 1, explain: "Between 40 s (50°C) and 20 s (70°C)." },
    { q: "Dissolving sugar in water is a:", options: ["chemical change", "physical change", "nuclear reaction", "type of erosion"], answer: 1 },
    { q: "Why did she use the same amount of water and sugar each time?", options: ["To save money", "To keep other variables constant so the test is fair", "Because the teacher said so", "It does not matter"], answer: 1 },
    { q: "Which organism is a decomposer?", options: ["Grass", "Fungus", "Rabbit", "Eagle"], answer: 1 },
    { q: "Using F = ma, a 4 kg object accelerates at 5 m/s². What is the force?", options: ["1.25 N", "9 N", "20 N", "45 N"], answer: 2 }
  ],
  writing: { prompt: "Write a conclusion for the sugar experiment (3–5 sentences) using numbers from the data, and suggest one way to improve the experiment.", promptFa: "", minWords: 60 }
},

// ---------- GED SOCIAL STUDIES 04–10 ----------
{
  id: "ged-soc-04", track: "ged", group: "Social",
  title: "Social Studies 4: The Founding Documents",
  intro: "The GED expects you to understand the Declaration of Independence and the main ideas of the Constitution.",
  vocab: [
    { w: "independence", fa: "استقلال", ex: "The colonies declared independence in 1776." },
    { w: "colony", fa: "مستعمره", ex: "There were thirteen British colonies." },
    { w: "federalism", fa: "فدرالیزم (تقسیم قدرت ملی و ایالتی)", ex: "Federalism divides power between national and state governments." },
    { w: "preamble", fa: "مقدمه (قانون)", ex: "The Preamble begins \"We the People\"." },
    { w: "ratify", fa: "تصویب کردن", ex: "The states ratified the Constitution." }
  ],
  reading: `
THE DECLARATION OF INDEPENDENCE (July 4, 1776)
Written mainly by Thomas Jefferson. The thirteen American colonies declared independence from Great Britain. Key idea: all people have unalienable rights, including "life, liberty and the pursuit of happiness", and governments get their power from the consent of the governed. It listed complaints against the British king.

THE ARTICLES OF CONFEDERATION (1781)
The first national government. It was weak: Congress could not collect taxes or regulate trade well. This led to a new plan.

THE CONSTITUTION (written 1787, in effect 1789)
• The Preamble begins "We the People" — power comes from the people.
• Popular sovereignty: the people are the source of government power.
• Separation of powers and checks and balances (three branches).
• Federalism: power is shared between the national (federal) government and the states.
• It can be changed by amendments (27 so far).`,
  questions: [
    { q: "When was the Declaration of Independence adopted?", options: ["1776", "1787", "1791", "1865"], answer: 0 },
    { q: "Who was the main author of the Declaration of Independence?", options: ["George Washington", "Thomas Jefferson", "Abraham Lincoln", "Benjamin Franklin"], answer: 1 },
    { q: "Why were the Articles of Confederation replaced?", options: ["They made the government too strong", "The national government was too weak", "The king asked for it", "They gave women the vote"], answer: 1 },
    { q: "\"We the People\" in the Preamble shows the idea of:", options: ["federalism", "popular sovereignty", "monarchy", "colonialism"], answer: 1 },
    { q: "Federalism means:", options: ["One person has all power", "Power is shared between national and state governments", "There are no laws", "Only states have power"], answer: 1 },
    { q: "How can the Constitution be changed?", options: ["By the President alone", "Through amendments", "It can never be changed", "By the Supreme Court only"], answer: 1 }
  ],
  writing: { prompt: "Explain in your own words what \"governments get their power from the consent of the governed\" means, and why this idea is important.", promptFa: "", minWords: 60 }
},
{
  id: "ged-soc-05", track: "ged", group: "Social",
  title: "Social Studies 5: The Civil War and Reconstruction",
  intro: "The Civil War is one of the most tested periods of US history on the GED.",
  vocab: [
    { w: "slavery", fa: "برده‌داری", ex: "Slavery was the central issue of the war." },
    { w: "union", fa: "اتحادیه (ایالت‌های شمال)", ex: "The Union fought to keep the country together." },
    { w: "abolish", fa: "لغو کردن", ex: "The 13th Amendment abolished slavery." },
    { w: "emancipation", fa: "آزادسازی", ex: "The Emancipation Proclamation was issued in 1863." },
    { w: "reconstruction", fa: "بازسازی", ex: "Reconstruction followed the war." }
  ],
  reading: `
CAUSES: The North and South disagreed deeply, especially about slavery and its expansion into new western territories, as well as states' rights and economic differences (the North was more industrial; the South's economy depended on plantations worked by enslaved people).

THE WAR (1861–1865)
• After Abraham Lincoln was elected President in 1860, several Southern states seceded (left the Union) and formed the Confederacy.
• The war began in 1861 at Fort Sumter.
• In 1863, Lincoln issued the Emancipation Proclamation, declaring enslaved people in Confederate states free.
• The Union won in 1865. Lincoln was assassinated the same year.

RECONSTRUCTION (1865–1877)
• 13th Amendment (1865): abolished slavery.
• 14th Amendment (1868): citizenship for all people born in the US and "equal protection of the laws".
• 15th Amendment (1870): voting rights could not be denied because of race.
After Reconstruction ended, many Southern states passed "Jim Crow" laws that enforced segregation and limited Black citizens' rights for decades.`,
  questions: [
    { q: "What was the central issue that divided the North and South?", options: ["Taxes on tea", "Slavery and its expansion", "Railroads only", "Religion"], answer: 1 },
    { q: "When did the Civil War take place?", options: ["1776–1783", "1812–1815", "1861–1865", "1914–1918"], answer: 2 },
    { q: "What did the Emancipation Proclamation (1863) do?", options: ["Ended the war", "Declared enslaved people in Confederate states free", "Gave women the vote", "Created the Constitution"], answer: 1 },
    { q: "Which amendment abolished slavery?", options: ["1st", "13th", "15th", "19th"], answer: 1 },
    { q: "The 14th Amendment guarantees:", options: ["freedom of religion", "citizenship and equal protection of the laws", "the right to bear arms", "voting at 18"], answer: 1 },
    { q: "What were Jim Crow laws?", options: ["Laws that protected equal rights", "Laws that enforced segregation", "Laws about farming", "Laws that ended the war"], answer: 1 }
  ],
  writing: { prompt: "Explain how the 13th, 14th and 15th Amendments changed the United States after the Civil War.", promptFa: "", minWords: 70 }
},
{
  id: "ged-soc-06", track: "ged", group: "Social",
  title: "Social Studies 6: The Civil Rights Movement",
  intro: "The struggle for equal rights in the 1950s and 1960s is a common GED topic, often with primary-source quotes.",
  vocab: [
    { w: "segregation", fa: "جداسازی نژادی", ex: "Segregation separated people by race." },
    { w: "boycott", fa: "تحریم (خودداری از خرید یا استفاده)", ex: "The bus boycott lasted over a year." },
    { w: "nonviolent", fa: "بدون خشونت", ex: "They used nonviolent protest." },
    { w: "discrimination", fa: "تبعیض", ex: "The law banned discrimination in jobs." },
    { w: "landmark", fa: "مهم و تاریخی", ex: "It was a landmark court decision." }
  ],
  reading: `
KEY EVENTS
• Brown v. Board of Education (1954): the Supreme Court ruled that racial segregation in public schools was unconstitutional, overturning "separate but equal".
• Montgomery Bus Boycott (1955–1956): after Rosa Parks was arrested for refusing to give up her bus seat, Black residents boycotted the buses for over a year. Dr. Martin Luther King Jr. became a national leader.
• March on Washington (1963): Dr. King gave his "I Have a Dream" speech, calling for equality and an end to racism.
• Civil Rights Act of 1964: banned discrimination based on race, color, religion, sex or national origin in public places and employment.
• Voting Rights Act of 1965: removed barriers such as literacy tests that had been used to stop Black citizens from voting.

METHODS: The movement largely used nonviolent methods: boycotts, sit-ins, marches and court cases.`,
  questions: [
    { q: "What did Brown v. Board of Education (1954) decide?", options: ["Schools must be segregated", "Segregation in public schools is unconstitutional", "Women can vote", "Buses must be free"], answer: 1 },
    { q: "What event started the Montgomery Bus Boycott?", options: ["The March on Washington", "Rosa Parks' arrest for refusing to give up her seat", "The Civil War", "A Supreme Court case"], answer: 1 },
    { q: "Who gave the \"I Have a Dream\" speech?", options: ["Abraham Lincoln", "Rosa Parks", "Dr. Martin Luther King Jr.", "Thomas Jefferson"], answer: 2 },
    { q: "What did the Civil Rights Act of 1964 do?", options: ["Ended slavery", "Banned discrimination in public places and employment", "Created the Supreme Court", "Lowered the voting age"], answer: 1 },
    { q: "The Voting Rights Act of 1965 removed barriers such as:", options: ["literacy tests", "taxes on food", "school uniforms", "speed limits"], answer: 0 },
    { q: "Which method was mainly used by the movement?", options: ["Armed rebellion", "Nonviolent protest", "Leaving the country", "Secret societies"], answer: 1 }
  ],
  writing: { prompt: "Why do you think nonviolent protest was effective in the Civil Rights Movement? Give two reasons and one example.", promptFa: "", minWords: 70 }
},
{
  id: "ged-soc-07", track: "ged", group: "Social",
  title: "Social Studies 7: Economics — GDP, Inflation and Taxes",
  intro: "Economics questions on the GED often include simple calculations and graph reading.",
  vocab: [
    { w: "inflation", fa: "تورم", ex: "Inflation makes prices rise." },
    { w: "GDP", fa: "تولید ناخالص داخلی", ex: "GDP measures a country's economy." },
    { w: "unemployment", fa: "بیکاری", ex: "Unemployment rose last year." },
    { w: "tax", fa: "مالیه، مالیات", ex: "Income tax is paid on earnings." },
    { w: "interest rate", fa: "نرخ سود (بهره)", ex: "Banks changed the interest rate." }
  ],
  reading: `
KEY TERMS
• GDP (Gross Domestic Product): the total value of goods and services produced in a country in a year.
• Inflation: a general rise in prices; money buys less. Inflation rate = (new price − old price) ÷ old price × 100.
  Example: a basket of goods costs $100 last year and $105 this year → 5% inflation.
• Unemployment rate: the percent of people who want a job but cannot find one.
• Recession: a period when the economy shrinks (GDP falls) and unemployment often rises.

GOVERNMENT AND MONEY
• Fiscal policy: government decisions about taxes and spending.
• Monetary policy: the central bank (in the US, the Federal Reserve) controls the money supply and interest rates. Raising interest rates usually slows inflation; lowering them encourages borrowing and spending.

TYPES OF TAXES: income tax (on earnings), sales tax (on purchases), property tax (on land and buildings).
A progressive tax takes a higher percent from higher incomes.`,
  questions: [
    { q: "What does GDP measure?", options: ["Population", "Total value of goods and services produced in a year", "Number of banks", "Government debt only"], answer: 1 },
    { q: "Prices rise from $100 to $105 in one year. What is the inflation rate?", options: ["0.5%", "5%", "10%", "105%"], answer: 1 },
    { q: "A recession is usually a period when:", options: ["GDP grows fast", "the economy shrinks and unemployment rises", "taxes disappear", "prices fall to zero"], answer: 1 },
    { q: "To slow inflation, a central bank usually:", options: ["lowers interest rates", "raises interest rates", "prints more money", "closes all banks"], answer: 1 },
    { q: "A tax paid when you buy something in a shop is a:", options: ["property tax", "income tax", "sales tax", "progressive tax"], answer: 2 },
    { q: "A progressive tax:", options: ["takes the same amount from everyone", "takes a higher percent from higher incomes", "is only on property", "is paid by companies only"], answer: 1 }
  ],
  writing: { prompt: "Have prices changed in your area in the last year (bread, rice, fuel)? Choose one item and calculate the percent change. Explain how it affects families.", promptFa: "", minWords: 60 }
},
{
  id: "ged-soc-08", track: "ged", group: "Social",
  title: "Social Studies 8: Geography and Maps",
  intro: "GED Social Studies includes map reading: latitude, longitude, map keys, climate and population.",
  vocab: [
    { w: "latitude", fa: "عرض جغرافیایی", ex: "The equator is 0° latitude." },
    { w: "longitude", fa: "طول جغرافیایی", ex: "Longitude lines run north to south." },
    { w: "equator", fa: "خط استوا", ex: "It is hot near the equator." },
    { w: "population density", fa: "تراکم نفوس", ex: "Cities have high population density." },
    { w: "legend (map key)", fa: "راهنمای نقشه", ex: "Check the legend to understand symbols." }
  ],
  reading: `
LATITUDE AND LONGITUDE
• Latitude lines run east–west and measure distance north or south of the equator (0°). The poles are 90°N and 90°S.
• Longitude lines run north–south and measure distance east or west of the Prime Meridian (0°), which passes through Greenwich, England.
• A location is written (latitude, longitude). Kabul is approximately 34.5°N, 69.2°E.

MAP TOOLS: title, legend/key (explains symbols), scale (distance), compass rose (directions).

CLIMATE: In general, places closer to the equator are warmer. Altitude (height) also matters: higher places are colder — which is why mountain areas of Afghanistan can be very cold even in spring.

POPULATION DENSITY = population ÷ area.
Example: 1,000,000 people in 500 km² → 2,000 people per km².

HUMAN GEOGRAPHY: people often settle near rivers, fertile land and trade routes.`,
  questions: [
    { q: "What line is at 0° latitude?", options: ["Prime Meridian", "Equator", "North Pole", "Tropic of Cancer"], answer: 1 },
    { q: "Longitude lines measure distance:", options: ["north or south of the equator", "east or west of the Prime Meridian", "above sea level", "between cities"], answer: 1 },
    { q: "What part of a map explains the symbols?", options: ["Title", "Legend (key)", "Compass rose", "Scale"], answer: 1 },
    { q: "Why can high mountain areas be cold even near the equator?", options: ["Because of longitude", "Because higher altitude is colder", "Because of the legend", "Because of population"], answer: 1 },
    { q: "A city has 300,000 people in 150 km². What is its population density?", options: ["200 per km²", "2,000 per km²", "450,000 per km²", "20 per km²"], answer: 1 },
    { q: "Why have many cities grown near rivers?", options: ["Rivers provide water, fertile land and transport", "Rivers are cold", "Rivers stop earthquakes", "There is no reason"], answer: 0 }
  ],
  writing: { prompt: "Describe the geography of your province or city: landforms, climate, rivers, and how they affect where people live and work.", promptFa: "", minWords: 70 }
},
{
  id: "ged-soc-09", track: "ged", group: "Social",
  title: "Social Studies 9: The Industrial Revolution and the World Wars",
  intro: "The GED includes some world history, especially events that shaped the modern world.",
  vocab: [
    { w: "industrial", fa: "صنعتی", ex: "Factories grew during the industrial era." },
    { w: "alliance", fa: "اتحاد", ex: "Countries formed military alliances." },
    { w: "dictator", fa: "دیکتاتور", ex: "A dictator has total power." },
    { w: "treaty", fa: "معاهده، پیمان", ex: "The war ended with a treaty." },
    { w: "Cold War", fa: "جنگ سرد", ex: "The Cold War lasted for decades." }
  ],
  reading: `
THE INDUSTRIAL REVOLUTION (beginning in Britain in the late 1700s)
Machines, steam power and factories replaced much hand production. People moved from farms to cities to work. Results: more goods and economic growth, but also crowded cities, child labor and dangerous working conditions, which later led to labor laws and unions.

WORLD WAR I (1914–1918)
Causes included militarism, alliances, imperialism and nationalism; the assassination of Archduke Franz Ferdinand in 1914 triggered the war. It ended with the Treaty of Versailles (1919), which placed heavy penalties on Germany.

WORLD WAR II (1939–1945)
Began when Germany, led by Adolf Hitler, invaded Poland in 1939. The US entered after Japan attacked Pearl Harbor in December 1941. The Holocaust: the Nazi regime murdered about six million Jews and millions of others. The war ended in 1945.

AFTER 1945
• The United Nations was founded in 1945 to promote peace and cooperation.
• The Cold War (about 1947–1991): tension between the US and the Soviet Union, without direct full-scale war between them; it ended with the collapse of the Soviet Union in 1991.`,
  questions: [
    { q: "Where did the Industrial Revolution begin?", options: ["China", "Britain", "Afghanistan", "Brazil"], answer: 1 },
    { q: "Which was a negative effect of the Industrial Revolution?", options: ["More goods", "Dangerous working conditions and child labor", "Faster transport", "Economic growth"], answer: 1 },
    { q: "What event triggered World War I?", options: ["The attack on Pearl Harbor", "The assassination of Archduke Franz Ferdinand", "The invasion of Poland", "The fall of the Soviet Union"], answer: 1 },
    { q: "When did the United States enter World War II?", options: ["1914", "1939", "After the Pearl Harbor attack in 1941", "1945"], answer: 2 },
    { q: "Why was the United Nations founded in 1945?", options: ["To start new wars", "To promote peace and cooperation", "To build factories", "To replace the US Constitution"], answer: 1 },
    { q: "The Cold War was mainly a conflict between:", options: ["Britain and France", "the US and the Soviet Union", "Japan and China", "Germany and Italy"], answer: 1 }
  ],
  writing: { prompt: "Choose one event from this lesson and explain its causes and its effects on the world.", promptFa: "", minWords: 70 }
},
{
  id: "ged-soc-10", track: "ged", group: "Social",
  title: "Social Studies 10: Practice Test (Mixed)",
  intro: "This practice test mixes topics from Social Studies lessons 1–9. Try to finish in 20 minutes.",
  reading: `
PRIMARY SOURCE (adapted from the Declaration of Independence, 1776):
"We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness. That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed."

DATA: Unemployment rate in a country
2020: 8%
2021: 6%
2022: 5%
2023: 4%`,
  questions: [
    { q: "According to the quote, where do governments get their \"just powers\"?", options: ["From the king", "From the consent of the governed", "From the army", "From other countries"], answer: 1 },
    { q: "\"Unalienable rights\" means rights that:", options: ["can be sold", "cannot be taken away", "belong only to leaders", "change every year"], answer: 1 },
    { q: "What trend does the unemployment data show?", options: ["Rising unemployment", "Falling unemployment", "No change", "Unemployment doubled"], answer: 1 },
    { q: "By how many percentage points did unemployment fall from 2020 to 2023?", options: ["2", "4", "8", "12"], answer: 1 },
    { q: "Which branch of the US government makes laws?", options: ["Executive", "Judicial", "Legislative", "Military"], answer: 2 },
    { q: "Which amendment gave women the right to vote?", options: ["13th", "15th", "19th", "26th"], answer: 2 },
    { q: "If the price of bread rises and supply falls, this is mainly an example of:", options: ["supply and demand", "federalism", "checks and balances", "latitude"], answer: 0 },
    { q: "Which event happened FIRST?", options: ["Civil Rights Act", "Civil War", "World War II", "Declaration of Independence"], answer: 3 }
  ],
  writing: { prompt: "Explain what \"consent of the governed\" means using the quote, and give one modern example of how citizens show consent (for example, voting).", promptFa: "", minWords: 70 }
}
);
