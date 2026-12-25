// Long and short vowels and the tricky sounds of Malayalam, for the Long and short page (Letters › Long and
// short), Listen › Long or short, and Listen › Tricky sounds.
//
// Every Malayalam vowel but ai and au comes short (a i u e o) and long (ā ī ū ē ō), and the length is part of
// the word: മല mala is a mountain, മാല māla a garland. The long ones are held about twice as long. The pages
// here draw a word syllable by syllable with its long vowels raised; a word with exactly one long vowel goes
// into the ear drill, which asks where it is.
//
//   check(word)        a word's syllables, which are long, and where the long vowel is (if only one)
//   CHART              words of two and three syllables, by where their one long vowel is
//   CONTRASTS          pairs that differ only in the length of a vowel, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Long vowel 1st', 2: 'Long vowel 2nd', 3: 'Long vowel 3rd', 4: 'Long vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable is the long one', 2: 'the second syllable is the long one', 3: 'the third syllable is the long one', 4: 'the fourth syllable is the long one' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^\u0D02-\u0D7F]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with a long vowel' : 'with a short vowel'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), all short: said quickly, ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, is long; hold it a little. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} are long. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'long first' },
      { key: '2', label: '2nd', sub: 'long second' },
      { key: '3', label: '3rd', sub: 'long third' },
    ],
    rows: {
      '2 syllables': { 1: [W('ചായ', null, 'tea'), W('നാളെ', null, 'tomorrow')], 2: [W('ഹലോ', null, 'hello (on the phone)'), W('ഇതാ', null, 'here it is')], 3: [] },
      '3 syllables': { 1: [W('ചേട്ടത്തി', null, 'a brother\'s wife'), W('രാവിലെ', null, 'in the morning')], 2: [W('വിമാനം', null, 'an aeroplane'), W('കൊട്ടാരം', null, 'a palace')], 3: [W('പറയൂ', null, 'please say'), W('കഴിക്കൂ', null, 'please eat')] },
    },
  };

  // Words that differ only in the length of one vowel. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'mala', title: 'മല, മാല', note: 'mala, short: a mountain. māla, long: a garland. Hold the long one about twice as long.', words: [W('മല', null, 'a mountain'), W('മാല', null, 'a garland, a necklace')] },
    { key: 'kara', title: 'കര, കാര', note: 'kara, the shore; kāra, a thorn bush.', words: [W('കര', null, 'a shore, the land'), W('കാര', null, 'a thorn bush')] },
    { key: 'vid', title: 'വിട്, വീട്', note: 'viTŭ, let go: a short i, as in bit. vīTŭ, a house: a long ī, as in machine.', words: [W('വിട്', null, 'let go!'), W('വീട്', null, 'a house, home')] },
    { key: 'kodi', title: 'കൊടി, കോടി', note: 'koTi, a flag; kōTi, a crore: ten million.', words: [W('കൊടി', null, 'a flag'), W('കോടി', null, 'ten million')] },
    { key: 'thadi', title: 'തടി, താടി', note: 'thaTi, wood; thāTi, a beard.', words: [W('തടി', null, 'wood; fatness'), W('താടി', null, 'a beard, a chin')] },
    { key: 'pala', title: 'പല, പാല', note: 'pala, many; pāla, the tree where, stories say, the spirits live.', words: [W('പല', null, 'many, several'), W('പാല', null, 'a paala tree, with scented white flowers')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Long and short page, one card each.
  const CHANGES = [
    { key: 'zh', title: 'ഴ, the famous sound', note: 'The guide writes zh, but it is no z. Curl the tongue back as if for an American r, touch nothing, and let the voice run. It is in the name of the town ആലപ്പുഴ and in the word for rain. Many people from other parts of India can\'t say it either, so nobody will mind.',
      words: [W('മഴ', null, 'rain'), W('പുഴ', null, 'a river'), W('പഴം', null, 'a banana, a fruit'), W('ഏഴ്', null, 'seven')] },
    { key: 'curl', title: 'Two kinds of t, d, n and l', note: 'ത, ദ and ന touch the back of the top teeth: the guide writes th, d, n. ട, ഡ, ണ and ള curl the tongue back to the roof of the mouth: T, D, N, L.',
      words: [W('പത്ത്', null, 'ten'), W('പാട്ട്', null, 'a song'), W('നന്ദി', null, 'thank you'), W('രണ്ട്', null, 'two'), W('നല്ല', null, 'good'), W('വെള്ളം', null, 'water')] },
    { key: 'double', title: 'Hold the doubled letters', note: 'Two of the same letter are written joined together, and it is one long sound: stay on it before you go on. കളി kaLi is a game, കള്ളി kaLLi a woman thief.',
      words: [W('അമ്മ', null, 'mum'), W('ഇല്ല', null, 'there isn\'t'), W('കുട്ടി', null, 'a child'), W('പച്ച', null, 'green')] },
    { key: 'rr', title: 'A light r and a strong R', note: 'ര is one light tap. റ is a strong, rolled r, and the guide writes R. കര is a shore, and കറ a stain.',
      words: [W('അര', null, 'a half'), W('ആറ്', null, 'six'), W('രാവിലെ', null, 'in the morning'), W('കറി', null, 'curry')] },
    { key: 'tt', title: 'റ്റ is an English t', note: 'Two strong r\'s on paper, റ്റ, are said as a long English t, with the tongue behind the teeth. And ന്റ is n and that same t, quick, close to nd.',
      words: [W('കാറ്റ്', null, 'wind'), W('തെറ്റ്', null, 'a mistake'), W('ടിക്കറ്റ്', null, 'a ticket'), W('എന്റെ', null, 'my')] },
    { key: 'half-u', title: 'The half u at the end', note: 'A word that ends in a consonant with the crescent ് over it finishes in a very short ŭ, with the lips relaxed: hardly a sound, just a way to let go. English words get it too.',
      words: [W('അത്', null, 'that'), W('നാല്', null, 'four'), W('എനിക്ക്', null, 'to me'), W('ബസ്', null, 'a bus')] },
    { key: 'soft', title: 'Soft in the middle', note: 'A single k, ch, T, th or p between two vowels goes soft: in quick talk കട, a shop, is close to kaDa, and അതെ, yes, close to adhe. Doubled ones stay hard: പത്ത്, പാട്ട്. The guide keeps to the spelling.',
      words: [W('അതെ', null, 'yes, it is'), W('വീട്', null, 'a house'), W('പക', null, 'a grudge'), W('പക്ഷേ', null, 'but')] },
    { key: 'nose', title: 'After an n or m', note: 'After its own nasal a hard letter is voiced: രണ്ട് is raNDŭ, അഞ്ച് is anjŭ, അമ്പലം is ambalam. The guide writes them as they are said.',
      words: [W('രണ്ട്', null, 'two'), W('അഞ്ച്', null, 'five'), W('അമ്പലം', null, 'a temple'), W('അമ്പത്', null, 'fifty')] },
    { key: 'chillu', title: 'Letters that end without a vowel', note: 'Five letters have a shape of their own for when no vowel follows: ൻ n, ൽ l, ർ r, ൾ L, ൺ N. They are called ചില്ല്.',
      words: [W('ഞാൻ', null, 'I'), W('ഹോട്ടൽ', null, 'a hotel, a place to eat'), W('ടീച്ചർ', null, 'a teacher'), W('ഇപ്പോൾ', null, 'now'), W('ഫോൺ', null, 'a phone')] },
    { key: 'join', title: 'Words run together', note: 'Malayalam loves to join: സമയം, time, and ഉണ്ട്, there is, become സമയമുണ്ട്. Little words hang on the end of big ones, and a whole sentence can be one word. Listen for the piece you know.',
      words: [W('സമയമുണ്ട്', null, 'there is time'), W('ഹോട്ടലിലാണ്', null, 'it is at the hotel'), W('എനിക്കറിയില്ല', null, 'I don\'t know'), W('റൂമുണ്ടോ', null, 'is there a room')] },
    { key: 'spoken', title: 'Spoken quickly', note: 'What books write as എന്താണ്, what is it, is said എന്താ; എവിടെയാണ്, where is it, is എവിടെയാ. This course teaches what people say, spelled as they say it. From north to south Kerala speaks in many ways, and everyone understands this one.',
      words: [W('എന്താ', null, 'what is it'), W('എന്താണ്', null, 'what is it (careful, written)'), W('എവിടെയാ', null, 'where is it'), W('എവിടെയാണ്', null, 'where is it (careful, written)')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'mala', kind: 'long', title: 'മല or മാല', words: [W('മല', null, 'a mountain'), W('മാല', null, 'a garland')] },
    { key: 'vid', kind: 'long', title: 'വിട് or വീട്', words: [W('വിട്', null, 'let go!'), W('വീട്', null, 'a house')] },
    { key: 'kodi', kind: 'long', title: 'കൊടി or കോടി', words: [W('കൊടി', null, 'a flag'), W('കോടി', null, 'ten million')] },
    { key: 'kutti', kind: 'curl', title: 'കുത്തി or കുട്ടി', words: [W('കുത്തി', null, 'pricked, stabbed'), W('കുട്ടി', null, 'a child')] },
    { key: 'patti', kind: 'curl', title: 'പത്തി or പട്ടി', words: [W('പത്തി', null, 'a snake\'s hood'), W('പട്ടി', null, 'a dog')] },
    { key: 'muttu', kind: 'curl', title: 'മുത്ത് or മുട്ട്', words: [W('മുത്ത്', null, 'a pearl'), W('മുട്ട്', null, 'a knee')] },
    { key: 'vela', kind: 'curl', title: 'വേല or വേള', words: [W('വേല', null, 'work; a temple feast'), W('വേള', null, 'a time, an occasion')] },
    { key: 'kala', kind: 'curl', title: 'കല or കള', words: [W('കല', null, 'art'), W('കള', null, 'a weed')] },
    { key: 'kani', kind: 'curl', title: 'കനി or കണി', words: [W('കനി', null, 'a fruit (in poems)'), W('കണി', null, 'the first sight of the new year')] },
    { key: 'kali', kind: 'double', title: 'കളി or കള്ളി', words: [W('കളി', null, 'a game'), W('കള്ളി', null, 'a woman thief')] },
    { key: 'puli', kind: 'double', title: 'പുളി or പുള്ളി', words: [W('പുളി', null, 'tamarind, sourness'), W('പുള്ളി', null, 'a spot; a fellow')] },
    { key: 'mudi', kind: 'double', title: 'മുടി or മുട്ടി', words: [W('മുടി', null, 'hair'), W('മുട്ടി', null, 'knocked')] },
    { key: 'kara', kind: 'r', title: 'കര or കറ', words: [W('കര', null, 'a shore'), W('കറ', null, 'a stain')] },
    { key: 'ara', kind: 'r', title: 'അര or അറ', words: [W('അര', null, 'a half'), W('അറ', null, 'a storeroom')] },
    { key: 'kari', kind: 'r', title: 'കരി or കറി', words: [W('കരി', null, 'soot, charcoal'), W('കറി', null, 'curry')] },
    { key: 'vazha', kind: 'zh', title: 'വാള or വാഴ', words: [W('വാള', null, 'a kind of fish'), W('വാഴ', null, 'a banana plant')] },
    { key: 'kazhi', kind: 'zh', title: 'കളി or കഴി', words: [W('കളി', null, 'a game'), W('കഴി', null, 'eat!')] },
  ];
  const KINDS = { long: 'short or long', curl: 'th n l or T N L', double: 'single or double', r: 'r or R', zh: 'L or zh' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Long' : 'Short';
    return longs ? `${longs} long` : 'All short';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
