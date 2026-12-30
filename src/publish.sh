#!/bin/bash
# publish.sh pull : fetch the app's current videos into out/app.   publish.sh push : send out/app to the app.
# The `videos` branch always holds ONE commit (force-pushed), so posted videos never pile up in the repository.
set -e; cd "$(dirname "$0")/.."; U=$(git remote get-url origin); mkdir -p out/app
if [ "$1" = pull ]; then
  if git ls-remote --exit-code --heads "$U" videos >/dev/null; then T=$(mktemp -d); git clone -q --depth 1 -b videos "$U" "$T"; rm -rf "$T/.git"; cp -r "$T/." out/app/; rm -rf "$T"; echo "pulled: $(ls out/app | tr '\n' ' ')"; else echo "no videos branch yet"; fi
else
  T=$(mktemp -d); python3 - "$T" <<'P'
import json,shutil,sys
q=json.load(open('out/app/queue.json'));shutil.copy('out/app/queue.json',sys.argv[1])
for v in q['videos']:
    for f in(v['file'],v['poster']):shutil.copy(f'out/app/{f}',sys.argv[1])
P
  N=$(git config user.name || echo Claude); E=$(git config user.email || echo noreply@anthropic.com)
  git -C "$T" init -q -b videos; git -C "$T" add -A; git -C "$T" -c user.name="$N" -c user.email="$E" commit -q -m "${MSG:-Update videos}"
  git -C "$T" push -q --force "$U" videos; rm -rf "$T"; echo "PUBLISHED"
fi
