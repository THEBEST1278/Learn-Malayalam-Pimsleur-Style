// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Malayalam, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["തുറന്നു", null, "Open"],
    ["ഇന്ന് അടച്ചു", null, "Closed today"],
    ["പുറത്തേക്കുള്ള വഴി", null, "Exit"],
    ["ടോയ്‌ലറ്റ്", null, "Toilet"],
    ["മെഡിക്കൽ ഷോപ്പ്", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Meera introduces herself", kind: "An introduction", lines: [
    ["നമസ്കാരം! എന്റെ പേര് മീര.", null, "Hello! My name is Meera."],
    ["ഞാൻ കൊച്ചിയിലാണ് താമസം.", null, "I live in Kochi."],
    ["എനിക്ക് മുപ്പത് വയസ്സായി, ഞാൻ ടീച്ചറാണ്.", null, "I'm thirty, and I'm a teacher."],
    ["എന്റെ കല്യാണം കഴിഞ്ഞു, എനിക്ക് രണ്ട് മക്കളുണ്ട്.", null, "I'm married and I have two children."],
    ["എനിക്ക് പാട്ട് ഇഷ്ടമാണ്.", null, "I like songs."],
  ], questions: [
    ["How old is Meera?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["ഹലോ! ക്ഷമിക്കണം, ഞാൻ വൈകി.", null, "Hi! Sorry, I'm late."],
    ["നല്ല മഴ പെയ്യുന്നു.", null, "It's raining a lot."],
    ["ഞാൻ ബസ്സിലാണ്.", null, "I'm on the bus."],
    ["പത്ത് മിനിറ്റിൽ ഞാൻ കഫേയിൽ വരും.", null, "I'll be at the café in ten minutes."],
    ["എനിക്ക് നന്നായി വിശക്കുന്നു! കാണാം!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["ചന്തയിൽ പോകുമോ?", null, "Please go to the market."],
    ["നമുക്ക് ബ്രെഡ്, പാൽ, മുട്ട വേണം.", null, "We need bread, milk and eggs."],
    ["ഒരു കിലോ തക്കാളി വേണം.", null, "And a kilo of tomatoes."],
    ["മീൻ വാങ്ങണ്ട, വില കൂടുതലാണ്.", null, "Don't buy fish: it's too expensive."],
    ["നന്ദി! വൈകുന്നേരം കാണാം.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Kozhikode", kind: "A message", lines: [
    ["ഹലോ! ഞാൻ ഇപ്പോൾ കോഴിക്കോട്ടാണ്.", null, "Hi! I'm in Kozhikode now."],
    ["ഞാൻ ഇവിടെ ആദ്യമായാണ്. എന്തു ഭംഗി!", null, "This is my first time here, and it's very beautiful."],
    ["ഇന്നലെ ഞാൻ മ്യൂസിയത്തിൽ പോയി.", null, "Yesterday I went to the museum."],
    ["ഭക്ഷണത്തിന് നല്ല രുചിയുണ്ട്, വില കുറവാണ്.", null, "The food is very good, and it's cheap."],
    ["നാളെ മഴ പെയ്യും, അതുകൊണ്ട് ഞാൻ ഹോട്ടലിലാണ്.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["നിന്നെ കാണാൻ തോന്നുന്നു!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["ഹലോ മോനേ! ഇന്ന് എങ്ങനെയുണ്ട്?", null, "Hello, my dear! How are you today?"],
    ["അമ്മ പറഞ്ഞു, പനിയുണ്ട് എന്ന്.", null, "Your mum says you have a fever."],
    ["ചായ കുടിക്കണം, നന്നായി ഉറങ്ങണം.", null, "Drink tea and sleep a lot."],
    ["നാളെ ജോലിക്ക് പോകണ്ട.", null, "Don't go to work tomorrow."],
    ["ഞാൻ നിനക്കുവേണ്ടി പ്രാർത്ഥിക്കാം.", null, "I'm praying for you."],
    ["വേഗം സുഖമാകട്ടെ! ദൈവം അനുഗ്രഹിക്കട്ടെ!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["ഒരു ദിവസം ആശ ചന്തയിൽ പോയി.", null, "One day Asha went to the market."],
    ["പെട്ടെന്ന് അവൾ പറഞ്ഞു: \"എന്റെ പേഴ്സ് എവിടെയാ?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["അവൾക്ക് പേടിയായി.", null, "She was very worried."],
    ["ഒരാൾ പറഞ്ഞു: \"ഇത് നിങ്ങളുടെ പേഴ്സാണോ?\"", null, "A man said: “Is this your wallet?”"],
    ["\"അതെ! നന്ദി!\" ആശ പറഞ്ഞു.", null, "“Yes! Thank you!” said Asha."],
    ["അവസാനം അവൾക്ക് സന്തോഷമായി. \"ദൈവത്തിന് നന്ദി!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Asha go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
