// The language this app teaches. Everything the engine (app.js) needs to know about Malayalam is here.
//
// The pronunciation guide is made here from the Malayalam script, so there is nothing to keep in step by hand:
//   a i u e o are short, ā ī ū ē ō long, held about twice as long; ai as in aisle, au as in cow;
//   th and d touch the back of the top teeth (th is never the th of think); a plain t is the English t;
//   a capital T D N L is said with the tongue curled back; R is a strong r, zh the sound of പുഴ, a river;
//   a doubled letter is held: kk, tth, mm; ŭ at the end of a word is hardly a sound.
// Malayalam is written nearly as it is said, so the rules cover almost everything; the rest is in SAID.
(function () {
  const VIRAMA = '\u0D4D', DOT = '\u0D02';
  const CONS = {
    'ക': 'k', 'ഖ': 'kh', 'ഗ': 'g', 'ഘ': 'gh', 'ങ': 'ng', 'ച': 'ch', 'ഛ': 'chh', 'ജ': 'j', 'ഝ': 'jh', 'ഞ': 'ny',
    'ട': 'T', 'ഠ': 'Th', 'ഡ': 'D', 'ഢ': 'Dh', 'ണ': 'N', 'ത': 'th', 'ഥ': 'th', 'ദ': 'd', 'ധ': 'dh', 'ന': 'n',
    'പ': 'p', 'ഫ': 'f', 'ബ': 'b', 'ഭ': 'bh', 'മ': 'm', 'യ': 'y', 'ര': 'r', 'റ': 'R', 'ല': 'l', 'ള': 'L', 'ഴ': 'zh', 'വ': 'v',
    'ശ': 'sh', 'ഷ': 'sh', 'സ': 's', 'ഹ': 'h',
  };
  const CHILLU = { 'ൻ': 'n', 'ൽ': 'l', 'ർ': 'r', 'ൾ': 'L', 'ൺ': 'N', 'ൿ': 'k' };   // a consonant with no vowel
  const VOWEL = { 'അ': 'a', 'ആ': 'ā', 'ഇ': 'i', 'ഈ': 'ī', 'ഉ': 'u', 'ഊ': 'ū', 'ഋ': 'ru', 'എ': 'e', 'ഏ': 'ē', 'ഐ': 'ai', 'ഒ': 'o', 'ഓ': 'ō', 'ഔ': 'au' };
  const MATRA = { 'ാ': 'ā', 'ി': 'i', 'ീ': 'ī', 'ു': 'u', 'ൂ': 'ū', 'ൃ': 'ru', 'െ': 'e', 'േ': 'ē', 'ൈ': 'ai', 'ൊ': 'o', 'ോ': 'ō', 'ൗ': 'au', 'ൌ': 'au' };
  const LONG = new Set(['ā', 'ī', 'ū', 'ē', 'ō']);
  // Two letters that meet and are said another way than each alone: [the pair, the first, the second].
  const PAIRS = {
    'ങങ': ['', 'ng'], 'ഞഞ': ['n', 'ny'], 'ചച': ['c', 'ch'], 'ചഛ': ['c', 'ch'], 'തത': ['t', 'th'], 'തഥ': ['t', 'th'], 'ദധ': ['d', 'dh'], 'ഴഴ': ['', 'zh'],
    'ററ': ['t', 't'], 'നറ': ['n', 't'], 'ൻറ': ['n', 't'], 'ണട': ['N', 'D'], 'ഞച': ['n', 'j'], 'മപ': ['m', 'b'], 'ങക': ['n', 'k'], 'ശശ': ['s', 'sh'],
  };
  // Words not said the way the rules say: the first letters of a word (key), and how they are said. The
  // longest key that starts the word counts; the rest of the word follows the rules.
  const SAID = {
    'സ്റ്റ': 'sta', 'സ്റ്റേ': 'stē', 'സ്റ്റോ': 'stō', 'സ്റ്റ്യൂ': 'styū', 'എടിഎം': 'e-Ti-em', 'നഴ്': 'nar', 'പേഴ്': 'pēr', 'പാഴ്': 'pār', 'കമ്പ്യൂ': 'kampyū', 'ഹായ്': 'hāy',
  };
  const SAID_KEYS = Object.keys(SAID).sort((a, b) => b.length - a.length);
  const NFC = s => s.normalize('NFC');
  const isCons = c => c in CONS;

  // A word as a list of sounds: consonants and vowels, each with the Malayalam it comes from.
  //   { t: 'C', r: 'k', src, base } · { t: 'V', r: 'a', inherent, src }
  function segments(w) {
    const ch = [...NFC(w)], out = [];
    const end = i => ch.slice(i).every(c => c === '\u200C' || c === '\u200D') || ch[i] === '-';
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i];
      if (isCons(c)) {
        const bare = ch[i + 1] === VIRAMA;                        // no vowel after it
        if (bare && end(i + 2)) {                                 // at the end of a word: the very short ŭ
          out.push({ t: 'C', r: CONS[c], src: c, base: c }, { t: 'V', r: 'ŭ', src: VIRAMA }); i++;
        } else {
          out.push({ t: 'C', r: CONS[c], src: bare ? c + VIRAMA : c, base: c });
          if (bare) i++;
          else if (ch[i + 1] in MATRA) {
            out.push({ t: 'V', r: MATRA[ch[i + 1]], src: ch[i + 1] }); i++;
            if (ch[i + 1] === VIRAMA) { out[out.length - 1].src += VIRAMA; i++; }   // ു് : the old way to write ŭ
          } else out.push({ t: 'V', r: 'a', inherent: true, src: '' });
        }
      } else if (c in CHILLU) out.push({ t: 'C', r: CHILLU[c], src: c, base: c });
      else if (c in VOWEL) out.push({ t: 'V', r: VOWEL[c], src: c, initial: true });
      else if (c === DOT) out.push({ t: 'C', r: 'കഖഗഘ'.includes(ch[i + 1] || ' ') ? 'n' : 'm', src: c, base: c });
      else if (c === '-') out.push({ t: '-', r: '-', src: '-' });
      else if (c === '\u200C' || c === '\u200D') { if (out.length) out[out.length - 1].src += c; }   // only for the look
    }
    out.forEach((s, i) => {
      const p = s.base && out[i + 1]?.base && PAIRS[s.base + out[i + 1].base];
      if (p && (s.src.includes(VIRAMA) || s.base === 'ൻ')) { s.r = p[0]; out[i + 1].r = p[1]; }
    });
    return out;
  }

  // One word in the guide's letters.
  function word(w) {
    const key = NFC(w);
    if (key.includes('-')) return key.split('-').map(p => (p ? word(p) : '')).join('-');
    const k = SAID_KEYS.find(k => key.startsWith(k) && !/^[\u0D3E-\u0D4D]/.test(key.slice(k.length)));
    const all = segments(key);
    if (!k) return all.map(s => s.r).join('');
    // the rest, said by the rules, with its place in the whole word
    let n = 0, at = 0;
    while (at < all.length && (n < k.length || !all[at].src)) n += all[at++].src.length;
    return SAID[k] + all.slice(at).map(s => s.r).join('');
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Malayalam, text in the guide).
  function syllables(w) {
    const seg = segments(w).filter(s => s.t !== '-');
    const vi = seg.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    if (!vi.length) return [{ ch: w, text: word(w), long: false }];
    const groups = vi.map(() => []);
    // consonants between two vowels: one goes to the next syllable, the rest close the one before
    let k = 0;
    seg.forEach((s, i) => {
      if (s.t === 'V') { groups[k].push(s); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(s); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null || i === nextV - 1) groups[k].push(s); else groups[k - 1].push(s);
    });
    return groups.map(g => {
      const v = g.find(s => s.t === 'V');
      return { ch: g.map(s => s.src).join(''), text: g.map(s => s.r).join(''), long: LONG.has(v.r) };
    });
  }

  const LETTER = '\u0D02-\u0D63\u0D7A-\u0D7F\u200C\u200D';
  const WORD = new RegExp(`[${LETTER}]+(?:-[${LETTER}]+)*`, 'g');

  const api = {
    code: 'ml',
    bcp47: 'ml-IN',
    name: 'Malayalam',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Midhun and Sobhana, until native
    // recordings replace them).
    speakers: { male: 'Arun', female: 'Meera' },
    testPhrase: 'നമസ്കാരം! സുഖമാണോ?',
    // Anything that is not part of a word: Malayalam letters and signs are, and a hyphen inside a word.
    notLetters: new RegExp(`[^${LETTER}-]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without punctuation or spaces.
    speechNorm: s => NFC(s).replace(/[\s.,!?…'"“”:;()—–-]/g, ''),
    syncUrl: 'https://learn-malayalam-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces (ആ ാ: the letter and its vowel sign).
    part(it, text) {
      const t = [...NFC(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NFC(it.th).replace(/\u25CC/g, '').split(/\s+/)).filter(Boolean).map(f => [...NFC(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) for (let j = 0; j < f.length; j++) marks[i + j] = true;
      }
      return marks;
    },

    // The Letters tab: the Malayalam script.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'vowel', cons: 'letter', curl: 'letter', extra: 'letter', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Malayalam letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NFC(text).replace(WORD, word).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (Malayalam has no capitals).
    wordKey(text, from, to) {
      return NFC(text.slice(from, to)).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables,
    word,
    segments,

    // {m|f} is the speaker's form (names), {>m|f} the listener's: {>ചേട്ടാ|ചേച്ചീ}, what you call a man | a woman.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
