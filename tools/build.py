# Baut die installierbare Android-Version (PWA) aus dem Artifact-Quelltext.
import re,hashlib,json,os
import sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=open(os.path.join(ROOT,'quelle','aborea-charakterbogen.html'),encoding='utf-8').read()
A=ROOT
fonts='''<style>
@font-face{font-family:"IM Fell English SC";src:url(fonts/fell.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Alegreya Sans";font-weight:400;src:url(fonts/alegreya-400.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Alegreya Sans";font-weight:500;src:url(fonts/alegreya-500.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Alegreya Sans";font-weight:700;src:url(fonts/alegreya-700.woff2) format("woff2");font-display:swap}
</style>'''
body=re.sub(r'<link rel="preconnect"[^>]*>\n?','',src)
body=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>\n?','',body)
sbfont='<link href=\\"https://fonts.googleapis.com/css2?family=IM+Fell+English+SC&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap\\" rel=\\"stylesheet\\">'
assert body.count(sbfont)==1,'sb font link'
body=body.replace(sbfont,json.dumps(fonts)[1:-1].replace('/','\\/'))
title=re.search(r'<title>.*?</title>\n?',body).group(0);body=body.replace(title,'',1)
ver=hashlib.sha1(src.encode()).hexdigest()[:10]
head=f'''<!doctype html>
<html lang="de"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>Aborea Charakterbogen</title>
<meta name="theme-color" content="#e9e5dc" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1c1814" media="(prefers-color-scheme: dark)">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Aborea">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-180.png">
{fonts}
</head><body>
'''
tail=f'''
<script>if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{{}}));</script>
</body></html>
'''
open(A+'/index.html','w').write(head+body+tail)
man={"name":"Aborea Charakterbogen","short_name":"Aborea","id":"./","start_url":"./","scope":"./","display":"fullscreen","display_override":["fullscreen","standalone"],"orientation":"portrait",
 "background_color":"#e9e5dc","theme_color":"#e1ceb4","lang":"de","description":"Charakterbogen, Kampf, Würfel, Geldsack und Spruchbuch für Aborea",
 "icons":[{"src":"icons/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icons/icon-512.png","sizes":"512x512","type":"image/png"},
          {"src":"icons/maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}
open(A+'/manifest.webmanifest','w').write(json.dumps(man,ensure_ascii=False,indent=1))
# Weltkarte (karte/): Seite, Stil und Skript aus quelle/karte, Schriften lokal statt Google; Bilder liegen direkt in karte/
kq=os.path.join(ROOT,'quelle','karte')
kh=open(os.path.join(kq,'index.html'),encoding='utf-8').read()
kh=re.sub(r'<link rel="preconnect"[^>]*>\n?','',kh)
kh=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>\n?',fonts.replace('url(fonts/','url(../fonts/')+'\n',kh)
os.makedirs(A+'/karte',exist_ok=True)
mv=hashlib.sha1((open(os.path.join(kq,'app.js'),encoding='utf-8').read()+open(os.path.join(kq,'app.css'),encoding='utf-8').read()).encode()).hexdigest()[:8]
kh=kh.replace('href="app.css"',f'href="app.css?v={mv}"').replace('src="app.js"',f'src="app.js?v={mv}"')
qp=os.path.join(ROOT,'quelle','aborea-charakterbogen.html');qs=open(qp,encoding='utf-8').read()
qn=re.sub(r'const MAP_V="[^"]*";',f'const MAP_V="{mv}";',qs)
if qn!=qs:open(qp,'w',encoding='utf-8').write(qn)
ip=A+'/index.html';ix=open(ip,encoding='utf-8').read();open(ip,'w',encoding='utf-8').write(re.sub(r'const MAP_V="[^"]*";',f'const MAP_V="{mv}";',ix))
open(A+'/karte/index.html','w',encoding='utf-8').write(kh)
for fn in ('app.js','app.css'):open(A+'/karte/'+fn,'w',encoding='utf-8').write(open(os.path.join(kq,fn),encoding='utf-8').read())
files=['./','index.html','manifest.webmanifest']+[f'{d}/{f}' for d in ('fonts','icons') for f in sorted(os.listdir(f'{A}/{d}'))]
open(A+'/sw.js','w').write(f'''const C="aborea-{ver}",F={json.dumps(files)};
self.addEventListener("install",e=>{{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));}});
self.addEventListener("activate",e=>{{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));}});
self.addEventListener("fetch",e=>{{if(e.request.method!=="GET")return;
  if(["/kofferliste/","/kampf-tracker/"].some(x=>new URL(e.request.url).pathname.includes(x)))return;
  if(new URL(e.request.url).pathname.includes("/karte/")){{e.respondWith(caches.open(C+"-karte").then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{{if(n.ok)c.put(e.request,n.clone());return n;}}))));return;}}
  if(e.request.mode==="navigate"){{e.respondWith(fetch(e.request).then(r=>{{const c=r.clone();caches.open(C).then(x=>x.put("index.html",c));return r;}}).catch(()=>caches.match("index.html")));return;}}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));}});
''')
print('built',ver)
