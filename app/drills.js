// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Malayalam, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["എന്റെ പേര് ആശ.", "My name is Asha."], ["സുഖമാണ്, നന്ദി.", "I'm fine, thank you."], ["നമസ്കാരം, സുഖമാണോ?", "Hello, how are you?"], ["ശരി, പോയിട്ട് വരാം.", "All right, bye for now."]),
  S("getting-by", ["എനിക്ക് ഇംഗ്ലീഷ് അറിയാം.", "I know English."], ["എനിക്ക് മലയാളം അറിയില്ല.", "I don't know Malayalam."], ["മലയാളത്തിൽ പറയാമോ?", "Can you say it in Malayalam?"], ["ഇത് വെള്ളം അല്ല.", "This is not water."]),
  S("numbers", ["എന്റെ അമ്മയ്ക്ക് അമ്പത് വയസ്സായി.", "My mum is fifty."], ["മൂന്ന് പേർ.", "Three people."], ["രണ്ടായിരം രൂപ.", "Two thousand rupees."], ["നാല് ചായ തരുമോ?", "Four teas, please."]),
  S("money", ["{>ചേട്ടാ|ചേച്ചീ}, ചായയ്ക്ക് എന്താ വില?", "Excuse me, how much is the tea?"], ["എന്റെ കയ്യിൽ കാർഡില്ല.", "I don't have a card."], ["ഇവിടെ എടിഎം ഉണ്ടോ?", "Is there an ATM here?"], ["നൂറ് രൂപ കൂടുതലാണ്.", "A hundred rupees is too much."]),
  S("want-have-can", ["എനിക്ക് കാപ്പി വേണ്ട.", "I don't want coffee."], ["എനിക്ക് ഇന്ന് പറ്റില്ല.", "I can't today."], ["വെള്ളം വേണോ?", "Do you want water?"], ["എനിക്ക് ചായ ഇഷ്ടമാണ്.", "I like tea."]),
  S("question-words", ["അമ്മ എവിടെയാ?", "Where is mum?"], ["എപ്പോൾ പോകണം?", "When do we have to go?"], ["ആരാ വരുന്നത്?", "Who is coming?"], ["ഇത് എങ്ങനെ പറയും?", "How do you say this?"]),
  S("cafe", ["{>ചേട്ടാ|ചേച്ചീ}, മൂന്ന് കാപ്പി തരുമോ?", "Excuse me, three coffees, please."], ["ചായ ചൂടാണ്.", "The tea is hot."], ["കാപ്പിയിൽ പഞ്ചസാര വേണ്ട.", "No sugar in the coffee."], ["ഒരു ചായകൂടി തരുമോ?", "One more tea, please."]),
  S("food", ["ഞാൻ മീൻ കഴിക്കില്ല.", "I don't eat fish."], ["ചോറ് മതി.", "The rice is enough."], ["ഇത് കോഴിക്കറിയാണോ?", "Is this chicken curry?"], ["എനിക്ക് പഴം ഇഷ്ടമാണ്.", "I like bananas."]),
  S("market", ["രണ്ട് കിലോ പഴം തരുമോ?", "Two kilos of bananas, please."], ["ആ സാരി കാണിക്കുമോ?", "Can you show me that saree?"], ["കട എപ്പോൾ തുറക്കും?", "When does the shop open?"], ["ഇത് ചെറുതാണ്.", "This is small."]),
  S("directions", ["ബാങ്ക് വലത്തോട്ടാണ്.", "The bank is to the right."], ["{>ചേട്ടാ|ചേച്ചീ}, സ്കൂൾ അടുത്താണോ?", "Excuse me, is the school near?"], ["നേരെ പോകൂ, പിന്നെ വലത്തോട്ട്.", "Go straight on, then right."], ["ഹോട്ടൽ അമ്പലത്തിന്റെ അടുത്താണ്.", "The hotel is next to the temple."]),
  S("transport", ["ഈ ട്രെയിൻ കൊല്ലത്ത് പോകുമോ?", "Does this train go to Kollam?"], ["രണ്ട് ടിക്കറ്റ് വേണം.", "I need two tickets."], ["ബസ് വന്നില്ല.", "The bus hasn't come."], ["{>ചേട്ടാ|ചേച്ചീ}, ബോട്ട് എപ്പോൾ വരും?", "Excuse me, when does the boat come?"]),
  S("airport", ["എന്റെ പാസ്പോർട്ട് എവിടെ?", "Where is my passport?"], ["ഒരാഴ്ച ഉണ്ടാകും.", "I'll be here one week."], ["വിമാനം വന്നോ?", "Has the plane come?"], ["ആ ബാഗ് എന്റേതല്ല.", "That bag isn't mine."]),
  S("hotel", ["എന്റെ താക്കോൽ എവിടെ?", "Where is my key?"], ["റൂമിൽ വെള്ളമില്ല.", "There's no water in the room."], ["റൂം ചെറുതാണ്.", "The room is small."], ["വൈഫൈ ഉണ്ടോ?", "Is there wifi?"]),
  S("about-you", ["ഞാൻ കൊച്ചിയിലാണ് താമസം.", "I live in Kochi."], ["എന്റെ ഭാര്യ ടീച്ചറാണ്.", "My wife is a teacher."], ["നിങ്ങൾ മലയാളം പഠിക്കുകയാണോ?", "Are you learning Malayalam?"], ["അച്ഛൻ ഡോക്ടറാണ്.", "My father is a doctor."]),
  S("family", ["എനിക്കൊരു അനിയത്തിയുണ്ട്.", "I have a younger sister."], ["ഇത് എന്റെ അപ്പൂപ്പനാണ്.", "This is my grandpa."], ["അമ്മ വീട്ടിലുണ്ടോ?", "Is mum at home?"], ["എനിക്ക് മക്കളില്ല.", "I don't have children."]),
  S("free-time", ["നിങ്ങൾക്ക് നീന്താൻ അറിയാമോ?", "Do you know how to swim?"], ["എനിക്ക് പുസ്തകം ഇഷ്ടമാണ്.", "I like books."], ["ഞായറാഴ്ച ഫുട്ബോൾ കളിക്കാം!", "Let's play football on Sunday!"], ["നാളെ വിശ്രമിക്കാം.", "Let's rest tomorrow."]),
  S("days", ["നാളെ ശനിയാഴ്ചയാണ്.", "Tomorrow is Saturday."], ["വെള്ളിയാഴ്ച കാണാം!", "See you on Friday!"], ["ഇന്നലെ അവധിയായിരുന്നു.", "Yesterday was a holiday."], ["തിങ്കളാഴ്ച ജോലിയുണ്ട്.", "On Monday there is work."]),
  S("telling-time", ["അഞ്ച് മണിയായി.", "It's five o'clock."], ["സിനിമ എട്ട് മണിക്കാണ്.", "The film is at eight."], ["പത്ത് മിനിറ്റിൽ വരാം.", "I'll come in ten minutes."], ["ഏഴരയായി.", "It's half past seven."]),
  S("weather", ["ഇന്ന് മഴയില്ല.", "There's no rain today."], ["എന്റെ കുട എവിടെ?", "Where is my umbrella?"], ["മൂന്നാറിൽ തണുപ്പുണ്ട്.", "It's cold in Munnar."], ["ഇവിടെ നല്ല ചൂടാണ്.", "It's very hot here."]),
  S("feelings", ["എന്തിനാ സങ്കടം?", "Why are you sad?"], ["ഇന്ന് നല്ല ക്ഷീണമുണ്ട്.", "I'm very tired today."], ["പേടിയാകുന്നുണ്ടോ?", "Are you scared?"], ["എനിക്ക് അമ്മയെ മിസ്സ് ചെയ്യുന്നു.", "I miss mum."]),
  S("health", ["എനിക്ക് മരുന്ന് വേണം.", "I need medicine."], ["മകൾക്ക് പനിയാണ്.", "My daughter has a fever."], ["ഡോക്ടർ എവിടെയാ?", "Where is the doctor?"], ["ഇപ്പോൾ വേദനയില്ല.", "There's no pain now."]),
  S("phone", ["നാളെ വിളിക്കാമോ?", "Can you call tomorrow?"], ["ഞാൻ ഫോണിലാണ്.", "I'm on the phone."], ["മെസ്സേജ് വന്നില്ല.", "The message hasn't come."], ["എന്റെ നമ്പർ അറിയാമോ?", "Do you know my number?"]),
  S("city", ["പാലം എവിടെയാ?", "Where is the bridge?"], ["കൊട്ടാരം വലുതാണ്.", "The palace is big."], ["ചന്തയിൽ പോകാം.", "Let's go to the market."], ["ഈ പുഴ മനോഹരമാണ്.", "This river is beautiful."]),
  S("faith", ["ഞാൻ ബൈബിൾ വായിക്കുകയാണ്.", "I'm reading the Bible."], ["നമുക്ക് പ്രാർത്ഥിക്കാം.", "Let's pray."], ["ദൈവം നല്ലവനാണ്.", "God is good."], ["പള്ളി എവിടെയാ?", "Where is the church?"]),
  S("reactions", ["സിനിമ അടിപൊളിയാണ്!", "The film is great!"], ["അയ്യോ, മഴ!", "Oh no, rain!"], ["അത് സത്യമല്ല.", "That isn't true."], ["കൊള്ളാം, നല്ല ഐഡിയ!", "Well done, good idea!"]),
  S("home", ["അമ്മ അടുക്കളയിലാണ്.", "Mum is in the kitchen."], ["വാതിൽ അടയ്ക്കാമോ?", "Can you close the door?"], ["കുറച്ചുകൂടി ചോറ് വേണോ?", "Do you want some more rice?"], ["ഭക്ഷണത്തിന് നന്ദി.", "Thank you for the food."]),
  S("problems", ["എന്റെ ബാഗ് പോയി.", "I've lost my bag."], ["ഫോൺ വർക്ക് ചെയ്യുന്നില്ല.", "The phone isn't working."], ["ബില്ലിൽ ഒരു തെറ്റുണ്ട്.", "There's a mistake in the bill."], ["പോലീസ് എവിടെ?", "Where are the police?"]),
  S("opinions", ["ഇത് എളുപ്പമല്ല.", "This isn't easy."], ["എനിക്ക് റൂം ഇഷ്ടപ്പെട്ടു.", "I liked the room."], ["അത് ശരിയാണോ?", "Is that right?"], ["ഭക്ഷണം ചീത്തയാണ്.", "The food is bad."]),
  S("work", ["ഇന്ന് ജോലിയില്ല.", "There's no work today."], ["അച്ഛൻ ഓഫീസിലാണ്.", "Dad is at the office."], ["മീറ്റിംഗ് എത്ര മണിക്കാ?", "What time is the meeting?"], ["എന്റെ ഭർത്താവ് നഴ്സാണ്.", "My husband is a nurse."]),
  S("describing", ["എനിക്ക് ചുവപ്പ് ഇഷ്ടമാണ്.", "I like red."], ["വീട് പഴയതാണ്.", "The house is old."], ["വലിയ ബാഗുണ്ടോ?", "Is there a big bag?"], ["പുതിയ ഫോൺ നല്ലതാണ്.", "The new phone is good."]),
  S("past", ["ഞാൻ സിനിമ കണ്ടു.", "I saw a film."], ["അമ്മ ഇന്നലെ വന്നു.", "Mum came yesterday."], ["നിങ്ങൾ കഴിച്ചോ?", "Have you eaten?"], ["ഞാൻ ഉറങ്ങിയില്ല.", "I didn't sleep."]),
  S("future", ["ഞാൻ നാളെ വിളിക്കും.", "I'll call tomorrow."], ["അവർ വരുമോ?", "Will they come?"], ["അടുത്ത വർഷം വീണ്ടും കാണാം!", "See you again next year!"], ["ഞാൻ ചായ കുടിക്കില്ല.", "I won't drink tea."]),
  S("doing-now", ["അച്ഛൻ ഉറങ്ങുകയാണ്.", "Dad is sleeping."], ["ഞാൻ മലയാളം പഠിക്കുകയാണ്.", "I'm studying Malayalam."], ["മഴ പെയ്യുകയാണ്.", "It's raining now."], ["കുട്ടികൾ എന്താ ചെയ്യുന്നത്?", "What are the children doing?"]),
  S("comparing", ["ഈ റൂമാണ് നല്ലത്.", "This room is better."], ["ചേട്ടന് എന്നേക്കാൾ ഉയരമുണ്ട്.", "My older brother is taller than me."], ["ട്രെയിനാണ് ഏറ്റവും നല്ലത്.", "The train is the best."], ["വിലയിൽ വ്യത്യാസമുണ്ടോ?", "Is there a difference in the price?"]),
  S("connectors", ["ചായയും പഴംപൊരിയും.", "Tea and banana fritters."], ["ഞാൻ വരാം, പക്ഷേ നാളെ.", "I'll come, but tomorrow."], ["വെള്ളം മാത്രം മതി.", "Only water is enough."], ["മഴയുണ്ട്, അതുകൊണ്ട് ഞാൻ വരില്ല.", "There's rain, so I won't come."]),
  S("story", ["ആദ്യം ഞാൻ കൊച്ചിയിൽ പോയി.", "First I went to Kochi."], ["പിന്നെ മഴ തുടങ്ങി.", "Then the rain began."], ["ഞാൻ ഒരു കഥ പറയാം.", "I'll tell a story."], ["രാജാവ് എവിടെ പോയി?", "Where did the king go?"]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
