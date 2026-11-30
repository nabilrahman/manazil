import json
d='/home/claude/manazil/'
r=lambda p:open(d+p).read()
tz=r('tz.json').strip()
core=r('astro.js')+'\n'+r('clock.js')+'\nconst TZ='+tz+';\n'
def page(extra):
    js=core+extra+r('app.js')
    return js, r('head.html')+r('body.html')+'<script>\n'+js+'\n</script>\n</body>\n</html>\n'
js,html=page('')
open(d+'all.js','w').write(js); open(d+'site/index.html','w').write(html)
meta=json.dumps(json.load(open(d+'site/data/meta.json')),ensure_ascii=False,separators=(',',':'))
js2,html2=page('const REMOTE=true;\nconst META='+meta+';\n')
open(d+'all-embed.js','w').write(js2); open(d+'embed.html','w').write(html2)
print(len(html),len(html2))
