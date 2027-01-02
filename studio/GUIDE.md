# The first 5 seconds (most important rule, asked for by the user on 1 January 2027)
Many viewers swipe away in the first 3 seconds (Instagram: about 27-34%). So never open with a calm "In my town, ...". Open in the middle of the craziest moment, and only then explain the town.

- **Second 0:** the very first frame already shows something impossible or dangerous, big in the frame and moving. No empty street, no slow zoom, no greeting. The first spoken word starts before 0.2 s.
- **Seconds 0-2:** one short line of 3-7 words that makes people ask "what?!" or "what happens next?". A warning, a disaster or an impossible fact: "Do not make my cloud cry!", "This man just lost his head!".
- **Seconds 2-5:** a payoff or a twist, not an explanation. The flood comes; the head talks from the shelf; the man picks up the wrong head. A new shot every 1-1.5 seconds, a loud sound on each hit, camera shake on the biggest one.
- **After that** (about 4-5 s): "In my town, ..." explains the rule, then the story.
- The opening must be true to the story. Never promise something that does not happen.
- Use a different kind of opening every time: warning, disaster, impossible fact, chase, countdown, someone in trouble, a strange question.
- Write three openings, and keep the one that would still make you look with the sound off.

**The rest of the video:** something new to look at every 2-3 seconds, no two calm shots in a row, one bigger surprise around the middle, and keep the best joke for the very last line.

Patterns to copy: the "// 0 opening" parts of cloud/ep.js (giant crying cloud, `wave()` flood with people on it) and lost/ep.js (`headOnly()`, `nohead()`), and `shake()` in eng.js. Lines h0, h1, ... in lines.json belong to the opening. Test frames of the opening at 0, 0.5, 1, 1.5 ... 5 seconds.

# How to make a new Pip episode
Look: Pip (`pip()` in eng.js) is an original character: yellow hoodie, mint beanie with a leaf sprout, red shoes. Never copy other creators' characters or voices.

1. `bash setup.sh`, then make a folder `NAME/`.
2. `NAME/lines.json`: list of `[id, voice, speed, gap_after, text]`. Empty voice = the narrator (am_puck). 40-55 seconds, about 130-170 words. Start with the 2-4 short opening lines (see the first 5 seconds), then "In my town, ...", two or three funny examples, then "But me? I'm Pip.", a problem, a warm or surprising turn, and a joke as the last line. Put very short spoken phrases in lines of their own so caption timing stays exact.
3. `python3 tts2.py NAME` records the voice and prints the time of every word.
4. `NAME/ep.js`: one `sc(startTime, () => { build scene; return [scene, t => { animate; s.look(...) }] })` per shot, about 2-4 seconds each. Copy the patterns in shadow/ep.js, words/ep.js and gravity/ep.js. `LN[id].s/.e` = line start/end, `W(id, 'word')` = when a word is said, `talk(t)` = someone is speaking. Set `window.CC = {lineId: '#colour'}` for other speakers' captions. Two people side by side need the camera about 10 units away (portrait frame is narrow).
5. `snd2.py`: add NAME to the `ev` (sound effects), `cfg` (tense part, soft part, silent part, tempo) and `key` (chords) tables.
6. `python3 prep.py NAME`, then `EP=NAME python3 r.py shots 1080 1.5 4 7 ...` and look at the pictures in NAME/s/ (at least one per shot). Fix cropped faces, hidden faces and wrong timing.
7. `bash render.sh NAME ../videos/NAME.mp4`, check length and frames, add the story to the "Used stories" line in ../README.md, commit and push to main.

Tips: a voice written as `af_sky@1.28` is pitched up (tiny creature). Captions sit at 72% of the height, so aim the camera low enough that mouths stay above them. `bash sheet.sh NAME` makes contact sheets of the test shots; `bash check.sh FILE.mp4 OUT.png` checks a finished video. More patterns: newyear/ep.js (snow, fireworks, calendar, hilltop) and sneeze/ep.js (Grandma, body swap, rooms, puddles). cloud/ep.js has pet clouds, flowers with faces, rain, rainbow and a dry town; lost/ep.js has shop shelves, the bear, Grandpa and a dusty room. chicken/ep.js has the giant chicken `hen()`, dream bubbles, beds, a school that gets squashed, a donut house, a snow town and a giant Pip; moon/ep.js has the moon character `moon()` with hands, half moon, rope, flowers, washing, a brick wall and covered eyes. In both, Pip and a giant thing behind him fit together when the giant's face is above Pip's head.
