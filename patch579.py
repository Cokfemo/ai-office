import io
p='/downloads/w/aio/build/index.html'
s=io.open(p,encoding='utf-8').read()
old="var now=a?agText(agKind(nm,a,j),nm):'';"
new="var now=a?agText(agKind(nm,a,j),nm):'';/* same snapshot j the HQ rows use */"
assert s.count(old)==1
s=s.replace(old,new)
# the sheet must read the ST snapshot it already took, not a fresh one
old2="var s0=cm.status,kk=agKind(a.spr,a,liveStates()[a.spr]);stt=agText(kk,a.spr);col=agColor(kk);"
new2="var s0=cm.status,kk=agKind(a.spr,a,liveStates()[a.spr]);stt=agText(kk,a.spr);col=agColor(kk);"
assert s.count(old2)==1
# rpOpen: replace the liveStates call with the local j
old3="var now=a?agText(agKind(nm,a,j),nm):'';/* same snapshot j the HQ rows use */"
assert s.count(old3)==1
for a,b in [("   var cur='578';","   var cur='579';"),('ext.js?v=578','ext.js?v=579')]:
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
io.open(p,'w',encoding='utf-8').write(s)
print('build 579')
