# How to make a new Pip episode
Look: Pip (`pip()` in eng.js) is an original character: yellow hoodie, mint beanie with a leaf sprout, red shoes. Never copy other creators' characters or voices.

1. `bash setup.sh`, then make a folder `NAME/`.
2. `NAME/lines.json`: list of `[id, voice, speed, gap_after, text]`. Empty voice = the narrator (am_puck). 40-55 seconds, about 130-170 words. First line is the hook ("In my town, ..."). Two or three funny examples, then "But me? I'm Pip.", a problem, a warm or surprising turn, and a joke as the last line. Put very short spoken phrases in lines of their own so caption timing stays exact.
3. `python3 tts2.py NAME` records the voice and prints the time of every word.
4. `NAME/ep.js`: one `sc(startTime, () => { build scene; return [scene, t => { animate; s.look(...) }] })` per shot, about 2-4 seconds each. Copy the patterns in shadow/ep.js, words/ep.js and gravity/ep.js. `LN[id].s/.e` = line start/end, `W(id, 'word')` = when a word is said, `talk(t)` = someone is speaking. Set `window.CC = {lineId: '#colour'}` for other speakers' captions. Two people side by side need the camera about 10 units away (portrait frame is narrow).
5. `snd2.py`: add NAME to the `ev` (sound effects), `cfg` (tense part, soft part, silent part, tempo) and `key` (chords) tables.
6. `python3 prep.py NAME`, then `EP=NAME python3 r.py shots 1080 1.5 4 7 ...` and look at the pictures in NAME/s/ (at least one per shot). Fix cropped faces, hidden faces and wrong timing.
7. `bash render.sh NAME ../videos/NAME.mp4`, check length and frames, add the story to the "Used stories" line in ../README.md, commit and push to main.

Tips: a voice written as `af_sky@1.28` is pitched up (tiny creature). Captions sit at 72% of the height, so aim the camera low enough that mouths stay above them. `bash sheet.sh NAME` makes contact sheets of the test shots; `bash check.sh FILE.mp4 OUT.png` checks a finished video. More patterns: newyear/ep.js (snow, fireworks, calendar, hilltop) and sneeze/ep.js (Grandma, body swap, rooms, puddles). cloud/ep.js has pet clouds, flowers with faces, rain, rainbow and a dry town; lost/ep.js has shop shelves, the bear, Grandpa and a dusty room.
