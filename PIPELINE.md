# Born: how to make a batch

The app (`docs/`, GitHub Pages) writes a prompt that lists three places. This file is what to do with it.
Finished videos go to the app through the `videos` branch. The owner saves them to their iPhone and schedules them in TikTok Studio for 9:00, 13:00 and 19:00.

## Steps

1. **Set up** (only in a fresh container): `bash setup.sh`. Needs the hosts `huggingface.co` and `us.aws.cdn.hf.co`. Run it in the background and start step 2 meanwhile.
   In a container that already has everything, run `bash src/publish.sh pull` to get the current queue.
2. **Research** each story with web search. Confirm the event, the numbers and the "creepiest part" in good sources. Replace a story that does not hold up, and say so. The family is always fictional, the events are always real. No graphic detail about real, named victims.
3. **Write and draw** `src/<id>.js` (see below). Look at the contact sheets before going on:
   `node src/render.js <id> --sheet out/sheets 0 24` (then 24 48, 48 72).
4. **Make** (in the background): `bash src/make.sh <id1> <id2> <id3>`. Narration, timing, music, render, mix, phone version, checks.
   It resumes where it stopped. To redo something, delete its output first:
   a bad voice line: `out/<id>.segs/NN.wav` plus `out/<id>.words.json` and `out/parts/<id>*`; a bad track: `out/mus/<id>_*.wav`, then `SEED=2 bash src/make.sh <id>`; changed drawings: `out/parts/<id>*`.
5. **Check** what `src/check.py` prints (it runs at the end): fix every line it lists, and look at `out/<id>.check.jpg`. The music should be minor, without drums or vocals.
6. **Queue and publish**
   ```
   python3 src/appqueue.py remove <ids the prompt lists as saved>
   python3 src/appqueue.py add <id> "Place, Country" "What if you were born in Place, Country? #geography #horror #history #topic #fyp" "<the place exactly as the prompt wrote it>"
   python3 src/appqueue.py ideas "Place, Country|One creepy line, under 45 characters" ...   # three new leads per batch
   bash src/publish.sh push
   ```
7. Commit the new `src/<id>.js` files to `main` and push. Tell the owner what was replaced and list the sources.

## The format

- 72 to 75 seconds, 64 to 74 shots, about 2 to 4 words per caption, one cut per caption.
- Second person, present tense, short plain sentences. A child's daily life first, one wrong detail early.
- Skeleton: "You're eight, and your mom asks you to..." / daily life / the wrong thing / "Because this isn't X. It's Y." / "Years go by. You think it's over, but that was only the beginning." / "You're forty, and your son/daughter..." mirrors the opening / "And the creepiest part?" / one true, checkable fact / "See for yourself. Search <2 to 4 words that really bring it up>."
- Neon green (`L.N`) only for the danger. Everything else stays gray, olive and brown.
- `src/ottawa.js`, `src/nyos.js` and `src/moynaq.js` are the reference. Read one fully before writing a new one. Copy its helpers.

`exports.meta` holds: `country` (capitals), `city`, `geo` (name in world-atlas), `lon`, `lat`, `z` (2.1 for small countries, leave out for big ones), `say` (spoken respellings, keyed by the full caption chunk), `music` (`style`, `bpm`, `key` such as `'D minor'`).
`exports.shots` is a list of `[caption, (t,d,u)=>{draw}, opts]`: `t` seconds into the shot, `d` its length, `u` 0 to 1. `src/kit.js` has people, faces, hands and shapes. `src/lib.js` has scenery, props, the phone screen, the calendar and the globe.

## Good to know

- Only one voice or music model fits in 16 GB of memory. `make.sh` already runs them one after another. Do not start a second one.
- Do not add rain, hiss or noise layers to the sound. The owner asked for them to be removed.
- Keep the country slam (flash, cracks, shake) and the original music. The owner asked for both.
- The voice (`voice/narrator.wav`) is an original synthetic voice. Keep it the same in every episode.
- Videos need TikTok's AI-generated label.
- The app is in `docs/`. All three GitHub Pages settings work: `main` with `/docs`, `main` with `/ (root)` (the root `index.html` forwards to `docs/`), and GitHub Actions (`.github/workflows/pages.yml`).
- With a branch setting, every push to `main` starts a new Pages build and cancels one that is still waiting, so push once per batch. Publishing videos (`videos` branch) needs no build.
- Backup address that needs no build: https://raw.githack.com/Redditfox/born/main/docs/index.html (a third-party service that shows the files from `main`).
