"""App queue. appqueue.py add <id> "<title>" "<caption>" ["<place text from the prompt>"] | remove <id>... | ideas "<place>|<hook>"...   -> out/app/queue.json"""
import sys,json,os
R=__file__.rsplit('/',2)[0];p=f'{R}/out/app/queue.json';os.makedirs(f'{R}/out/app',exist_ok=True)
q=json.load(open(p)) if os.path.exists(p) else {'videos':[],'used':[],'ideas':[]}
c,*a=sys.argv[1:]
if c=='add':
    f=f'{R}/out/app/{a[0]}.mp4';mb=round(os.path.getsize(f)/1e6);assert mb<95,'GitHub rejects files over 100 MB'
    assert os.path.exists(f'{R}/out/app/{a[0]}.jpg')
    v={'id':a[0],'title':a[1],'caption':a[2],'file':a[0]+'.mp4','poster':a[0]+'.jpg','mb':mb}
    L=[x for x in q['videos'] if x['id']!=a[0]];v['at']='12 AM' if L and L[-1].get('at')=='7 PM' else '7 PM' # two a day, taking turns
    q['videos']=[x for x in q['videos'] if x['id']!=a[0]]+[v];q['used']+=[u for u in {a[1],a[3] if len(a)>3 else a[1]} if u not in q['used']]
elif c=='remove':
    q['videos']=[x for x in q['videos'] if x['id'] not in a]
    for i in a:
        for e in('mp4','jpg'):
            if os.path.exists(f'{R}/out/app/{i}.{e}'):os.remove(f'{R}/out/app/{i}.{e}')
elif c=='ideas': q['ideas']=[i for i in q['ideas'] if i[0] not in q['used']]+[x.split('|',1) for x in a]
json.dump(q,open(p,'w'),ensure_ascii=False,indent=1);print([v['id'] for v in q['videos']],len(q['used']),'used',len(q['ideas']),'ideas')
