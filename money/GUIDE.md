# Money videos (YouTube channel "Trade Vision")

Black-and-white vertical explainers about money and small business, 40-60 s, 1080x1920, English, female narrator with a hard, punchy delivery.

## Make one
1. `money/studio/setup.sh` once per session (work folder /root/money-work, outside the repository).
2. Create `money/stories/NAME/` with `lines.json`, `story.js`, `sfx.py`. Copy the closest existing story and rewrite all of it.
3. `money/studio/make.sh voice NAME` prints, for each line: index, start, length, pauses inside the line. Time every visual to these numbers.
4. `money/studio/make.sh frames NAME 0.9 3 6 ...` then look at frames.jpg. Test every scene, at the moments with the most on screen.
5. `money/studio/make.sh video NAME` renders and checks. Look at check.jpg.

## lines.json
`[["Spoken text.", pause_after, "optional caption text"], ...]`, 13-17 short lines. End sentences with full stops, not exclamation marks: that keeps the voice hard. Capitals add stress to a word; give the normal spelling as caption text.

## story.js
Defines `draw()`: `bg();`, then scenes, then `captions()`. `L[i]` = start of line i, `t` = now, `TT` = end.
- `sc(i,j,fn)` scene for lines i to j. `at(x,y,scale,fn,rot)`, `al(alpha,fn)`, `pop(t0,dur)`, `ss(t0,t1)` 0->1, `eo(t0,t1)`, `mix`, `cl`, `rnd(n)`.
- `T(text,x,y,size,{m:1 thin,ls,gl:glow,c:colour})`, `usd(n)`, `line(points,colour,width,dash)`, `rr(x,y,w,h,r,fill,stroke,lw)`, `S`, `Fi`, `glow/ng`, `lg(x0,y0,x1,y1,...colours)`, `wh(alpha)`.
- Things: `guy({look,wide,sad,mad,sleep,walk,L:[x,y],R:[x,y] hands,front,top})` feet at 0,0, about 470 tall; `house()`, `bin()`, `vend()`, `dumb()`, `brick()`, `pyr(x,y,s,build(t0)|fly(t0))` cash pyramid, `coin(r)`, `loop(x,y,r,a)`, `spot(x,a)`, `floor()`, `title(n,text,size,line)`.
- Villain: `boss({look,wide,sad,sweat,walk,L,R,front,top})`, pale suit and fedora.
- Other men: `man({kind:'chef'|'carp'|'suit'|'barista'|'hood'|'plumb',look,wide,sad,mad,happy,walk,ph,L,R,front,top})`, same size and hands as `guy()`; `mini(x,y,s,ph)` small customer. Add new kinds in head.js so characters vary.
- Floor is y=1260. Titles y 300-620. Captions are drawn at y 1490; keep y>1560 empty (app buttons). Keep text within x 50-1030: PRESSURE WASHING fits at size 98.

## sfx.py
`tick(t,vol,pitch)`, `hit(t,vol)`, `wh(t,dur,vol)` whoosh, `ding(t,vol,note)`; times from `L`.

## Story rules
- First line is the hook, with a big number or a surprise, on screen at once. One idea per video, a clear turn, a last line that invites a comment and leads back to the start.
- Every number must be right: do the arithmetic, and say "say you..." for examples. Look up any real-world fact before using it, or leave it out.
- No promises of getting rich, no "buy this" advice, no named companies, coins or shares, no real people. Mention the risk or the work somewhere in the video.
- All characters are men (the owner asked for this). Own characters, own words: no copying of other creators' scripts, characters or logos. The worker has a hard hat, beard and hi-vis vest; other roles need their own clear look and good clothes.
- Never repeat a story from `money/USED.md`.
