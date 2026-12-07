#!/usr/bin/env python3
"""v726: the asset pins in index.html are content hashes, so a changed file always gets a new URL.
Run from the folder that holds index.html:  python3 pin.py
Bump `var cur='NNN'` by hand on every build; the updater compares that number, not the pins."""
import hashlib,re,sys,os
d=sys.argv[1] if len(sys.argv)>1 else os.getcwd()
p=os.path.join(d,'index.html'); s=open(p,encoding='utf-8').read()
for f in ('i18n.js','ext.js','pi.js'):
    h=hashlib.sha256(open(os.path.join(d,f),'rb').read()).hexdigest()[:10]
    s,n=re.subn(re.escape(f)+r'\?v=[A-Za-z0-9]+',f+'?v='+h,s)
    print(f,h,'pins updated:',n)
open(p,'w',encoding='utf-8').write(s)
