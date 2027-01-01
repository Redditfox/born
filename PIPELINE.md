# Born: how to make a batch

The app (`docs/`, GitHub Pages) writes a prompt that lists one to four places. This file is what to do with it.
Finished videos go to the app through the `videos` branch. The owner saves them to their iPhone and schedules them in TikTok Studio at two a day, 7 PM and 12 AM German time (`at` in `out/app/queue.json`, `appqueue.py add` alternates it).

**Be fast, and keep the style.** The voice, the music, the people, the scenery and all drawings of earlier episodes are ready to reuse. Do not design anything that already exists. Write all episodes of the batch in one go, look at each one once, fix, make, publish.

## Steps

1. **Start the setup in the background**, only in a fresh container: `bash setup.sh`. Needs the hosts `huggingface.co` and `us.aws.cdn.hf.co`. If `$MODELS` already has everything, just run `bash src/publish.sh pull`.
2. **Research** all stories at the same time: one or two web searches each. Every place, number, date and the "creepiest part" needs a good source. Replace a story that does not hold up, and say so. The family is always fictional, the events are always real. No graphic detail about real, named victims. A place without a hook: find its true, creepy story. The owner prefers popular, well-known countries (USA, England, France, Germany, Italy, Japan, Russia, Canada, Mexico, Brazil, India, Australia and so on), for new ideas and for "Claude's pick". "Claude's pick": choose a place that is not in `used` in `out/app/queue.json`.
3. **Write** every `src/<id>.js` in one go. Use `src/picher.js` as the template and `LIBRARY.md` for what exists. Most shots are one short call. Draw something new only for the 5 to 10 shots that make this story special.
   Look at it once: `node src/render.js <id> --sheet out/sheets` makes `out/sheets/<id>_0.jpg` in seconds. Fix what is wrong.
4. **Make** (in the background): `MODELS=... bash src/make.sh <id1> <id2> ...` records the voice, times it, renders, mixes and checks. It resumes where it stopped.
   To redo a step, delete its output first: a bad voice line: `out/<id>.segs/NN.wav`, `out/<id>.words.json`, `out/parts/<id>*`, then `SEED=6 bash src/make.sh <id>`; changed drawings: `out/parts/<id>*`.
5. **Check** what it prints at the end: fix every line it lists (a name that is only spelled differently is fine), and look at `out/<id>.check.jpg`.
6. **Publish**
   ```
   python3 src/appqueue.py remove <ids the prompt lists as saved>
   python3 src/appqueue.py add <id> "Place, Country" "What if you were born in Place, Country? #geography #horror #history #topic #fyp" "<the place exactly as the prompt wrote it>"
   python3 src/appqueue.py ideas "New place, Country|short hook" ...     (as many new ideas as were used, only places that are not in the queue file's `used` list)
   bash src/publish.sh push
   ```
7. Commit the new `src/<id>.js` files and any new files in `voice/lines` to `main` and push. Tell the owner in a few lines that the videos are in the app, what was replaced, and the sources.

## The format

- 70 to 80 seconds, 64 to 74 shots, 200 to 220 spoken words, about 2 to 4 words per caption, one cut per caption.
- Second person, present tense, short plain sentences. A child's daily life first, one wrong detail early.
- Skeleton: "You're eight, and your mom asks you to..." / daily life / the wrong thing / "Because this isn't X. It's Y." / "Years go by. You think it's over, but that was only the beginning." / "You're forty, and your son/daughter..." mirrors the opening / "And the creepiest part?" / one true, checkable fact / "See for yourself. Search <2 to 4 words that really bring it up>."
- Neon green (`L.N`, `gl`) only for the danger. Everything else stays gray, olive and brown.
- Keep these lines word for word, their recordings are reused: "Years go by. You think it's over, but that was only the beginning." and "And the creepiest part?" (`years(...)` and `search(...)` in the library write the fixed captions).

`exports.meta` holds: `country` (capitals), `city`, `geo` (name in world-atlas), `lon`, `lat`, `z` (2.1 for small countries, leave out for big ones), `say` (spoken respellings, keyed by the full caption chunk: years and hard names), `music` (`'box'`, `'piano'` or `'cello'`, see `music/tracks.json`; take turns).
`exports.shots` is a list of `[caption, (t,d,u)=>{draw}, opts]`: `t` seconds into the shot, `d` its length, `u` 0 to 1.
`exports.hook` (always add it, see `src/salem.js`) is a list of 1 or 2 shots in the same format, spoken before the globe: the scariest true fact of the story, 8 to 10 words. The globe is then only about 1 second and the story starts after about 5 seconds. `meta.cover` is two short lines for the cover picture (the first 3 frames of the video), `meta.ci` picks which hook shot is behind it (default 0). Without `hook` the old long globe opening is made.

## Good to know

- The voice model is loaded once and shared by four workers. Do not start a second `make.sh`, it would run out of memory.
- Do not add rain, hiss or noise layers to the sound. The owner asked for them to be removed.
- Keep the country slam (flash, cracks, shake) and the original music. The owner asked for both.
- The voice (`voice/narrator.wav`) is an original synthetic voice. Keep it the same in every episode.
- New music only if the owner asks: `src/music.py`.
- Videos need TikTok's AI-generated label.
- The app is in `docs/`. GitHub Pages publishes it with GitHub Actions (`.github/workflows/pages.yml`) when `docs/` changes. Publishing videos (`videos` branch) needs no build.
- Backup address that needs no build: https://raw.githack.com/Redditfox/born/main/docs/index.html (a third-party service that shows the files from `main`).
