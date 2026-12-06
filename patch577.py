import io
p='/downloads/w/aio/build/index.html'
s=io.open(p,encoding='utf-8').read()
old="var now=isLive()&&a&&!a.nodesk?(j.status==='working'?'Working':j.status==='waiting'?'Waiting for OK':'Sleeping'):!a?'':a.nodesk?'No desk':(a.st==='sleepbed'||a.st==='sleepdesk')?'Sleeping':a.st==='work'?'Working at its desk':'On a break';"
new="var now=a?agText(agKind(nm,a,j),nm):'';"
assert s.count(old)==1, s.count(old)
s=s.replace(old,new)
for a,b in [("   var cur='576';","   var cur='577';"),('ext.js?v=576','ext.js?v=577')]:
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
io.open(p,'w',encoding='utf-8').write(s)
print('rpOpen state unified, build 577')
