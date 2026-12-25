// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Malayalam), en (meaning), gloss: [English, Malayalam] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "aaa",
    title: "പല, പാല",
    titleEn: "Short and long",
    artist: "A chant · written for this app",
    source: '',
    video: '',
    about: "A long vowel lasts twice as long as a short one, and makes a different word. Clap once for short, and draw your hands apart for long.",
    sections: [
      { name: "Chant", lines: [
        { th: "പല, പാല", en: "many, a paala tree", gloss: [["many", "പല"], ["a paala tree", "പാല"]] },
        { th: "കര, കാര", en: "a shore, a thorn bush", gloss: [["a shore", "കര"], ["a thorn bush", "കാര"]] },
        { th: "മല, മാല", en: "a mountain, a garland", gloss: [["a mountain", "മല"], ["a garland", "മാല"]] },
      ] },
    ],
    words: [
      { id: "song-garland", en: "a garland", th: "മാല." },
    ],
  },
  {
    id: "kakke",
    title: "കാക്കേ കാക്കേ കൂടെവിടെ",
    titleEn: "Crow, crow, where is your nest?",
    artist: "Nursery rhyme · old and known to all",
    source: yt("കാക്കേ കാക്കേ കൂടെവിടെ"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The first verse of nearly every child in Kerala: a talk with the crow on the fence about her baby.",
    sections: [
      { name: "Rhyme", lines: [
        { th: "കാക്കേ കാക്കേ, കൂടെവിടെ?", en: "Crow, crow, where is your nest?", gloss: [["Crow", "കാക്കേ"], ["where is your nest", "കൂടെവിടെ"]] },
        { th: "കൂട്ടിനകത്തൊരു കുഞ്ഞുണ്ടോ?", en: "Is there a baby inside the nest?", gloss: [["Is there a baby", "കുഞ്ഞുണ്ടോ"], ["inside the nest", "കൂട്ടിനകത്തൊരു"]] },
        { th: "കുഞ്ഞിനു തീറ്റ കൊടുക്കാഞ്ഞാൽ", en: "If you don't give the baby food", gloss: [["If you don't give", "കൊടുക്കാഞ്ഞാൽ"], ["the baby", "കുഞ്ഞിനു"], ["food", "തീറ്റ"]] },
        { th: "കുഞ്ഞ് കിടന്ന് കരഞ്ഞീടും.", en: "the baby will lie there and cry.", gloss: [["the baby", "കുഞ്ഞ്"], ["lie", "കിടന്ന്"], ["will cry", "കരഞ്ഞീടും"]] },
      ] },
    ],
    words: [
      { id: "song-crow", en: "a crow", th: "കാക്ക." },
      { id: "song-nest", en: "a nest", th: "കൂട്." },
      { id: "song-baby", en: "a baby", th: "കുഞ്ഞ്." },
    ],
  },
  {
    id: "maveli",
    title: "മാവേലി നാടു വാണീടും കാലം",
    titleEn: "When Maveli ruled the land",
    artist: "Onam song · traditional",
    source: yt("മാവേലി നാടു വാണീടും കാലം"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "At Onam, Kerala remembers King Mahabali, Maveli for short, in whose time nobody lied and nobody was poor. Once a year he comes back to see his people.",
    sections: [
      { name: "Song", lines: [
        { th: "മാവേലി നാടു വാണീടും കാലം", en: "In the time when Maveli ruled the land", gloss: [["time", "കാലം"], ["Maveli", "മാവേലി"], ["ruled", "വാണീടും"], ["land", "നാടു"]] },
        { th: "മാനുഷരെല്ലാരും ഒന്നുപോലെ.", en: "all people were as one.", gloss: [["all people", "മാനുഷരെല്ലാരും"], ["as one", "ഒന്നുപോലെ"]] },
        { th: "ആമോദത്തോടെ വസിക്കും കാലം", en: "In that time they lived with joy", gloss: [["time", "കാലം"], ["they lived", "വസിക്കും"], ["with joy", "ആമോദത്തോടെ"]] },
        { th: "ആപത്തങ്ങാർക്കുമൊട്ടില്ലതാനും.", en: "and no harm came to anyone.", gloss: [["no harm came to anyone", "ആപത്തങ്ങാർക്കുമൊട്ടില്ലതാനും"]] },
      ] },
    ],
    words: [
      { id: "song-maveli", en: "Maveli, the good king of Onam", th: "മാവേലി." },
      { id: "song-as-one", en: "as one, all alike", th: "ഒന്നുപോലെ." },
      { id: "song-joy", en: "joy", th: "ആമോദം." },
    ],
  },
  {
    id: "omana",
    title: "ഓമനത്തിങ്കൾ കിടാവോ",
    titleEn: "Is this the darling baby moon?",
    artist: "Lullaby · Irayimman Thampi, about 1813",
    source: yt("ഓമനത്തിങ്കൾ കിടാവോ"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Written to rock a baby king of Travancore to sleep, and sung to every child since. The whole song asks what this child can be, one question after another.",
    sections: [
      { name: "Lullaby", lines: [
        { th: "ഓമനത്തിങ്കൾ കിടാവോ, നല്ല", en: "Is this the darling baby moon, a lovely", gloss: [["darling", "ഓമനത്തിങ്കൾ"], ["baby", "കിടാവോ"], ["lovely", "നല്ല"]] },
        { th: "കോമളത്താമരപ്പൂവോ?", en: "tender lotus flower?", gloss: [["tender lotus flower", "കോമളത്താമരപ്പൂവോ"]] },
        { th: "പൂവിൽ നിറഞ്ഞ മധുവോ, പരി-", en: "The honey that fills a flower, or the", gloss: [["honey", "മധുവോ"], ["fills", "നിറഞ്ഞ"], ["a flower", "പൂവിൽ"]] },
        { th: "പൂർണ്ണേന്ദു തന്റെ നിലാവോ?", en: "light of the full moon?", gloss: [["light", "നിലാവോ"], ["full moon", "പൂർണ്ണേന്ദു"]] },
      ] },
    ],
    words: [
      { id: "song-moon", en: "the moon", th: "തിങ്കൾ." },
      { id: "song-lotus", en: "a lotus flower", th: "താമരപ്പൂവ്." },
      { id: "song-moonlight", en: "moonlight", th: "നിലാവ്." },
    ],
  },
  {
    id: "psalm",
    title: "ദൈവം എന്റെ ഇടയൻ",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · in plain Malayalam, written for this course",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in simple words of today. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "ദൈവം എന്റെ ഇടയനാണ്,", en: "God is my shepherd,", gloss: [["God", "ദൈവം"], ["my", "എന്റെ"], ["shepherd", "ഇടയനാണ്"]] },
        { th: "എനിക്ക് ഒന്നിനും കുറവില്ല.", en: "I lack nothing.", gloss: [["I", "എനിക്ക്"], ["nothing", "ഒന്നിനും"], ["lack", "കുറവില്ല"]] },
        { th: "പച്ചപ്പുല്ലിൽ എനിക്ക് വിശ്രമം തരുന്നു,", en: "He gives me rest on green grass,", gloss: [["He gives", "തരുന്നു"], ["me", "എനിക്ക്"], ["rest", "വിശ്രമം"], ["green grass", "പച്ചപ്പുല്ലിൽ"]] },
        { th: "ശാന്തമായ വെള്ളത്തിനരികെ നടത്തുന്നു.", en: "He leads me beside quiet water.", gloss: [["He leads", "നടത്തുന്നു"], ["beside water", "വെള്ളത്തിനരികെ"], ["quiet", "ശാന്തമായ"]] },
      ] },
    ],
    words: [
      { id: "song-shepherd", en: "a shepherd", th: "ഇടയൻ." },
      { id: "song-rest", en: "rest", th: "വിശ്രമം." },
      { id: "song-quiet", en: "quiet, calm", th: "ശാന്തം." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
