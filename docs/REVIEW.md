# Checking the Malayalam: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Malayalam: *നിങ്ങൾ* with strangers, *നീ* with friends, and the English words people really use. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*എന്റെ പേര്* → *ente pērŭ*). It is made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Letters tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `im-fine` | *സുഖമാണ്*: what people answer, or *കുഴപ്പമില്ല*, *നന്നായിരിക്കുന്നു*? |
| `nice-to-meet` | *കണ്ടതിൽ സന്തോഷം*: natural when meeting someone? |
| `eaten` | *ഊണ് കഴിച്ചോ?*: still a greeting between neighbours? |
| `excuse-me` | *ചേട്ടാ* and *ചേച്ചീ* to a stranger of about your own age: fine? |
| `and-you` | *നിങ്ങൾക്കോ?* after *സുഖമാണോ?* |
| `give-please`, `one-tea` | *തരുമോ?* as the everyday please |
| `make-less` | *കുറച്ച് കുറയ്ക്കുമോ?*: what you would say in a market? |
| `auto` | *ഓട്ടം പോകുമോ?* to an auto driver |
| `married` | *എന്റെ കല്യാണം കഴിഞ്ഞു*: natural to a stranger? |
| `love-you` | *എനിക്ക് നിന്നെ ഇഷ്ടമാണ്*: explained rightly? |
| `help` | *രക്ഷിക്കണേ!*: what people really shout? |
| `allergic` | *നിലക്കടല* or *കപ്പലണ്ടി*? |
| `god-willing`, `god-bless`, `praise` | The faith unit: *ദൈവം അനുവദിച്ചാൽ*, *ദൈവം അനുഗ്രഹിക്കട്ടെ*, *ഈശോ മിശിഹായ്ക്ക് സ്തുതിയായിരിക്കട്ടെ*. Is it fair to everyone, and is it what believers say? |
| `promise` | *വാക്ക്!* alone, as a promise |
| `tea-and-snack` | *ചായയും കടിയും* |
| `story-over` | the end of a story: how do your stories end? |
| the guide's *th* and *d*, *t*, *T* | clear to a beginner? See the cards in Letters › Long and short. |
| *ŭ* | at the end of English words too (*ബസ്* basŭ): right? |
| `kakke`, `maveli`, `omana` (songs) | The words as you know them? There are several versions. |
| `psalm` | Psalm 23 in our own plain words, not from a printed Bible: is it natural and faithful? |
