# Learn Malayalam by Ear

*കേട്ടു കേട്ട് മലയാളം പഠിക്കാം*

A free, audio-first course in **spoken Malayalam**, the language of Kerala, learned **by listening and speaking,
with no reading required at the start**. **Every phrase comes with a pronunciation guide in English letters**:
*എന്റെ പേര്* is *ente pērŭ*. *ē* is held long, a doubled letter is held, and capitals are said with the tongue
curled back (*T*, *D*, *N*, *L*).

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Malayalam.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Malayalam script, a group of letters at a time, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the Malayalam by `app/lang.js`, so there is nothing to keep in step by
  hand. Letters that change when they meet are in `PAIRS` (*റ്റ* tt, *ന്റ* nt, *ണ്ട* ND, *മ്പ* mb), and the few words
  that break the rules in `SAID`. *ŭ* is the very short sound at the end of *അത്*.
- **Long and short** vowels make different words: *മല* mala is a mountain, *മാല* māla a garland. **Letters › Long and
  short** shows where the long vowel is in a word, pairs that differ only by it, and the sounds that surprise a
  beginner; **Listen › Long or short** trains the ear.
- **Letters** ([app/letters.js](app/letters.js)): 55 cards in 7 groups: the vowels with their signs, the
  consonants, the ones curled back, the ones that end a word without a vowel, and letters that join. **Read** shows
  phrases you know by ear in the Malayalam script.
- **Listen › Tricky sounds:** 17 pairs one sound apart: *th n l* or *T N L* (*കുത്തി* / *കുട്ടി*), single or double
  (*കളി* / *കള്ളി*), *r* or *R* (*കര* / *കറ*), *L* or *zh* (*വാള* / *വാഴ*), long or short (*വിട്* / *വീട്*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Malayalam → English) and *How do you say…?* (English → Malayalam).
- **Polite and friendly.** With people you don't know, *നിങ്ങൾ*, or no word for you at all; with children and close
  friends, *നീ*. Each meaning says which one a phrase is.
- **A man and a woman** say the same words, and the verb never changes for who does it. Strangers are called by family
  names, and those change: *ചേട്ടാ*, older brother, to a man; *ചേച്ചീ*, older sister, to a woman.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word families and stories** (Words › Families): *ആഴ്ച*, a day of the week, in the days named for the sun, the
  moon and the planets; *ഇവിടെ, അവിടെ, എവിടെ*, here, there, where; words the Portuguese ships left behind.
- **Songs:** a chant of long and short, the rhyme *കാക്കേ കാക്കേ*, the Onam song of the good king Maveli, the start of
  Irayimman Thampi's lullaby *ഓമനത്തിങ്കൾ കിടാവോ*, and Psalm 23:1–2 in plain Malayalam, written for this course.

### The voices

Microsoft's Malayalam neural voices, Midhun (called Arun here) and Sobhana (Meera), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 550 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 55 letter cards, 17 sound pairs, 43 word stories and 10 word families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Malayalam the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Letters tab
app/tones.js            long and short, the sound cards and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/ml.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('i-want-tea', 'I want tea', 'എനിക്ക് ചായ വേണം.', 'Literally: to me, tea is wanted.'),
I('excuse-me', 'excuse me!', '{>ചേട്ടാ|ചേച്ചീ}!'),   // to a man | to a woman
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
