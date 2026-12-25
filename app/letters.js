// The Malayalam script, for the Letters tab. It is written left to right, in round letters. Each consonant letter
// carries the vowel a (ക is ka); any other vowel after a consonant is a sign beside it: കാ kā, കി ki, കെ ke.
// A vowel at the start of a word has its own letter (അ, ആ, ഇ…). The crescent ് takes the vowel away, and some
// letters have a form of their own for that (ൻ, ൽ, ർ, ൾ, ൺ). The circle ം is m.
//
// Each item is one letter, or one vowel with its letter and its sign.
//   th      – the letter (and its sign), shown big on screen; its forms are separated by a space
//   name    – what the Malayalam voice says for it
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'curl', 'extra' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels1", title: "Letters 1 · a, i, u, short and long",
        items: [
          S("vowel", "അ", "അ", "a", "അ is a, the quick a of about. Every consonant letter already carries it, so after a consonant it has no sign: ക ka", ex("അമ്മ", "mum")),
          S("vowel", "ആ ാ", "ആ", "ā", "ആ is ā, as in father, held twice as long. After a consonant it is the sign ാ: കാ kā", ex("ആറ്", "six")),
          S("vowel", "ഇ ി", "ഇ", "i", "ഇ is i, as in bit. Its sign ി stands to the right: കി ki", ex("ഇത്", "this")),
          S("vowel", "ഈ ീ", "ഈ", "ī", "ഈ is ī, as in machine, held long: കീ kī", ex("ഈ", "this (before a thing)")),
          S("vowel", "ഉ ു", "ഉ", "u", "ഉ is u, as in put. Its sign ു hangs below: കു ku", ex("ഉപ്പ്", "salt")),
          S("vowel", "ഊ ൂ", "ഊ", "ū", "ഊ is ū, as in moon, held long: കൂ kū", ex("ഊണ്", "a rice meal")),
        ],
      },
      {
        key: "vowels2", title: "Letters 2 · e, ai, o, au",
        items: [
          S("vowel", "എ െ", "എ", "e", "എ is e, as in pet. Its sign െ is written before the consonant but said after it: കെ ke", ex("എവിടെ", "where")),
          S("vowel", "ഏ േ", "ഏ", "ē", "ഏ is ē, the e of they without the glide, held long. Its sign േ also stands before: കേ kē", ex("ഏഴ്", "seven")),
          S("vowel", "ഐ ൈ", "ഐ", "ai", "ഐ is ai, as in aisle: കൈ kai, which is also the word for a hand", ex("ഐഡിയ", "an idea")),
          S("vowel", "ഒ ൊ", "ഒ", "o", "ഒ is o, as in more but short. Its sign stands on both sides: കൊ ko", ex("ഒന്ന്", "one")),
          S("vowel", "ഓ ോ", "ഓ", "ō", "ഓ is ō, as in go, held long: കോ kō", ex("ഓണം", "Onam, the harvest feast")),
          S("vowel", "ഔ ൗ", "ഔ", "au", "ഔ is au, as in cow: കൗ kau. It is rare", ex("പൗഡർ", "powder")),
        ],
      },
      {
        key: "cons1", title: "Letters 3 · First consonants",
        items: [
          S("cons", "ക", "ക", "k", "ക is k, without a puff of air. Between two vowels it softens, close to g", ex("കട", "a shop")),
          S("cons", "ഗ", "ഗ", "g", "ഗ is g, as in go", ex("ഗ്ലാസ്", "a glass")),
          S("cons", "ച", "ച", "ch", "ച is ch, as in church", ex("ചായ", "tea")),
          S("cons", "ജ", "ജ", "j", "ജ is j, as in jam", ex("ജോലി", "work, a job")),
          S("cons", "ത", "ത", "th", "ത is written th in the guide, as Keralites write it, but it is a t with the tongue on the back of the top teeth, never the th of think. Between vowels it softens, close to the th of this", ex("തല", "a head")),
          S("cons", "ദ", "ദ", "d", "ദ is d with the tongue on the back of the top teeth", ex("ദൈവം", "God")),
          S("cons", "ന", "ന", "n", "ന is n", ex("നാല്", "four")),
          S("cons", "പ", "പ", "p", "പ is p, without a puff of air", ex("പാല്", "milk")),
          S("cons", "ബ", "ബ", "b", "ബ is b", ex("ബസ്", "a bus")),
          S("cons", "മ", "മ", "m", "മ is m", ex("മഴ", "rain")),
        ],
      },
      {
        key: "cons2", title: "Letters 4 · More consonants",
        items: [
          S("cons", "യ", "യ", "y", "യ is y, as in yes", ex("യാത്ര", "a journey")),
          S("cons", "ര", "ര", "r", "ര is a light r, a single tap of the tongue", ex("രണ്ട്", "two")),
          S("cons", "റ", "റ", "R", "റ is a strong r, rolled. The guide writes R", ex("കറി", "curry")),
          S("cons", "ല", "ല", "l", "ല is l, as in leaf", ex("ലൈറ്റ്", "a light")),
          S("cons", "വ", "വ", "v", "വ is v, said softly, between v and w", ex("വീട്", "a house")),
          S("cons", "ശ", "ശ", "sh", "ശ is sh, said with a smile, near the hiss of a kettle", ex("ശരി", "OK, right")),
          S("cons", "സ", "സ", "s", "സ is s, as in sun", ex("സമയം", "time")),
          S("cons", "ഹ", "ഹ", "h", "ഹ is h, as in home", ex("ഹോട്ടൽ", "a hotel, a place to eat")),
        ],
      },
      {
        key: "curl", title: "Letters 5 · With the tongue curled back",
        items: [
          S("curl", "ട", "ട", "T", "ട is T: t with the tip of the tongue curled back to the roof of the mouth", ex("ടീച്ചർ", "a teacher")),
          S("curl", "ഡ", "ഡ", "D", "ഡ is D: d with the tongue curled back", ex("ഡോക്ടർ", "a doctor")),
          S("curl", "ണ", "ണ", "N", "ണ is N: n with the tongue curled back", ex("പണി", "work")),
          S("curl", "ള", "ള", "L", "ള is L: l with the tongue curled back", ex("വെള്ളം", "water")),
          S("curl", "ഷ", "ഷ", "sh", "ഷ is a dark sh, with the tongue curled back", ex("ഇഷ്ടം", "a liking")),
          S("curl", "ഴ", "ഴ", "zh", "ഴ is written zh, but it is no z at all: curl the tongue back as if for an American r, touch nothing, and let the voice run. It is the last sound of Alappuzha's puzha, a river", ex("പുഴ", "a river")),
        ],
      },
      {
        key: "nose", title: "Letters 6 · Through the nose, and the letters without a vowel",
        items: [
          S("extra", "ങ", "ങ", "ng", "ങ is the ng of sing. It nearly always comes doubled, ങ്ങ", ex("എങ്ങനെ", "how")),
          S("extra", "ഞ", "ഞ", "ny", "ഞ is ny, as in canyon", ex("ഞാൻ", "I")),
          S("mark", "ം", "അം", "m", "ം, called അനുസ്വാരം, is m at the end of a word", ex("പഴം", "a banana, a fruit")),
          S("mark", "്", "ഇത്", "ŭ", "് is called ചന്ദ്രക്കല, a crescent moon. Over a letter it takes the vowel away. At the end of a word a very short ŭ is left, hardly a sound", ex("അത്", "that")),
          S("extra", "ൻ", "അൻ", "n", "ൻ is an n with no vowel. Malayalam has a few special letters like this, called ചില്ല്", ex("ഞാൻ", "I")),
          S("extra", "ൽ", "അൽ", "l", "ൽ is an l with no vowel. It looks very much like the 8 of English", ex("മുകളിൽ", "above")),
          S("extra", "ർ", "അർ", "r", "ർ is an r with no vowel", ex("ടീച്ചർ", "a teacher")),
          S("extra", "ൾ", "അൾ", "L", "ൾ is the curled L with no vowel", ex("ഇപ്പോൾ", "now")),
          S("extra", "ൺ", "അൺ", "N", "ൺ is the curled N with no vowel", ex("ഫോൺ", "a phone")),
        ],
      },
      {
        key: "puff", title: "Letters 7 · With a puff of air, and letters that join",
        items: [
          S("extra", "ഖ", "ഖ", "kh", "ഖ is k with a puff of air", ex("സുഖം", "comfort, health")),
          S("extra", "ഘ", "ഘ", "gh", "ഘ is g with a puff of air", ex("മേഘം", "a cloud")),
          S("extra", "ഥ", "ഥ", "th", "ഥ is ത with a puff of air", ex("കഥ", "a story")),
          S("extra", "ധ", "ധ", "dh", "ധ is ദ with a puff of air", ex("ബുധൻ", "Mercury, as in Wednesday")),
          S("extra", "ഫ", "ഫ", "f", "ഫ is f in English words, and p with a puff of air in words from Sanskrit", ex("ഫോൺ", "a phone")),
          S("extra", "ഭ", "ഭ", "bh", "ഭ is b with a puff of air", ex("ഭാര്യ", "a wife")),
          S("extra", "റ്റ", "റ്റ", "tt", "റ്റ is two strong r's on paper and an English t in the mouth, held long: tt", ex("ഒറ്റ", "single")),
          S("extra", "ന്റ", "ന്റ", "nt", "ന്റ is an n and an English t, said quickly, close to nd", ex("എന്റെ", "my")),
          S("extra", "ന്ന", "ന്ന", "nn", "ന്ന is a double n: when two of the same letter meet they join, and the sound is held", ex("ഒന്ന്", "one")),
          S("extra", "ക്ഷ", "ക്ഷ", "ksh", "ക്ഷ is k and sh joined into one letter", ex("പക്ഷേ", "but")),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
