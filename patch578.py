import io
p='/downloads/w/aio/build/ext.js'
s=io.open(p,encoding='utf-8').read()
old="function fmsg(field,text){var el=field==='p'?P:E;if(!el||!el.parentNode)return;var d=_fd(field);"
new="function fmsg(field,text){var el=field==='p'?P:E;if(!el||!el.parentNode)return;try{msg('');}catch(_m){}var d=_fd(field);"
assert s.count(old)==1, s.count(old)
s=s.replace(old,new)
io.open(p,'w',encoding='utf-8').write(s)
q='/downloads/w/aio/build/index.html'
t=io.open(q,encoding='utf-8').read()
for a,b in [("   var cur='577';","   var cur='578';"),('ext.js?v=577','ext.js?v=578')]:
    assert t.count(a)==1,(a,t.count(a)); t=t.replace(a,b)
io.open(q,'w',encoding='utf-8').write(t)
print('fmsg clears the bottom line, build 578')
