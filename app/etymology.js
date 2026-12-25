// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Malayalam is a Dravidian language, a cousin of Malayalam and Kannada and no relation of Hindi, but it has taken
// thousands of words from Sanskrit, and more from Persian, Arabic and English. It builds words by adding
// pieces at the end.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Malayalam or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones Malayalam teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "നമസ്കാരം": { en: "hello", parts: [["നമഃ", null, "a bow (Sanskrit)"], ["കാരം", null, "a making"]], note: "The making of a bow." },
  "മലയാളം": { en: "Malayalam", parts: [["മല", null, "a mountain"], ["ആളം", null, "a deep place, the sea"]], note: "The land between the mountains and the sea gave its name to the language." },
  "കേരളം": { en: "Kerala", parts: [["കേരളം", null, "perhaps from ചേര, the Chera kings"]], note: "Many people hear കേരം, a coconut palm, in it, and it suits the place." },
  "ചായക്കട": { en: "a tea shop", parts: [["ചായ", null, "tea"], ["കട", null, "a shop"]] },
  "കോഴിക്കറി": { en: "chicken curry", parts: [["കോഴി", null, "a chicken"], ["കറി", null, "curry"]], note: "English got the word curry from here: കറി." },
  "പച്ചക്കറി": { en: "vegetables", parts: [["പച്ച", null, "green, fresh"], ["കറി", null, "curry"]] },
  "പഴംപൊരി": { en: "a banana fritter", parts: [["പഴം", null, "a ripe banana"], ["പൊരി", null, "something fried"]] },
  "ചൂടുവെള്ളം": { en: "hot water", parts: [["ചൂട്", null, "heat"], ["വെള്ളം", null, "water"]] },
  "തലവേദന": { en: "a headache", parts: [["തല", null, "a head"], ["വേദന", null, "pain"]] },
  "വയറുവേദന": { en: "a stomach ache", parts: [["വയറ്", null, "a stomach"], ["വേദന", null, "pain"]] },
  "മഴക്കാലം": { en: "the rainy season", parts: [["മഴ", null, "rain"], ["കാലം", null, "time, season"]] },
  "മഴക്കാർ": { en: "a rain cloud", parts: [["മഴ", null, "rain"], ["കാർ", null, "a dark cloud"]] },
  "കാലാവസ്ഥ": { en: "the weather", parts: [["കാലം", null, "time, season"], ["അവസ്ഥ", null, "a state"]] },
  "ജലദോഷം": { en: "a cold", parts: [["ജലം", null, "water (Sanskrit)"], ["ദോഷം", null, "a fault, harm"]] },
  "ആശുപത്രി": { en: "a hospital", parts: [["hospital", null, "from Portuguese or English"]], note: "The word came by ship, and was worn smooth." },
  "അടിപൊളി": { en: "great!", parts: [["അടി", null, "a blow"], ["പൊളി", null, "break"]], note: "Student talk that became everybody's." },
  "സ്വാഗതം": { en: "welcome", parts: [["സു", null, "well (Sanskrit)"], ["ആഗതം", null, "come"]] },
  "ശുഭരാത്രി": { en: "good night", parts: [["ശുഭം", null, "good, blessed"], ["രാത്രി", null, "night"]] },
  "സമാധാനം": { en: "peace", parts: [["സം", null, "together (Sanskrit)"], ["ആധാനം", null, "a setting down"]] },
  "പതിനൊന്ന്": { en: "eleven", parts: [["പത്ത്", null, "ten"], ["ഒന്ന്", null, "one"]] },
  "പന്ത്രണ്ട്": { en: "twelve", parts: [["പത്ത്", null, "ten"], ["രണ്ട്", null, "two"]] },
  "ഇരുപത്": { en: "twenty", parts: [["ഇരു", null, "two"], ["പത്ത്", null, "ten"]] },
  "മുപ്പത്": { en: "thirty", parts: [["മൂന്ന്", null, "three"], ["പത്ത്", null, "ten"]] },
  "അമ്പത്": { en: "fifty", parts: [["അഞ്ച്", null, "five"], ["പത്ത്", null, "ten"]] },
  "ഒമ്പത്": { en: "nine", parts: [["ഒന്ന്", null, "one"], ["പത്ത്", null, "ten"]], note: "One less than ten." },
  "മൂന്നര": { en: "half past three", parts: [["മൂന്ന്", null, "three"], ["അര", null, "a half"]] },
  "രണ്ടേകാൽ": { en: "quarter past two", parts: [["രണ്ട്", null, "two"], ["കാൽ", null, "a quarter"]] },
  "മണിക്കൂർ": { en: "an hour", parts: [["മണി", null, "a bell"], ["കൂർ", null, "a part, a share"]] },
  "മറ്റന്നാൾ": { en: "the day after tomorrow", parts: [["മറ്റ്", null, "other"], ["നാൾ", null, "a day"]] },
  "അപ്പൂപ്പൻ": { en: "grandpa", parts: [["അപ്പൻ", null, "father, twice over"]] },
  "അമ്മൂമ്മ": { en: "grandma", parts: [["അമ്മ", null, "mother, twice over"]] },
  "സാരമില്ല": { en: "it's all right", parts: [["സാരം", null, "substance, weight"], ["ഇല്ല", null, "there isn't"]] },
  "കുഴപ്പമില്ല": { en: "no problem", parts: [["കുഴപ്പം", null, "a mess, trouble"], ["ഇല്ല", null, "there isn't"]] },
  "മനസ്സിലായി": { en: "I understood", parts: [["മനസ്സ്", null, "the mind"], ["ആയി", null, "became"]] },
  "എനിക്കറിയാം": { en: "I know", parts: [["എനിക്ക്", null, "to me"], ["അറിയാം", null, "is known"]] },
  "അതുകൊണ്ട്": { en: "so, that's why", parts: [["അത്", null, "that"], ["കൊണ്ട്", null, "by, with"]] },
  "അല്ലെങ്കിൽ": { en: "or", parts: [["അല്ല", null, "isn't"], ["എങ്കിൽ", null, "if"]] },
  "പുതുവത്സരം": { en: "a new year", parts: [["പുതു", null, "new"], ["വത്സരം", null, "a year (Sanskrit)"]] },
  "വിമാനം": { en: "an aeroplane", parts: [["വിമാനം", null, "a flying chariot, in the old poems"]] },
  "മനോഹരം": { en: "beautiful", parts: [["മനസ്സ്", null, "the mind"], ["ഹരം", null, "that carries away"]] },
  "ഹർത്താൽ": { en: "a strike, a shutdown", parts: [["ഹർത്താൽ", null, "from Gujarati: shops locked"]], note: "Gandhi made the word known all over India." },
  "ജനാല": { en: "a window", parts: [["janela", null, "a window (Portuguese)"]], note: "Portuguese ships reached Calicut in 1498, and left words behind." },
  "അലമാര": { en: "a cupboard", parts: [["armário", null, "a cupboard (Portuguese)"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "ആഴ്ച", en: "a day of the week", words: [["ഞായറാഴ്ച", null, "Sunday"], ["തിങ്കളാഴ്ച", null, "Monday"], ["ചൊവ്വാഴ്ച", null, "Tuesday"], ["ബുധനാഴ്ച", null, "Wednesday"], ["വ്യാഴാഴ്ച", null, "Thursday"], ["വെള്ളിയാഴ്ച", null, "Friday"], ["ശനിയാഴ്ച", null, "Saturday"], ["രണ്ടാഴ്ച", null, "two weeks"]] },
  { root: "കാലം", en: "time, a season", words: [["മഴക്കാലം", null, "the rainy season"], ["വേനൽക്കാലം", null, "the hot season"], ["തണുപ്പുകാലം", null, "the cold season"], ["കാലാവസ്ഥ", null, "weather"]] },
  { root: "കറി", en: "curry", words: [["മീൻ കറി", null, "fish curry"], ["കോഴിക്കറി", null, "chicken curry"], ["പച്ചക്കറി", null, "vegetables"]] },
  { root: "ഇ-, അ-, എ-", en: "this, that, which?", words: [["ഇത്", null, "this"], ["അത്", null, "that"], ["ഏത്", null, "which?"], ["ഇവിടെ", null, "here"], ["അവിടെ", null, "there"], ["എവിടെ", null, "where?"], ["ഇങ്ങനെ", null, "like this"], ["അങ്ങനെ", null, "like that"], ["എങ്ങനെ", null, "how?"], ["ഇപ്പോൾ", null, "now"], ["അപ്പോൾ", null, "then"], ["എപ്പോൾ", null, "when?"]] },
  { root: "-ഉണ്ട്, -ഇല്ല", en: "there is, there isn't", words: [["സമയമുണ്ട്", null, "I have time"], ["സമയമില്ല", null, "I don't have time"], ["ചൂടുണ്ട്", null, "it's hot"], ["സാരമില്ല", null, "it's all right"], ["ഒന്നുമില്ല", null, "nothing"]] },
  { root: "വേദന", en: "pain", words: [["തലവേദന", null, "a headache"], ["വയറുവേദന", null, "a stomach ache"], ["പല്ലുവേദന", null, "a toothache"], ["നടുവേദന", null, "a backache"]] },
  { root: "പത്ത്", en: "ten", words: [["പതിനൊന്ന്", null, "eleven"], ["പന്ത്രണ്ട്", null, "twelve"], ["ഇരുപത്", null, "twenty"], ["മുപ്പത്", null, "thirty"], ["അമ്പത്", null, "fifty"]] },
  { root: "വീട്", en: "a house", words: [["വീട്", null, "a house, home"], ["വീട്ടിൽ", null, "at home"], ["വീട്ടിലേക്ക്", null, "to the house"], ["വീട്ടുകാർ", null, "the people of the house, the family"]] },
  { root: "words from Portuguese", en: "left by the ships", words: [["ജനാല", null, "a window"], ["അലമാര", null, "a cupboard"], ["മേശ", null, "a table"], ["ചാവി", null, "a key"], ["വരാന്ത", null, "a veranda"]] },
  { root: "words English took", en: "from this coast", words: [["കറി", null, "curry"], ["തേക്ക്", null, "teak"], ["മാങ്ങ", null, "a mango"], ["കയർ", null, "a rope: coir"], ["ചക്ക", null, "a jackfruit"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
